"use client";

import { useStore } from "@/lib/store";
import { getScoreLabel, getScoreColor, formatToPar } from "@/lib/types";

interface ScoreCardProps {
  playerId: string;
}

export default function ScoreCard({ playerId }: ScoreCardProps) {
  const { tournament, updateScore } = useStore();
  const player = tournament.players.find((p) => p.id === playerId);
  const playerScore = tournament.scores.find((s) => s.playerId === playerId);

  if (!player || !playerScore) {
    return <div className="text-center py-10 text-gray-500">Pemain tidak ditemukan</div>;
  }

  const frontNine = tournament.course.holes.slice(0, 9);
  const backNine = tournament.course.holes.slice(9, 18);

  const frontScores = playerScore.scores.slice(0, 9);
  const backScores = playerScore.scores.slice(9, 18);

  const frontPar = frontNine.reduce((sum, h) => sum + h.par, 0);
  const backPar = backNine.reduce((sum, h) => sum + h.par, 0);

  const frontTotal = frontScores.reduce((sum, s) => sum + (s.strokes ?? 0), 0);
  const backTotal = backScores.reduce((sum, s) => sum + (s.strokes ?? 0), 0);

  const handleScoreChange = (hole: number, value: string) => {
    if (value === "" || value === "-") {
      updateScore(playerId, hole, null);
    } else {
      const num = parseInt(value, 10);
      if (!isNaN(num) && num >= 1 && num <= 15) {
        updateScore(playerId, hole, num);
      }
    }
  };

  const renderHalfScorecard = (
    holes: typeof frontNine,
    scores: typeof frontScores,
    label: string,
    parTotal: number,
    strokesTotal: number
  ) => (
    <div className="mb-6">
      <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">{label}</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-green-800 text-white">
              <th className="px-2 py-2 text-left font-medium">Hole</th>
              {holes.map((h) => (
                <th key={h.number} className="px-1 py-2 text-center font-medium w-10">
                  {h.number}
                </th>
              ))}
              <th className="px-2 py-2 text-center font-bold bg-green-900">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-green-50">
              <td className="px-2 py-1.5 text-xs font-medium text-gray-500">Par</td>
              {holes.map((h) => (
                <td key={h.number} className="px-1 py-1.5 text-center text-xs text-gray-600">
                  {h.par}
                </td>
              ))}
              <td className="px-2 py-1.5 text-center text-xs font-bold text-gray-700 bg-green-100">
                {parTotal}
              </td>
            </tr>
            <tr className="bg-green-50/50">
              <td className="px-2 py-1.5 text-xs font-medium text-gray-500">Jarak</td>
              {holes.map((h) => (
                <td key={h.number} className="px-1 py-1.5 text-center text-[10px] text-gray-400">
                  {h.distance}
                </td>
              ))}
              <td className="px-2 py-1.5 text-center text-[10px] text-gray-400 bg-green-100">
                {holes.reduce((s, h) => s + h.distance, 0)}
              </td>
            </tr>
            <tr>
              <td className="px-2 py-2 text-xs font-bold text-gray-700">Score</td>
              {holes.map((h) => {
                const score = scores.find((s) => s.hole === h.number);
                const label = getScoreLabel(score?.strokes ?? null, h.par);
                const color = getScoreColor(label);
                return (
                  <td key={h.number} className="px-0.5 py-1 text-center">
                    <input
                      type="number"
                      min="1"
                      max="15"
                      value={score?.strokes ?? ""}
                      onChange={(e) => handleScoreChange(h.number, e.target.value)}
                      className={`w-9 h-9 text-center rounded-lg font-bold text-sm border-2 border-transparent focus:border-green-500 focus:outline-none transition-colors ${
                        score?.strokes != null ? color : "bg-gray-100 text-gray-400"
                      }`}
                      placeholder="-"
                    />
                  </td>
                );
              })}
              <td className="px-2 py-2 text-center font-bold text-gray-800 bg-gray-50">
                {strokesTotal > 0 ? strokesTotal : "-"}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Player Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-900 text-white p-5">
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0 border-2 border-white/30"
            style={{ backgroundColor: player.avatarColor }}
          >
            {player.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">{player.name}</h2>
            <p className="text-green-200 text-sm">
              HCP {player.handicap} &middot; Group {player.group}
            </p>
          </div>
          <div className="text-right">
            <div
              className={`text-3xl font-black ${
                playerScore.totalToPar < 0
                  ? "text-red-300"
                  : playerScore.totalToPar === 0
                  ? "text-green-300"
                  : "text-blue-300"
              }`}
            >
              {playerScore.thru > 0 ? formatToPar(playerScore.totalToPar) : "-"}
            </div>
            <div className="text-green-200 text-xs">
              {playerScore.thru > 0 ? `Thru ${playerScore.thru}` : "Belum mulai"}
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        {renderHalfScorecard(frontNine, frontScores, "Out (Hole 1-9)", frontPar, frontTotal)}
        {renderHalfScorecard(backNine, backScores, "In (Hole 10-18)", backPar, backTotal)}

        {/* Summary */}
        <div className="bg-gray-50 rounded-lg p-4 mt-2">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-xs text-gray-500 uppercase font-medium">Out</div>
              <div className="text-lg font-bold text-gray-800">
                {frontTotal > 0 ? frontTotal : "-"}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase font-medium">In</div>
              <div className="text-lg font-bold text-gray-800">
                {backTotal > 0 ? backTotal : "-"}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase font-medium">Total</div>
              <div className="text-lg font-bold text-gray-800">
                {playerScore.totalStrokes > 0 ? playerScore.totalStrokes : "-"}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase font-medium">To Par</div>
              <div
                className={`text-lg font-bold ${
                  playerScore.totalToPar < 0
                    ? "text-red-600"
                    : playerScore.totalToPar === 0
                    ? "text-green-600"
                    : "text-blue-600"
                }`}
              >
                {playerScore.thru > 0 ? formatToPar(playerScore.totalToPar) : "-"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
