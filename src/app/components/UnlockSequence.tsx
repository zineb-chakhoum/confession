import { motion } from 'motion/react';
import { BookOpen, Sparkles } from 'lucide-react';

interface UnlockSequenceProps {
  onComplete: () => void;
}

export function UnlockSequence({ onComplete }: UnlockSequenceProps) {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onAnimationComplete={onComplete}
    >
      <motion.div
        className="absolute inset-0 bg-black"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />

      <div className="relative z-10 text-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <BookOpen
              className="w-32 h-32 mx-auto text-[var(--romantic-burgundy)]"
              style={{
                filter: 'drop-shadow(0 0 30px var(--glow-burgundy)) drop-shadow(0 0 60px var(--glow-burgundy))',
              }}
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-8"
        >
          <h2 className="font-romantic-title text-3xl md:text-4xl text-[var(--romantic-white-glow)] mb-4 text-shadow-glow">
            Unlocking...
          </h2>
          <p className="font-romantic-body text-lg md:text-xl text-[var(--romantic-silver)] italic">
            The memories are yours to explore
          </p>
        </motion.div>

        <motion.div
          className="mt-12 flex justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.5, 1] }}
              transition={{
                delay: 2.5 + i * 0.2,
                duration: 0.6,
              }}
            >
              <Sparkles
                className="w-6 h-6 text-[var(--romantic-gold)]"
                style={{
                  filter: 'drop-shadow(0 0 10px var(--romantic-gold))',
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
