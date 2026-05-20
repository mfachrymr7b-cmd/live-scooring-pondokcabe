"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ScoreCard from "@/components/ScoreCard";
import { useStore } from "@/lib/store";
import Link from "next/link";

function ScoringContent() {
  const searchParams = useSearchParams();
  const playerId = searchParams.get("playerId");
  const { tournament } = useStore();

  if (!playerId) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Pilih Pemain</h1>
        {tournament.players.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500 mb-4">Belum ada pemain. Tambahkan pemain terlebih dahulu.</p>
            <Link
              href="/admin"
              className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              Buka Admin Panel
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tournament.players.map((player) => {
              const score = tournament.scores.find((s) => s.playerId === player.id);
              return (
                <Link
                  key={player.id}
                  href={`/scoring?playerId=${player.id}`}
                  className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg hover:scale-[1.02] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                      style={{ backgroundColor: player.avatarColor }}
                    >
                      {player.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-bold text-gray-800">{player.name}</div>
                      <div className="text-sm text-gray-400">
                        HCP {player.handicap} &middot; Group {player.group}
                      </div>
                      {score && score.thru > 0 && (
                        <div className="text-xs text-green-600 mt-0.5">Thru {score.thru}</div>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-4">
        <Link
          href="/scoring"
          className="text-green-600 hover:text-green-800 text-sm font-medium inline-flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali ke daftar pemain
        </Link>
      </div>
      <ScoreCard playerId={playerId} />
    </div>
  );
}

export default function ScoringPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600" />
        </div>
      }
    >
      <ScoringContent />
    </Suspense>
  );
}
