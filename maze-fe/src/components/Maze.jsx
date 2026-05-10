import "../styles/Maze.css";
import { motion } from "framer-motion";
import characterImage from "../assets/Character.png";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import useWindowDimensions from "../functions/useWindowDimensions";

function Maze({
  showVisitedCells,
  showBestCells,
  shortestPath,
  showStats,
  setMazeStarted,
  mazeStarted,
  setStats,
  setOpenModal,
  destinationReached,
  setDestinationReached,
  path,
  setPath,
  setListenToEvents,
  listenToEvents,
  setPlayerPos,
  playerPos,
  moveDistance,
  maze,
  x,
  y,
}) {
  const showStatsRef = useRef(showStats);

  function containsSubArray(mainArray, subArray) {
    return mainArray.some(
      (item) => JSON.stringify(item) === JSON.stringify(subArray),
    );
  }

  function cellStyleCheck(
    cell,
    row,
    userPath,
    bestPath,
    showVisited,
    showBest,
  ) {
    if (
      containsSubArray(userPath, [cell, row]) &&
      containsSubArray(bestPath, [row, cell])
    ) {
      return showVisited && showBest
        ? "visited-best-cell"
        : showVisited
          ? "visited-cell"
          : "best-cell";
    } else if (
      containsSubArray(userPath, [cell, row]) &&
      !containsSubArray(bestPath, [row, cell])
    ) {
      return showVisited ? "visited-cell" : "";
    } else if (
      !containsSubArray(userPath, [cell, row]) &&
      containsSubArray(bestPath, [row, cell])
    ) {
      return showBest ? "best-cell" : "";
    } else {
      return "";
    }
  }

  const { height, width } = useWindowDimensions();

  useEffect(() => {
    showStatsRef.current = showStats;
  }, [showStats]);

  const mazeRef = useRef(maze);
  useEffect(() => {
    mazeRef.current = maze;
  }, [maze]);

  const pathRef = useRef(path);
  useEffect(() => {
    pathRef.current = path;
  }, [path]);


  useEffect(() => {
    if (listenToEvents) {
      window.addEventListener("keydown", handleKeyPress);
    }
    return () => {
      if (listenToEvents) {
        window.removeEventListener("keydown", handleKeyPress);
      }
    };
    // eslint-disable-next-line
  }, [listenToEvents]);

  const animationFrame = useRef(null);
  const lastKeyPressTime = useRef(0);
  const [isMoving, setIsMoving] = useState(false);
  const playerPosRef = useRef(playerPos);

  useEffect(() => {
    playerPosRef.current = playerPos;
    if (
      playerPosRef.current[0] === mazeRef.current.length - 1 &&
      playerPosRef.current[1] === mazeRef.current.length - 1
    ) {
      setDestinationReached((destinationReached) => !destinationReached);
      setListenToEvents((listenToEvents) => !listenToEvents);
      setOpenModal(true);
      const URL = import.meta.env.VITE_API_URL;
      axios
        .post(`${URL}/api/maze/stats`, {
          visitedCells: pathRef.current,
        })
        .then((res) => {
          setStats(res.data);
        })
        .catch((err) => console.log(err));
    }
    // eslint-disable-next-line
  }, [playerPos]);

  const moveDelay = 25;

  const handleKeyPress = (event) => {
    const currentTime = Date.now();
    if (currentTime - lastKeyPressTime.current < moveDelay) return;
    lastKeyPressTime.current = currentTime;
    setIsMoving(true);

    switch (event.code) {
      case "KeyW":
      case "ArrowUp":
        event.preventDefault();
        if (
          playerPosRef.current[1] === 0 ||
          mazeRef.current[playerPosRef.current[1] - 1][playerPosRef.current[0]]
        )
          break;
        setPlayerPos((playerPos) => [playerPos[0], playerPos[1] - 1]);
        setPath((path) => [
          ...path,
          [playerPosRef.current[0], playerPosRef.current[1] - 1],
        ]);
        break;
      case "KeyS":
      case "ArrowDown":
        event.preventDefault();
        if (
          playerPosRef.current[1] === mazeRef.current.length - 1 ||
          mazeRef.current[playerPosRef.current[1] + 1][playerPosRef.current[0]]
        )
          break;
        setPlayerPos((playerPos) => [playerPos[0], playerPos[1] + 1]);
        setPath((path) => [
          ...path,
          [playerPosRef.current[0], playerPosRef.current[1] + 1],
        ]);
        break;
      case "KeyA":
      case "ArrowLeft":
        if (
          playerPosRef.current[0] === 0 ||
          mazeRef.current[playerPosRef.current[1]][playerPosRef.current[0] - 1]
        )
          break;
        setPlayerPos((playerPos) => [playerPos[0] - 1, playerPos[1]]);
        setPath((path) => [
          ...path,
          [playerPosRef.current[0] - 1, playerPosRef.current[1]],
        ]);
        break;
      case "KeyD":
      case "ArrowRight":
        if (
          playerPosRef.current[0] === mazeRef.current.length - 1 ||
          mazeRef.current[playerPosRef.current[1]][playerPosRef.current[0] + 1]
        )
          break;
        setPlayerPos((playerPos) => [playerPos[0] + 1, playerPos[1]]);
        setPath((path) => [
          ...path,
          [playerPosRef.current[0] + 1, playerPosRef.current[1]],
        ]);
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (isMoving) {
      cancelAnimationFrame(animationFrame.current);
      const animate = () => {
        animationFrame.current = requestAnimationFrame(animate);
      };
      animate();
    }
  }, [isMoving]);

  const changeMazeSize = (width) => {
    if (width > 1240) return "700";
    else if (1024 < width && width < 1240) return "500";
    else if (480 < width && width < 1024) return "400";
    else if (width < 320) return "300";
    return "500";
  };

  return (
    <div className="maze-container">
      {/* Faint scanlines atmosphere */}
      <div className="scanlines-overlay" />

      {/* Start button overlay */}
      <div className={`start-overlay ${mazeStarted ? "hidden" : ""}`}>
        <motion.button
          className="maze-start-btn"
          onClick={() => {
            setListenToEvents((v) => !v);
            setMazeStarted((v) => !v);
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          Start
        </motion.button>
      </div>

      {/* Maze grid */}
      <div className="maze-frame">
        {/* Corner accent marks */}
        <div className="corner corner-tl" />
        <div className="corner corner-tr" />
        <div className="corner corner-bl" />
        <div className="corner corner-br" />

        <div className="rows">
          {maze.map((row, rowIndex) => (
            <div key={rowIndex} className="row">
              {row.map((cell, cellIndex) => {
                const cellSize = `${(changeMazeSize(width) * 0.8) / maze.length}px`;
                const isStart = rowIndex === 0 && cellIndex === 0;
                const isEnd =
                  rowIndex === maze.length - 1 && cellIndex === maze.length - 1;
                const isTopRight =
                  rowIndex === 0 && cellIndex === maze.length - 1;
                const isBottomLeft =
                  rowIndex === maze.length - 1 && cellIndex === 0;

                return (
                  <div
                    style={{ width: cellSize, height: cellSize }}
                    key={cellIndex}
                    className={[
                      "cell",
                      cell === true ? "wall" : "path",
                      !mazeStarted ? "blur" : "",
                      isStart ? "start rounded-top-left" : "",
                      isEnd ? "end rounded-bottom-right" : "",
                      isTopRight ? "rounded-top-right" : "",
                      isBottomLeft ? "rounded-bottom-left" : "",
                      showStats
                        ? cellStyleCheck(
                            cellIndex,
                            rowIndex,
                            path,
                            shortestPath,
                            showVisitedCells,
                            showBestCells,
                          )
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {isStart && (
                      <motion.img
                        style={{
                          width: `${(changeMazeSize(width) * 0.65) / maze.length}px`,
                          height: `${(changeMazeSize(width) * 0.65) / maze.length}px`,
                        }}
                        className="img-character"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1, x: x, y: y }}
                        transition={{ type: "tween" }}
                        src={characterImage}
                        alt="character"
                      />
                    )}
                    {isEnd && <div className="end-marker">▣</div>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Controls hint */}
      {mazeStarted && (
        <motion.div
          className="controls-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          WASD · Arrow Keys
        </motion.div>
      )}
    </div>
  );
}

export default Maze;
