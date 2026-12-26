"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, Code2, Brain, Workflow, Cloud, Lightbulb } from 'lucide-react';
import { siteConfig } from '@/config/site';

const iconMap = {
  code: Code2,
  brain: Brain,
  workflow: Workflow,
  cloud: Cloud,
  lightbulb: Lightbulb
};

export function ExpandingServicePanels() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {siteConfig.services.map((service, index) => {
        const Icon = iconMap[service.icon as keyof typeof iconMap];
        const isExpanded = expandedIndex === index;

        return (
          <motion.div
            key={service.id}
            className={`relative overflow-hidden rounded-2xl transition-all duration-500 cursor-pointer ${
              isExpanded ? 'card-glow' : 'glass'
            }`}
            onClick={() => setExpandedIndex(isExpanded ? null : index)}
            layout
          >
            {/* Header - Always visible */}
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center space-x-4 flex-1">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all ${
                  isExpanded 
                    ? 'bg-gradient-electric' 
                    : 'bg-gradient-to-br from-electric-500/20 to-violet-500/20'
                }`}>
                  <Icon className={`w-6 h-6 ${isExpanded ? 'text-white' : 'text-electric-400'}`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-1">
                    <span className="text-2xl font-bold text-gradient">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-xl font-bold">{service.name}</h3>
                  </div>
                  <p className="text-sm text-gray-400">{service.tagline}</p>
                </div>
              </div>

              <motion.div
                animate={{ rotate: isExpanded ? 90 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronRight className="w-6 h-6 text-electric-400" />
              </motion.div>
            </div>

            {/* Expanded Content */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="border-t border-white/10"
                >
                  <div className="p-6 pt-6">
                    <p className="text-gray-300 mb-6">{service.description}</p>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-sm font-semibold text-electric-400 mb-3">Key Features</h4>
                        <ul className="space-y-2">
                          {service.features.slice(0, 4).map((feature, i) => (
                            <li key={i} className="text-sm text-gray-300 flex items-start">
                              <span className="text-electric-400 mr-2">•</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-electric-400 mb-3">Benefits</h4>
                        <ul className="space-y-2">
                          {service.benefits.slice(0, 4).map((benefit, i) => (
                            <li key={i} className="text-sm text-gray-300 flex items-start">
                              <span className="text-electric-400 mr-2">✓</span>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link 
                      href={`/services/${service.id}`}
                      className="inline-flex items-center text-electric-400 hover:text-electric-300 transition-colors font-medium"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Explore {service.name}
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
