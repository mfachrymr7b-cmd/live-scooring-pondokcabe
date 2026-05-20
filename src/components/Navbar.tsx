"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";

export default function Navbar() {
  const pathname = usePathname();
  const { tournament } = useStore();

  const isActive = (path: string) =>
    pathname === path
      ? "bg-green-700 text-white"
      : "text-green-100 hover:bg-green-600 hover:text-white";

  return (
    <nav className="bg-green-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="text-2xl">&#9971;</div>
            <div>
              <Link href="/" className="text-white font-bold text-lg leading-tight block">
                Live Scoring
              </Link>
              <span className="text-green-300 text-xs">{tournament.course.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {tournament.status === "live" && (
              <span className="mr-3 flex items-center gap-1.5 text-xs font-medium text-red-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                </span>
                LIVE
              </span>
            )}

            <Link
              href="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive("/")}`}
            >
              Leaderboard
            </Link>
            <Link
              href="/admin"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive("/admin")}`}
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
