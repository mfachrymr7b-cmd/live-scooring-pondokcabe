export interface HoleInfo {
  number: number;
  par: number;
  distance: number;
  index: number;
}

export interface CourseInfo {
  name: string;
  holes: HoleInfo[];
  totalPar: number;
}

export interface Player {
  id: string;
  name: string;
  handicap: number;
  group: number;
  avatarColor: string;
}

export interface HoleScore {
  hole: number;
  strokes: number | null;
}

export interface PlayerScore {
  playerId: string;
  scores: HoleScore[];
  totalStrokes: number;
  totalToPar: number;
  thru: number;
  currentHole: number;
}

export interface Tournament {
  id: string;
  name: string;
  date: string;
  course: CourseInfo;
  status: "upcoming" | "live" | "completed";
  players: Player[];
  scores: PlayerScore[];
}

export type ScoreLabel =
  | "hole-in-one"
  | "albatross"
  | "eagle"
  | "birdie"
  | "par"
  | "bogey"
  | "double-bogey"
  | "triple-bogey+"
  | null;

export function getScoreLabel(strokes: number | null, par: number): ScoreLabel {
  if (strokes === null) return null;
  const diff = strokes - par;
  if (strokes === 1) return "hole-in-one";
  if (diff <= -3) return "albatross";
  if (diff === -2) return "eagle";
  if (diff === -1) return "birdie";
  if (diff === 0) return "par";
  if (diff === 1) return "bogey";
  if (diff === 2) return "double-bogey";
  return "triple-bogey+";
}

export function getScoreColor(label: ScoreLabel): string {
  switch (label) {
    case "hole-in-one":
    case "albatross":
      return "bg-yellow-400 text-black";
    case "eagle":
      return "bg-amber-500 text-white";
    case "birdie":
      return "bg-red-500 text-white";
    case "par":
      return "bg-green-600 text-white";
    case "bogey":
      return "bg-blue-500 text-white";
    case "double-bogey":
      return "bg-blue-700 text-white";
    case "triple-bogey+":
      return "bg-blue-900 text-white";
    default:
      return "bg-gray-200 text-gray-500";
  }
}

export function formatToPar(toPar: number): string {
  if (toPar === 0) return "E";
  if (toPar > 0) return `+${toPar}`;
  return `${toPar}`;
}
