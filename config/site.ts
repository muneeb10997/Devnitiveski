export const siteConfig = {
  name: "Devnitiveski Technologies",
  shortName: "Devnitiveski",
  tagline: "Engineering Intelligent Technology. Accelerating What's Next.",
  description: "We help ambitious businesses transform through custom software development, artificial intelligence, intelligent automation, and modern cloud infrastructure. Turn complex challenges into competitive advantages.",
  url: "https://devnitiveskivercel.vercel.app",
  
  contact: {
    email: "info@devnitiveski.com",
    phone: "+92 300 1234567", // Updated with proper format - replace with actual
    address: "Pakistan",
    whatsapp: "+923001234567", // Add actual WhatsApp number
  },
  
  social: {
    linkedin: "https://linkedin.com/company/devnitiveski",
    github: "https://github.com/devnitiveski",
    twitter: "https://twitter.com/devnitiveski",
  },
  
  navigation: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Industries", href: "/industries" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ],
  
  services: [
    {
      id: "software-development",
      name: "Software Development",
      tagline: "Custom Solutions Built for Your Business",
      description: "Build scalable, high-performance custom software tailored to your unique business needs and workflows.",
      icon: "code",
      features: [
        "Custom Software Solutions",
        "Website & Web Application Development",
        "Mobile Applications (iOS & Android)",
        "CRM, ERP & HRM Systems",
        "SaaS Product Development",
        "API Development & Integration"
      ],
      benefits: [
        "Tailored to your exact requirements",
        "Scalable architecture for growth",
        "Modern tech stack and best practices",
        "Ongoing maintenance and support"
      ]
    },
    {
      id: "ai-solutions",
      name: "Artificial Intelligence Solutions",
      tagline: "Intelligent Systems That Transform Business",
      description: "Leverage cutting-edge AI to automate processes, gain insights, and deliver exceptional experiences.",
      icon: "brain",
      features: [
        "AI-Powered Applications",
        "AI Chatbots & Virtual Assistants",
        "Intelligent AI Agents",
        "Document Intelligence & OCR",
        "RAG-Based Knowledge Systems",
        "Machine Learning Solutions"
      ],
      benefits: [
        "Automate complex decision-making",
        "24/7 intelligent customer support",
        "Extract insights from unstructured data",
        "Reduce operational costs significantly"
      ]
    },
    {
      id: "business-automation",
      name: "Business Process Automation",
      tagline: "Eliminate Manual Work. Accelerate Growth.",
      description: "Automate repetitive tasks and optimize workflows to free your team for strategic work.",
      icon: "workflow",
      features: [
        "Workflow Automation",
        "CRM & ERP Automation",
        "Third-Party System Integrations",
        "Automated Reporting & Analytics",
        "Business Process Optimization",
        "Robotic Process Automation (RPA)"
      ],
      benefits: [
        "Save hours of manual work daily",
        "Eliminate human errors",
        "Increase team productivity",
        "Real-time business insights"
      ]
    },
    {
      id: "cloud-devops",
      name: "Cloud & DevOps",
      tagline: "Modern Infrastructure. Reliable Performance.",
      description: "Build, deploy, and scale applications with modern cloud infrastructure and DevOps practices.",
      icon: "cloud",
      features: [
        "AWS, Azure & Google Cloud Solutions",
        "Docker & Kubernetes Orchestration",
        "CI/CD Pipeline Implementation",
        "Infrastructure as Code (IaC)",
        "Server Management & Optimization",
        "Monitoring, Backup & Security"
      ],
      benefits: [
        "99.9% uptime and reliability",
        "Scale automatically with demand",
        "Reduce infrastructure costs",
        "Deploy updates in minutes, not days"
      ]
    },
    {
      id: "consulting",
      name: "Technology Consulting & Integration",
      tagline: "Strategic Guidance. Seamless Integration.",
      description: "Navigate digital transformation with expert guidance and seamless system integration.",
      icon: "lightbulb",
      features: [
        "Digital Transformation Consulting",
        "Legacy System Modernization",
        "Technical Architecture Design",
        "System Integration Services",
        "Software Maintenance & Support",
        "Technology Roadmap Planning"
      ],
      benefits: [
        "Expert guidance every step",
        "Maximize existing tech investments",
        "Future-proof architecture",
        "Reduce technical debt"
      ]
    }
  ],
  
  industries: [
    { name: "Technology Startups", icon: "rocket", description: "Build, scale, and launch your tech startup" },
    { name: "E-commerce & Retail", icon: "shopping-cart", description: "Modern commerce solutions" },
    { name: "Healthcare & Medical", icon: "heart-pulse", description: "HIPAA-compliant health tech" },
    { name: "Financial Services", icon: "building-2", description: "Secure fintech solutions" },
    { name: "Education & E-learning", icon: "graduation-cap", description: "Digital learning platforms" },
    { name: "Manufacturing & Logistics", icon: "factory", description: "Smart operations management" },
    { name: "Professional Services", icon: "briefcase", description: "Client management systems" },
    { name: "Government & NGOs", icon: "landmark", description: "Transparent digital systems" }
  ],
  
  technologies: [
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "TypeScript", category: "Language" },
    { name: "Node.js", category: "Backend" },
    { name: "Python", category: "Backend" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MongoDB", category: "Database" },
    { name: "AWS", category: "Cloud" },
    { name: "Azure", category: "Cloud" },
    { name: "Docker", category: "DevOps" },
    { name: "Kubernetes", category: "DevOps" },
    { name: "OpenAI", category: "AI" },
  ],
  
  process: [
    {
      step: 1,
      name: "Discovery & Planning",
      description: "Understand your goals, challenges, and requirements to create a detailed project roadmap.",
      icon: "compass"
    },
    {
      step: 2,
      name: "Design & Architecture",
      description: "Design user experiences and technical architecture that scales with your business.",
      icon: "layout"
    },
    {
      step: 3,
      name: "Development & Testing",
      description: "Build with best practices, automated testing, and regular progress updates.",
      icon: "code-2"
    },
    {
      step: 4,
      name: "Deployment & Launch",
      description: "Deploy to production with zero downtime and comprehensive documentation.",
      icon: "rocket"
    },
    {
      step: 5,
      name: "Support & Evolution",
      description: "Ongoing monitoring, maintenance, and continuous improvement.",
      icon: "shield-check"
    }
  ],
  
  whyChooseUs: [
    {
      title: "Deep Technical Expertise",
      description: "Our engineers bring years of experience in modern technologies, international development standards, and cutting-edge AI systems.",
      icon: "code-2"
    },
    {
      title: "Business-First Approach",
      description: "We don't just build software—we solve business problems. Every technical decision is driven by measurable business outcomes.",
      icon: "target"
    },
    {
      title: "Transparent Partnership",
      description: "Regular updates, clear communication, honest timelines, and full visibility into development progress. No surprises.",
      icon: "eye"
    },
    {
      title: "Quality & Performance",
      description: "Clean, maintainable code. Comprehensive testing. Optimized performance. Security-first architecture. Documentation included.",
      icon: "shield-check"
    },
    {
      title: "Scalable Solutions",
      description: "Built to grow with your business. Modern architecture that scales from startup MVP to enterprise-grade systems.",
      icon: "trending-up"
    },
    {
      title: "Long-term Support",
      description: "We're your technology partner, not just a vendor. Ongoing maintenance, updates, and evolution as your needs change.",
      icon: "handshake"
    }
  ],

  stats: [
    {
      label: "Client Projects",
      value: "10+",
      suffix: "",
      description: "Successfully delivered"
    },
    {
      label: "Development Hours",
      value: "5000",
      suffix: "+",
      description: "Of technical expertise"
    },
    {
      label: "Technologies",
      value: "20",
      suffix: "+",
      description: "Modern tech stack"
    },
    {
      label: "Client Satisfaction",
      value: "100",
      suffix: "%",
      description: "Commitment to quality"
    }
  ]
};

export type SiteConfig = typeof siteConfig;
