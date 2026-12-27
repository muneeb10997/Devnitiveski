"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Code2,
  Database,
  Cloud,
  Cpu,
  Layers,
  Zap
} from "lucide-react";
import { siteConfig } from "@/config/site";

const categories = [
  {
    id: "frontend",
    name: "Frontend",
    icon: Layers,
    color: "electric",
    gradient: "from-electric-500 to-cyan-500",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular"]
  },
  {
    id: "backend",
    name: "Backend",
    icon: Code2,
    color: "violet",
    gradient: "from-violet-500 to-purple-500",
    technologies: ["Node.js", "Python", "Django", "FastAPI", "Express", "NestJS"]
  },
  {
    id: "database",
    name: "Database",
    icon: Database,
    color: "electric",
    gradient: "from-cyan-500 to-blue-500",
    technologies: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch", "Firebase"]
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    icon: Cloud,
    color: "violet",
    gradient: "from-blue-500 to-indigo-500",
    technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform"]
  },
  {
    id: "ai",
    name: "AI & ML",
    icon: Cpu,
    color: "electric",
    gradient: "from-purple-500 to-pink-500",
    technologies: ["OpenAI", "TensorFlow", "PyTorch", "LangChain", "Hugging Face", "Scikit-learn"]
  },
  {
    id: "tools",
    name: "Tools & More",
    icon: Zap,
    color: "violet",
    gradient: "from-pink-500 to-red-500",
    technologies: ["Git", "GitHub Actions", "Jest", "Cypress", "Webpack", "Vite"]
  }
];

export function TechStackVisualization() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="section-container relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-electric-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-electric-400" />
            <span className="text-sm font-medium text-electric-400">Technology Stack</span>
          </div>

          <h2 className="heading-xl mb-6">
            Powered By
            <br />
            <span className="text-gradient">Modern Technology</span>
          </h2>

          <p className="text-body-lg text-gray-300 max-w-3xl mx-auto">
            We leverage cutting-edge tools and frameworks to build scalable, performant, and future-proof solutions
          </p>
        </motion.div>

        {/* Interactive Category Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 mb-12">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(isActive ? null : category.id)}
                className={`group relative p-6 rounded-2xl transition-all duration-300 ${
                  isActive 
                    ? 'glass-card border-2 border-electric-400/50' 
                    : 'glass-card hover:border-electric-400/30'
                }`}
              >
                {/* Gradient background on active */}
                {isActive && (
                  <motion.div
                    layoutId="activeCategory"
                    className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-10 rounded-2xl`}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}

                {/* Icon */}
                <div className="relative z-10 flex flex-col items-center space-y-3">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.gradient} bg-opacity-20`}>
                    <Icon className={`w-6 h-6 text-${category.color}-400`} />
                  </div>
                  
                  <span className="text-sm font-semibold text-center">
                    {category.name}
                  </span>

                  {/* Tech count badge */}
                  <span className="text-xs text-gray-500">
                    {category.technologies.length} tools
                  </span>
                </div>

                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-electric-400"
                    layoutId="activeIndicator"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Technology Display Area */}
        <AnimatePresence mode="wait">
          {activeCategory ? (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="glass-card p-8 md:p-12 rounded-3xl"
            >
              {(() => {
                const category = categories.find(c => c.id === activeCategory);
                if (!category) return null;

                return (
                  <>
                    {/* Category header */}
                    <div className="flex items-center space-x-4 mb-8">
                      <div className={`p-4 rounded-2xl bg-gradient-to-br ${category.gradient} bg-opacity-20`}>
                        <category.icon className={`w-8 h-8 text-${category.color}-400`} />
                      </div>
                      <div>
                        <h3 className="heading-md text-gradient">{category.name}</h3>
                        <p className="text-sm text-gray-400">Technologies we use</p>
                      </div>
                    </div>

                    {/* Technologies grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {category.technologies.map((tech, index) => (
                        <motion.div
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          onHoverStart={() => setHoveredTech(tech)}
                          onHoverEnd={() => setHoveredTech(null)}
                          className="relative group"
                        >
                          <div className={`
                            p-4 rounded-xl text-center transition-all duration-300
                            ${hoveredTech === tech 
                              ? 'bg-gradient-to-br ' + category.gradient + ' bg-opacity-20 scale-105' 
                              : 'bg-white/5 hover:bg-white/10'
                            }
                          `}>
                            <span className="text-sm font-medium">
                              {tech}
                            </span>

                            {/* Hover glow */}
                            {hoveredTech === tech && (
                              <motion.div
                                className={`absolute inset-0 blur-xl bg-${category.color}-500 opacity-30 rounded-xl`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.3 }}
                                transition={{ duration: 0.2 }}
                              />
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12"
            >
              <div className="inline-flex items-center space-x-2 text-gray-400">
                <Zap className="w-5 h-5" />
                <span>Select a category to explore our technology stack</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { label: "Modern Frameworks", value: "20+", icon: Layers },
            { label: "Cloud Platforms", value: "3", icon: Cloud },
            { label: "AI/ML Tools", value: "15+", icon: Cpu },
            { label: "DevOps Tools", value: "10+", icon: Zap }
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-card p-6 rounded-2xl text-center group hover:scale-105 transition-transform duration-300"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-electric-400" />
              <div className="text-2xl md:text-3xl font-bold text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
