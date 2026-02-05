import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface CelebrationProps {
  onBack: () => void;
}

const Celebration: React.FC<CelebrationProps> = ({ onBack }) => {
  const [showGif, setShowGif] = useState(true);

  useEffect(() => {
    // Fire confetti - Blue theme only
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#5ec1e2', '#1c9edb', '#ffffff', '#a0d8f1']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#5ec1e2', '#1c9edb', '#ffffff', '#a0d8f1']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Hide GIF after a few seconds (slightly after confetti stops)
    const timer = setTimeout(() => {
      setShowGif(false);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  // Additional floating hearts for the celebration effect
  const risingHearts = Array.from({ length: 15 });

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="w-full max-w-lg mx-auto relative"
    >
      {/* Rising Hearts Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-visible">
        {risingHearts.map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100, x: (Math.random() - 0.5) * 200 }}
            animate={{ opacity: [0, 1, 0], y: -400 }}
            transition={{
              duration: 2 + Math.random() * 2,
              delay: Math.random() * 0.5,
              ease: "easeOut",
              repeat: Infinity,
              repeatDelay: Math.random() * 2
            }}
            className="absolute bottom-0 left-1/2 text-2xl md:text-4xl text-[#1c9edb]"
          >
            🩵
          </motion.div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-white/60 to-white/30 backdrop-blur-xl border border-white/60 shadow-2xl rounded-[2rem] p-6 md:p-8 flex flex-col items-center text-center relative z-10">
        
        {/* GIF Container - Animates in and out */}
        <AnimatePresence>
          {showGif && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 32 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="rounded-2xl overflow-hidden shadow-lg border-4 border-white/60 w-full flex justify-center bg-white/20"
            >
              <img 
                src="https://media.giphy.com/media/KmxmoHUGPDjfQXqGgv/giphy.gif" 
                alt="Cat Kiss" 
                className="w-full h-auto max-w-[280px] object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-4xl md:text-6xl font-hand text-[#d63384] drop-shadow-sm mb-2 tracking-wide font-bold"
        >
          Yahh! 🩵
        </motion.h1>
        
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="space-y-2"
        >
          <p className="text-lg md:text-2xl font-sans text-[#d63384] font-bold tracking-wide leading-relaxed">
            Vazee will be so happy!
          </p>
          <p className="text-base md:text-xl font-hand text-[#d63384] opacity-90 font-bold">
            valentine
          </p>
        </motion.div>

        <motion.div
          className="mt-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
        >
           <div className="text-5xl md:text-6xl animate-bounce">🥰</div>
        </motion.div>

        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          onClick={onBack}
          whileHover={{ scale: 1.05, backgroundColor: "#163260" }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 px-8 py-3 md:px-10 md:py-3 bg-[#1c3f7a] text-white text-base md:text-lg font-bold font-sans rounded-full shadow-lg transition-all duration-300 border border-white/20 hover:shadow-xl active:scale-95 touch-manipulation"
        >
          Back
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Celebration;