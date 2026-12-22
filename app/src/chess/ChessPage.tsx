import "@fontsource/sora/latin-400.css";
import "@fontsource/sora/latin-700.css";
import Board from "./components/Board";

export default function ChessPage() {
  return (
    <div
      className="h-screen w-full flex items-center justify-center text-white"
      style={{
        backgroundColor: "#1b1424",
        fontFamily: "Sora, system-ui, sans-serif",
      }}
    >
      {/* Capped by width and height, so the whole board always fits on screen */}
      <div style={{ width: "min(90vw, 68vh, 640px)" }}>
        <Board />
      </div>
    </div>
  );
}
