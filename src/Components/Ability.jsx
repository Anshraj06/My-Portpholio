// src/components/Skills.jsx
import { motion } from "framer-motion";

const skills = [
  "Javascript",
  "React",
  "Node.js",
  "Java",
  "Spring Boot",
  "SQL",
  "TailwindCSS",
  "GitHub",
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-8 text-center">
        {/* Heading */}
        <motion.h2
          className="text-3xl font-bold mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Skills
        </motion.h2>

        {/* Skills List */}
        <div className="flex flex-wrap justify-center gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              className="w-32 h-20 bg-gray-200 text-black rounded-lg shadow-md cursor-pointer flex items-center justify-center text-lg font-medium"
              whileHover={{ rotateY: 180 }}
              transition={{ duration: 0.6 }}
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px",
              }}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
