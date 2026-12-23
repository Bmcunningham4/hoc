export type Winner = "cunningham" | "maouris" | "draw";

export interface Result {
  year: number;
  winner: Winner;
  score: string; // winner's points first
}

export const FIRST_YEAR = 2026;

// Add one line per year
export const results: Result[] = [
  { year: 2026, winner: "cunningham", score: "3.5–0.5" },
];
