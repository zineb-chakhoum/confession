import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

interface IntroScreenProps {
  onStart: () => void;
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="text-center px-8 max-w-4xl">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mb-8"
        >
          <Sparkles className="w-12 h-12 mx-auto mb-6 text-[var(--romantic-silver)] opacity-60" />

          <h1 className="font-romantic-title text-4xl sm:text-5xl md:text-6xl lg:text-8xl text-[var(--romantic-white-glow)] mb-6 text-shadow-glow tracking-wide">
            For The Man Who Stayed
          </h1>

          <motion.div
            animate={{
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <p className="font-romantic-body text-xl sm:text-2xl md:text-3xl text-[var(--romantic-silver)] italic mb-4">
              Some stories are unlocked only by the right heart.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <motion.button
            onClick={onStart}
            className="relative group px-8 md:px-12 py-3 md:py-4 bg-transparent border-2 border-[var(--romantic-burgundy)] text-[var(--romantic-white-glow)] font-romantic-elegant text-lg md:text-xl rounded-full overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 bg-[var(--romantic-burgundy)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                boxShadow: '0 0 20px var(--glow-burgundy), 0 0 40px var(--glow-burgundy)',
              }}
            />
            <span className="relative z-10 flex items-center gap-2">
              <Heart className="w-4 h-4 md:w-5 md:h-5" />
              Begin
              <Heart className="w-4 h-4 md:w-5 md:h-5" />
            </span>
          </motion.button>

          <motion.p
            className="mt-6 font-romantic-body text-[var(--romantic-silver)] text-sm opacity-60"
            animate={{
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            A little world made for you
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
}
