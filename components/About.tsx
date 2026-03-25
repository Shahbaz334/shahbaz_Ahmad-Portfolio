'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const technologies = [
  { name: 'React Native', level: 95 },
  { name: 'TypeScript', level: 92 },
  { name: 'Firebase', level: 88 },
  { name: 'Supabase', level: 85 },
  { name: 'Web3 / Blockchain', level: 90 },
  { name: 'WalletConnect', level: 87 },
  { name: 'Redux Toolkit', level: 90 },
  { name: 'Node.js', level: 85 },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 gradient-text">Senior React Native Engineer</h3>
              <p className="text-gray-400 mb-4 leading-relaxed">
                I&apos;m a Senior React Native engineer based in Islamabad, Pakistan, with 4+ years shipping
                cross-platform apps for Android and iOS. I specialize in TypeScript, Firebase and Supabase,
                REST and GraphQL APIs, and Web3 mobile flows—wallets, MPC onboarding, WalletConnect, and
                multi-chain transactions.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Recent work includes leading Gaya Wallet at BlockMob Labs (100K+ users), OxPay (Solana & EVM
                rewards wallet), and Agronomics (smart agriculture, maps, IoT-oriented integrations). I care
                about crash-free sessions, clear architecture, and mentoring the team around solid delivery
                practices.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-purple-600/20 border border-purple-600/30 rounded-full text-sm">
                  100K+ users (Gaya)
                </span>
                <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-sm">
                  4+ years experience
                </span>
                <span className="px-4 py-2 bg-purple-600/20 border border-purple-600/30 rounded-full text-sm">
                  Web3 &amp; AgTech
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold mb-6">Technical Expertise</h3>
            <div className="space-y-6">
              {technologies.map((tech, index) => (
                <div key={tech.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-medium">{tech.name}</span>
                    <span className="text-cyan-400">{tech.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-purple-600 to-cyan-500"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${tech.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
