"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Users, Target, Zap } from 'lucide-react';

const engagementModels = [
  {
    id: 'fixed-price',
    title: 'Fixed Price Projects',
    icon: Target,
    description: 'Perfect for well-defined projects with clear scope and timelines',
    features: [
      'Fixed budget and timeline',
      'Detailed project specifications',
      'Milestone-based delivery',
      'Ideal for MVP development'
    ],
    bestFor: 'Startups with limited budgets and clear requirements'
  },
  {
    id: 'time-material',
    title: 'Time & Material',
    icon: Clock,
    description: 'Flexible engagement for evolving requirements and long-term projects',
    features: [
      'Pay for actual hours worked',
      'Flexible scope adjustments',
      'Transparent time tracking',
      'Scale team up or down'
    ],
    bestFor: 'Projects with changing requirements or uncertain scope'
  },
  {
    id: 'dedicated-team',
    title: 'Dedicated Team',
    icon: Users,
    description: 'Your extended team working exclusively on your project',
    features: [
      'Full-time dedicated resources',
      'Direct team communication',
      'Complete control and visibility',
      'Long-term collaboration'
    ],
    bestFor: 'Enterprises needing ongoing development support'
  },
  {
    id: 'hybrid',
    title: 'Hybrid Model',
    icon: Zap,
    description: 'Combines fixed-price phases with flexible time & material approach',
    features: [
      'Mix of fixed and flexible pricing',
      'Phased project delivery',
      'Risk mitigation',
      'Balanced approach'
    ],
    bestFor: 'Complex projects with both defined and evolving components'
  }
];

export function EngagementModelTabs() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Tab Headers */}
      <div className="flex flex-wrap gap-4 mb-8">
        {engagementModels.map((model, index) => {
          const Icon = model.icon;
          return (
            <button
              key={model.id}
              onClick={() => setActiveTab(index)}
              className={`relative flex-1 min-w-[200px] p-4 rounded-xl transition-all duration-300 ${
                activeTab === index
                  ? 'glass-strong'
                  : 'glass hover:glass-strong'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-5 h-5 ${activeTab === index ? 'text-electric-400' : 'text-gray-400'}`} />
                <span className={`font-semibold text-sm ${activeTab === index ? 'text-white' : 'text-gray-400'}`}>
                  {model.title}
                </span>
              </div>
              
              {activeTab === index && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-electric"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="card-glow p-8"
        >
          <div className="flex items-start space-x-6 mb-6">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-electric-500/20 to-violet-500/20 flex items-center justify-center flex-shrink-0">
              {(() => {
                const Icon = engagementModels[activeTab].icon;
                return <Icon className="w-8 h-8 text-electric-400" />;
              })()}
            </div>
            
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2">{engagementModels[activeTab].title}</h3>
              <p className="text-gray-400">{engagementModels[activeTab].description}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-sm font-semibold text-electric-400 mb-4">Key Features</h4>
              <ul className="space-y-3">
                {engagementModels[activeTab].features.map((feature, i) => (
                  <li key={i} className="flex items-start text-gray-300">
                    <span className="text-electric-400 mr-3">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-xl p-6">
              <h4 className="text-sm font-semibold text-electric-400 mb-3">Best For</h4>
              <p className="text-gray-300">{engagementModels[activeTab].bestFor}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
