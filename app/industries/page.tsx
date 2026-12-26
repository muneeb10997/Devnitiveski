"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function IndustriesPage() {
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
              <span className="text-sm text-electric-400 font-medium">Industries We Serve</span>
            </div>
            
            <h1 className="heading-display mb-6">
              Transforming
              <br />
              <span className="text-gradient">Every Industry</span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We deliver tailored technology solutions across diverse sectors, helping businesses innovate and thrive in the digital age.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section-container relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Technology Startups",
                icon: "🚀",
                description: "Build, scale, and launch your tech startup",
                benefits: [
                  "MVP development & rapid prototyping",
                  "Scalable cloud architecture",
                  "Modern tech stack & best practices",
                  "Investor-ready presentations"
                ],
                useCases: [
                  "SaaS platforms",
                  "Mobile applications",
                  "Web applications",
                  "AI-powered products"
                ]
              },
              {
                name: "E-commerce & Retail",
                icon: "🛒",
                description: "Modern commerce solutions",
                benefits: [
                  "Custom e-commerce platforms",
                  "Inventory & order management",
                  "Payment gateway integration",
                  "Mobile shopping experiences"
                ],
                useCases: [
                  "Online stores",
                  "Multi-vendor marketplaces",
                  "B2B platforms",
                  "Subscription services"
                ]
              },
              {
                name: "Healthcare & Medical",
                icon: "❤️",
                description: "HIPAA-compliant health tech",
                benefits: [
                  "Patient management systems",
                  "Telemedicine platforms",
                  "Medical record digitization",
                  "Healthcare analytics"
                ],
                useCases: [
                  "Hospital management",
                  "Doctor appointment apps",
                  "Medical billing",
                  "Health monitoring"
                ]
              },
              {
                name: "Financial Services",
                icon: "🏢",
                description: "Secure fintech solutions",
                benefits: [
                  "Banking applications",
                  "Payment processing",
                  "Financial analytics",
                  "Regulatory compliance"
                ],
                useCases: [
                  "Digital wallets",
                  "Lending platforms",
                  "Investment management",
                  "Cryptocurrency solutions"
                ]
              },
              {
                name: "Education & E-learning",
                icon: "🎓",
                description: "Digital learning platforms",
                benefits: [
                  "Learning management systems",
                  "Virtual classrooms",
                  "Student tracking",
                  "Interactive content"
                ],
                useCases: [
                  "Online courses",
                  "School management",
                  "Tutoring platforms",
                  "Skill development"
                ]
              },
              {
                name: "Manufacturing & Logistics",
                icon: "🏭",
                description: "Smart operations management",
                benefits: [
                  "Supply chain optimization",
                  "Inventory tracking",
                  "IoT integration",
                  "Predictive maintenance"
                ],
                useCases: [
                  "Warehouse management",
                  "Fleet tracking",
                  "Production planning",
                  "Quality control"
                ]
              },
              {
                name: "Professional Services",
                icon: "💼",
                description: "Client management systems",
                benefits: [
                  "CRM solutions",
                  "Project management",
                  "Time tracking",
                  "Invoicing & billing"
                ],
                useCases: [
                  "Law firms",
                  "Consulting agencies",
                  "Accounting firms",
                  "Marketing agencies"
                ]
              },
              {
                name: "Real Estate",
                icon: "🏘️",
                description: "Property technology solutions",
                benefits: [
                  "Property listing platforms",
                  "Virtual tours",
                  "Lead management",
                  "Document automation"
                ],
                useCases: [
                  "Real estate portals",
                  "Property management",
                  "Rental platforms",
                  "Smart home systems"
                ]
              },
              {
                name: "Government & NGOs",
                icon: "🏛️",
                description: "Transparent digital systems",
                benefits: [
                  "Citizen portals",
                  "Process automation",
                  "Data transparency",
                  "Public service delivery"
                ],
                useCases: [
                  "E-governance platforms",
                  "Public databases",
                  "Service applications",
                  "Reporting systems"
                ]
              }
            ].map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="card-glow p-8 group hover:scale-105 transition-transform"
              >
                <div className="text-6xl mb-6 text-center">{industry.icon}</div>
                
                <h3 className="text-2xl font-bold mb-3 group-hover:text-gradient transition-all">
                  {industry.name}
                </h3>
                
                <p className="text-gray-400 mb-6">{industry.description}</p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-electric-400 mb-3">Key Solutions:</h4>
                  <ul className="space-y-2">
                    {industry.benefits.map((benefit, i) => (
                      <li key={i} className="text-sm text-gray-300 flex items-start">
                        <span className="text-electric-400 mr-2">•</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-electric-500/20">
                  <h4 className="text-sm font-semibold text-electric-400 mb-2">Use Cases:</h4>
                  <div className="flex flex-wrap gap-2">
                    {industry.useCases.map((useCase, i) => (
                      <span key={i} className="text-xs glass px-3 py-1 rounded-full">
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container relative bg-gradient-to-b from-transparent via-navy-900/50 to-transparent">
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
                Ready to Innovate in Your Industry?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's discuss how we can help you leverage technology to transform your business operations and customer experiences.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact" className="btn-premium group">
                  Start Your Project
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/services" className="btn-glass">
                  View Our Services
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
