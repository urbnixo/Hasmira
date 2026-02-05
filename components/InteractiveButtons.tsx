import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface InteractiveButtonsProps {
  onYes: () => void;
}

const InteractiveButtons: React.FC<InteractiveButtonsProps> = ({ onYes }) => {
  const [noBtnTransform, setNoBtnTransform] = useState({ x: 0, y: 0 });
  const yesBtnRef = useRef<HTMLButtonElement>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  // Track window size for boundary calculations
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    // Initial size
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const moveNoButton = useCallback(() => {
    if (!yesBtnRef.current || !noBtnRef.current) return;

    // Get current dimensions and positions
    const yesRect = yesBtnRef.current.getBoundingClientRect();
    const noRect = noBtnRef.current.getBoundingClientRect();
    
    // We need the "layout" position of the No button (where it would be without transform)
    // We can derive this by subtracting the current transform from the current client rect
    const currentX = noBtnTransform.x;
    const currentY = noBtnTransform.y;
    
    const layoutLeft = noRect.left - currentX;
    const layoutTop = noRect.top - currentY;
    
    const buttonWidth = noRect.width;
    const buttonHeight = noRect.height;
    
    const padding = 20; // Padding from screen edges
    const safeMargin = 20; // Minimum distance from Yes button

    // Calculate safe boundaries for the translation (x, y) relative to layout position
    // minX = (ScreenLeft + padding) - LayoutLeft
    // maxX = (ScreenRight - padding - ButtonWidth) - LayoutLeft
    const minX = padding - layoutLeft;
    const maxX = window.innerWidth - padding - buttonWidth - layoutLeft;
    
    const minY = padding - layoutTop;
    const maxY = window.innerHeight - padding - buttonHeight - layoutTop;

    // Try to find a valid position that doesn't overlap with Yes button
    let validPositionFound = false;
    let newX = 0;
    let newY = 0;
    let attempts = 0;

    while (!validPositionFound && attempts < 20) {
      // Generate random translation within valid bounds
      newX = Math.random() * (maxX - minX) + minX;
      newY = Math.random() * (maxY - minY) + minY;

      // Predict new screen position
      const predictedLeft = layoutLeft + newX;
      const predictedTop = layoutTop + newY;
      const predictedRight = predictedLeft + buttonWidth;
      const predictedBottom = predictedTop + buttonHeight;

      // Check overlap with Yes button (with margin)
      const overlap = !(
        predictedRight < yesRect.left - safeMargin ||
        predictedLeft > yesRect.right + safeMargin ||
        predictedBottom < yesRect.top - safeMargin ||
        predictedTop > yesRect.bottom + safeMargin
      );

      if (!overlap) {
        validPositionFound = true;
      }
      attempts++;
    }

    // If we failed to find a non-overlapping spot (rare), we still move it
    // The strict screen bounds are always respected by the min/max calculation above
    setNoBtnTransform({ x: newX, y: newY });
  }, [noBtnTransform, windowSize]); // depend on windowSize to ensure fresh calculations

  return (
    <div className="flex flex-col md:flex-row gap-6 items-center justify-center mt-8 w-full relative min-h-[60px] md:min-h-[80px]">
      {/* Yes Button */}
      <motion.button
        ref={yesBtnRef}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={onYes}
        className="px-10 py-3 md:px-12 md:py-4 bg-[#1c3f7a] text-[#a0d8f1] text-lg md:text-xl font-bold rounded-full shadow-lg transition-colors border border-white/20 z-20 hover:bg-[#163260] hover:shadow-xl active:scale-95 touch-manipulation"
      >
        Yes 🩵
      </motion.button>

      {/* No Button */}
      <motion.button
        ref={noBtnRef}
        animate={noBtnTransform}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onMouseEnter={moveNoButton}
        onTouchStart={(e) => {
          // Trigger move on touch
          moveNoButton();
        }}
        className="px-10 py-3 md:px-12 md:py-4 bg-[#1c3f7a] text-[#a0d8f1] text-lg md:text-xl font-semibold rounded-full shadow-md backdrop-blur-sm border border-white/20 hover:bg-[#163260] z-30 touch-manipulation"
      >
        No
      </motion.button>
    </div>
  );
};

export default InteractiveButtons;