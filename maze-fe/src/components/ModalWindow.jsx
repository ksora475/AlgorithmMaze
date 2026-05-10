import { motion, AnimatePresence } from "framer-motion";
import getStats from "../functions/stats";
import "../styles/ModalWindow.css";

function ModalWindow({
  stats,
  setStats,
  setListenToEvents,
  setShowStats,
  setPlayerPos,
  setPath,
  setMazeStarted,
  setDestinationReached,
  open,
  setOpenModal,
  path,
  shortestPath,
}) {
  // Resetting playerPos to [0,0] is enough — x/y are derived from it in App
  const handleClick = () => {
    setPlayerPos([0, 0]);
    setPath([[0, 0]]);
    setDestinationReached(false);
    setMazeStarted(false);
    setShowStats(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="modal-box"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="modal-header">
              <p className="modal-eyebrow">Maze Complete</p>
              <h2 className="modal-title">Destination Reached</h2>
              <div className="modal-rule" />
            </div>

            {stats && (
              <div className="modal-stats">
                <p className="stats-content">{getStats(path.length, shortestPath?.length)}</p>
              </div>
            )}

            <div className="modal-actions">
              <button
                className="modal-btn modal-btn--ghost"
                onClick={handleClick}
              >
                New Maze
              </button>
              <button
                className="modal-btn modal-btn--ghost"
                onClick={() => {
                  setOpenModal(false);
                  setStats("");
                  setPlayerPos([0, 0]);
                  setPath([[0, 0]]);
                  setListenToEvents(true);
                  setDestinationReached(false);
                  setShowStats(false);
                }}
              >
                Retry
              </button>
              <button
                className="modal-btn modal-btn--primary"
                onClick={() => {
                  setOpenModal(false);
                  setShowStats((v) => !v);
                }}
              >
                View Stats
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ModalWindow;
