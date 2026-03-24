import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-500 flex flex-col items-center justify-center p-4 relative overflow-hidden font-pixel selection:bg-magenta-500/50">
      {/* Visual Artifacts */}
      <div className="scanline" />
      <div className="noise-overlay" />
      
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ffff33_1px,transparent_1px),linear-gradient(to_bottom,#00ffff33_1px,transparent_1px)] bg-[size:20px_20px]" />
      </div>

      <header className="mb-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0, 1] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 5 }}
          className="text-magenta-500 text-xs uppercase tracking-[0.5em] mb-2"
        >
          [ SYSTEM_LINK_ESTABLISHED ]
        </motion.div>
        <motion.h1 
          className="text-5xl md:text-7xl font-bold uppercase tracking-tighter glitch-text"
        >
          NEON_RECURSION
        </motion.h1>
        <p className="text-cyan-600 mt-2 text-lg uppercase tracking-widest opacity-70">
          DATA_STREAM // AUDIO_SYNC // V_0.4.2
        </p>
      </header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Left: Audio Module */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="border-2 border-cyan-500/50 bg-black/80 p-4 shadow-[0_0_15px_rgba(0,255,255,0.2)]"
          >
            <h2 className="text-magenta-500 text-sm uppercase tracking-widest mb-4 border-b border-magenta-500/30 pb-2">
              SIGNAL_PROCESSOR
            </h2>
            <MusicPlayer />
          </motion.div>

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="border border-cyan-500/30 bg-black/60 p-4"
          >
            <h3 className="text-cyan-400 text-xs uppercase tracking-widest mb-2">OPERATIONAL_LOGS</h3>
            <div className="space-y-1 text-cyan-700 text-xs uppercase">
              <p>{">"} INITIALIZING_SNAKE_PROTOCOL...</p>
              <p>{">"} LOADING_AUDIO_BUFFERS...</p>
              <p>{">"} SCANNING_USER_INPUT_VECTORS...</p>
              <p className="animate-pulse">{">"} WAITING_FOR_COMMAND...</p>
            </div>
          </motion.div>
        </div>

        {/* Center: Arcade Module */}
        <div className="lg:col-span-8 flex justify-center">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative border-4 border-magenta-500/50 p-2 bg-black shadow-[0_0_30px_rgba(255,0,255,0.1)]"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-magenta-500/50 animate-scanline" />
            <SnakeGame />
          </motion.div>
        </div>
      </main>

      <footer className="mt-12 py-4 border-t border-cyan-500/20 w-full max-w-6xl flex justify-between items-center text-cyan-800 text-xs uppercase tracking-widest relative z-10">
        <div>TERMINAL_ID: {Math.random().toString(36).substring(7).toUpperCase()}</div>
        <div className="flex gap-4">
          <span className="hover:text-magenta-500 cursor-crosshair">ENCRYPT</span>
          <span className="hover:text-magenta-500 cursor-crosshair">BYPASS</span>
        </div>
      </footer>
    </div>
  );
}
