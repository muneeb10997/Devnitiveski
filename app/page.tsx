"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  ArrowRight, 
  Sparkles,
  Zap,
  TrendingUp,
  Shield,
  Rocket,
  ChevronRight
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { DigitalUniverse } from "@/components/3d/DigitalUniverse";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { CapabilitiesShowcase } from "@/components/ui/CapabilitiesShowcase";
import { WhyChooseUs } from "@/components/ui/WhyChooseUs";
import { TechStackVisualization } from "@/components/ui/TechStackVisualization";
import { ExpandingServicePanels } from "@/components/ui/ExpandingServicePanels";
import { CaseStudySlider } from "@/components/ui/CaseStudySlider";
import { EngagementModelTabs } from "@/components/ui/EngagementModelTabs";
import { ScrollFilledHeadline } from "@/components/ui/ScrollFilledHeadline";

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <main ref={containerRef} className="relative">
      {/* Immersive Hero Section with 3D Digital Universe */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* 3D Background - Full bleed */}
        <div className="absolute inset-0 z-0">
          <DigitalUniverse />
        </div>

        {/* Gradient overlays for depth */}
        <div className="absolute inset-0 z-[1] pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/40 via-navy-950/20 to-navy-950/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/60 via-transparent to-navy-950/60" />
        </div>

        {/* Hero Content */}
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32"
        >
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 glass-card px-5 py-2.5 rounded-full mb-8"
            >
              <Sparkles className="w-4 h-4 text-electric-400" />
              <span className="text-sm font-medium text-electric-400">
                {siteConfig.tagline}
              </span>
            </motion.div>

            {/* Main Headline - New powerful copy */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="heading-display mb-8 leading-[1.1]"
            >
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-white via-electric-200 to-white">
                Engineering Intelligent
              </span>
              <span className="block text-gradient mt-2">
                Technology
              </span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-white via-violet-200 to-white mt-2">
                Accelerating What's Next
              </span>
            </motion.h1>

            {/* Supporting copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-body-lg text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              {siteConfig.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            >
              <Link href="/contact" className="btn-premium group text-lg px-10 py-5">
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/services" className="btn-glass text-lg px-10 py-5">
                Explore Capabilities
              </Link>
            </motion.div>

            {/* Key metrics - Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto"
            >
              {siteConfig.stats.map((stat, index) => (
                <div
                  key={index}
                  className="glass-card p-6 rounded-2xl text-center hover:scale-105 transition-transform duration-300"
                >
                  <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                    <AnimatedCounter end={parseInt(stat.value)} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-gray-400">{stat.description}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="flex flex-col items-center space-y-2">
            <span className="text-xs text-gray-400 uppercase tracking-wider">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-10 rounded-full border-2 border-electric-400/50 flex items-start justify-center p-2"
            >
              <motion.div className="w-1 h-2 rounded-full bg-electric-400" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Interactive Capabilities Showcase */}
      <CapabilitiesShowcase />

      {/* Why Choose DEVNITIVESKI - Premium Visual Storytelling */}
      <WhyChooseUs />

      {/* Expanding Service Panels Section */}
      <section className="section-container relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Our <span className="text-gradient">Services</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
              Comprehensive technology solutions designed to accelerate your digital transformation
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ExpandingServicePanels />
          </motion.div>
        </div>
      </section>

      {/* Technology Stack Visualization */}
      <TechStackVisualization />

      {/* Scroll-Filled Headline */}
      <section className="section-container relative bg-gradient-to-b from-transparent via-navy-900/50 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFilledHeadline 
            text="Innovation at Every Step"
            className="text-center mb-20"
          />
        </div>
      </section>

      {/* Case Studies Slider */}
      <section className="section-container relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Success <span className="text-gradient">Stories</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
              Real projects delivering measurable impact for businesses
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CaseStudySlider />
          </motion.div>
        </div>
      </section>

      {/* Engagement Models with Tabs */}
      <section className="section-container relative bg-gradient-to-b from-transparent via-navy-900/50 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Engagement <span className="text-gradient">Models</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
              Flexible collaboration approaches tailored to your business needs
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <EngagementModelTabs />
          </motion.div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="section-container relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Our <span className="text-gradient">Development Process</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
              A proven methodology that delivers results, from concept to launch and beyond
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            {siteConfig.process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative mb-8 sm:mb-12 last:mb-0"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-electric flex items-center justify-center glow-effect">
                      <span className="text-xl sm:text-2xl font-bold text-white">{step.step}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 glass rounded-2xl p-4 sm:p-6 group hover:glass-strong transition-all">
                    <h3 className="text-lg sm:text-2xl font-bold mb-2 sm:mb-3 transition-all duration-300">
                      {step.name}
                    </h3>
                    <p className="text-gray-400 text-sm sm:text-base">{step.description}</p>
                  </div>
                </div>

                {index < siteConfig.process.length - 1 && (
                  <div className="ml-6 sm:ml-8 h-8 sm:h-12 w-0.5 bg-gradient-to-b from-electric-500 to-violet-500 opacity-50" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section-container relative bg-gradient-to-b from-transparent via-navy-900/50 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Industries <span className="text-gradient">We Serve</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
              Delivering tailored technology solutions across diverse sectors
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {siteConfig.industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="card-premium text-center p-4 sm:p-6"
              >
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">
                  {industry.icon === 'rocket' && '🚀'}
                  {industry.icon === 'shopping-cart' && '🛒'}
                  {industry.icon === 'heart-pulse' && '❤️'}
                  {industry.icon === 'building-2' && '🏢'}
                  {industry.icon === 'graduation-cap' && '🎓'}
                  {industry.icon === 'factory' && '🏭'}
                  {industry.icon === 'briefcase' && '💼'}
                  {industry.icon === 'landmark' && '🏛️'}
                </div>
                <h3 className="font-semibold text-sm sm:text-base mb-1">{industry.name}</h3>
                <p className="text-xs text-gray-400 hidden sm:block">{industry.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-8 sm:mt-12"
          >
            <Link href="/industries" className="btn-glass group">
              View All Industries
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-container relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl"
          >
            <div className="absolute inset-0 mesh-gradient opacity-80" />
            <div className="absolute inset-0 glass-strong" />
            
            <div className="relative z-10 text-center py-12 sm:py-20 px-4 sm:px-6">
              <Sparkles className="w-12 h-12 sm:w-16 sm:h-16 text-electric-400 mx-auto mb-4 sm:mb-6" />
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto">
                Let's discuss how we can help you achieve your goals with intelligent technology solutions.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact" className="btn-premium group w-full sm:w-auto">
                  Start Your Project
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/portfolio" className="btn-glass w-full sm:w-auto">
                  View Our Work
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
