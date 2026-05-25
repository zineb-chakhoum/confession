import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, Star } from 'lucide-react';

interface BookSectionProps {
  onComplete: () => void;
}

const bookPages = [
  {
    id: 1,
    content: (
      <div className="space-y-6">
        <h2 className="font-romantic-title text-4xl text-[var(--romantic-burgundy)] mb-6 text-center">
          Hello baby
        </h2>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          As I promised you, I wanted to confess my feelings to you in a tiny little book. But then I realized… someone as special as you deserves more than just simple pages and words. So I thought it would be better to turn it into a digital book, a lovely little website made with love, because honestly, you deserve every effort, every detail, and every soft thing in this world.
        </p>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          First of all, I need you to know what an incredibly kind, special, and amazing person you are. Sometimes I wonder if you even realize the impact you have on people around you, because the way you care, listen, and love is something truly rare.
        </p>
      </div>
    ),
  },
  {
    id: 2,
    content: (
      <div className="space-y-6">
        <h2 className="font-romantic-title text-3xl text-[var(--romantic-burgundy)] mb-6">
          Then You Happened
        </h2>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          From the very beginning, I tried so hard to push you away. I ran from you more times than you probably know. I avoided your attention, acted distant, and convinced myself that being alone was safer. I was so traumatized and scared to even imagine myself being close to someone again.
        </p>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          I thought isolating myself was the only way to protect my heart.
        </p>
        <p className="font-romantic-body text-xl text-[var(--romantic-burgundy)] leading-relaxed text-center italic mt-8">
          But then… you happened.
        </p>
      </div>
    ),
  },
  {
    id: 3,
    content: (
      <div className="space-y-6">
        <h2 className="font-romantic-title text-3xl text-[var(--romantic-burgundy)] mb-6">
          You Stayed
        </h2>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          Instead of giving up on me, instead of leaving and finding someone easier to love, you stayed. You tried to understand me. You listened to my pain without judging me for it. You gave me advice when I was lost, comfort when I was overwhelmed, and patience when I was difficult to deal with.
        </p>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          You were so kind to me even when I was just a stranger, and now that I'm yours, you're somehow ten times kinder.
        </p>
      </div>
    ),
  },
  {
    id: 4,
    content: (
      <div className="space-y-6">
        <h2 className="font-romantic-title text-3xl text-[var(--romantic-burgundy)] mb-6">
          My Safe Place
        </h2>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          You stayed through my fears, my overthinking, my sadness, and all the little demons in my head. You never made me feel "too much." You made me feel understood. Safe. Wanted. Loved.
        </p>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          And honestly… you forced me to like you, hehe.
        </p>
      </div>
    ),
  },
  {
    id: 5,
    content: (
      <div className="space-y-6">
        <h2 className="font-romantic-title text-3xl text-[var(--romantic-burgundy)] mb-6">
          Your Gentle Soul
        </h2>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          Then little by little, you showed me the kind of person you are not only with me, but with everyone around you. The way you treat your family, your friends, and even random people says so much about your heart. You have such a gentle soul, and I feel incredibly lucky that out of all people, I get to be loved by you.
        </p>
        <p className="font-romantic-body text-xl text-[var(--romantic-burgundy)] leading-relaxed text-center italic">
          I really want you to understand this:
          <br />
          you are one of the sweetest people I have ever met.
        </p>
      </div>
    ),
  },
  {
    id: 6,
    content: (
      <div className="space-y-6">
        <h2 className="font-romantic-title text-3xl text-[var(--romantic-burgundy)] mb-6">
          Today Reminded Me
        </h2>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          And today reminded me of that again. Even while you were busy, when I was panicking and crying, you immediately gave me your time. You prioritized me, calmed me down, and stayed patient with me.
        </p>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          But what touched me the most is that you didn't just comfort me emotionally—you actually guided me, gave me solutions, and helped me think clearly again. You made me feel protected. You made me feel like I wasn't alone in my chaos.
        </p>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          That is something so rare to find.
        </p>
      </div>
    ),
  },
  {
    id: 7,
    content: (
      <div className="space-y-6">
        <h2 className="font-romantic-title text-3xl text-[var(--romantic-burgundy)] mb-6">
          Through My Eyes
        </h2>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          And sometimes… I don't think you see yourself the way I see you. I think maybe you focus too much on your flaws, your mistakes, or the parts of yourself you dislike. Maybe sometimes you even hate yourself a little, and that breaks my heart because if only you could see yourself through my eyes, you would understand how lovable you truly are.
        </p>
        <div className="space-y-4 mt-8">
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed italic">I see someone caring.</p>
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed italic">Someone patient.</p>
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed italic">Someone intelligent.</p>
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed italic">Someone gentle.</p>
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed italic">Someone strong even when he's tired.</p>
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed italic">Someone who makes people feel safe.</p>
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed italic">Someone who loves deeply and sincerely.</p>
        </div>
      </div>
    ),
  },
  {
    id: 8,
    content: (
      <div className="space-y-6">
        <h2 className="font-romantic-title text-3xl text-[var(--romantic-burgundy)] mb-6">
          You Deserve Love
        </h2>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
          And I need you to remember this:
          <br />
          <span className="text-[var(--romantic-burgundy)] font-semibold">you deserve the same love, care, and softness that you give to everyone else.</span>
        </p>
        <div className="space-y-4 mt-8">
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">Thank you for staying with me.</p>
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">Thank you for understanding me.</p>
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">Thank you for loving me so gently.</p>
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">Thank you for making me feel safe again.</p>
          <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">Thank you for existing.</p>
        </div>
      </div>
    ),
  },
  {
    id: 9,
    content: (
      <div className="space-y-6">
        <h2 className="font-romantic-title text-4xl text-[var(--romantic-burgundy)] mb-6 text-center">
          I Love You
        </h2>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed text-center">
          I love you more than words can explain, and no matter how many paragraphs I write, they still won't fully describe how grateful I am to have you in my life.
        </p>
        <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed text-center mt-8">
          You are my comfort, my safe place, my favorite person, and the sweetest thing that ever happened to me.
        </p>
        <div className="flex justify-center gap-4 mt-12">
          <Heart className="w-8 h-8 text-[var(--romantic-burgundy)]" style={{ filter: 'drop-shadow(0 0 10px var(--glow-burgundy))' }} />
          <Heart className="w-8 h-8 text-[var(--romantic-burgundy)]" style={{ filter: 'drop-shadow(0 0 10px var(--glow-burgundy))' }} />
          <Heart className="w-8 h-8 text-[var(--romantic-burgundy)]" style={{ filter: 'drop-shadow(0 0 10px var(--glow-burgundy))' }} />
        </div>
        <p className="font-romantic-elegant text-3xl text-[var(--romantic-burgundy)] text-center mt-12 italic">
          Forever yours 🤍
        </p>
      </div>
    ),
  },
];

export function BookSection({ onComplete }: BookSectionProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const nextPage = () => {
    if (currentPage < bookPages.length - 1) {
      setDirection(1);
      setCurrentPage(currentPage + 1);
    } else {
      setTimeout(onComplete, 500);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setDirection(-1);
      setCurrentPage(currentPage - 1);
    }
  };

  const pageVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      rotateY: direction > 0 ? -45 : 45,
    }),
  };

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-10 px-4 overflow-y-auto romantic-scrollbar"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="w-full max-w-4xl py-12" ref={containerRef}>
        <motion.div
          className="relative bg-gradient-to-br from-[#2a1810] via-[#1a1210] to-[#0a0a0a] p-8 md:p-16 rounded-3xl shadow-2xl"
          style={{
            boxShadow: '0 0 60px rgba(139, 10, 26, 0.3), 0 0 120px rgba(45, 27, 61, 0.2)',
            border: '2px solid rgba(192, 192, 200, 0.1)',
          }}
          initial={{ scale: 0.8, rotateX: -15 }}
          animate={{ scale: 1, rotateX: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-[var(--romantic-burgundy)] opacity-10 blur-3xl rounded-full" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-[var(--romantic-purple)] opacity-10 blur-3xl rounded-full" />

          <div className="relative min-h-[400px] md:min-h-[500px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentPage}
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.5 },
                  rotateY: { duration: 0.8 },
                }}
                className="perspective-1000"
              >
                {bookPages[currentPage].content}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between mt-8 md:mt-12">
            <motion.button
              onClick={prevPage}
              disabled={currentPage === 0}
              className={`flex items-center gap-1 md:gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full font-romantic-elegant text-sm md:text-base ${
                currentPage === 0
                  ? 'opacity-30 cursor-not-allowed'
                  : 'hover:bg-[var(--romantic-burgundy)]/20'
              } transition-all text-[var(--romantic-silver)]`}
              whileHover={currentPage > 0 ? { scale: 1.05 } : {}}
              whileTap={currentPage > 0 ? { scale: 0.95 } : {}}
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
              Previous
            </motion.button>

            <div className="flex gap-2">
              {bookPages.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentPage
                      ? 'bg-[var(--romantic-burgundy)] w-8'
                      : 'bg-gray-600'
                  }`}
                  style={{
                    boxShadow: idx === currentPage ? '0 0 10px var(--glow-burgundy)' : 'none',
                  }}
                />
              ))}
            </div>

            <motion.button
              onClick={nextPage}
              className="flex items-center gap-1 md:gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full font-romantic-elegant text-sm md:text-base hover:bg-[var(--romantic-burgundy)]/20 transition-all text-[var(--romantic-silver)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {currentPage < bookPages.length - 1 ? 'Next' : 'Continue'}
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
