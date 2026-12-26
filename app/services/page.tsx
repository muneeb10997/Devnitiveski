"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Code2,
  Brain,
  Workflow,
  Cloud,
  Lightbulb,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Zap
} from "lucide-react";
import { siteConfig } from "@/config/site";

const iconMap = {
  code: Code2,
  brain: Brain,
  workflow: Workflow,
  cloud: Cloud,
  lightbulb: Lightbulb
};

export default function ServicesPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-40" />
        
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-electric-400" />
              <span className="text-sm text-electric-400 font-medium">Our Services</span>
            </div>
            
            <h1 className="heading-display mb-6">
              Technology Solutions
              <br />
              <span className="text-gradient">That Drive Results</span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive services designed to accelerate your digital transformation and business growth
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-container relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {siteConfig.services.map((service, index) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap];
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <div className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                    {/* Content */}
                    <div className={!isEven ? 'lg:order-2' : ''}>
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-electric-500/20 to-violet-500/20 flex items-center justify-center">
                          <Icon className="w-8 h-8 text-electric-400" />
                        </div>
                        <div>
                          <div className="text-sm text-electric-400 font-medium mb-1">
                            {service.tagline}
                          </div>
                          <h2 className="text-3xl font-bold">{service.name}</h2>
                        </div>
                      </div>

                      <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Features Grid */}
                      <div className="grid sm:grid-cols-2 gap-4 mb-8">
                        {service.features.map((feature, i) => (
                          <div key={i} className="flex items-start space-x-3">
                            <Zap className="w-5 h-5 text-electric-400 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-300 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <Link
                        href={`/services/${service.id}`}
                        className="btn-premium group inline-flex"
                      >
                        Learn More
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>

                    {/* Visual Card */}
                    <div className={!isEven ? 'lg:order-1' : ''}>
                      <div className="card-glow p-8 h-full">
                        <div className="space-y-6">
                          <div>
                            <h3 className="text-lg font-semibold mb-4 text-electric-400">
                              Key Benefits
                            </h3>
                            <div className="space-y-3">
                              {service.benefits.map((benefit, i) => (
                                <div key={i} className="flex items-start space-x-3 glass rounded-lg p-3">
                                  <CheckCircle2 className="w-5 h-5 text-electric-400 flex-shrink-0 mt-0.5" />
                                  <span className="text-gray-300 text-sm">{benefit}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Stats/Highlights */}
                          <div className="pt-6 border-t border-electric-500/20">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="text-center glass rounded-lg p-4">
                                <div className="text-2xl font-bold text-gradient mb-1">Fast</div>
                                <div className="text-xs text-gray-400">Delivery</div>
                              </div>
                              <div className="text-center glass rounded-lg p-4">
                                <div className="text-2xl font-bold text-gradient mb-1">24/7</div>
                                <div className="text-xs text-gray-400">Support</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  {index < siteConfig.services.length - 1 && (
                    <div className="mt-16 h-px bg-gradient-to-r from-transparent via-electric-500/50 to-transparent" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="section-container relative bg-gradient-to-b from-transparent via-navy-900/50 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-xl mb-6">
              Technologies <span className="text-gradient">We Master</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We work with modern, proven technologies to build scalable solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {siteConfig.technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                className="card-premium text-center p-6 group hover:scale-105"
              >
                <div className="text-sm text-electric-400 mb-2">{tech.category}</div>
                <div className="font-semibold">{tech.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
            
            <div className="relative z-10 text-center py-16 px-6">
              <Sparkles className="w-16 h-16 text-electric-400 mx-auto mb-6" />
              <h2 className="heading-lg mb-6">
                Let's Build Something Amazing
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Ready to transform your business with our services? Let's discuss your project.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact" className="btn-premium">
                  Start Your Project
                </Link>
                <Link href="/portfolio" className="btn-glass">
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
