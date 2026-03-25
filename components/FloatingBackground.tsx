'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function FloatingBackground() {
  const { scrollY } = useScroll();

  const ySlow = useTransform(scrollY, [0, 2000], [0, -120]);
  const yMedium = useTransform(scrollY, [0, 2000], [0, -220]);
  const yFast = useTransform(scrollY, [0, 2000], [0, -320]);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden>
      <motion.div
        style={{ y: ySlow }}
        className="absolute top-[12%] left-[8%] w-56 h-56 rounded-full bg-purple-600/12 blur-3xl"
      />
      <motion.div
        style={{ y: yMedium }}
        className="absolute top-[35%] right-[6%] w-72 h-72 rounded-full bg-cyan-500/12 blur-3xl"
      />
      <motion.div
        style={{ y: yFast }}
        className="absolute bottom-[8%] left-[28%] w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl"
      />
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-16 -right-16 w-64 h-64 rounded-full border border-white/10"
      />
      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full border border-white/10"
      />
    </div>
  );
}
