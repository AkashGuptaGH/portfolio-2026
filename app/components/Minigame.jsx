"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, RefreshCw, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const GRID_SIZE = 15;
const INITIAL_SNAKE = [{ x: 7, y: 7 }];
const INITIAL_DIRECTION = { x: 0, y: -1 }; // Moving up
const GAME_SPEED = 140; // ms per tick

export default function Minigame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 3, y: 3 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const containerRef = useRef(null);

  // Generate random food not on snake
  const generateFood = useCallback((currentSnake) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
  };

  const handleGameOver = useCallback(() => {
    setIsPlaying(false);
    setGameOver(true);
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  // Main game loop
  useEffect(() => {
    if (!isPlaying) return;

    const moveSnake = () => {
      setSnake((prev) => {
        const head = { ...prev[0] };
        head.x += direction.x;
        head.y += direction.y;

        // Wall collision
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          handleGameOver();
          return prev;
        }

        // Self collision
        if (prev.some((segment) => segment.x === head.x && segment.y === head.y)) {
          handleGameOver();
          return prev;
        }

        const newSnake = [head, ...prev];

        // Food collision
        if (head.x === food.x && head.y === food.y) {
          setScore((s) => s + 1);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail if no food eaten
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(intervalId);
  }, [isPlaying, direction, food, handleGameOver, generateFood]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault(); // Prevent page scroll
      }
      
      if (!isPlaying) return;

      setDirection((prev) => {
        switch (e.key) {
          case "ArrowUp":    return prev.y !== 1 ? { x: 0, y: -1 } : prev;
          case "ArrowDown":  return prev.y !== -1 ? { x: 0, y: 1 } : prev;
          case "ArrowLeft":  return prev.x !== 1 ? { x: -1, y: 0 } : prev;
          case "ArrowRight": return prev.x !== -1 ? { x: 1, y: 0 } : prev;
          default: return prev;
        }
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying]);

  // Mobile D-Pad controls
  const handleDir = (newDir) => {
      if (!isPlaying) return;
      setDirection((prev) => {
        if (newDir.x !== 0 && prev.x !== 0) return prev; // prevent 180 reverse horizontal
        if (newDir.y !== 0 && prev.y !== 0) return prev; // prevent 180 reverse vertical
        return newDir;
      });
  };

  return (
    <div className="w-full flex justify-center mt-2 group">
      <div 
        ref={containerRef}
        className="relative w-full aspect-square max-w-[320px] bg-[#0A0A0F] rounded-2xl border border-white/[0.08] overflow-hidden shadow-2xl shadow-indigo-500/10 focus:outline-none"
        tabIndex="0"
      >
        {/* Game Area */}
        <div 
          className="absolute inset-0 grid p-1 gap-px"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some(segment => segment.x === x && segment.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`rounded-[1px] ${
                  isHead ? "bg-indigo-400" :
                  isSnake ? "bg-indigo-500/60" :
                  isFood ? "bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]" :
                  "bg-white/[0.015]"
                }`}
              />
            );
          })}
        </div>

        {/* Score Header */}
        <div className="absolute top-2 left-0 right-0 flex justify-between px-3 pointer-events-none">
           <span className="text-[10px] font-mono text-slate-500">SCORE: {score}</span>
           <span className="text-[10px] font-mono text-indigo-400 flex items-center gap-1">
             <Trophy size={10} /> {highScore}
           </span>
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {(!isPlaying) && (
            <motion.div 
              initial={{ bg: "transparent", backdropFilter: "blur(0px)" }}
              animate={{ bg: "rgba(5, 5, 8, 0.7)", backdropFilter: "blur(4px)" }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
            >
              {gameOver ? (
                <>
                  <p className="text-red-400 font-bold mb-1 text-sm">GAME OVER</p>
                  <p className="text-slate-400 text-xs mb-4">Score: {score}</p>
                </>
              ) : (
                <>
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-3">
                    <Trophy className="w-5 h-5 text-indigo-400" />
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-1">Snake Minigame</h4>
                  <p className="text-slate-400 text-xs mb-4 leading-relaxed">Play a quick game while you're here. Use arrow keys to move.</p>
                </>
              )}
              
              <button 
                onClick={startGame}
                className="glow-hover px-5 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold flex items-center gap-2 hover:bg-indigo-500 transition-colors"
              >
                {gameOver ? <RefreshCw size={14} /> : "Play Now"}
                {gameOver ? "Play Again" : ""}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile D-Pad (Visible only on very small screens or touch) */}
        {isPlaying && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 md:hidden flex flex-col items-center gap-1 opacity-40 hover:opacity-100 transition-opacity">
            <button onClick={() => handleDir({x:0, y:-1})} className="p-2 bg-white/10 rounded-lg active:bg-white/20"><ChevronUp size={20} className="text-white"/></button>
            <div className="flex gap-1">
              <button onClick={() => handleDir({x:-1, y:0})} className="p-2 bg-white/10 rounded-lg active:bg-white/20"><ChevronLeft size={20} className="text-white"/></button>
              <button onClick={() => handleDir({x:0, y:1})} className="p-2 bg-white/10 rounded-lg active:bg-white/20"><ChevronDown size={20} className="text-white"/></button>
              <button onClick={() => handleDir({x:1, y:0})} className="p-2 bg-white/10 rounded-lg active:bg-white/20"><ChevronRight size={20} className="text-white"/></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
