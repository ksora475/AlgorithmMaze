import { motion } from "framer-motion";
import "../styles/MazeSkeleton.css";

// Generates a deterministic-looking fake maze grid
// true = wall (dark), false = path (light) — fixed pattern so it doesn't flicker
function buildFakeGrid(cols, rows) {
  // Simple pattern: walls on even-row/even-col creates a maze-like grid feel
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      if (r === 0 || c === 0 || r === rows - 1 || c === cols - 1) return false;
      return (r % 2 === 0 && c % 2 === 0) || (r % 3 === 1 && c % 2 === 1);
    }),
  );
}

const COLS = 14;
const ROWS = 14;
const CELL_SIZE = 32; // px — fixed size for the skeleton

const fakeGrid = buildFakeGrid(COLS, ROWS);

function MazeSkeleton() {
  return (
    <div className="skeleton-wrapper">
      {/* Corner accents matching the real maze frame */}
      <div className="skeleton-frame">
        <div className="corner corner-tl" />
        <div className="corner corner-tr" />
        <div className="corner corner-bl" />
        <div className="corner corner-br" />

        <div className="skeleton-rows">
          {fakeGrid.map((row, rowIndex) => (
            <div key={rowIndex} className="skeleton-row">
              {row.map((isWall, colIndex) => {
                const isStart = rowIndex === 0 && colIndex === 0;
                const isEnd =
                  rowIndex === ROWS - 1 && colIndex === COLS - 1;

                // Stagger delay so the shimmer ripples across the grid
                const delay = (rowIndex + colIndex) * 0.04;

                return (
                  <motion.div
                    key={colIndex}
                    className={[
                      "skeleton-cell",
                      isWall ? "skeleton-wall" : "skeleton-path",
                      isStart ? "skeleton-start" : "",
                      isEnd ? "skeleton-end" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={{
                      width: CELL_SIZE,
                      height: CELL_SIZE,
                      animationDelay: `${delay}s`,
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Status label */}
      <motion.p
        className="skeleton-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        Generating maze…
      </motion.p>
    </div>
  );
}

export default MazeSkeleton;
