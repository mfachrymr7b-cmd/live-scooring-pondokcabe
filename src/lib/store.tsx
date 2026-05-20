"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useSyncExternalStore } from "react";
import { Tournament, Player, PlayerScore, HoleScore } from "./types";
import { PONDOK_CABE_COURSE } from "./course-data";

const STORAGE_KEY = "golf-live-scoring-data";

const AVATAR_COLORS = [
  "#EF4444", "#F97316", "#EAB308", "#22C55E",
  "#3B82F6", "#8B5CF6", "#EC4899", "#14B8A6",
  "#F59E0B", "#6366F1", "#06B6D4", "#D946EF",
];

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

function createEmptyScores(): HoleScore[] {
  return Array.from({ length: 18 }, (_, i) => ({
    hole: i + 1,
    strokes: null,
  }));
}

function createDefaultTournament(): Tournament {
  return {
    id: generateId(),
    name: "Tournament Pondok Cabe",
    date: new Date().toISOString().split("T")[0],
    course: PONDOK_CABE_COURSE,
    status: "live",
    players: [],
    scores: [],
  };
}

function loadFromStorage(): Tournament {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved) as Tournament;
    }
  } catch {
    // ignore parse errors
  }
  return createDefaultTournament();
}

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getStorageSnapshot(): string {
  return localStorage.getItem(STORAGE_KEY) ?? "";
}

interface StoreContextType {
  tournament: Tournament;
  setTournament: React.Dispatch<React.SetStateAction<Tournament>>;
  addPlayer: (name: string, handicap: number, group: number) => void;
  removePlayer: (playerId: string) => void;
  updateScore: (playerId: string, hole: number, strokes: number | null) => void;
  resetTournament: (name: string, date: string) => void;
  getLeaderboard: () => (Player & PlayerScore)[];
  getPlayerScore: (playerId: string) => PlayerScore | undefined;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  useSyncExternalStore(subscribeToStorage, getStorageSnapshot, () => "");

  const [tournament, setTournament] = useState<Tournament>(loadFromStorage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tournament));
  }, [tournament]);

  const addPlayer = useCallback((name: string, handicap: number, group: number) => {
    setTournament((prev) => {
      const id = generateId();
      const colorIndex = prev.players.length % AVATAR_COLORS.length;
      const player: Player = {
        id,
        name,
        handicap,
        group,
        avatarColor: AVATAR_COLORS[colorIndex],
      };
      const playerScore: PlayerScore = {
        playerId: id,
        scores: createEmptyScores(),
        totalStrokes: 0,
        totalToPar: 0,
        thru: 0,
        currentHole: 1,
      };
      return {
        ...prev,
        players: [...prev.players, player],
        scores: [...prev.scores, playerScore],
      };
    });
  }, []);

  const removePlayer = useCallback((playerId: string) => {
    setTournament((prev) => ({
      ...prev,
      players: prev.players.filter((p) => p.id !== playerId),
      scores: prev.scores.filter((s) => s.playerId !== playerId),
    }));
  }, []);

  const updateScore = useCallback((playerId: string, hole: number, strokes: number | null) => {
    setTournament((prev) => {
      const scoreIndex = prev.scores.findIndex((s) => s.playerId === playerId);
      if (scoreIndex === -1) return prev;

      const newScores = [...prev.scores];
      const playerScore = { ...newScores[scoreIndex] };
      const holeScores = [...playerScore.scores];
      holeScores[hole - 1] = { hole, strokes };

      let totalStrokes = 0;
      let thru = 0;
      let totalToPar = 0;
      let currentHole = 1;

      for (let i = 0; i < 18; i++) {
        if (holeScores[i].strokes !== null) {
          totalStrokes += holeScores[i].strokes!;
          totalToPar += holeScores[i].strokes! - prev.course.holes[i].par;
          thru = i + 1;
          currentHole = Math.min(i + 2, 18);
        }
      }

      playerScore.scores = holeScores;
      playerScore.totalStrokes = totalStrokes;
      playerScore.totalToPar = totalToPar;
      playerScore.thru = thru;
      playerScore.currentHole = currentHole;
      newScores[scoreIndex] = playerScore;

      return { ...prev, scores: newScores };
    });
  }, []);

  const resetTournament = useCallback((name: string, date: string) => {
    setTournament({
      ...createDefaultTournament(),
      name,
      date,
    });
  }, []);

  const getLeaderboard = useCallback((): (Player & PlayerScore)[] => {
    return tournament.players
      .map((player) => {
        const score = tournament.scores.find((s) => s.playerId === player.id);
        if (!score) return null;
        return { ...player, ...score };
      })
      .filter((item): item is Player & PlayerScore => item !== null)
      .sort((a, b) => {
        if (a.thru === 0 && b.thru === 0) return 0;
        if (a.thru === 0) return 1;
        if (b.thru === 0) return -1;
        return a.totalToPar - b.totalToPar;
      });
  }, [tournament]);

  const getPlayerScore = useCallback(
    (playerId: string) => tournament.scores.find((s) => s.playerId === playerId),
    [tournament]
  );

  return (
    <StoreContext.Provider
      value={{
        tournament,
        setTournament,
        addPlayer,
        removePlayer,
        updateScore,
        resetTournament,
        getLeaderboard,
        getPlayerScore,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextType {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
