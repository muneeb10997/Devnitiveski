"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Target,
  Eye,
  ShieldCheck,
  TrendingUp,
  Handshake,
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { siteConfig } from "@/config/site";

const iconMap: { [key: string]: any } = {
  "code-2": Code2,
  "target": Target,
  "eye": Eye,
  "shield-check": ShieldCheck,
  "trending-up": TrendingUp,
  "handshake": Handshake
};

export function WhyChooseUs() {
  return (
    <section className="section-container relative bg-gradient-to-b from-transparent via-navy-900/30 to-transparent overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-electric-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl" />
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
            <span className="text-sm font-medium text-electric-400">Why Partner With Us</span>
          </div>

          <h2 className="heading-xl mb-6">
            Your Success Is
            <br />
            <span className="text-gradient">Our Mission</span>
          </h2>

          <p className="text-body-lg text-gray-300 max-w-3xl mx-auto">
            We're not just another software agency—we're your long-term technology partner committed to delivering measurable business results
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {siteConfig.whyChooseUs.map((reason, index) => {
            const Icon = iconMap[reason.icon] || CheckCircle2;
            const delay = index * 0.1;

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
                className="group relative"
              >
                {/* Card with premium effects */}
                <div className="glass-card p-8 h-full relative overflow-hidden hover:scale-105 transition-all duration-500">
                  {/* Animated gradient background on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-electric-500/10 via-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={false}
                  />

                  {/* Icon with glow effect */}
                  <div className="relative mb-6">
                    <motion.div
                      className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-electric-500/20 to-violet-500/20 relative"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Icon className="w-8 h-8 text-electric-400 relative z-10" />
                      
                      {/* Icon glow */}
                      <motion.div
                        className="absolute inset-0 blur-xl bg-electric-500 opacity-0 group-hover:opacity-50 transition-opacity duration-500"
                        initial={false}
                      />
                    </motion.div>

                    {/* Number badge */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-electric flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="heading-sm mb-3 group-hover:text-gradient transition-all duration-300">
                      {reason.title}
                    </h3>
                    
                    <p className="text-gray-400 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>

                  {/* Bottom accent line */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-electric-500 via-violet-500 to-electric-500 opacity-0 group-hover:opacity-100"
                    initial={false}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Corner decoration */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-electric-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16 md:mt-20"
        >
          <div className="glass-card p-8 md:p-12 max-w-4xl mx-auto rounded-3xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-left flex-1">
                <h3 className="heading-md mb-3 text-gradient">
                  Ready to Build Something Extraordinary?
                </h3>
                <p className="text-gray-400">
                  Let's discuss how we can help accelerate your business with intelligent technology solutions.
                </p>
              </div>
              
              <a
                href="/contact"
                className="btn-premium px-8 py-4 whitespace-nowrap"
              >
                Schedule a Consultation
              </a>
            </div>
          </div>
        </motion.div>

        {/* Animated connecting lines (decorative) */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.path
            d="M 0 50 Q 25 25, 50 50 T 100 50"
            stroke="url(#gradient)"
            strokeWidth="2"
            fill="none"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.3 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00b8e6" />
              <stop offset="100%" stopColor="#8b00e6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
