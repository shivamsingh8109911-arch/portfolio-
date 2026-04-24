"use client";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

const projects = [
  {
    title: "Rental Management System",
    desc: "A comprehensive system to manage tenants, rent payments, and agreements using Python backend with MySQL database. Features include automated notifications and detailed reporting.",
    tech: ["Python", "MySQL", "Flask"],
    github: "#",
    demo: "#",
  },
  {
    title: "Spam Email Detection",
    desc: "Machine learning model using Naive Bayes algorithm and NLP techniques to classify emails as spam or legitimate. Achieved 95% accuracy on test dataset.",
    tech: ["Python", "Scikit-learn", "NLTK"],
    github: "#",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    desc: "Modern, responsive portfolio website built with Next.js and Tailwind CSS. Features smooth animations, dark theme, and optimized performance.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "#",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 md:px-10 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, j) => (
                    <span
                      key={j}
                      className="px-2 py-1 bg-gray-700/50 text-xs rounded-md text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-3">
                  <a
                    href={project.github}
                    className="flex items-center space-x-1 text-gray-400 hover:text-white transition-colors"
                  >
                    <Icons.Code size={16} />
                    <span className="text-sm">Code</span>
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center space-x-1 text-gray-400 hover:text-white transition-colors"
                  >
                    <Icons.ExternalLink size={16} />
                    <span className="text-sm">Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}