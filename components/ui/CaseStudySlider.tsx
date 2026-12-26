"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const caseStudies = [
  {
    id: 1,
    title: 'AI-Powered Analytics Platform',
    client: 'Healthcare Tech Startup',
    industry: 'Healthcare',
    challenge: 'Manual data processing taking 40+ hours weekly, affecting decision-making speed',
    solution: 'Built AI-powered analytics platform with real-time dashboards and predictive insights',
    results: [
      '90% reduction in data processing time',
      'Real-time insights enabling faster decisions',
      '50% improvement in operational efficiency'
    ],
    technologies: ['React', 'Python', 'TensorFlow', 'AWS'],
    color: 'electric'
  },
  {
    id: 2,
    title: 'E-Commerce Mobile App',
    client: 'Retail Company',
    industry: 'Retail',
    challenge: 'Low mobile conversion rates and poor user experience on existing mobile site',
    solution: 'Developed native iOS and Android apps with personalized recommendations and seamless checkout',
    results: [
      '3x increase in mobile conversions',
      '45% higher average order value',
      '4.8★ app store rating'
    ],
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Stripe'],
    color: 'violet'
  },
  {
    id: 3,
    title: 'Cloud Infrastructure Modernization',
    client: 'Manufacturing Enterprise',
    industry: 'Manufacturing',
    challenge: 'Legacy on-premise systems causing scalability issues and high maintenance costs',
    solution: 'Migrated to AWS cloud with Kubernetes orchestration and automated CI/CD pipelines',
    results: [
      '60% reduction in infrastructure costs',
      '99.9% uptime achieved',
      '80% faster deployment cycles'
    ],
    technologies: ['AWS', 'Kubernetes', 'Docker', 'Terraform'],
    color: 'electric'
  }
];

export function CaseStudySlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = caseStudies.length - 1;
      if (nextIndex >= caseStudies.length) nextIndex = 0;
      return nextIndex;
    });
  };

  const currentStudy = caseStudies[currentIndex];

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-3xl">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="card-glow p-8 md:p-12"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
              <div className="flex-1">
                <div className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-electric-500/20 text-electric-400 mb-4">
                  {currentStudy.industry}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-2">{currentStudy.title}</h3>
                <p className="text-electric-400">{currentStudy.client}</p>
              </div>
              
              <div className="text-6xl font-bold text-gradient opacity-20">
                {String(currentIndex + 1).padStart(2, '0')}
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Challenge & Solution */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-electric-400 mb-3">Challenge</h4>
                  <p className="text-gray-300">{currentStudy.challenge}</p>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-electric-400 mb-3">Solution</h4>
                  <p className="text-gray-300">{currentStudy.solution}</p>
                </div>
              </div>

              {/* Results */}
              <div>
                <h4 className="text-sm font-semibold text-electric-400 mb-4">Key Results</h4>
                <ul className="space-y-3">
                  {currentStudy.results.map((result, i) => (
                    <li key={i} className="flex items-start glass rounded-lg p-3">
                      <span className="text-electric-400 mr-3 mt-0.5">✓</span>
                      <span className="text-gray-300">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Technologies */}
            <div>
              <h4 className="text-sm font-semibold text-electric-400 mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {currentStudy.technologies.map((tech, i) => (
                  <span key={i} className="px-3 py-1 rounded-full glass text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between mt-6">
        <button
          onClick={() => paginate(-1)}
          className="w-12 h-12 rounded-full glass hover:glass-strong transition-all flex items-center justify-center group"
          aria-label="Previous case study"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        </button>

        {/* Dots Indicator */}
        <div className="flex space-x-2">
          {caseStudies.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'w-8 bg-gradient-electric'
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to case study ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => paginate(1)}
          className="w-12 h-12 rounded-full glass hover:glass-strong transition-all flex items-center justify-center group"
          aria-label="Next case study"
        >
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
