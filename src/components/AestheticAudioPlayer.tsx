import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Music, Play, Pause, Volume2, VolumeX, Disc, Radio, ChevronRight, ChevronLeft, Heart } from "lucide-react";

interface Track {
  name: string;
  artist: string;
  genre: string;
  url: string;
}

const PREMIUM_TRACKS: Track[] = [
  {
    name: "Warm Autumn Saxophone",
    artist: "Creative Sax & Jazz Quartet",
    genre: "Jazz Saxophone",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  },
  {
    name: "Midnight Lounge Jazz",
    artist: "Aesthetic Coffee Trio",
    genre: "Jazz Saxophone",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    name: "Morning Fog Woodwind",
    artist: "Oregon Woods Quartet",
    genre: "Jazz Saxophone",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"
  },
  {
    name: "Coffee & Wooden Guitar",
    artist: "Folksy Meadows",
    genre: "Musik Folk",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    name: "Forest Whisper Folk",
    artist: "The Acoustic Wanderers",
    genre: "Musik Folk",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3"
  },
  {
    name: "Creative Spark Indie",
    artist: "The Agency Breakbeats",
    genre: "Semangat Agency",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    name: "Infinite Growth Anthem",
    artist: "Sketsa Creative Orchestra",
    genre: "Semangat Agency",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  }
];

export default function AestheticAudioPlayer() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.35); // Gentle default volume
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = PREMIUM_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    // Automatically play if it was already playing when we switch tracks
    if (audioRef.current) {
      audioRef.current.src = track.url;
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch((err) => {
          console.warn("Autoplay was prevented by browser security rules.", err);
          setIsPlaying(false);
        });
      }
    }
  }, [currentTrackIndex]);

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    
    setAudioError(null);
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error("Audio playback error:", err);
          setAudioError("Klik mainkan lagi (Interaksi browser pertama)");
          setIsPlaying(false);
        });
    }
  };

  const handleNextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PREMIUM_TRACKS.length);
  };

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 font-sans">
      <audio
        ref={audioRef}
        src={track.url}
        preload="none"
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration || 0);
          }
        }}
        onEnded={handleNextTrack}
      />

      <AnimatePresence mode="wait">
        {!isExpanded ? (
          /* Small elegant floating badge that spins when active */
          <motion.button
            key="collapsed"
            initial={{ scale: 0.8, opacity: 0, x: -20 }}
            animate={{ scale: 1, opacity: 1, x: 0 }}
            exit={{ scale: 0.8, opacity: 0, x: -20 }}
            whileHover={{ scale: 1.08 }}
            onClick={() => setIsExpanded(true)}
            className="flex items-center gap-2 px-3.5 py-3 bg-slate-900 border border-teal-500/20 text-white rounded-full shadow-2xl hover:bg-slate-950 transition-colors cursor-pointer group"
          >
            <div className="relative">
              {isPlaying && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#0d9488] animate-ping" />
              )}
              <Disc className={`w-5 h-5 text-teal-400 ${isPlaying ? 'animate-spin' : 'group-hover:rotate-45 transition-transform duration-500'}`} style={{ animationDuration: '4s' }} />
            </div>
            
            <span className="text-[10px] font-black tracking-wider uppercase pr-1">
              {isPlaying ? `Memutar: ${track.genre}` : "Putar Musik Latar"}
            </span>

            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-400 transition-colors" />
          </motion.button>
        ) : (
          /* Full expanded visual deck */
          <motion.div
            key="expanded"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="w-72 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-teal-500/30 rounded-3xl p-4 shadow-2xl text-white flex flex-col gap-3.5"
          >
            {/* Player Header */}
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
              <div className="flex items-center gap-1.5 text-[#0d9488]">
                <Radio className="w-4 h-4 animate-pulse" />
                <span className="text-[9px] font-black uppercase tracking-wider">PREMIUM AUDIO DECK</span>
              </div>
              <button 
                onClick={() => setIsExpanded(false)}
                className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            {/* Song & Vinyl Section */}
            <div className="flex items-center gap-3.5">
              {/* Vinyl record container */}
              <div className="relative w-12 h-12 bg-slate-850 rounded-full flex-shrink-0 flex items-center justify-center border border-slate-700 shadow-inner group">
                <div className="absolute inset-0.5 rounded-full border border-teal-500/10 pointer-events-none"></div>
                <Disc className={`w-10 h-10 text-teal-400 ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }} />
                <div className="absolute w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-teal-400"></div>
                </div>
              </div>

              {/* Title Art text info */}
              <div className="flex-1 overflow-hidden">
                <span className="inline-block text-[8px] font-black tracking-wider uppercase text-teal-400 bg-teal-950/75 border border-teal-500/20 px-1.5 py-0.5 rounded mb-1">
                  {track.genre}
                </span>
                <p className="text-[11px] font-extrabold text-emerald-300 truncate tracking-wide">{track.name}</p>
                <p className="text-[9px] text-slate-400 truncate mt-0.5">{track.artist}</p>
              </div>

              {/* Heart decoration to feel extremely premium */}
              <Heart className={`w-3.5 h-3.5 text-teal-500/40 ${isPlaying ? 'fill-teal-500/20 text-teal-500 scale-110' : ''} transition-all`} />
            </div>

            {/* Error notifications or help for chrome autoplay */}
            {audioError && (
              <p className="text-[8px] text-teal-400 bg-teal-950/40 border border-teal-900/30 px-2 py-1 rounded text-center font-mono">
                {audioError}
              </p>
            )}

            {/* Simple audio progress line */}
            <div className="space-y-1">
              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden relative">
                <div 
                  className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full transition-all"
                  style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[8px] text-slate-500 font-mono">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Player Controls */}
            <div className="flex items-center justify-between mt-0.5 select-none">
              {/* Mute button */}
              <button 
                onClick={handleToggleMute}
                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-teal-400" /> : <Volume2 className="w-4 h-4" />}
              </button>

              {/* Play Pause and Skip Group */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePlayPause}
                  className="w-9 h-9 rounded-full bg-[#0d9488] hover:bg-[#0f766e] text-white flex items-center justify-center shadow-lg transition-all active:scale-95 cursor-pointer"
                  title={isPlaying ? "Pause" : `Play Musik ${track.genre}`}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 text-white fill-white" />
                  ) : (
                    <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                  )}
                </button>

                <button
                  onClick={handleNextTrack}
                  className="px-2.5 py-1 text-[8px] font-bold text-teal-400 hover:text-teal-300 border border-teal-500/20 hover:border-teal-500/40 rounded-md transition-colors cursor-pointer"
                >
                  Ganti Musik
                </button>
              </div>

              {/* Volume Slider indicator */}
              <div className="flex items-center gap-1">
                <span className="text-[8px] text-slate-500 font-mono">Vol</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    const newVol = parseFloat(e.target.value);
                    setVolume(newVol);
                    if (isMuted) setIsMuted(false);
                  }}
                  className="w-12 h-1 accent-[#0d9488] bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            {/* Quality assurance footer */}
            <div className="text-[8px] text-slate-500 text-center font-mono border-t border-slate-900/60 pt-2 select-none">
              Musik Bebas Hak Cipta • Desain Sketsa Chinos
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
