"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Game() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [gameState, setGameState] = useState("idle"); // idle | running | paused | over
  const [speed, setSpeed] = useState(3); // seconds per target

  useEffect(() => {
    const stored = localStorage.getItem("bestScore");
    if (stored) setBestScore(parseInt(stored, 10));
  }, []);

  useEffect(() => {
    if (gameState !== "running") return;
    if (timeLeft <= 0) {
      setGameState("over");
      if (score > bestScore) {
        setBestScore(score);
        localStorage.setItem("bestScore", score.toString());
      }
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, gameState, score, bestScore]);

  const spawnTarget = () => {
    const x = 10 + Math.random() * 80;
    const y = 20 + Math.random() * 60;
    setPosition({ x, y });
    setTimeLeft(speed);
  };

  const startGame = () => {
    setScore(0);
    setSpeed(3);
    setGameState("running");
    spawnTarget();
  };

  const handleClick = () => {
    const audio = new Audio("/click.mp3");
    audio.volume = 0.2;
    audio.play();
    const newScore = score + 1;
    setScore(newScore);
    if (newScore % 10 === 0 && speed > 1) {
      setSpeed(speed - 0.3);
    }
    spawnTarget();
  };

  const pauseGame = () => setGameState("paused");
  const resumeGame = () => setGameState("running");
  const restartGame = () => startGame();

  return (
    <div className="relative w-full max-w-md h-[600px] bg-gray-800 rounded-2xl shadow-xl overflow-hidden p-4">
      <div className="flex justify-between text-white font-bold text-lg mb-2">
        <span>Score: {score}</span>
        <span>Best: {bestScore}</span>
        <span>Time: {timeLeft}</span>
      </div>

      <div className="relative w-full h-full bg-gray-700 rounded-xl overflow-hidden">
        {gameState === "idle" && (
          <button
            onClick={startGame}
            className="absolute inset-0 m-auto w-40 h-12 bg-green-500 hover:bg-green-600 rounded-lg text-white font-bold"
          >
            Start Game
          </button>
        )}

        {gameState === "running" && (
          <motion.div
            onClick={handleClick}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute w-16 h-16 bg-pink-500 rounded-full shadow-lg cursor-pointer"
            style={{ left: `${position.x}%`, top: `${position.y}%`, transform: "translate(-50%, -50%)" }}
          />
        )}

        {gameState === "paused" && (
          <div className="absolute inset-0 flex flex-col justify-center items-center bg-black bg-opacity-50 text-white">
            <h2 className="text-xl font-bold mb-4">Paused</h2>
            <button onClick={resumeGame} className="bg-blue-500 px-4 py-2 rounded-lg mb-2">
              Resume
            </button>
            <button onClick={restartGame} className="bg-green-500 px-4 py-2 rounded-lg">
              Restart
            </button>
          </div>
        )}

        {gameState === "over" && (
          <div className="absolute inset-0 flex flex-col justify-center items-center bg-black bg-opacity-50 text-white">
            <h2 className="text-xl font-bold mb-4">Game Over</h2>
            <button onClick={restartGame} className="bg-green-500 px-4 py-2 rounded-lg">
              Restart
            </button>
          </div>
        )}
      </div>

      {gameState === "running" && (
        <button
          onClick={pauseGame}
          className="absolute bottom-4 right-4 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
        >
          Pause
        </button>
      )}
    </div>
  );
}
