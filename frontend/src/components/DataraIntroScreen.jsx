import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Sparkles, Cpu, Radio } from 'lucide-react';

export default function DataraIntroScreen({ onComplete }) {
  const [phase, setPhase] = useState('boot'); // 'boot' (0-0.4s) -> 'lock' (0.4-1.7s) -> 'exit' (1.7s+)
  const [isVisible, setIsVisible] = useState(true);
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsVisible(false);
    if (onComplete) onComplete();
  }, [onComplete]);

  useEffect(() => {
    // Stage 1: Fast HUD lock & typography slam at 400ms
    const lockTimer = setTimeout(() => {
      setPhase('lock');
    }, 450);

    // Stage 2: Begin high-velocity aperture shutter exit at 2350ms (+0.5s hold)
    const exitTimer = setTimeout(() => {
      setPhase('exit');
      setIsVisible(false);
    }, 2350);

    // Stage 3: Complete transition at 2780ms (+0.5s hold)
    const completeTimer = setTimeout(() => {
      finish();
    }, 2780);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finish();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(lockTimer);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [finish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="datara-cyber-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onClick={finish}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#071324] text-paper selection:bg-signal selection:text-white overflow-hidden cursor-pointer select-none"
        >
          {/* 1. CYBER MATRIX / BLUEPRINT GRID BACKGROUND */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Ambient radial glow from center */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(254,87,42,0.18)_0%,rgba(14,48,97,0.35)_45%,rgba(7,19,36,0.95)_75%)]" />

            {/* Matrix Blueprint grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

            {/* High-speed vertical laser scanline */}
            <motion.div
              initial={{ top: '-10%' }}
              animate={{ top: '110%' }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
              className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-signal to-transparent opacity-60 shadow-[0_0_15px_#fe572a]"
            />

            {/* Corner HUD Telemetry Brackets */}
            <div className="absolute top-6 left-6 font-mono text-[11px] text-teal/80 tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-signal animate-ping" />
              <span>SYS_INIT // DATARA_OS_v2.7</span>
            </div>

            <div className="absolute top-6 right-6 font-mono text-[11px] text-teal/80 tracking-widest hidden sm:flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 text-signal animate-pulse" />
              <span>LIVE_NODE // CCE_DS_DEPT</span>
            </div>

            <div className="absolute bottom-6 left-6 font-mono text-[10px] text-paper/50 tracking-[0.2em] hidden sm:block">
              LAT_00.27_N // SECTOR_DATARA_27
            </div>

            <div className="absolute bottom-6 right-6 font-mono text-[10px] text-paper/40 tracking-[0.2em]">
              CLICK ANYWHERE TO SKIP
            </div>
          </div>

          {/* 2. CENTRAL TELEMETRY RETICLE & SHOCKWAVE PULSE */}
          <div className="absolute flex items-center justify-center pointer-events-none">
            {/* Outer rotating dashed ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
              className="w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-dashed border-teal/30"
            />

            {/* Inner counter-rotating ring with compass ticks */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              className="absolute w-56 h-56 sm:w-80 sm:h-80 rounded-full border border-signal/25"
            />

            {/* Expanding shockwave pulse on stage lock */}
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={phase === 'lock' ? { scale: [0.8, 2.2], opacity: [0.8, 0] } : {}}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="absolute w-48 h-48 rounded-full border-2 border-signal"
            />
          </div>

          {/* 3. CORE LOGO & HACKATHON TYPOGRAPHY */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-6 px-4">
            
            {/* Animated Delta Icon Reactor */}
            <motion.div
              initial={{ scale: 0, rotate: -270, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative flex items-center justify-center"
            >
              {/* Glowing aura */}
              <div className="absolute w-20 h-20 rounded-full bg-signal/30 blur-xl animate-pulse" />
              
              <div className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-signal/40 bg-indigo/50 backdrop-blur-md shadow-[0_0_30px_rgba(254,87,42,0.35)]">
                <span className="text-4xl sm:text-5xl font-extrabold text-signal select-none" style={{ color: '#fe572a' }}>
                  {"\u03B4"}
                </span>
              </div>
            </motion.div>

            {/* Kinetic Letter Slam for 'DATARA' */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
              {[
                { type: 'glyph-d' },
                { type: 'glyph-a' },
                { char: 'T' },
                { type: 'glyph-a' },
                { char: 'R' },
                { type: 'glyph-a' },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ y: 40, opacity: 0, scale: 0.5, filter: 'blur(8px)' }}
                  animate={phase === 'lock' ? { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
                  transition={{
                    duration: 0.45,
                    delay: 0.05 * idx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-center justify-center text-4xl sm:text-6xl md:text-7xl font-extrabold text-white"
                >
                  {item.type === 'glyph-d' && (
                    <svg viewBox="0 0 100 100" className="h-[0.82em] w-auto text-white shrink-0 drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" fill="currentColor">
                      <path fillRule="evenodd" d="M 20 10 L 80 45 C 85 48, 85 52, 80 55 L 20 90 C 15 93, 10 90, 10 83 L 10 17 C 10 10, 15 7, 20 10 Z M 32 37 L 58 50 L 32 63 Z" />
                    </svg>
                  )}
                  {item.type === 'glyph-a' && (
                    <svg viewBox="0 0 100 100" className="h-[0.82em] w-auto text-white shrink-0 drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" fill="currentColor">
                      <path fillRule="evenodd" d="M 50 12 C 54 12, 57 16, 59 20 L 92 78 C 95 83, 93 90, 87 90 L 13 90 C 7 90, 5 83, 8 78 L 41 20 C 43 16, 46 12, 50 12 Z M 50 45 L 65 72 L 35 72 Z" />
                    </svg>
                  )}
                  {item.char && (
                    <span className="font-datara font-black tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.45)]">
                      {item.char}
                    </span>
                  )}
                </motion.div>
              ))}

              {/* Glowing Neon Badge for ''27' */}
              <motion.div
                initial={{ scale: 0, rotate: -20, opacity: 0 }}
                animate={phase === 'lock' ? { scale: 1, rotate: 0, opacity: 1 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.35,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                className="ml-1 sm:ml-3 inline-flex items-center px-3 py-1 sm:px-4 sm:py-1.5 rounded-xl border border-signal bg-signal/20 backdrop-blur-md shadow-[0_0_20px_rgba(254,87,42,0.6)]"
              >
                <span className="font-datara font-black text-2xl sm:text-4xl text-signal" style={{ color: '#fe572a' }}>
                  '27
                </span>
              </motion.div>
            </div>

            {/* Protocol Status Capsule */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={phase === 'lock' ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-teal/40 bg-teal/10 text-teal-300 font-mono text-xs uppercase tracking-[0.25em]"
            >
              <Cpu className="w-3.5 h-3.5 text-signal animate-spin" style={{ animationDuration: '4s' }} />
              <span className="text-white/90 font-cyber tracking-wider">HACKATHON PROTOCOL // DATARA '27 PRE-EVENTS</span>
            </motion.div>
          </div>

          {/* 4. SPEED SHUTTER BARS (Dramatic transition effect on exit) */}
          <div className="absolute inset-x-0 bottom-0 flex justify-center pb-8 pointer-events-none">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '80%' }}
              transition={{ duration: 2.3, ease: 'easeOut' }}
              className="h-[1px] bg-gradient-to-r from-transparent via-signal/50 to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
