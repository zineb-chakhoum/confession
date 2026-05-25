import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  type: 'star' | 'heart' | 'sparkle';
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      twinkle: number;
    }> = [];

    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random(),
        twinkle: Math.random() * Math.PI * 2,
      });
    }

    function animate() {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.twinkle += 0.02;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        const twinkleOpacity = (Math.sin(particle.twinkle) + 1) / 2;
        ctx.fillStyle = `rgba(248, 248, 255, ${twinkleOpacity * 0.6})`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgba(139, 10, 26, ${twinkleOpacity})`;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const floatingElements: Particle[] = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 30 + 10,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 5,
    type: ['star', 'heart', 'sparkle'][Math.floor(Math.random() * 3)] as 'star' | 'heart' | 'sparkle',
  }));

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
      />

      {floatingElements.map((particle) => (
        <motion.div
          key={particle.id}
          className="fixed pointer-events-none opacity-20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 360],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {particle.type === 'heart' && (
            <div className="text-[var(--romantic-burgundy)]" style={{ fontSize: particle.size }}>
              ♥
            </div>
          )}
          {particle.type === 'star' && (
            <div className="text-[var(--romantic-silver)]" style={{ fontSize: particle.size }}>
              ✦
            </div>
          )}
          {particle.type === 'sparkle' && (
            <div className="text-[var(--romantic-white-glow)]" style={{ fontSize: particle.size }}>
              ✨
            </div>
          )}
        </motion.div>
      ))}

      <div className="fixed inset-0 pointer-events-none z-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 20% 30%, rgba(139, 10, 26, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(45, 27, 61, 0.15) 0%, transparent 50%)',
            animation: 'fog-drift 30s ease-in-out infinite',
          }}
        />
      </div>
    </>
  );
}
