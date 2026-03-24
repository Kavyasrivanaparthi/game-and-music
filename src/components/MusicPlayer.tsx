import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "AI Synth-Wave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "cyan"
  },
  {
    id: 2,
    title: "Cyber Drift",
    artist: "AI Lo-Fi",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "magenta"
  },
  {
    id: 3,
    title: "Midnight Grid",
    artist: "AI Deep Tech",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "lime"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(currentProgress || 0);
    }
  };

  const handleEnded = () => {
    skipForward();
  };

  return (
    <div className="w-full bg-black border border-cyan-500/30 p-4">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex items-center gap-4 mb-4">
        <motion.div 
          key={currentTrack.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`w-16 h-16 border-2 flex items-center justify-center relative overflow-hidden`}
          style={{ 
            borderColor: currentTrack.color === 'cyan' ? '#00ffff' : currentTrack.color === 'magenta' ? '#ff00ff' : '#00ff00'
          }}
        >
          <Music className="w-8 h-8 text-white/80" />
          
          {isPlaying && (
            <div className="absolute bottom-1 left-0 right-0 flex justify-center gap-0.5">
              {[1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  animate={{ height: [2, 8, 2] }}
                  transition={{ repeat: Infinity, duration: 0.3, delay: i * 0.1 }}
                  className="w-1 bg-white/40"
                />
              ))}
            </div>
          )}
        </motion.div>

        <div className="flex-1 overflow-hidden">
          <motion.h3 
            key={`title-${currentTrack.id}`}
            className="text-white font-bold text-lg truncate tracking-tight uppercase"
          >
            {currentTrack.title}
          </motion.h3>
          <motion.p 
            key={`artist-${currentTrack.id}`}
            className="text-cyan-700 text-xs font-pixel uppercase tracking-widest"
          >
            {currentTrack.artist}
          </motion.p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative w-full h-2 bg-cyan-900 mb-6 cursor-pointer">
        <motion.div 
          className={`absolute top-0 left-0 h-full shadow-[0_0_10px_rgba(0,255,255,0.5)]`}
          style={{ 
            width: `${progress}%`,
            backgroundColor: currentTrack.color === 'cyan' ? '#00ffff' : currentTrack.color === 'magenta' ? '#ff00ff' : '#00ff00'
          }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button 
          onClick={skipBack}
          className="p-2 text-cyan-500 hover:text-magenta-500 transition-all border border-cyan-500/20 hover:border-magenta-500/50"
        >
          <SkipBack className="w-5 h-5" />
        </button>

        <button 
          onClick={togglePlay}
          className="px-6 py-2 border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-black transition-all uppercase tracking-tighter font-bold"
        >
          {isPlaying ? 'HALT' : 'EXEC'}
        </button>

        <button 
          onClick={skipForward}
          className="p-2 text-cyan-500 hover:text-magenta-500 transition-all border border-cyan-500/20 hover:border-magenta-500/50"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between text-[10px] text-cyan-900 uppercase tracking-widest">
        <span>VOL_LVL: 85%</span>
        <span>BITRATE: 128KBPS</span>
      </div>
    </div>
  );
}
