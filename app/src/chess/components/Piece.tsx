import { COLORS } from "../colors";
import type { Winner } from "../results";

// Chess icons: Font Awesome Free 6.7.2 by @fontawesome (https://fontawesome.com), CC BY 4.0
const KING =
  "M224 0c17.7 0 32 14.3 32 32l0 16 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 48 152 0c22.1 0 40 17.9 40 40c0 5.3-1 10.5-3.1 15.4L368 400 80 400 3.1 215.4C1 210.5 0 205.3 0 200c0-22.1 17.9-40 40-40l152 0 0-48-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-16c0-17.7 14.3-32 32-32zM38.6 473.4L80 432l288 0 41.4 41.4c4.2 4.2 6.6 10 6.6 16c0 12.5-10.1 22.6-22.6 22.6L54.6 512C42.1 512 32 501.9 32 489.4c0-6 2.4-11.8 6.6-16z";
const KNIGHT =
  "M96 48L82.7 61.3C70.7 73.3 64 89.5 64 106.5l0 132.4c0 10.7 5.3 20.7 14.2 26.6l10.6 7c14.3 9.6 32.7 10.7 48.1 3l3.2-1.6c2.6-1.3 5-2.8 7.3-4.5l49.4-37c6.6-5 15.7-5 22.3 0c10.2 7.7 9.9 23.1-.7 30.3L90.4 350C73.9 361.3 64 380 64 400l320 0 28.9-159c2.1-11.3 3.1-22.8 3.1-34.3l0-14.7C416 86 330 0 224 0L83.8 0C72.9 0 64 8.9 64 19.8c0 7.5 4.2 14.3 10.9 17.7L96 48zm24 68a20 20 0 1 1 40 0 20 20 0 1 1 -40 0zM22.6 473.4c-4.2 4.2-6.6 10-6.6 16C16 501.9 26.1 512 38.6 512l370.7 0c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16L384 432 64 432 22.6 473.4z";

interface PieceProps {
  winner: Winner;
  height: string;
  label?: string;
}

export default function Piece({ winner, height, label }: PieceProps) {
  // For a draw, clip the king to the left half and the knight to the right
  const isDraw = winner === "draw";

  return (
    <svg
      viewBox="0 0 448 512"
      style={{ height, aspectRatio: "448/512", flex: "none" }}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
    >
      {winner !== "maouris" && (
        <path
          d={KING}
          fill={COLORS.cunningham}
          style={
            isDraw
              ? { clipPath: "polygon(0 0, 216px 0, 216px 512px, 0 512px)" }
              : undefined
          }
        />
      )}
      {winner !== "cunningham" && (
        <path
          d={KNIGHT}
          fill={COLORS.maouris}
          style={
            isDraw
              ? {
                  clipPath:
                    "polygon(232px 0, 448px 0, 448px 512px, 232px 512px)",
                }
              : undefined
          }
        />
      )}
    </svg>
  );
}
