import Helmet from "./Helmet";
import blank from "../../shared/assets/blank.png";

export default function Track() {
  const HORIZONTAL_GAP = 32;
  const VERTICAL_GAP = 33;
  const LEFT_START = -2;
  const TOP_START = -10;

  return (
    <div className="relative w-full flex justify-center">
      <img src={blank} alt="Track" className="w-full h-auto max-w-none" />
      <div className="absolute inset-0" style={{ containerType: "size" }}>
        {/* 2022 */}
        <div
          className="absolute"
          style={{
            top: `${TOP_START}%`,
            left: `${LEFT_START}%`,
          }}
        >
          <Helmet
            year="2022"
            first="Duncan Grainger"
            second="Jim Cunningham"
            third="Andrew Slee"
          />
        </div>

        {/* 2023 */}
        <div
          className="absolute"
          style={{
            top: `${TOP_START}%`,
            left: `${LEFT_START + HORIZONTAL_GAP}%`,
          }}
        >
          <Helmet
            year="2023"
            first="Jim Cunningham"
            second="Kirby Seely"
            third="James Taylor"
          />
        </div>

        {/* 2024 */}
        <div
          className="absolute"
          style={{
            top: `${TOP_START}%`,
            left: `${LEFT_START + 2 * HORIZONTAL_GAP}%`,
          }}
        >
          <Helmet
            year="2024"
            first="Ben Cunningham"
            second="Jim Cunningham"
            third="Sam Fisher"
          />
        </div>

        {/* 2025 */}
        <div
          className="absolute"
          style={{
            top: `${TOP_START + VERTICAL_GAP}%`,
            left: `${LEFT_START}%`,
          }}
        >
          <Helmet
            year="2025"
            first="Elliot Cook"
            second="Jim Cunningham"
            third="Ben Cunningham"
          />
        </div>

        {/* 2026 */}
        <div
          className="absolute"
          style={{
            top: `${TOP_START + VERTICAL_GAP}%`,
            left: `${LEFT_START + HORIZONTAL_GAP}%`,
          }}
        >
          <Helmet year="2026" first="Ben Cunningham" second="Toby Butler" third="Will Adamson" />
        </div>

        {/* 2027 */}
        <div
          className="absolute"
          style={{
            top: `${TOP_START + VERTICAL_GAP}%`,
            left: `${LEFT_START + 2 * HORIZONTAL_GAP}%`,
          }}
        >
          <Helmet year="" first="blank" />
        </div>

        {/* Third row - 2028 */}
        <div
          className="absolute"
          style={{
            top: `${TOP_START + 2 * VERTICAL_GAP}%`,
            left: `${LEFT_START}%`,
          }}
        >
          <Helmet year="" first="blank" />
        </div>

        {/* Third row - 2029 */}
        <div
          className="absolute"
          style={{
            top: `${TOP_START + 2 * VERTICAL_GAP}%`,
            left: `${LEFT_START + HORIZONTAL_GAP}%`,
          }}
        >
          <Helmet year="" first="blank" />
        </div>

        {/* Third row - 2030 */}
        <div
          className="absolute"
          style={{
            top: `${TOP_START + 2 * VERTICAL_GAP}%`,
            left: `${LEFT_START + 2 * HORIZONTAL_GAP}%`,
          }}
        >
          <Helmet year="" first="blank" />
        </div>
      </div>
    </div>
  );
}
