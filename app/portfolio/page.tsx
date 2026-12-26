"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ExternalLink, Code2, Zap } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI-Powered Customer Service Platform",
    category: "AI Solutions",
    description: "Intelligent chatbot and virtual assistant system handling 10,000+ daily conversations",
    technologies: ["React", "Node.js", "OpenAI", "PostgreSQL"],
    image: "🤖",
    features: [
      "Natural language processing",
      "Multi-language support",
      "24/7 automated responses",
      "CRM integration"
    ]
  },
  {
    id: 2,
    title: "Enterprise Resource Planning System",
    category: "Custom Software",
    description: "Comprehensive ERP solution streamlining operations for manufacturing company",
    technologies: ["Next.js", "Python", "AWS", "MongoDB"],
    image: "⚙️",
    features: [
      "Inventory management",
      "Financial tracking",
      "Production planning",
      "Real-time analytics"
    ]
  },
  {
    id: 3,
    title: "E-Commerce Mobile Application",
    category: "Mobile Development",
    description: "Feature-rich shopping app with personalized recommendations",
    technologies: ["React Native", "Firebase", "Stripe"],
    image: "🛍️",
    features: [
      "AI product recommendations",
      "Secure payments",
      "Order tracking",
      "Push notifications"
    ]
  },
  {
    id: 4,
    title: "Healthcare Management Platform",
    category: "Healthcare",
    description: "HIPAA-compliant telemedicine and patient management system",
    technologies: ["React", "Node.js", "PostgreSQL", "WebRTC"],
    image: "🏥",
    features: [
      "Video consultations",
      "Electronic health records",
      "Appointment scheduling",
      "Prescription management"
    ]
  },
  {
    id: 5,
    title: "Cloud Infrastructure Automation",
    category: "DevOps",
    description: "Automated deployment pipeline reducing deployment time by 80%",
    technologies: ["Kubernetes", "Docker", "Terraform", "AWS"],
    image: "☁️",
    features: [
      "CI/CD automation",
      "Infrastructure as code",
      "Auto-scaling",
      "Monitoring & alerts"
    ]
  },
  {
    id: 6,
    title: "Business Process Automation Suite",
    category: "Automation",
    description: "Workflow automation system eliminating 40+ hours of manual work weekly",
    technologies: ["Python", "RPA", "API Integrations"],
    image: "🔄",
    features: [
      "Document processing",
      "Data entry automation",
      "Report generation",
      "Third-party integrations"
    ]
  }
];

const categories = ["All", "AI Solutions", "Custom Software", "Mobile Development", "Healthcare", "DevOps", "Automation"];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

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
              <span className="text-sm text-electric-400 font-medium">Our Work</span>
            </div>
            
            <h1 className="heading-display mb-6">
              Projects That
              <br />
              <span className="text-gradient">Drive Results</span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Real solutions delivering measurable impact for businesses across industries
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="relative py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-gradient-electric glow-effect text-white"
                    : "glass hover:glass-strong text-gray-300"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-container relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card-glow group overflow-hidden hover:scale-105 transition-all"
                >
                  {/* Project Image/Icon */}
                  <div className="relative h-48 bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center">
                    <div className="absolute inset-0 mesh-gradient opacity-20" />
                    <div className="text-8xl relative z-10">{project.image}</div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-electric-500/20 text-electric-400 mb-4">
                      {project.category}
                    </div>

                    <h3 className="text-xl font-bold mb-3 group-hover:text-gradient transition-all">
                      {project.title}
                    </h3>

                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="mb-4">
                      <h4 className="text-xs font-semibold text-electric-400 mb-2">Key Features:</h4>
                      <ul className="space-y-1">
                        {project.features.slice(0, 3).map((feature, i) => (
                          <li key={i} className="text-xs text-gray-400 flex items-start">
                            <Zap className="w-3 h-3 text-electric-400 mr-2 flex-shrink-0 mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs glass px-2 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <button className="w-full glass hover:glass-strong py-3 rounded-lg flex items-center justify-center space-x-2 transition-all group/btn">
                      <span className="text-sm font-medium">View Details</span>
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <Code2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Note Section */}
      <section className="section-container relative bg-gradient-to-b from-transparent via-navy-900/50 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8 max-w-4xl mx-auto text-center"
          >
            <Sparkles className="w-12 h-12 text-electric-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">About These Projects</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              The projects showcased here are demonstration examples illustrating the types of solutions we build and the technologies we work with. 
            </p>
            <p className="text-gray-400 text-sm">
              Due to confidentiality agreements with our clients, we cannot disclose specific client names or detailed project information. If you'd like to learn more about our work and see relevant case studies for your industry, please contact us.
            </p>
          </motion.div>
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
                Ready to Create Your Success Story?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's discuss your project and build something extraordinary together.
              </p>
              <a href="/contact" className="btn-premium">
                Start Your Project
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
