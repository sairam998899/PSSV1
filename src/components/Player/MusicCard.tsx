import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface MusicCardProps {
  onToggleMinimize: () => void;
}

export function MusicCard({ onToggleMinimize }: MusicCardProps) {
  const { state, toggleLikeSong } = useApp();
  const [bgColor, setBgColor] = useState('rgba(0, 0, 0, 0.8)');

  // Extract dominant color from thumbnail image
  useEffect(() => {
    if (!state.currentTrack?.thumbnail) return;

    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = state.currentTrack.thumbnail;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      let r = 0, g = 0, b = 0, count = 0;
      for (let i = 0; i < data.length; i += 4 * 10) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        count++;
      }
      r = Math.floor(r / count);
      g = Math.floor(g / count);
      b = Math.floor(b / count);
      setBgColor(`rgba(${r}, ${g}, ${b}, 0.85)`);
    };
  }, [state.currentTrack?.thumbnail]);

  if (!state.currentTrack) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50"
      >
        {/* Blurred Background */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${state.currentTrack?.thumbnail?.replace(/\/[^\/]+\.jpg$/, '/maxresdefault.jpg')})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            filter: 'blur(20px) brightness(0.5) saturate(1.5)',
            WebkitFilter: 'blur(20px) brightness(0.5) saturate(1.5)',
          }}
        />
        {/* Glassy overlay on background */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 50%, rgba(0,0,0,0.4) 100%)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        />

        {/* Overlay Content */}
        <div className="relative z-10 flex w-full h-full items-center justify-center" style={{ transform: 'translateY(-20px)' }}>
          {/* Close Button */}
          <button
            onClick={onToggleMinimize}
            aria-label="Minimize"
            className="absolute top-6 right-6 text-white/70 hover:text-white transition z-30 bg-black/20 rounded-full p-3 backdrop-blur-sm"
          >
            <X size={24} />
          </button>

          <div className="max-w-6xl w-full mx-auto px-8">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Left Side - Text Details */}
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="flex-1 flex flex-col justify-center space-y-4 lg:max-w-sm"
              >
                <motion.h1
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-white text-3xl lg:text-4xl font-bold leading-tight line-clamp-2 overflow-hidden"
                  style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}
                >
                  {state.currentTrack.title}
                </motion.h1>

                <motion.p
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-white/70 text-base lg:text-lg font-light"
                >
                  {state.currentTrack.channelTitle}
                </motion.p>

                <motion.button
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  onClick={() => toggleLikeSong(state.currentTrack!)}
                  aria-label="Like"
                  className="self-start p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20 group w-fit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Heart
                    size={24}
                    className={`transition-colors ${
                      state.likedSongs.some((song) => song.id === state.currentTrack?.id)
                        ? 'text-red-400 fill-current'
                        : 'text-white/70 group-hover:text-white'
                    }`}
                  />
                </motion.button>
              </motion.div>

              {/* Right Side - Thumbnail */}
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="flex-1 flex justify-center lg:justify-end"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                  className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl bg-white/5 backdrop-blur-sm"
                >
                  <img
                    src={state.currentTrack.thumbnail.replace(/\/[^\/]+\.jpg$/, '/maxresdefault.jpg')}
                    alt={state.currentTrack.title}
                    className="w-full h-full object-cover"
                  />

                  {/* Subtle overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
