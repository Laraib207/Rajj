"use client";

import { motion } from "framer-motion";

const skills = [
  {
    title: "Frontend Development",
    desc: "Building responsive and scalable UI using React & Next.js",
  },
  {
    title: "UI / UX Design",
    desc: "Clean layouts, animations, and modern design systems",
  },
  {
    title: "API Integration",
    desc: "Connecting frontend with REST APIs and authentication",
  },
  {
    title: "Performance",
    desc: "Optimized, fast-loading, SEO-friendly applications",
  },
];

export default function Skills() {
  return (
    <section className="py-24 bg-black text-white px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          What I Do
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl bg-white/5 backdrop-blur border border-white/10 hover:border-purple-500/50 transition"
            >
              <h3 className="text-xl font-semibold mb-3">
                {skill.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {skill.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
