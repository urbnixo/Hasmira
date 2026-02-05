import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FloatingHearts from './components/FloatingHearts';
import InteractiveButtons from './components/InteractiveButtons';
import Celebration from './components/Celebration';

const App: React.FC = () => {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#dcf4fc] flex flex-col items-center justify-center relative overflow-hidden px-4 selection:bg-[#1c9edb]/20">
      {/* Background Ambience */}
      <FloatingHearts intensity={accepted ? 'high' : 'low'} />
      
      {/* Main Content Card */}
      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="z-10 w-full max-w-lg relative"
          >
            {/* Glass Box Container */}
            <div className="bg-gradient-to-br from-white/60 to-white/30 backdrop-blur-xl border border-white/60 shadow-2xl rounded-[2rem] p-6 md:p-12 flex flex-col items-center text-center relative mx-auto isolate overflow-visible">
              
              {/* Permanent Visual Element (GIF) */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-6 md:mb-8 rounded-2xl overflow-hidden border-4 border-white/50 shadow-sm bg-white/20 shrink-0"
              >
                <img 
                  src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExcjdtejBkenRobjBnNTM2cnZwazJnd28xYXVsZmRqODM1NndsdmpydSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Vzebl1kx67Dlp0Q4f1/giphy.gif" 
                  alt="Cute Valentine" 
                  className="w-32 md:w-40 h-auto object-cover"
                />
              </motion.div>

              {/* Header Text */}
              <h1 className="text-3xl md:text-5xl font-bold font-sans text-[#1c9edb] leading-tight drop-shadow-sm mb-8 tracking-wide">
                <span className="font-hand text-5xl md:text-6xl block mb-2 text-[#1c9edb]">Hasmi,</span>
                will you be my <br/>
                <span className="font-hand text-5xl md:text-7xl text-[#1c9edb] drop-shadow-sm font-normal block mt-2">Valentine? 🩵</span>
              </h1>
              
              {/* Buttons */}
              <InteractiveButtons onYes={() => setAccepted(true)} />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="celebration"
            className="z-20 w-full flex justify-center px-4"
          >
            <Celebration onBack={() => setAccepted(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer/Signature */}
      <div className="absolute bottom-4 text-[#1c9edb]/60 text-xs md:text-sm font-sans font-medium z-0 pointer-events-none">
        Made with 🩵 for Hasmi
      </div>
    </div>
  );
};

export default App;