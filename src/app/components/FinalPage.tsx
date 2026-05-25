import { motion } from 'motion/react';
import { Heart, Sparkles, Star } from 'lucide-react';

export function FinalPage() {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-10 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      <div className="text-center max-w-3xl">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-8"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Heart
              className="w-24 h-24 mx-auto text-[var(--romantic-burgundy)]"
              style={{
                filter: 'drop-shadow(0 0 40px var(--glow-burgundy)) drop-shadow(0 0 80px var(--glow-burgundy))',
              }}
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <h1 className="font-romantic-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[var(--romantic-white-glow)] mb-8 text-shadow-glow">
            Thank You for Staying
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="space-y-6"
          >
            <p className="font-romantic-body text-xl sm:text-2xl md:text-3xl text-[var(--romantic-silver)] leading-relaxed">
              In a world that moves too fast, you chose to slow down for me.
            </p>
            <p className="font-romantic-body text-xl sm:text-2xl md:text-3xl text-[var(--romantic-silver)] leading-relaxed">
              In moments of chaos, you became my calm.
            </p>
            <p className="font-romantic-body text-xl sm:text-2xl md:text-3xl text-[var(--romantic-silver)] leading-relaxed">
              In all my seasons, you remained constant.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="mt-12"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <Star className="w-8 h-8 text-[var(--romantic-gold)]" style={{ filter: 'drop-shadow(0 0 15px var(--romantic-gold))' }} />
              <Sparkles className="w-8 h-8 text-[var(--romantic-silver)]" style={{ filter: 'drop-shadow(0 0 15px var(--romantic-silver))' }} />
              <Star className="w-8 h-8 text-[var(--romantic-gold)]" style={{ filter: 'drop-shadow(0 0 15px var(--romantic-gold))' }} />
            </div>

            <motion.p
              className="font-romantic-elegant text-3xl sm:text-4xl md:text-5xl text-[var(--romantic-burgundy)] italic"
              animate={{
                textShadow: [
                  '0 0 20px var(--glow-burgundy)',
                  '0 0 40px var(--glow-burgundy), 0 0 60px var(--glow-purple)',
                  '0 0 20px var(--glow-burgundy)',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Forever yours 🤍
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.5, duration: 1 }}
            className="mt-16"
          >
            <p className="font-romantic-body text-sm text-[var(--romantic-silver)] opacity-60">
              A little digital world, made with love
            </p>
          </motion.div>
        </motion.div>

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                y: [-100, 100],
              }}
              transition={{
                duration: Math.random() * 5 + 3,
                delay: Math.random() * 3 + 3,
                repeat: Infinity,
                repeatDelay: Math.random() * 2,
              }}
            >
              {i % 3 === 0 && <Heart className="w-4 h-4 text-[var(--romantic-burgundy)]" />}
              {i % 3 === 1 && <Star className="w-4 h-4 text-[var(--romantic-gold)]" />}
              {i % 3 === 2 && <Sparkles className="w-3 h-3 text-[var(--romantic-silver)]" />}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
