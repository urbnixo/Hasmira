import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const FloatingHearts: React.FC<{ intensity?: 'low' | 'high' }> = ({ intensity = 'low' }) => {
  // Increase count slightly for a richer effect
  const count = intensity === 'high' ? 50 : 25;
  
  // Generate static random data so animations don't reset on re-renders
  const hearts = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100, // Random horizontal position 0-100%
      duration: 15 + Math.random() * 25, // Slow, varying duration (15s-40s)
      delay: Math.random() * 20, // Random start delay
      scale: 0.4 + Math.random() * 1.2, // Varied sizes (0.4x to 1.6x)
      // Pastel palette for hearts
      color: [
        'text-pastel-light', 
        'text-pastel-medium', 
        'text-white', 
        'text-pastel-lighter',
        'text-[#c4e9f7]' 
      ][Math.floor(Math.random() * 5)]
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ 
            y: "110vh", 
            x: `${heart.x}vw`,
            opacity: 0,
            scale: heart.scale,
            rotate: 0
          }}
          animate={{ 
            y: "-20vh", 
            opacity: [0, 0.8, 0], // Fade in, hold, fade out
            rotate: [0, 15, -15, 0] // Gentle rotation
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
            // Specific ease for opacity to keep them visible longer
            opacity: {
              duration: heart.duration,
              times: [0, 0.1, 0.8, 1], // Fade in quickly (10%), stay visible (until 80%), fade out
              repeat: Infinity,
              delay: heart.delay,
              ease: "easeInOut"
            }
          }}
          className={`absolute ${heart.color} text-4xl drop-shadow-sm filter blur-[0.5px]`}
        >
          🩵
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;