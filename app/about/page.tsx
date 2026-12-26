"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Heart,
  Users,
  Zap,
  Shield,
  TrendingUp,
  Globe,
  Sparkles,
  Rocket,
  Award,
  CheckCircle2
} from "lucide-react";
import { siteConfig } from "@/config/site";

export default function AboutPage() {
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
              <span className="text-sm text-electric-400 font-medium">About Us</span>
            </div>
            
            <h1 className="heading-display mb-6">
              Building the <span className="text-gradient">Future</span>
              <br />of Technology
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We're a team of passionate engineers, designers, and innovators dedicated to transforming businesses through intelligent technology solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-container relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="heading-xl mb-6">
                Our <span className="text-gradient">Story</span>
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  <strong className="text-white">DEVNITIVESKI TECHNOLOGIES</strong> was founded with a vision to bridge the gap between cutting-edge technology and real-world business challenges. We believe that every organization, regardless of size, deserves access to world-class technology solutions.
                </p>
                <p>
                  Our journey began with a simple observation: many businesses struggle to leverage modern technologies like AI, cloud computing, and automation effectively. We set out to change that by building a company that combines deep technical expertise with a genuine understanding of business needs.
                </p>
                <p>
                  Today, we work with startups, SMBs, and enterprises across Pakistan and international markets, helping them innovate, automate, and scale through custom software development, artificial intelligence, and modern cloud technologies.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Rocket, label: "Innovation First", color: "electric" },
                { icon: Users, label: "Client Focused", color: "violet" },
                { icon: Award, label: "Quality Driven", color: "electric" },
                { icon: Globe, label: "Global Reach", color: "violet" }
              ].map((item, index) => (
                <div key={index} className="card-glow p-6 text-center">
                  <item.icon className={`w-12 h-12 mx-auto mb-3 text-${item.color}-400`} />
                  <p className="font-semibold">{item.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-container relative bg-gradient-to-b from-transparent via-navy-900/50 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card-glow p-10"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-electric-500/20 to-violet-500/20 flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-electric-400" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-300 leading-relaxed">
                To empower businesses with intelligent, scalable, and innovative technology solutions that drive measurable results and sustainable growth. We're committed to making advanced technologies accessible and practical for organizations of all sizes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card-glow p-10"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-electric-500/20 to-violet-500/20 flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-violet-400" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-300 leading-relaxed">
                To become the most trusted technology partner for businesses across Pakistan and international markets, known for our innovation, reliability, and commitment to client success. We envision a future where every business can harness the power of AI and modern technology.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-container relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-xl mb-6">
              Our <span className="text-gradient">Core Values</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Innovation & Excellence",
                description: "We continuously push boundaries to deliver cutting-edge solutions that exceed expectations and drive real business value."
              },
              {
                icon: Heart,
                title: "Client-Centric Approach",
                description: "Your success is our success. We build long-term partnerships based on trust, transparency, and mutual growth."
              },
              {
                icon: Shield,
                title: "Integrity & Quality",
                description: "We maintain the highest standards in everything we do, from code quality to client communication and project delivery."
              },
              {
                icon: Users,
                title: "Collaboration",
                description: "We work closely with our clients as an extension of their team, fostering open communication and shared ownership."
              },
              {
                icon: TrendingUp,
                title: "Continuous Learning",
                description: "We stay ahead of technology trends and continuously upgrade our skills to bring the latest innovations to our clients."
              },
              {
                icon: Globe,
                title: "Global Mindset",
                description: "We think globally while acting locally, bringing international standards to our work while understanding local contexts."
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card-premium group hover:scale-105"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-electric-500/20 to-violet-500/20 flex items-center justify-center mb-4 group-hover:glow-effect transition-all">
                  <value.icon className="w-7 h-7 text-electric-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section-container relative bg-gradient-to-b from-transparent via-navy-900/50 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-xl mb-6">
              How We <span className="text-gradient">Work</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our approach combines technical excellence with business understanding
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                title: "Understanding Your Business",
                description: "We start by deeply understanding your business goals, challenges, and processes. Technology is a means to an end, not the end itself."
              },
              {
                title: "Strategic Technology Planning",
                description: "We design solutions that align with your business strategy, budget, and timeline. No over-engineering, no unnecessary complexity."
              },
              {
                title: "Agile Development",
                description: "We work in iterative cycles with regular feedback, ensuring you're involved and informed throughout the development process."
              },
              {
                title: "Quality & Testing",
                description: "Every line of code is tested, reviewed, and optimized. We deliver production-ready solutions, not prototypes."
              },
              {
                title: "Deployment & Support",
                description: "We handle deployment, provide comprehensive documentation, and offer ongoing support to ensure long-term success."
              },
              {
                title: "Continuous Improvement",
                description: "We monitor performance, gather feedback, and continuously optimize your solutions as your business evolves."
              }
            ].map((approach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl p-6 hover:glass-strong transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-electric flex items-center justify-center glow-effect-sm">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{approach.title}</h3>
                    <p className="text-gray-400">{approach.description}</p>
                  </div>
                </div>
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
              <h2 className="heading-lg mb-6">
                Ready to Work Together?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's discuss how we can help transform your business with intelligent technology solutions.
              </p>
              <a href="/contact" className="btn-premium">
                Start a Conversation
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
