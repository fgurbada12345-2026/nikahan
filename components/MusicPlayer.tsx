//File: components/MusicPlayer.tsx
'use client';

import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause } from 'lucide-react';

interface MusicPlayerProps {
  src: string;
}

// Expose methods ke parent component
export interface MusicPlayerRef {
  play: () => void;
  pause: () => void;
}

const MusicPlayer = forwardRef<MusicPlayerRef, MusicPlayerProps>(({ src }, ref) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Expose play/pause ke parent
  useImperativeHandle(ref, () => ({
    play: () => {
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(err => console.log('Autoplay blocked:', err));
      }
    },
    pause: () => {
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    }
  }));

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" />
      
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileTap={{ scale: 0.9 }}
        onClick={togglePlay}
        className="fixed bottom-6 left-6 z-40 w-4 h-4 bg-green-300 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-rose-700 transition-colors"
      >
        {isPlaying ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          >
            <Pause className="w-4 h-4" />
          </motion.div>
        ) : (
          <Music className="w-4 h-4" />
        )}
      </motion.button>
    </>
  );
});

MusicPlayer.displayName = 'MusicPlayer';
export default MusicPlayer;