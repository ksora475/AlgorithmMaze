import { motion } from "framer-motion";
import "../styles/Start.css";

function Start({ setGameStarted }) {
  const handleClick = () => {
    setGameStarted((gameStarted) => !gameStarted);
  };

  return (
    <div className="start-container">
      <div className="start-bg-grid" />

      <motion.div
        className="start-content"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="start-eyebrow">A Maze Game</div>

        <h1 className="start-title">
          <span className="title-line-1">Algorithm</span>
          <span className="title-line-2">Maze</span>
        </h1>

        <div className="start-rule" />

        <p className="start-description">
          Navigate the grid. Find the path. Escape the maze.
        </p>

        <motion.button
          className="start-btn"
          onClick={handleClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Begin
        </motion.button>
      </motion.div>
    </div>
  );
}

export default Start;
