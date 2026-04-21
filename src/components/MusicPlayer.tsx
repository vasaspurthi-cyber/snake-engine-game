import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

// Using SoundHelix free demo songs as dummy AI Generated Music
const PLAYLIST = [
  {
    id: 1,
    title: 'Neon Drift - Model A',
    artist: 'AI.Gen',
    duration: '6:12', // arbitrary visual
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 2,
    title: 'Cyber Rain - Model X',
    artist: 'AI.Gen',
    duration: '7:05',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 3,
    title: 'Synth Protocol - Model V',
    artist: 'AI.Gen',
    duration: '5:44',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(currentTrack.src);
    } else {
      audioRef.current.src = currentTrack.src;
    }

    const audio = audioRef.current;
    audio.volume = 0.5;

    const handleTimeUpdate = () => {
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };

    const handleEnded = () => {
      handleNext();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    if (isPlaying) {
      audio.play().catch(e => console.warn('Autoplay prevented:', e));
    }

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.warn('Play prevented:', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const newTime = (Number(e.target.value) / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(Number(e.target.value));
    }
  };

  return (
    <div className="relative group w-full h-full">      
      <div className="relative glass border-neon rounded-xl p-4 flex flex-col h-full">
        {/* Decorative Header */}
        <div className="flex items-center gap-3 mb-4">
          <div>
            <h3 className="text-xs font-bold tracking-widest opacity-40 uppercase">AI.FM PLAYER</h3>
          </div>
        </div>

        {/* Current Track Info */}
        <div className="flex flex-col justify-center mb-6 pt-2 text-center h-24 glass border-neon rounded-xl mt-auto">
          <h2 className="text-lg font-black italic tracking-tighter neon-cyan uppercase leading-none mb-1">{currentTrack.title}</h2>
          <p className="text-[10px] opacity-60 font-mono">{currentTrack.artist}</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-4 group/slider cursor-pointer pt-2">
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={isNaN(progress) ? 0 : progress} 
            onChange={handleSeek}
            className="w-full h-1 bg-white/10 rounded-full appearance-none flex cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-0 [&::-webkit-slider-thumb]:h-0"
            style={{ 
              background: `linear-gradient(to right, #00f3ff 0%, #00f3ff ${progress}%, rgba(255,255,255,0.1) ${progress}%, rgba(255,255,255,0.1) 100%)` 
            }}
          />
        </div>

        {/* Playlist */}
        <div className="glass border-neon rounded-xl flex-1 mt-2">
          <h3 className="text-[10px] font-bold tracking-widest opacity-40 uppercase mb-2 p-3 pb-0">Playlist // AI Generated</h3>
          <div className="p-3 space-y-2">
          {PLAYLIST.map((track, idx) => (
            <button
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`w-full group p-2 border-l-2 text-left transition-colors flex flex-col justify-center ${currentTrackIndex === idx ? 'border-neon bg-white/5' : 'border-transparent hover:border-pink-500'}`}
            >
              <div className="flex justify-between items-center w-full">
                <div className="flex flex-col">
                  <p className="text-[10px] opacity-40 font-mono">{(idx + 1).toString().padStart(2, '0')}</p>
                  <p className={`font-bold text-sm ${currentTrackIndex === idx ? 'neon-cyan' : ''}`}>{track.title}</p>
                </div>
                {currentTrackIndex === idx && isPlaying ? (
                 <div className="flex gap-1 items-end h-3">
                    <div className="w-1 bg-cyan-400 h-full animate-[bounce_1s_infinite]"></div>
                    <div className="w-1 bg-cyan-400 h-2/3 animate-[bounce_1.2s_infinite]"></div>
                    <div className="w-1 bg-cyan-400 h-full animate-[bounce_0.8s_infinite]"></div>
                 </div>
                ) : null}
              </div>
            </button>
          ))}
          </div>
        </div>

        {/* Controls - Moved to App.tsx footer or kept minimal here? The prompt has footer controls. Let's keep a minimal inline control here in case footer is tricky to pipe to. Actually, we'll keep it here at the bottom. */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
          <button onClick={handlePrev} className="text-xl hover:text-cyan-400 transition-colors">
             <SkipBack size={20} />
          </button>
          
          <button 
            onClick={handlePlayPause} 
            className="w-10 h-10 rounded-full border border-cyan-400 flex items-center justify-center neon-cyan hover:bg-cyan-400/10 transition-colors"
          >
            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
          </button>
          
          <button onClick={handleNext} className="text-xl hover:text-cyan-400 transition-colors">
            <SkipForward size={20} />
          </button>
        </div>

      </div>
    </div>
  );
}
