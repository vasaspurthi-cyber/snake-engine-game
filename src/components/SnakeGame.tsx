import { useEffect, useRef, useState } from 'react';

type Point = { x: number; y: number };

const GRID_SIZE = 20;
const TILE_COUNT = 20;

export default function SnakeGame({ onScoreChange }: { onScoreChange: (score: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  // Use refs for game state to avoid dependency issues in animation frame
  const snakeRef = useRef<Point[]>([{ x: 10, y: 10 }]);
  const velocityRef = useRef<Point>({ x: 0, y: 0 });
  const foodRef = useRef<Point>({ x: 15, y: 15 });
  const lastRenderTimeRef = useRef(0);
  const gameOverRef = useRef(false);

  const SNAKE_SPEED = 8; // Moves per second

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      const vel = velocityRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (vel.y !== 1) velocityRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (vel.y !== -1) velocityRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (vel.x !== 1) velocityRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (vel.x !== -1) velocityRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const resetGame = () => {
    snakeRef.current = [{ x: 10, y: 10 }];
    velocityRef.current = { x: 0, y: 0 };
    foodRef.current = { x: Math.floor(Math.random() * TILE_COUNT), y: Math.floor(Math.random() * TILE_COUNT) };
    gameOverRef.current = false;
    setGameOver(false);
    setScore(0);
    onScoreChange(0);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gameLoop = (currentTime: number) => {
      if (gameOverRef.current) {
        return;
      }
      
      window.requestAnimationFrame(gameLoop);

      const secondsSinceLastRender = (currentTime - lastRenderTimeRef.current) / 1000;
      if (secondsSinceLastRender < 1 / SNAKE_SPEED) return;

      lastRenderTimeRef.current = currentTime;

      update();
      draw(ctx);
    };

    window.requestAnimationFrame(gameLoop);

    return () => {
      gameOverRef.current = true;
    };
  }, []);

  const update = () => {
    const vel = velocityRef.current;
    if (vel.x === 0 && vel.y === 0) return; // Not started yet

    const snake = [...snakeRef.current];
    const head = { x: snake[0].x + vel.x, y: snake[0].y + vel.y };

    // Wall collision
    if (head.x < 0 || head.x >= TILE_COUNT || head.y < 0 || head.y >= TILE_COUNT) {
      gameOverRef.current = true;
      setGameOver(true);
      return;
    }

    // Self collision
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
      gameOverRef.current = true;
      setGameOver(true);
      return;
    }

    snake.unshift(head);

    // Food collision
    if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
      foodRef.current = {
        x: Math.floor(Math.random() * TILE_COUNT),
        y: Math.floor(Math.random() * TILE_COUNT),
      };
      const newScore = score + 10;
      setScore(newScore);
      onScoreChange(newScore);
    } else {
      snake.pop(); // Remove tail if no food eaten
    }

    snakeRef.current = snake;
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    // Clear canvas
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);

    // Draw Grid (optional, adds to aesthetic)
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i < TILE_COUNT; i++) {
      ctx.beginPath();
      ctx.moveTo(i * GRID_SIZE, 0);
      ctx.lineTo(i * GRID_SIZE, canvasRef.current!.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * GRID_SIZE);
      ctx.lineTo(canvasRef.current!.width, i * GRID_SIZE);
      ctx.stroke();
    }

    // Draw food (Magenta Neon)
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff00ff';
    ctx.fillStyle = '#ff00ff';
    ctx.beginPath();
    ctx.arc(
      foodRef.current.x * GRID_SIZE + GRID_SIZE / 2,
      foodRef.current.y * GRID_SIZE + GRID_SIZE / 2,
      GRID_SIZE / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw snake (Cyan/Green Neon)
    snakeRef.current.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.shadowBlur = isHead ? 10 : 8;
      ctx.shadowColor = isHead ? '#00f3ff' : '#39ff14';
      
      ctx.fillStyle = isHead ? '#00f3ff' : '#39ff14';
      
      // Make it slightly inset so we can see segments
      ctx.fillRect(
        segment.x * GRID_SIZE + 1,
        segment.y * GRID_SIZE + 1,
        GRID_SIZE - 2,
        GRID_SIZE - 2
      );
    });
    ctx.shadowBlur = 0;
  };

  return (
    <div className="relative group w-full flex items-center justify-center">
      <div className="relative flex flex-col items-center">
        
        {/* Game instructions or Game Over overlay */}
        <div className="flex justify-between w-full mb-4 items-center gap-4">
             <div className="text-xs uppercase font-bold tracking-widest text-cyan-400 opacity-70">
                {gameOver ? 'Terminated' : velocityRef.current.x === 0 && velocityRef.current.y === 0 ? 'Awaiting Input' : 'Game Active'}
             </div>
             <div className="flex gap-2">
                <span className="text-[10px] bg-neutral-800 px-2 py-1 rounded text-white/50 font-bold whitespace-nowrap">W A S D</span>
             </div>
        </div>

        <div className="relative border-4 border-[#111] bg-[#0a0a0a] rounded shadow-[0_0_20px_rgba(0,243,255,0.1)]">
          <canvas
            ref={canvasRef}
            width={GRID_SIZE * TILE_COUNT}
            height={GRID_SIZE * TILE_COUNT}
            className="block"
          />
          {gameOver && (
            <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-4 backdrop-blur-sm z-10 text-center text-white/90">
              <h2 className="text-4xl font-black italic tracking-tighter neon-pink mb-2">GAME OVER</h2>
              <p className="font-mono text-cyan-400 mb-6 drop-shadow-[0_0_5px_rgba(0,243,255,0.5)] font-bold">FINAL SCORE: {score}</p>
              <button
                onClick={resetGame}
                className="px-6 py-2 bg-transparent border-neon text-cyan-400 font-bold uppercase tracking-wider hover:bg-cyan-400/10 transition-colors rounded glass"
              >
                Reboot
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
