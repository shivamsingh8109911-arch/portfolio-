"use client";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 md:px-10 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Dedicated MCA student with a passion for technology and innovation.
              I specialize in full-stack development, machine learning, and creating
              efficient solutions to complex problems.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              My journey in tech has equipped me with strong foundations in programming,
              data structures, algorithms, and modern development practices. I'm always
              eager to learn new technologies and tackle challenging projects.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-4 p-4 bg-gray-800/50 rounded-lg backdrop-blur-sm border border-gray-700">
              <Icons.Code className="text-blue-400" size={32} />
              <div>
                <h3 className="text-xl font-semibold">Full-Stack Developer</h3>
                <p className="text-gray-400">Building end-to-end web applications</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-gray-800/50 rounded-lg backdrop-blur-sm border border-gray-700">
              <Icons.Brain className="text-purple-400" size={32} />
              <div>
                <h3 className="text-xl font-semibold">ML Enthusiast</h3>
                <p className="text-gray-400">Exploring AI and machine learning</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-gray-800/50 rounded-lg backdrop-blur-sm border border-gray-700">
              <Icons.User className="text-green-400" size={32} />
              <div>
                <h3 className="text-xl font-semibold">Problem Solver</h3>
                <p className="text-gray-400">Tackling complex challenges with creativity</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}