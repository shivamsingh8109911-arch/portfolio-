"use client";
import { motion } from "framer-motion";

const skills = [
  { name: "Java", level: 85, color: "from-orange-400 to-red-500" },
  { name: "Python", level: 90, color: "from-blue-400 to-blue-600" },
  { name: "C", level: 80, color: "from-gray-400 to-gray-600" },
  { name: "MySQL", level: 85, color: "from-blue-500 to-indigo-600" },
  { name: "Data Structures & Algorithms", level: 85, color: "from-green-400 to-green-600" },
  { name: "Machine Learning", level: 75, color: "from-purple-400 to-purple-600" },
  { name: "React", level: 80, color: "from-cyan-400 to-blue-500" },
  { name: "Next.js", level: 75, color: "from-gray-300 to-gray-500" },
  { name: "TypeScript", level: 70, color: "from-blue-500 to-blue-700" },
  { name: "Tailwind CSS", level: 85, color: "from-teal-400 to-cyan-500" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 md:px-10 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          Skills & Technologies
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              className="group"
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-medium">{skill.name}</span>
                <span className="text-sm text-gray-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, delay: i * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 text-lg">
            Always learning and exploring new technologies to stay ahead in the ever-evolving tech landscape.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}