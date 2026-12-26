"use client";

import { motion } from 'framer-motion';

const technologies = [
  { name: 'React', icon: '⚛️', angle: 0 },
  { name: 'Node.js', icon: '🟢', angle: 60 },
  { name: 'Python', icon: '🐍', angle: 120 },
  { name: 'AWS', icon: '☁️', angle: 180 },
  { name: 'Docker', icon: '🐳', angle: 240 },
  { name: 'AI', icon: '🤖', angle: 300 },
];

export function OrbitingTech() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Center core */}
      <div className="absolute w-20 h-20 rounded-full bg-gradient-electric glow-effect flex items-center justify-center z-10">
        <span className="text-3xl">⚡</span>
      </div>

      {/* Orbiting items */}
      {technologies.map((tech, index) => (
        <motion.div
          key={tech.name}
          className="absolute"
          style={{
            width: '60px',
            height: '60px',
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
            delay: -(index * 20) / technologies.length,
          }}
        >
          <motion.div
            className="glass rounded-xl w-full h-full flex items-center justify-center cursor-pointer hover:glass-strong transition-all"
            style={{
              transform: `translateX(${Math.cos((tech.angle * Math.PI) / 180) * 150}px) translateY(${Math.sin((tech.angle * Math.PI) / 180) * 150}px)`,
            }}
            whileHover={{ scale: 1.2 }}
            animate={{
              rotate: -360,
            }}
            transition={{
              rotate: {
                duration: 20,
                repeat: Infinity,
                ease: "linear",
                delay: -(index * 20) / technologies.length,
              },
            }}
          >
            <span className="text-2xl">{tech.icon}</span>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
