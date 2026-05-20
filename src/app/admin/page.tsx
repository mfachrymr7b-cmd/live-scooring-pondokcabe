"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";

export default function AdminPage() {
  const { tournament, addPlayer, removePlayer, resetTournament, setTournament } = useStore();
  const [playerName, setPlayerName] = useState("");
  const [playerHandicap, setPlayerHandicap] = useState("0");
  const [playerGroup, setPlayerGroup] = useState("1");
  const [tournamentName, setTournamentName] = useState(tournament.name);
  const [tournamentDate, setTournamentDate] = useState(tournament.date);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;
    addPlayer(playerName.trim(), parseInt(playerHandicap) || 0, parseInt(playerGroup) || 1);
    setPlayerName("");
    setPlayerHandicap("0");
  };

  const handleUpdateTournament = (e: React.FormEvent) => {
    e.preventDefault();
    setTournament((prev) => ({
      ...prev,
      name: tournamentName,
      date: tournamentDate,
    }));
  };

  const handleToggleStatus = () => {
    setTournament((prev) => ({
      ...prev,
      status: prev.status === "live" ? "completed" : "live",
    }));
  };

  const handleReset = () => {
    resetTournament(tournamentName, tournamentDate);
    setShowResetConfirm(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>

      {/* Tournament Settings */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-bold text-gray-700 mb-4">Pengaturan Tournament</h2>
        <form onSubmit={handleUpdateTournament} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Nama Tournament
              </label>
              <input
                type="text"
                value={tournamentName}
                onChange={(e) => setTournamentName(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-shadow"
                placeholder="Nama tournament"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Tanggal</label>
              <input
                type="date"
                value={tournamentDate}
                onChange={(e) => setTournamentDate(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-shadow"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="bg-green-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              Simpan Pengaturan
            </button>
            <button
              type="button"
              onClick={handleToggleStatus}
              className={`px-5 py-2.5 rounded-lg font-medium transition-colors ${
                tournament.status === "live"
                  ? "bg-gray-600 text-white hover:bg-gray-700"
                  : "bg-red-600 text-white hover:bg-red-700"
              }`}
            >
              {tournament.status === "live" ? "Akhiri Tournament" : "Set LIVE"}
            </button>
            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="bg-red-100 text-red-700 px-5 py-2.5 rounded-lg font-medium hover:bg-red-200 transition-colors"
            >
              Reset Semua
            </button>
          </div>
        </form>

        {showResetConfirm && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700 font-medium mb-3">
              Apakah Anda yakin ingin mereset semua data? Semua pemain dan skor akan dihapus.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700"
              >
                Ya, Reset
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-300"
              >
                Batal
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add Player */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-bold text-gray-700 mb-4">Tambah Pemain</h2>
        <form onSubmit={handleAddPlayer} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Nama Pemain</label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-shadow"
                placeholder="Nama pemain"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Handicap</label>
              <input
                type="number"
                min="0"
                max="54"
                value={playerHandicap}
                onChange={(e) => setPlayerHandicap(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-shadow"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Group</label>
              <input
                type="number"
                min="1"
                max="20"
                value={playerGroup}
                onChange={(e) => setPlayerGroup(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-shadow"
              />
            </div>
          </div>
          <button
            type="submit"
            className="bg-green-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Tambah Pemain
          </button>
        </form>
      </div>

      {/* Player List */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-bold text-gray-700 mb-4">
          Daftar Pemain ({tournament.players.length})
        </h2>
        {tournament.players.length === 0 ? (
          <p className="text-gray-400 text-center py-8">Belum ada pemain terdaftar</p>
        ) : (
          <div className="space-y-2">
            {tournament.players.map((player, index) => {
              const score = tournament.scores.find((s) => s.playerId === player.id);
              return (
                <div
                  key={player.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-400 w-6">{index + 1}</span>
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: player.avatarColor }}
                    >
                      {player.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">{player.name}</div>
                      <div className="text-xs text-gray-400">
                        HCP {player.handicap} &middot; Group {player.group}
                        {score && score.thru > 0 && (
                          <span className="ml-2 text-green-600">
                            &middot; Thru {score.thru}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removePlayer(player.id)}
                    className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                    title="Hapus pemain"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Course Info */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-bold text-gray-700 mb-4">
          Info Lapangan - {tournament.course.name}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-green-800 text-white">
                <th className="px-3 py-2">Hole</th>
                {tournament.course.holes.map((h) => (
                  <th key={h.number} className="px-2 py-2 text-center">
                    {h.number}
                  </th>
                ))}
                <th className="px-3 py-2 bg-green-900">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-green-50">
                <td className="px-3 py-2 font-medium text-gray-600">Par</td>
                {tournament.course.holes.map((h) => (
                  <td key={h.number} className="px-2 py-2 text-center">
                    {h.par}
                  </td>
                ))}
                <td className="px-3 py-2 text-center font-bold bg-green-100">
                  {tournament.course.totalPar}
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-medium text-gray-600">Jarak (m)</td>
                {tournament.course.holes.map((h) => (
                  <td key={h.number} className="px-2 py-2 text-center text-gray-500">
                    {h.distance}
                  </td>
                ))}
                <td className="px-3 py-2 text-center font-bold bg-gray-50">
                  {tournament.course.holes.reduce((s, h) => s + h.distance, 0)}
                </td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-3 py-2 font-medium text-gray-600">Index</td>
                {tournament.course.holes.map((h) => (
                  <td key={h.number} className="px-2 py-2 text-center text-gray-500">
                    {h.index}
                  </td>
                ))}
                <td className="px-3 py-2 text-center">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
