"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  ShoppingCart,
  HeartPulse,
  Building2,
  GraduationCap,
  Factory,
  Briefcase,
  Landmark,
  Sparkles,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const iconMap: { [key: string]: any } = {
  "rocket": Rocket,
  "shopping-cart": ShoppingCart,
  "heart-pulse": HeartPulse,
  "building-2": Building2,
  "graduation-cap": GraduationCap,
  "factory": Factory,
  "briefcase": Briefcase,
  "landmark": Landmark
};

export function IndustriesShowcase() {
  return (
    <section className="section-container relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            <span className="text-sm font-medium text-electric-400">Industries We Serve</span>
          </div>

          <h2 className="heading-xl mb-6">
            Transforming Businesses
            <br />
            <span className="text-gradient">Across Industries</span>
          </h2>

          <p className="text-body-lg text-gray-300 max-w-3xl mx-auto">
            Specialized expertise and proven solutions tailored to the unique challenges of your industry
          </p>
        </motion.div>

        {/* Industries Grid - Staggered Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {siteConfig.industries.map((industry, index) => {
            const Icon = iconMap[industry.icon] || Briefcase;
            const delay = index * 0.08;
            
            // Create staggered pattern
            const isLarge = index % 7 === 0 || index % 7 === 3;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  duration: 0.6, 
                  delay,
                  type: "spring",
                  stiffness: 100
                }}
                className={`group relative ${isLarge ? 'md:col-span-2' : ''}`}
              >
                <Link href={`/industries#${industry.name.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="card-interactive h-full p-8 cursor-pointer">
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-electric-500/0 via-violet-500/0 to-electric-500/0 group-hover:from-electric-500/5 group-hover:via-violet-500/5 group-hover:to-electric-500/5 transition-all duration-500 rounded-2xl" />

                    {/* Content */}
                    <div className="relative z-10 flex flex-col h-full">
                      {/* Icon */}
                      <div className="mb-6">
                        <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-electric-500/10 to-violet-500/10 group-hover:from-electric-500/20 group-hover:to-violet-500/20 transition-all duration-300">
                          <Icon className="w-8 h-8 text-electric-400 group-hover:scale-110 transition-transform duration-300" />
                        </div>
                      </div>

                      {/* Text */}
                      <h3 className="heading-sm mb-3 group-hover:text-gradient transition-all duration-300">
                        {industry.name}
                      </h3>

                      <p className="text-gray-400 leading-relaxed mb-4 flex-1">
                        {industry.description}
                      </p>

                      {/* Hover indicator */}
                      <div className="flex items-center space-x-2 text-electric-400 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <span className="text-sm font-semibold">Learn more</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* Bottom accent */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-electric-500 via-violet-500 to-electric-500"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Corner glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-electric-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </Link>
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
          <div className="glass-card inline-flex items-center space-x-6 px-8 py-6 rounded-2xl">
            <div className="text-left">
              <p className="text-lg font-semibold mb-1">Don't see your industry?</p>
              <p className="text-sm text-gray-400">We adapt our solutions to any business model</p>
            </div>
            <Link href="/contact" className="btn-premium whitespace-nowrap">
              Discuss Your Project
            </Link>
          </div>
        </motion.div>

        {/* Decorative connecting dots */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          {[...Array(20)].map((_, i) => (
            <motion.circle
              key={i}
              cx={`${10 + (i * 5)}%`}
              cy={`${20 + Math.sin(i) * 30}%`}
              r="2"
              fill="url(#dotGradient)"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 0.3, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            />
          ))}
          <defs>
            <radialGradient id="dotGradient">
              <stop offset="0%" stopColor="#00b8e6" />
              <stop offset="100%" stopColor="#8b00e6" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
