'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiBriefcase } from 'react-icons/fi';

const experiences = [
  {
    title: 'Senior / Lead React Native Engineer',
    company: 'Agronomics Pvt. Ltd.',
    location: 'Islamabad',
    period: 'Dec 2025 – Present',
    description:
      'Leading a React Native + TypeScript platform for smart agriculture: IoT-oriented APIs, real-time field data, maps and analytics, and scalable UI architecture.',
    highlights: [
      'Own end-to-end mobile architecture and reusable component system',
      'Integrate sensors and backend APIs for live agricultural insights',
      'Mentor developers and tighten delivery workflows',
    ],
  },
  {
    title: 'Senior React Native Engineer',
    company: 'BlockMob Labs',
    location: 'Islamabad',
    period: 'Aug 2024 – Present',
    description:
      'Lead mobile development for Gaya Wallet—a multi-chain Web3 wallet with MPC onboarding, swaps, bridging, WalletConnect, and on/off-ramps.',
    highlights: [
      'Shipped core wallet flows for Solana, EVM, XRPL, and related chains',
      'Implemented MPC and self-custody onboarding patterns',
      'Scaled to 100K+ Android and 25K+ iOS users (per product metrics)',
    ],
  },
  {
    title: 'Senior React Native Developer',
    company: 'Hegemonics Software',
    location: 'Remote',
    period: 'May 2022 – Apr 2024',
    description:
      'Built cross-platform React Native apps with TypeScript: payments, subscriptions, push notifications, and third-party APIs.',
    highlights: [
      'Delivered production releases to App Store and Google Play',
      'Integrated billing, notifications, and REST backends',
      'Focused on performance and maintainable state management',
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="section-padding relative" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Career <span className="gradient-text">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 mx-auto" />
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 via-cyan-500 to-purple-600 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="absolute left-6 top-6 w-5 h-5 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-full hidden md:block glow-effect" />

                <div className="md:ml-20 glass p-8 rounded-2xl hover:bg-white/5 transition-all duration-300 group">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-2xl font-bold mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 transition-all">
                        {exp.title}
                      </h3>
                      <p className="text-cyan-400 font-semibold flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="inline-flex items-center gap-2">
                          <FiBriefcase className="w-4 h-4 shrink-0" />
                          {exp.company}
                        </span>
                        <span className="text-gray-500 font-normal">· {exp.location}</span>
                      </p>
                    </div>
                    <span className="text-gray-500 text-sm md:text-right shrink-0">{exp.period}</span>
                  </div>

                  <p className="text-gray-400 mb-4 leading-relaxed">{exp.description}</p>

                  <ul className="space-y-2">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2 text-gray-400">
                        <span className="text-purple-500 mt-1">▹</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
