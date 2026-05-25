import { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'motion/react';
import { ParticleBackground } from './components/ParticleBackground';
import { IntroScreen } from './components/IntroScreen';
import { QuizSection } from './components/QuizSection';
import { UnlockSequence } from './components/UnlockSequence';
import { BookSection } from './components/BookSection';
import { VideoMemorySection } from './components/VideoMemorySection';
import { FinalPage } from './components/FinalPage';
import { HiddenLoveNotes } from './components/HiddenLoveNotes';
import { MusicControl } from './components/MusicControl';

type Section = 'intro' | 'quiz' | 'unlock' | 'book' | 'video' | 'final';

export default function App() {
  const [currentSection, setCurrentSection] = useState<Section>('intro');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('/music/background-music.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const startExperience = () => {
    setCurrentSection('quiz');

    if (audioRef.current && !isMusicPlaying) {
      audioRef.current.play().catch((error) => {
        console.log('Audio autoplay prevented:', error);
      });
      setIsMusicPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      } else {
        audioRef.current.play().catch((error) => {
          console.log('Audio play error:', error);
        });
        setIsMusicPlaying(true);
      }
    }
  };

  const handleQuizComplete = () => {
    setCurrentSection('unlock');
    setTimeout(() => {
      setCurrentSection('book');
    }, 4000);
  };

  const handleBookComplete = () => {
    setCurrentSection('video');
  };

  const handleVideoComplete = () => {
    setCurrentSection('final');
  };

  return (
    <div className="relative size-full bg-romantic-gradient overflow-hidden">
      <ParticleBackground />

      {currentSection !== 'intro' && (
        <MusicControl isPlaying={isMusicPlaying} onToggle={toggleMusic} />
      )}

      {(currentSection === 'book' || currentSection === 'video' || currentSection === 'final') && (
        <HiddenLoveNotes />
      )}

      <AnimatePresence mode="wait">
        {currentSection === 'intro' && (
          <IntroScreen key="intro" onStart={startExperience} />
        )}

        {currentSection === 'quiz' && (
          <QuizSection key="quiz" onComplete={handleQuizComplete} />
        )}

        {currentSection === 'unlock' && (
          <UnlockSequence key="unlock" onComplete={() => {}} />
        )}

        {currentSection === 'book' && (
          <BookSection key="book" onComplete={handleBookComplete} />
        )}

        {currentSection === 'video' && (
          <VideoMemorySection key="video" onComplete={handleVideoComplete} />
        )}

        {currentSection === 'final' && (
          <FinalPage key="final" />
        )}
      </AnimatePresence>

      <div className="fixed bottom-4 md:bottom-8 right-4 md:right-8 z-50">
        <p className="font-romantic-body text-xs text-[var(--romantic-silver)] opacity-40">
          Made with love 🤍
        </p>
      </div>
    </div>
  );
}
