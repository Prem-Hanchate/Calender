import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Orb {
  id: number;
  size: number;
  x: number;
  y: number;
  color: string;
  duration: number;
  delay: number;
}

const FloatingOrbs: React.FC = () => {
  const [orbs, setOrbs] = useState<Orb[]>([]);

  useEffect(() => {
    const colors = [
      'rgba(20, 184, 166, 0.3)',   // teal
      'rgba(16, 185, 129, 0.3)',   // green
      'rgba(52, 211, 153, 0.3)',   // emerald
      'rgba(96, 165, 250, 0.3)',   // blue
      'rgba(168, 85, 247, 0.3)',   // purple
      'rgba(236, 72, 153, 0.3)',   // pink
    ];

    const generateOrbs = () => {
      const newOrbs: Orb[] = [];
      for (let i = 0; i < 15; i++) {
        newOrbs.push({
          id: i,
          size: Math.random() * 60 + 20,
          x: Math.random() * 100,
          y: Math.random() * 100,
          color: colors[Math.floor(Math.random() * colors.length)],
          duration: Math.random() * 10 + 8,
          delay: Math.random() * 2,
        });
      }
      setOrbs(newOrbs);
    };

    generateOrbs();
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full blur-xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            backgroundColor: orb.color,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, -15, 0],
            scale: [1, 1.2, 0.8, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export default FloatingOrbs;
