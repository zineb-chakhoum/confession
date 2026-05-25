import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Key, Heart, Sparkles, Lock } from 'lucide-react';

interface QuizSectionProps {
  onComplete: () => void;
}

interface Question {
  id: number;
  question: string;
  choices: string[];
  correctAnswer: number;
  correctMessage: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "Who fell first?",
    choices: ["She did", "Fate did", "You did", "Nobody knows"],
    correctAnswer: 2,
    correctMessage: "You loved her before she could even understand love again."
  },
  {
    id: 2,
    question: "What nickname melts her heart the most?",
    choices: ["Princess", "My little one", "Angel", "Pretty girl"],
    correctAnswer: 1,
    correctMessage: "✨"
  },
  {
    id: 3,
    question: "What calms her down the most?",
    choices: ["Silence", "Distance", "Closeness", "Sleep"],
    correctAnswer: 2,
    correctMessage: "🌟"
  },
  {
    id: 4,
    question: "Who stayed even when things became difficult?",
    choices: ["Nobody", "Time", "You", "Luck"],
    correctAnswer: 2,
    correctMessage: "🔑"
  },
  {
    id: 5,
    question: "What does she secretly need the most?",
    choices: ["Attention", "Patience and reassurance", "Space", "Gifts"],
    correctAnswer: 1,
    correctMessage: "That's why she feels safe with you."
  }
];

const wrongAnswerMessages = [
  "Hmm… my handsome man should know this.",
  "Try again, love.",
  "Almost there, my favorite person.",
  "You're close, pretty man.",
  "Think harder, my love.",
];

export function QuizSection({ onComplete }: QuizSectionProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [completedQuestions, setCompletedQuestions] = useState<number[]>([]);
  const [message, setMessage] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleChoice = (choiceIndex: number) => {
    const isAnswerCorrect = choiceIndex === currentQuestion.correctAnswer;

    if (isAnswerCorrect) {
      setIsCorrect(true);
      setMessage(currentQuestion.correctMessage);
      setCompletedQuestions([...completedQuestions, currentQuestion.id]);

      setTimeout(() => {
        if (currentQuestionIndex < questions.length - 1) {
          setCurrentQuestionIndex(currentQuestionIndex + 1);
          setMessage('');
          setIsCorrect(false);
        } else {
          setTimeout(onComplete, 1000);
        }
      }, 2000);
    } else {
      setIsCorrect(false);
      const randomMessage = wrongAnswerMessages[Math.floor(Math.random() * wrongAnswerMessages.length)];
      setMessage(randomMessage);

      setTimeout(() => {
        setMessage('');
      }, 2000);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-10 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="w-full max-w-2xl">
        <motion.div
          className="glass-romantic p-8 md:p-12 rounded-3xl shadow-2xl"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
        >
          <div className="flex justify-center gap-3 mb-8">
            {questions.map((q, idx) => (
              <motion.div
                key={q.id}
                className={`w-3 h-3 rounded-full ${
                  completedQuestions.includes(q.id)
                    ? 'bg-[var(--romantic-burgundy)]'
                    : idx === currentQuestionIndex
                    ? 'bg-[var(--romantic-silver)]'
                    : 'bg-gray-600'
                }`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                style={{
                  boxShadow: completedQuestions.includes(q.id)
                    ? '0 0 10px var(--glow-burgundy)'
                    : 'none',
                }}
              />
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 mb-6">
            {completedQuestions.length > 0 && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                className="flex gap-2"
              >
                {completedQuestions.map((id) => (
                  <Key
                    key={id}
                    className="w-6 h-6 text-[var(--romantic-burgundy)]"
                    style={{
                      filter: 'drop-shadow(0 0 8px var(--glow-burgundy))',
                    }}
                  />
                ))}
              </motion.div>
            )}
            {completedQuestions.length < questions.length && (
              <Lock className="w-8 h-8 text-[var(--romantic-silver)] opacity-50" />
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-romantic-elegant text-3xl md:text-4xl text-[var(--romantic-white-glow)] text-center mb-8 text-shadow-soft">
                {currentQuestion.question}
              </h2>

              <div className="space-y-4">
                {currentQuestion.choices.map((choice, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleChoice(index)}
                    className="w-full px-6 py-4 bg-black/30 border-2 border-[var(--romantic-burgundy)]/30 rounded-2xl text-[var(--romantic-white-glow)] font-romantic-body text-xl hover:border-[var(--romantic-burgundy)] hover:bg-[var(--romantic-burgundy)]/20 focus:outline-none transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      boxShadow: isCorrect ? '0 0 20px var(--glow-burgundy)' : 'none',
                    }}
                  >
                    {choice}
                  </motion.button>
                ))}
              </div>

              <AnimatePresence>
                {message && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`mt-6 text-center font-romantic-body text-xl ${
                      isCorrect ? 'text-[var(--romantic-burgundy)]' : 'text-[var(--romantic-silver)]'
                    }`}
                    style={{
                      textShadow: isCorrect ? '0 0 10px var(--glow-burgundy)' : 'none',
                    }}
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>

          <motion.div
            className="mt-8 text-center"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <p className="font-romantic-body text-[var(--romantic-silver)] text-sm">
              {completedQuestions.length} of {questions.length} memories unlocked
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
