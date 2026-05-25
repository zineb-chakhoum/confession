import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, X } from 'lucide-react';

interface LoveNote {
  id: number;
  position: { top: string; left: string };
  message: string;
}

const loveNotes: LoveNote[] = [
  {
    id: 1,
    position: { top: '15%', left: '10%' },
    message: "Every day with you feels like a gift I didn't know I needed.",
  },
  {
    id: 2,
    position: { top: '25%', left: '85%' },
    message: "Your laugh is my favorite sound in the entire world.",
  },
  {
    id: 3,
    position: { top: '70%', left: '15%' },
    message: "I fall for you more with every passing moment.",
  },
  {
    id: 4,
    position: { top: '60%', left: '80%' },
    message: "You are my safe place, my home, my everything.",
  },
  {
    id: 5,
    position: { top: '40%', left: '50%' },
    message: "Thank you for seeing me when I couldn't see myself.",
  },
  {
    id: 6,
    position: { top: '85%', left: '45%' },
    message: "In your arms, I found the peace I'd been searching for.",
  },
];

export function HiddenLoveNotes() {
  const [activeNote, setActiveNote] = useState<number | null>(null);
  const [discoveredNotes, setDiscoveredNotes] = useState<number[]>([]);

  const handleNoteClick = (id: number) => {
    if (!discoveredNotes.includes(id)) {
      setDiscoveredNotes([...discoveredNotes, id]);
    }
    setActiveNote(id);
  };

  const closeNote = () => {
    setActiveNote(null);
  };

  return (
    <>
      {loveNotes.map((note) => (
        <motion.div
          key={note.id}
          className="fixed cursor-pointer z-30"
          style={{
            top: note.position.top,
            left: note.position.left,
          }}
          onClick={() => handleNoteClick(note.id)}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: discoveredNotes.includes(note.id) ? 0.6 : 0.3,
            scale: 1
          }}
          whileHover={{
            scale: 1.3,
            opacity: 1,
            rotate: [0, -10, 10, 0],
          }}
          transition={{
            rotate: { duration: 0.5 },
          }}
        >
          <Star
            className={`w-8 h-8 ${
              discoveredNotes.includes(note.id)
                ? 'text-[var(--romantic-gold)]'
                : 'text-[var(--romantic-silver)]'
            }`}
            fill={discoveredNotes.includes(note.id) ? 'currentColor' : 'none'}
            style={{
              filter: discoveredNotes.includes(note.id)
                ? 'drop-shadow(0 0 15px var(--romantic-gold))'
                : 'drop-shadow(0 0 8px var(--romantic-silver))',
            }}
          />
        </motion.div>
      ))}

      <AnimatePresence>
        {activeNote !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeNote}
          >
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              className="relative glass-romantic p-6 md:p-8 lg:p-12 rounded-3xl max-w-lg md:max-w-2xl w-full mx-4"
              initial={{ scale: 0, rotateY: -180 }}
              animate={{ scale: 1, rotateY: 0 }}
              exit={{ scale: 0, rotateY: 180 }}
              transition={{ type: "spring", duration: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                boxShadow: '0 0 60px var(--glow-burgundy), 0 0 120px var(--glow-purple)',
              }}
            >
              <button
                onClick={closeNote}
                className="absolute top-4 right-4 text-[var(--romantic-silver)] hover:text-[var(--romantic-white-glow)] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Star
                    className="w-16 h-16 mx-auto mb-6 text-[var(--romantic-gold)]"
                    fill="currentColor"
                    style={{
                      filter: 'drop-shadow(0 0 20px var(--romantic-gold))',
                    }}
                  />
                </motion.div>

                <motion.p
                  className="font-romantic-body text-xl md:text-2xl lg:text-3xl text-[var(--romantic-white-glow)] leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  {loveNotes.find((n) => n.id === activeNote)?.message}
                </motion.p>

                <motion.div
                  className="mt-8 flex justify-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  {loveNotes.map((note) => (
                    <div
                      key={note.id}
                      className={`w-2 h-2 rounded-full ${
                        discoveredNotes.includes(note.id)
                          ? 'bg-[var(--romantic-gold)]'
                          : 'bg-gray-600'
                      }`}
                      style={{
                        boxShadow: discoveredNotes.includes(note.id)
                          ? '0 0 8px var(--romantic-gold)'
                          : 'none',
                      }}
                    />
                  ))}
                </motion.div>

                <motion.p
                  className="mt-4 font-romantic-body text-sm text-[var(--romantic-silver)] opacity-60"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  {discoveredNotes.length} of {loveNotes.length} love notes discovered
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
