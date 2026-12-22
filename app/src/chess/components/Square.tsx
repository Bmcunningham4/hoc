import type { Result } from "../results";
import { COLORS } from "../colors";
import Piece from "./Piece";

const WINNER_LABEL = {
  cunningham: "Cunningham won",
  maouris: "Maouris won",
  draw: "Draw",
};

interface SquareProps {
  year: number;
  light: boolean;
  result?: Result;
  isLatest: boolean;
}

export default function Square({ year, light, result, isLatest }: SquareProps) {
  return (
    <div
      className="flex flex-col items-center leading-none"
      style={{
        aspectRatio: "1",
        padding: "2cqw",
        justifyContent: "space-between",
        backgroundColor: light ? "#463757" : "#2c2239",
        boxShadow:
          isLatest && result
            ? `inset 0 0 0 0.5cqw ${COLORS[result.winner]}`
            : undefined,
      }}
    >
      <div
        style={{ fontSize: "2.3cqw", color: result ? "#d9cde4" : "#b3a3c4" }}
      >
        {year}
      </div>
      {result && (
        <>
          <Piece
            winner={result.winner}
            height="9.7cqw"
            label={WINNER_LABEL[result.winner]}
          />
          <div className="font-bold" style={{ fontSize: "3.2cqw" }}>
            {result.score}
          </div>
        </>
      )}
    </div>
  );
}
