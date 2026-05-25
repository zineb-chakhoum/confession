import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Heart, Sparkles } from 'lucide-react';

interface VideoMemorySectionProps {
  onComplete: () => void;
}

export function VideoMemorySection({ onComplete }: VideoMemorySectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentCaption, setCurrentCaption] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const captions = [
    "One of my favorite memories.",
    "The moments I replay in my heart.",
    "Us, in the softest way possible.",
  ];

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-10 px-4 overflow-y-auto romantic-scrollbar"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="w-full max-w-5xl py-12">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            <Sparkles className="w-12 h-12 mx-auto mb-4 text-[var(--romantic-gold)]" style={{ filter: 'drop-shadow(0 0 15px var(--romantic-gold))' }} />
          </motion.div>
          <h2 className="font-romantic-title text-3xl sm:text-4xl md:text-5xl text-[var(--romantic-white-glow)] mb-4 text-shadow-glow">
            Our Moments Together
          </h2>
          <AnimatePresence mode="wait">
            <motion.p
              key={currentCaption}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="font-romantic-body text-xl sm:text-2xl text-[var(--romantic-silver)] italic"
              onAnimationComplete={() => {
                setTimeout(() => {
                  setCurrentCaption((prev) => (prev + 1) % captions.length);
                }, 3000);
              }}
            >
              {captions[currentCaption]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div
            className="relative rounded-3xl overflow-hidden"
            style={{
              boxShadow: '0 0 80px rgba(139, 10, 26, 0.4), 0 0 160px rgba(45, 27, 61, 0.3)',
              border: '3px solid rgba(192, 192, 200, 0.2)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--romantic-burgundy)]/20 via-transparent to-[var(--romantic-purple)]/20 pointer-events-none z-10" />

            <div className="absolute -inset-1 bg-gradient-to-r from-[var(--romantic-burgundy)] via-[var(--romantic-purple)] to-[var(--romantic-burgundy)] opacity-20 blur-xl" />

            <div className="relative bg-black aspect-video flex items-center justify-center">
              <video
                ref={videoRef}
                className="w-full h-full object-contain"
                onEnded={() => setIsPlaying(false)}
              >
                <source src="/videos/our-video.mp4" type="video/mp4" />
              </video>

              <AnimatePresence>
                {!isPlaying && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center group cursor-pointer"
                  >
                    <motion.div
                      className="w-20 h-20 rounded-full bg-[var(--romantic-burgundy)]/80 backdrop-blur-sm flex items-center justify-center group-hover:bg-[var(--romantic-burgundy)] transition-all"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        boxShadow: '0 0 30px var(--glow-burgundy)',
                      }}
                    >
                      <Play className="w-10 h-10 text-white ml-1" />
                    </motion.div>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="absolute -bottom-4 -left-4 w-24 h-24">
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Sparkles className="w-24 h-24 text-[var(--romantic-gold)] opacity-30" />
            </motion.div>
          </div>

          <div className="absolute -top-4 -right-4 w-24 h-24">
            <motion.div
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Heart className="w-24 h-24 text-[var(--romantic-burgundy)] opacity-30" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <motion.button
            onClick={onComplete}
            className="px-8 md:px-12 py-3 md:py-4 bg-[var(--romantic-burgundy)] text-[var(--romantic-white-glow)] font-romantic-elegant text-lg md:text-xl rounded-full hover:bg-[var(--romantic-deep-burgundy)] transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              boxShadow: '0 0 30px var(--glow-burgundy)',
            }}
          >
            Continue to the Final Page
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
