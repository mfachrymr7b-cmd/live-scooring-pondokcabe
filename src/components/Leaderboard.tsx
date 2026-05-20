"use client";

import { useStore } from "@/lib/store";
import { formatToPar, getScoreLabel, getScoreColor } from "@/lib/types";
import Link from "next/link";

export default function Leaderboard() {
  const { tournament, getLeaderboard } = useStore();
  const leaderboard = getLeaderboard();

  if (leaderboard.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">&#9971;</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Belum Ada Pemain</h2>
        <p className="text-gray-500 mb-6">Tambahkan pemain melalui halaman Admin untuk memulai scoring.</p>
        <Link
          href="/admin"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
        >
          Buka Admin Panel
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Tournament Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-900 text-white p-6 rounded-t-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{tournament.name}</h1>
            <p className="text-green-200 text-sm mt-1">
              {tournament.course.name} &middot; Par {tournament.course.totalPar} &middot;{" "}
              {new Date(tournament.date).toLocaleDateString("id-ID", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          {tournament.status === "live" && (
            <div className="flex items-center gap-2 bg-red-600 px-3 py-1.5 rounded-full">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-300 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
              </span>
              <span className="text-sm font-bold">LIVE</span>
            </div>
          )}
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="overflow-x-auto bg-white rounded-b-xl shadow-lg">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider w-12">
                Pos
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Pemain
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider w-20">
                To Par
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">
                Thru
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">
                Total
              </th>
              <th className="hidden md:table-cell px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">
                OUT
              </th>
              <th className="hidden md:table-cell px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">
                IN
              </th>
              <th className="hidden lg:table-cell px-2 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Hole-by-Hole
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider w-20">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((entry, index) => {
              const outStrokes = entry.scores
                .slice(0, 9)
                .reduce((sum, s) => sum + (s.strokes ?? 0), 0);
              const inStrokes = entry.scores
                .slice(9, 18)
                .reduce((sum, s) => sum + (s.strokes ?? 0), 0);

              let position = index + 1;
              if (index > 0 && entry.totalToPar === leaderboard[index - 1].totalToPar) {
                const prevPos = index;
                let p = prevPos;
                while (p > 0 && leaderboard[p - 1].totalToPar === entry.totalToPar) {
                  p--;
                }
                position = p + 1;
              }

              return (
                <tr
                  key={entry.id}
                  className={`border-b border-gray-100 hover:bg-green-50 transition-colors ${
                    index === 0 && entry.thru > 0 ? "bg-yellow-50" : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                        index === 0 && entry.thru > 0
                          ? "bg-yellow-400 text-yellow-900"
                          : index === 1 && entry.thru > 0
                          ? "bg-gray-300 text-gray-700"
                          : index === 2 && entry.thru > 0
                          ? "bg-amber-600 text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {entry.thru > 0 ? position : "-"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                        style={{ backgroundColor: entry.avatarColor }}
                      >
                        {entry.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{entry.name}</div>
                        <div className="text-xs text-gray-400">
                          HCP {entry.handicap} &middot; Group {entry.group}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {entry.thru > 0 ? (
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-sm font-bold ${
                          entry.totalToPar < 0
                            ? "bg-red-100 text-red-700"
                            : entry.totalToPar === 0
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {formatToPar(entry.totalToPar)}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center text-sm font-medium text-gray-600">
                    {entry.thru > 0 ? (entry.thru === 18 ? "F" : entry.thru) : "-"}
                  </td>
                  <td className="px-4 py-3 text-center text-sm font-bold text-gray-800">
                    {entry.thru > 0 ? entry.totalStrokes : "-"}
                  </td>
                  <td className="hidden md:table-cell px-4 py-3 text-center text-sm text-gray-600">
                    {outStrokes > 0 ? outStrokes : "-"}
                  </td>
                  <td className="hidden md:table-cell px-4 py-3 text-center text-sm text-gray-600">
                    {inStrokes > 0 ? inStrokes : "-"}
                  </td>
                  <td className="hidden lg:table-cell px-2 py-3">
                    <div className="flex gap-0.5 justify-center">
                      {entry.scores.map((s) => {
                        const holePar = tournament.course.holes[s.hole - 1].par;
                        const label = getScoreLabel(s.strokes, holePar);
                        const color = getScoreColor(label);
                        return (
                          <div
                            key={s.hole}
                            className={`w-6 h-6 flex items-center justify-center rounded text-[10px] font-bold ${color}`}
                            title={`Hole ${s.hole}: ${s.strokes ?? "-"} (Par ${holePar})`}
                          >
                            {s.strokes ?? ""}
                          </div>
                        );
                      })}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Link
                      href={`/scoring?playerId=${entry.id}`}
                      className="inline-block bg-green-600 text-white text-xs px-3 py-1.5 rounded-md hover:bg-green-700 transition-colors font-medium"
                    >
                      Score
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-2 justify-center text-xs">
        {[
          { label: "Eagle", color: "bg-amber-500 text-white" },
          { label: "Birdie", color: "bg-red-500 text-white" },
          { label: "Par", color: "bg-green-600 text-white" },
          { label: "Bogey", color: "bg-blue-500 text-white" },
          { label: "Double+", color: "bg-blue-700 text-white" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1">
            <span className={`w-5 h-5 rounded flex items-center justify-center ${item.color}`} />
            <span className="text-gray-500">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
