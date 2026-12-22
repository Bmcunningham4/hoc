import { FIRST_YEAR, results } from "../results";
import Piece from "./Piece";
import Square from "./Square";

const SIZE = 4;

export default function Board() {
  const titles = (winner: string) =>
    results.filter((r) => r.winner === winner).length;
  const latestYear = Math.max(...results.map((r) => r.year));

  return (
    // Everything inside is sized in cqw, so it all scales together
    <div style={{ containerType: "inline-size" }}>
      <h1
        className="text-center font-bold leading-none"
        style={{ fontSize: "6cqw" }}
      >
        The Chess Board
      </h1>

      <div
        className="grid items-center leading-none"
        style={{
          gridTemplateColumns: "1fr auto 1fr",
          margin: "5cqw 0",
          fontSize: "3.2cqw",
        }}
      >
        <div className="flex items-center" style={{ gap: "2cqw" }}>
          <Piece winner="cunningham" height="7.5cqw" />
          Cunningham
        </div>
        <div className="font-bold" style={{ fontSize: "7.5cqw" }}>
          {titles("cunningham")}–{titles("maouris")}
        </div>
        <div className="flex items-center justify-end" style={{ gap: "2cqw" }}>
          Maouris
          <Piece winner="maouris" height="7.5cqw" />
        </div>
      </div>

      <div
        className="grid overflow-hidden"
        style={{
          gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))`,
          borderRadius: "2.5cqw",
        }}
      >
        {Array.from({ length: SIZE * SIZE }, (_, i) => {
          const year = FIRST_YEAR + i;
          return (
            <Square
              key={year}
              year={year}
              light={(Math.floor(i / SIZE) + (i % SIZE)) % 2 === 1}
              result={results.find((r) => r.year === year)}
              isLatest={year === latestYear}
            />
          );
        })}
      </div>
    </div>
  );
}
