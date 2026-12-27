"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Code2,
  Brain,
  Workflow,
  Cloud,
  Sparkles,
  Zap,
  Lock,
  TrendingUp,
  Database,
  Boxes
} from "lucide-react";

const capabilities = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Enterprise-grade applications built with modern architecture, scalable design, and clean code.",
    features: ["Web & Mobile Apps", "SaaS Platforms", "API Development"],
    color: "electric",
    gradient: "from-electric-500 to-cyan-500"
  },
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description: "Intelligent systems that learn, adapt, and deliver insights—from chatbots to predictive analytics.",
    features: ["AI Agents", "ML Models", "NLP Solutions"],
    color: "violet",
    gradient: "from-violet-500 to-purple-500"
  },
  {
    icon: Workflow,
    title: "Business Automation",
    description: "Eliminate manual work with intelligent workflows, integrations, and process optimization.",
    features: ["RPA", "Workflow Engine", "Integration Hub"],
    color: "electric",
    gradient: "from-cyan-500 to-blue-500"
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description: "Modern cloud architecture with CI/CD, container orchestration, and auto-scaling capabilities.",
    features: ["AWS/Azure/GCP", "Kubernetes", "DevOps"],
    color: "violet",
    gradient: "from-blue-500 to-indigo-500"
  },
  {
    icon: Database,
    title: "Data Engineering",
    description: "Transform raw data into actionable insights with modern data pipelines and analytics.",
    features: ["ETL Pipelines", "Data Lakes", "Analytics"],
    color: "electric",
    gradient: "from-teal-500 to-cyan-500"
  },
  {
    icon: Lock,
    title: "Security & Compliance",
    description: "Enterprise-grade security, encryption, compliance frameworks, and vulnerability management.",
    features: ["HIPAA/GDPR", "Penetration Testing", "Security Audits"],
    color: "violet",
    gradient: "from-red-500 to-pink-500"
  }
];

export function CapabilitiesShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={containerRef} className="section-container relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 mesh-gradient opacity-20 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-electric-400" />
            <span className="text-sm font-medium text-electric-400">Core Capabilities</span>
          </div>
          
          <h2 className="heading-xl mb-6">
            Technology Solutions
            <br />
            <span className="text-gradient">That Drive Results</span>
          </h2>
          
          <p className="text-body-lg text-gray-300 max-w-3xl mx-auto">
            Comprehensive expertise across the full technology stack—from intelligent AI systems to scalable cloud infrastructure
          </p>
        </motion.div>

        {/* Capabilities grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            const delay = index * 0.1;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay }}
                className="group relative"
              >
                {/* Card */}
                <div className="card-interactive h-full p-8 relative overflow-hidden">
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${capability.gradient}`} />
                  
                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${capability.gradient} bg-opacity-10`}>
                      <Icon className={`w-8 h-8 text-${capability.color}-400`} />
                    </div>
                    
                    {/* Decorative glow */}
                    <motion.div
                      className={`absolute inset-0 blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 bg-${capability.color}-500`}
                      initial={false}
                    />
                  </div>

                  {/* Content */}
                  <h3 className="heading-sm mb-3 group-hover:text-gradient transition-all duration-300">
                    {capability.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {capability.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {capability.features.map((feature, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center space-x-1 text-xs px-3 py-1.5 rounded-full glass-card"
                      >
                        <Zap className={`w-3 h-3 text-${capability.color}-400`} />
                        <span className="text-gray-300">{feature}</span>
                      </span>
                    ))}
                  </div>

                  {/* Hover indicator */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-electric-500 to-violet-500"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-6">
            <span className="text-gray-400">Ready to transform your business?</span>
            <a
              href="/services"
              className="inline-flex items-center space-x-2 text-electric-400 hover:text-electric-300 transition-colors group"
            >
              <span className="font-semibold">Explore All Services</span>
              <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 right-10 w-32 h-32 bg-electric-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-20 left-10 w-40 h-40 bg-violet-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
    </section>
  );
}
