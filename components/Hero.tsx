'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FiArrowRight } from 'react-icons/fi';

export default function Hero() {
  return (
    <section className="relative isolate min-h-screen flex items-center overflow-hidden">
      <div className="animated-bg absolute inset-0 z-0" />

      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl z-0"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl z-0"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      {/* Portrait: sits behind hero copy (stacking: this layer z-[1], content z-10) */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-[min(58vw,640px)] lg:w-[min(52vw,600px)] z-[1]">
        <div className="relative h-full min-h-[100svh] w-full">
          <Image
            src="/profile-hero.png"
            alt="Shahbaz Ahmad"
            fill
            priority
            className="object-cover object-[center_22%] md:object-[center_18%]"
            sizes="(max-width: 768px) 100vw, 640px"
          />
          {/* Readability: fade into page background; stronger on mobile */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/88 via-[#0A0A0A]/78 to-[#0A0A0A]/92 md:bg-gradient-to-r md:from-black/25 md:via-[#0A0A0A]/82 md:to-[#0A0A0A]" />
          <div className="absolute inset-y-0 right-0 w-2/3 md:w-1/2 bg-gradient-to-l from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent" />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-24 md:py-28">
        <div className="max-w-3xl mx-auto md:ml-auto md:mr-0 md:max-w-2xl lg:max-w-3xl text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              className="text-cyan-400 text-sm md:text-base tracking-wider uppercase mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Senior React Native Engineer · Islamabad
            </motion.p>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Building{' '}
              <span className="gradient-text">high-performance apps</span>
              <br />
              for Web3, fintech &amp; AgTech
            </motion.h1>

            <motion.p
              className="text-gray-400 text-lg md:text-xl mb-12 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              4+ years in React Native and TypeScript—production wallets (Gaya, OxPay), smart agriculture
              (Agronomics), and scalable mobile architecture. Focused on crash-free sessions and
              ship-ready UX.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a
                href="#projects"
                className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full font-semibold text-white overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Projects
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
              </a>

              <a
                href="#contact"
                className="px-8 py-4 glass rounded-full font-semibold text-white hover:bg-white/10 transition-all hover:scale-105"
              >
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="mt-16 flex justify-center md:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <a href="#about" className="inline-block animate-bounce">
              <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2">
                <div className="w-1.5 h-3 bg-purple-500 rounded-full" />
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
