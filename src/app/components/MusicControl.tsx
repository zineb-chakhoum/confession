import { motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicControlProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicControl({ isPlaying, onToggle }: MusicControlProps) {
  return (
    <motion.button
      onClick={onToggle}
      className="fixed top-4 md:top-8 right-4 md:right-8 z-50 p-3 md:p-4 glass-romantic rounded-full hover:bg-[var(--romantic-burgundy)]/20 transition-all"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      style={{
        boxShadow: isPlaying
          ? '0 0 20px var(--glow-burgundy)'
          : '0 0 10px rgba(192, 192, 200, 0.3)',
      }}
    >
      {isPlaying ? (
        <Volume2 className="w-5 h-5 md:w-6 md:h-6 text-[var(--romantic-burgundy)]" />
      ) : (
        <VolumeX className="w-5 h-5 md:w-6 md:h-6 text-[var(--romantic-silver)]" />
      )}
    </motion.button>
  );
}
