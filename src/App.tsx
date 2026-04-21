/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="h-screen flex flex-col p-6 gap-6 overflow-hidden">
      {/* Header */}
      <header className="flex justify-between items-end flex-shrink-0 z-10 w-full max-w-7xl mx-auto">
        <div className="title-group">
          <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter leading-none neon-cyan">
            NEON<br />SERPENT
          </h1>
          <p className="text-xs font-mono tracking-[0.3em] opacity-50 mt-2">SNAKE ENGINE V1.0</p>
        </div>
        <div className="score-container text-right">
          <p className="text-[10px] font-bold tracking-widest opacity-50 uppercase">Current Score</p>
          <h2 className="text-6xl md:text-8xl font-black leading-none tracking-tighter neon-pink">
            {score.toString().padStart(6, '0')}
          </h2>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 z-10 min-h-0 w-full max-w-7xl mx-auto">
        
        {/* Left Side */}
        <aside className="hidden md:flex md:col-span-3 flex-col gap-4 overflow-y-auto">
           {/* Visual Stats or Console Output */}
           <div className="glass border-neon p-4 rounded-xl flex-1 flex flex-col h-32 justify-end relative shadow-none">
                <h3 className="text-xs font-bold tracking-widest opacity-40 uppercase mb-4 absolute top-4 left-4">Terminal Output</h3>
                <ul className="font-mono text-[10px] text-cyan-500/60 leading-relax space-y-2 select-none">
                  <li>&gt; INITIALIZING MODULE_01</li>
                  <li>&gt; LOAD NEON_SNAKE.WASM [OK]</li>
                  <li>&gt; BINDING AUDIO_CONTEXT [OK]</li>
                  <li>&gt; AWAITING PLAYER.INPUT</li>
                  <li className="text-fuchsia-500/80 animate-pulse">&gt; SYS_READY</li>
                </ul>
           </div>

           <div className="glass border-neon p-4 rounded-xl h-32 flex flex-col justify-between">
              <h3 className="text-xs font-bold tracking-widest opacity-40 uppercase">Game Stats</h3>
              <div className="flex justify-between">
                <div className="text-center">
                  <p className="text-[10px] opacity-40">MULTIPLIER</p>
                  <p className="text-xl font-bold neon-green">x2.5</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] opacity-40">HIGH SCORE</p>
                  <p className="text-xl font-bold">4,500</p>
                </div>
              </div>
           </div>
        </aside>

        {/* Center: The Game Component */}
        <section className="md:col-span-6 glass border-neon rounded-2xl relative p-4 flex items-center justify-center overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex-shrink-0 w-full h-full flex justify-center items-center"
          >
            <SnakeGame onScoreChange={setScore} />
          </motion.div>
        </section>

        {/* Right: Music Player */}
        <aside className="md:col-span-3 flex flex-col gap-4 overflow-hidden h-[100%] max-h-full">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="w-full flex-shrink-0 rounded-xl p-0 h-full overflow-hidden"
          >
            <MusicPlayer />
          </motion.div>
        </aside>
      </main>
      
      {/* Footer */}
      <footer className="h-16 flex items-center justify-between border-t border-white/10 z-10 shrink-0 w-full max-w-7xl mx-auto px-2">
        <div className="flex items-center gap-12 font-mono text-xs opacity-40">
          <span>AUTO-PILOT: OFF</span>
          <span>DIFFICULTY: ELITE</span>
          <span>FPS: 120</span>
        </div>
        <p className="hidden md:block text-[10px] font-mono text-white/30 uppercase tracking-[0.3em] text-right">
          Built with React &bull; Tailwind CSS &bull; HTML5 Canvas
        </p>
      </footer>
    </div>
  );
}

