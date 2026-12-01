import React from 'react';
import { motion } from 'framer-motion';
import { VoiceState } from '../types/health';

interface VoiceWaveProps {
  state: VoiceState;
  bars?: number;
}

export const VoiceWave: React.FC<VoiceWaveProps> = ({ state, bars = 18 }) => {
  const isActive = state === 'listening' || state === 'recording' || state === 'speaking';
  const isProcessing = state === 'processing';

  return (
    <div className="flex items-center justify-center gap-1.5 h-14 px-4" aria-hidden="true">
      {Array.from({ length: bars }).map((_, idx) => {
        const centerDist = Math.abs(idx - bars / 2) / (bars / 2);
        const maxHeight = Math.max(14, 48 - centerDist * 28);

        return (
          <motion.span
            key={idx}
            className={`w-1.5 rounded-full ${
              state === 'speaking'
                ? 'bg-cyan-600'
                : state === 'processing'
                ? 'bg-amber-500'
                : isActive
                ? 'bg-emerald-600'
                : 'bg-emerald-900/20'
            }`}
            animate={
              isActive
                ? {
                    height: [10, maxHeight, 14, maxHeight * 0.75, 10]
                  }
                : isProcessing
                ? {
                    height: [12, 24, 12],
                    opacity: [0.4, 1, 0.4]
                  }
                : { height: 10 + (idx % 3) * 4, opacity: 0.55 }
            }
            transition={
              isActive || isProcessing
                ? {
                    duration: isProcessing ? 0.9 : 0.75 + (idx % 4) * 0.12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.04
                  }
                : { duration: 0.3 }
            }
          />
        );
      })}
    </div>
  );
};
