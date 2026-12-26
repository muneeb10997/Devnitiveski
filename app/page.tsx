"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  ArrowRight, 
  Sparkles,
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { AINetworkCore } from "@/components/3d/AINetworkCore";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ExpandingServicePanels } from "@/components/ui/ExpandingServicePanels";
import { CaseStudySlider } from "@/components/ui/CaseStudySlider";
import { EngagementModelTabs } from "@/components/ui/EngagementModelTabs";
import { ScrollFilledHeadline } from "@/components/ui/ScrollFilledHeadline";

export default function HomePage() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <main className="relative">
      {/* Hero Section with AI Network */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background gradient only */}
        <div className="absolute inset-0 mesh-gradient opacity-30 z-0 pointer-events-none" />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
          {/* Desktop: Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
            {/* Left Column: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-6"
              >
                <Sparkles className="w-4 h-4 text-electric-400" />
                <span className="text-sm text-electric-400 font-medium">
                  Building Intelligent Solutions
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="font-bold mb-6 leading-tight"
              >
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-white via-electric-200 to-violet-200">
                  Transform Your Business
                </span>
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gradient mt-2">
                  With Intelligence
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-lg sm:text-xl text-gray-300 mb-8 max-w-xl"
              >
                {siteConfig.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8 lg:mb-0"
              >
                <Link href="/contact" className="btn-premium group w-full sm:w-auto">
                  Start Your Project
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/services" className="btn-glass w-full sm:w-auto">
                  Explore Services
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Column: AI Network Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="order-2 w-full h-[400px] sm:h-[500px] lg:h-[600px] relative"
            >
              {/* Container to prevent overflow */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <AINetworkCore />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievement Stats Section */}
      <section className="section-container relative bg-gradient-to-b from-navy-950 via-navy-900/50 to-navy-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {[
              { value: 100, suffix: '+', label: 'Projects Delivered', icon: '🚀' },
              { value: 98, suffix: '%', label: 'Client Satisfaction', icon: '⭐' },
              { value: 50, suffix: '+', label: 'Enterprise Clients', icon: '🏢' },
              { value: 24, suffix: '/7', label: 'Support Available', icon: '💬' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-glow p-6 sm:p-8 text-center group"
              >
                <div className="text-4xl sm:text-5xl mb-3">{stat.icon}</div>
                <div className="text-3xl sm:text-4xl font-bold text-gradient mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm sm:text-base text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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
              Our <span className="text-gradient">Expertise</span>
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
