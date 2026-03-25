'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  SiReact,
  SiTypescript,
  SiFirebase,
  SiSupabase,
  SiRedux,
  SiSolana,
  SiEthereum,
  SiNodedotjs,
  SiJavascript,
  SiGraphql,
  SiDocker,
  SiGit,
} from 'react-icons/si';

const techStack = [
  { name: 'React Native', icon: SiReact, color: '#61DAFB' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
  { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
  { name: 'Redux / Zustand', icon: SiRedux, color: '#764ABC' },
  { name: 'Solana', icon: SiSolana, color: '#14F195' },
  { name: 'Ethereum', icon: SiEthereum, color: '#627EEA' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'GraphQL', icon: SiGraphql, color: '#E10098' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'Git', icon: SiGit, color: '#F05032' },
];

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tech-stack" className="section-padding relative bg-black/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 mx-auto mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Modern tools and technologies I use to build exceptional mobile experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {techStack.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative glass p-6 rounded-2xl flex flex-col items-center justify-center gap-4 hover:bg-white/5 transition-all duration-300 cursor-pointer"
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                  style={{
                    background: `radial-gradient(circle at center, ${tech.color}20, transparent)`,
                  }}
                />

                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div
                    className="p-4 rounded-xl bg-gray-800/50 group-hover:bg-gray-800 transition-colors duration-300"
                    style={{
                      boxShadow: `0 0 20px ${tech.color}00`,
                    }}
                  >
                    <Icon
                      className="w-10 h-10 transition-all duration-300"
                      style={{
                        color: tech.color,
                        filter: 'drop-shadow(0 0 8px currentColor)',
                      }}
                    />
                  </div>

                  <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
                    {tech.name}
                  </span>
                </div>

                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${tech.color}10, transparent)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="glass p-8 rounded-2xl max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              Always Learning
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Technology evolves rapidly, and so do I. I&apos;m constantly exploring new tools,
              frameworks, and best practices to stay at the forefront of mobile development.
              Currently diving deeper into AI integration, advanced animations, and Web3 technologies.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
