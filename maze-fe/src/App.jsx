import "./styles/App.css";
import { useState, useRef, useMemo } from "react";
import Maze from "./components/Maze";
import Logo from "./components/Logo";
import MazeSkeleton from "./components/MazeSkeleton";
import { motion } from "framer-motion";
import ModalWindow from "./components/ModalWindow";
import axios from "axios";
import useWindowDimensions from "./functions/useWindowDimensions";
import Start from "./components/Start";
import getStats from "./functions/stats";
import { useContainerDimensions } from "./functions/useContainerDimensions";

function App() {
  const { width } = useWindowDimensions();
  const divRef = useRef(null);
  const dimensions = useContainerDimensions(divRef);

  const [gameStarted, setGameStarted] = useState(false);
  const [showVisitedCells, setShowVisitedCells] = useState(true);
  const [showBestCells, setShowBestCells] = useState(true);
  const [shortestPath, setShortestPath] = useState();
  const [showStats, setShowStats] = useState(false);
  const [stats, setStats] = useState("");
  const [path, setPath] = useState([[0, 0]]);
  const [openModal, setOpenModal] = useState(false);
  const [mazeStarted, setMazeStarted] = useState(false);
  const [destinationReached, setDestinationReached] = useState(false);
  const [listenToEvents, setListenToEvents] = useState(false);
  const [playerPos, setPlayerPos] = useState([0, 0]);
  const [size, setSize] = useState(14);
  const [difficulty, setDifficulty] = useState(5);
  const [maze, setMaze] = useState();
  const [isLoading, setIsLoading] = useState(false);

  // moveDistance is always recomputed from current width + maze size
  // so it stays correct after any window resize
  const moveDistance = useMemo(() => {
    if (!maze) return 0;
    return (changeMoveDistance(width) * 0.8) / maze.length;
  }, [width, maze]);

  // x/y are derived directly from playerPos × current moveDistance
  // This means they automatically correct themselves on resize
  const x = playerPos[0] * moveDistance;
  const y = playerPos[1] * moveDistance;

  const handleSizeChange = (e) => setSize(Number(e.target.value));
  const handleDifficultyChange = (e) => setDifficulty(Number(e.target.value));

  const handleSubmit = () => {
    const URL = import.meta.env.VITE_API_URL;
    setIsLoading(true);
    axios
      .post(`${URL}/api/maze/generate`, { difficulty, size })
      .then((res) => {
        setShortestPath(res.data.shortestPath);
        setMaze(res.data.maze);
        setStats("");
        setPlayerPos([0, 0]);
        setShowBestCells(true);
        setShowVisitedCells(true);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setIsLoading(false);
      });
  };

  function changeMoveDistance(w) {
    if (w > 1240) return 700;
    else if (1024 < w && w < 1240) return 500;
    else if (480 < w && w < 1024) return 400;
    else if (w < 320) return 300;
    return 500;
  }

  const shareToWhatsApp = () => {
    const userPathLength = path.length;
    const shortestPathLength = shortestPath.length;
    const percentage = (userPathLength / shortestPathLength) * 100;
    const percentageDifference = Math.round(percentage - 100);

    const subMessage =
      userPathLength === shortestPathLength
        ? "I've managed to solve the maze with the shortest path. Could you do it? "
        : `I've managed to solve the maze with the path which is ${percentageDifference}% longer than the shortest. I bet you could do it better! `;

    const message =
      subMessage + "Try it out at https://algorithmmaze.netlify.app/";

    const encodedMessage = encodeURIComponent(message);

    window.open(`https://wa.me/?text=${encodedMessage}`, "_blank");
  };

  return (
    <div className="App">
      {destinationReached && (
        <ModalWindow
          stats={stats}
          setStats={setStats}
          setListenToEvents={setListenToEvents}
          setShowStats={setShowStats}
          setMazeStarted={setMazeStarted}
          setDestinationReached={setDestinationReached}
          setPath={setPath}
          setPlayerPos={setPlayerPos}
          open={openModal}
          setOpenModal={setOpenModal}
          path={path}
          shortestPath={shortestPath}
        />
      )}

      <div className="app-container" ref={divRef}>
        {/* Left panel: Maze, Skeleton, or Logo */}
        {maze ? (
          <Maze
            showBestCells={showBestCells}
            showVisitedCells={showVisitedCells}
            shortestPath={shortestPath}
            showStats={showStats}
            setMazeStarted={setMazeStarted}
            mazeStarted={mazeStarted}
            setStats={setStats}
            destinationReached={destinationReached}
            setOpenModal={setOpenModal}
            setDestinationReached={setDestinationReached}
            path={path}
            setPath={setPath}
            setListenToEvents={setListenToEvents}
            listenToEvents={listenToEvents}
            playerPos={playerPos}
            setPlayerPos={setPlayerPos}
            moveDistance={moveDistance}
            maze={maze}
            x={x}
            y={y}
          />
        ) : isLoading ? (
          <MazeSkeleton />
        ) : (
          <Logo />
        )}

        {/* Right panel: controls */}
        {gameStarted ? (
          <div className="input-container">
            {/* Config panel — shown before maze starts */}
            {!mazeStarted && (
              <div className={`config-panel ${maze ? "hidden" : ""}`}>
                <p className="panel-tag">Configuration</p>
                <h2 className="panel-heading">Generate Maze</h2>
                <div className="panel-divider" />

                {/* Size slider */}
                <div className="slider-group">
                  <div className="slider-label-row">
                    <label className="slider-label">Maze Size</label>
                    <span className="slider-value">{size}</span>
                  </div>
                  <div className="slider-track-wrapper">
                    <input
                      type="range"
                      min={8}
                      max={20}
                      step={1}
                      value={size}
                      onChange={handleSizeChange}
                      className="minimal-slider"
                      style={{ "--pct": `${((size - 8) / (20 - 8)) * 100}%` }}
                    />
                  </div>
                  <div className="slider-ticks">
                    <span>8</span>
                    <span
                      className="info-tip"
                      title="The maze is generated as an n×n square, where n is the size."
                    >
                      ?
                    </span>
                    <span>20</span>
                  </div>
                </div>

                {/* Difficulty slider */}
                <div className="slider-group">
                  <div className="slider-label-row">
                    <label className="slider-label">Difficulty</label>
                    <span className="slider-value">{difficulty}</span>
                  </div>
                  <div className="slider-track-wrapper">
                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={difficulty}
                      onChange={handleDifficultyChange}
                      className="minimal-slider minimal-slider--accent"
                      style={{
                        "--pct": `${((difficulty - 1) / (10 - 1)) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="slider-ticks">
                    <span>Easy</span>
                    <span
                      className="info-tip"
                      title="Higher difficulty = more complex maze."
                    >
                      ?
                    </span>
                    <span>Hard</span>
                  </div>
                </div>
              </div>
            )}

            {/* Action buttons & stats */}
            {maze ? (
              !mazeStarted ? (
                /* Maze generated but not started yet — show regenerate */
                <div className="btn-row">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <button
                      className="minimal-btn minimal-btn--ghost"
                      onClick={handleSubmit}
                    >
                      Regenerate
                    </button>
                  </motion.div>
                </div>
              ) : (
                /* Maze in progress or completed */
                <div className="play-panel">
                  {!showStats ? (
                    <>
                      <p className="panel-tag">In Progress</p>
                      <h2 className="panel-heading">Good Luck</h2>
                      <div className="panel-divider" />
                      <p className="panel-body">
                        Reach the end in as few steps as possible.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="panel-tag">Results</p>
                      <h2 className="panel-heading">Your Stats</h2>
                      <div className="panel-divider" />

                      <div className="stat-row">
                        <span className="stat-label">Your Path</span>
                        <span className="stat-value">{path.length} cells</span>
                      </div>
                      <div className="stat-bar-track">
                        <div
                          className="stat-bar stat-bar--user"
                          style={{ width: `${dimensions.width / 2.5}px` }}
                        />
                      </div>

                      <div className="stat-row" style={{ marginTop: "1.2rem" }}>
                        <span className="stat-label">Best Path</span>
                        <span className="stat-value">
                          {shortestPath?.length} cells
                        </span>
                      </div>
                      <div className="stat-bar-track">
                        <div
                          className="stat-bar stat-bar--best"
                          style={{
                            width: `${(dimensions.width / 2.5) * (shortestPath?.length / path.length)}px`,
                          }}
                        />
                      </div>

                      <p className="stat-extra">
                        {getStats(path.length, shortestPath?.length)}
                      </p>

                      {/* Path toggles */}
                      <div className="toggle-group">
                        <label className="toggle-label">
                          <span>Best Path</span>
                          <div
                            className={`minimal-toggle ${showBestCells ? "on" : ""} ${!showVisitedCells ? "disabled" : ""}`}
                            onClick={() => {
                              if (showVisitedCells) setShowBestCells((v) => !v);
                            }}
                          >
                            <div className="toggle-thumb" />
                          </div>
                        </label>
                        <label className="toggle-label">
                          <span>Your Path</span>
                          <div
                            className={`minimal-toggle ${showVisitedCells ? "on" : ""} ${!showBestCells ? "disabled" : ""}`}
                            onClick={() => {
                              if (showBestCells) setShowVisitedCells((v) => !v);
                            }}
                          >
                            <div className="toggle-thumb" />
                          </div>
                        </label>
                      </div>
                    </>
                  )}

                  {/* Action buttons */}
                  <div className="btn-row btn-row--play">
                    {showStats && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <button
                          className="minimal-btn minimal-btn--ghost"
                          onClick={() => {
                            setStats("");
                            setPlayerPos([0, 0]);
                            setPath([[0, 0]]);
                            setListenToEvents(false);
                            setDestinationReached(false);
                            setShowStats(false);
                            setMaze();
                            setMazeStarted(false);
                            setGameStarted(false);
                            setShowBestCells(true);
                            setShowVisitedCells(true);
                          }}
                        >
                          Home
                        </button>
                      </motion.div>
                    )}

                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <button
                        className="minimal-btn minimal-btn--ghost"
                        onClick={() => {
                          setStats("");
                          setPlayerPos([0, 0]);
                          setPath([[0, 0]]);
                          setListenToEvents(false);
                          setDestinationReached(false);
                          setShowStats(false);
                          setMaze();
                          setMazeStarted(false);
                          setShowBestCells(true);
                          setShowVisitedCells(true);
                        }}
                      >
                        Try Another
                      </button>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {!showStats ? (
                        <button
                          className="minimal-btn"
                          onClick={() => {
                            setStats("");
                            setPlayerPos([0, 0]);
                            setPath([[0, 0]]);
                            setListenToEvents(true);
                            setDestinationReached(false);
                            setShowStats(false);
                            setShowBestCells(true);
                            setShowVisitedCells(true);
                          }}
                        >
                          Reset
                        </button>
                      ) : (
                        <button
                          className="minimal-btn"
                          onClick={shareToWhatsApp}
                        >
                          Share
                        </button>
                      )}
                    </motion.div>
                  </div>
                </div>
              )
            ) : (
              /* No maze yet — generate / home buttons */
              <div className="btn-row">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <button
                    className="minimal-btn minimal-btn--ghost"
                    onClick={() => setGameStarted((v) => !v)}
                  >
                    Home
                  </button>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <button
                    className="minimal-btn"
                    onClick={handleSubmit}
                    disabled={isLoading}
                    style={{
                      opacity: isLoading ? 0.5 : 1,
                      cursor: isLoading ? "not-allowed" : "pointer",
                    }}
                  >
                    {isLoading ? "Generating…" : "Generate"}
                  </button>
                </motion.div>
              </div>
            )}
          </div>
        ) : (
          <Start setGameStarted={setGameStarted} />
        )}
      </div>
    </div>
  );
}

export default App;
