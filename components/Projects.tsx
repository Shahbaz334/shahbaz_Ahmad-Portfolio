'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiExternalLink } from 'react-icons/fi';

type ProjectLink = { label: string; href: string };

type Project = {
  title: string;
  badge: string;
  description: string;
  metric: string;
  tech: string[];
  gradient: string;
  image: string;
  imageAlt: string;
  links: ProjectLink[];
};

const projects: Project[] = [
  {
    title: 'Gaya Wallet',
    badge: 'Web3 · Mobile',
    description:
      'Multi-chain Web3 wallet (Solana, EVM, XRP, BNB Smart Chain) with swaps, on/off-ramps, bridging, WalletConnect, and MPC-style onboarding. Led React Native development at BlockMob Labs.',
    metric: '100,000+ active users (Android & iOS)',
    tech: ['React Native', 'TypeScript', 'WalletConnect', 'Solana', 'EVM', 'MPC'],
    gradient: 'from-purple-600 to-pink-600',
    image:
      'https://cdn.prod.website-files.com/6780bd5f041792bae94bd8b9/684fee88f4e4821da7815de6_gayawalletcs-p-800.png',
    imageAlt: 'Gaya Wallet product visuals (BlockMob case study)',
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.gayawalletmobapp',
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/pk/app/gaya-wallet/id6741714278',
      },
      {
        label: 'Case study',
        href: '/case-studies/gaya',
      },
    ],
  },
  {
    title: 'OxPay',
    badge: 'Web3 · Rewards',
    description:
      'Web3 reward wallet: send, receive, and swap across Solana and EVM with OXPoints rewards. Focused on secure flows and smooth UI for transaction-heavy workloads.',
    metric: 'Live on Google Play',
    tech: ['React Native', 'Solana', 'EVM', 'Non-custodial'],
    gradient: 'from-orange-500 to-red-600',
    image:
      'https://play-lh.googleusercontent.com/2VHiPmroA4CnG6AIgg3rUvQh48a4HzfHFxXOf8T5w5ASfrH2o0QjcWebug2rY-kQ4t1RmgKDxFpMNl64SnAsaQ=w1052-h592',
    imageAlt: 'OxPay on Google Play',
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.oxWallet.production',
      },
      { label: 'Website', href: 'https://www.oxpaywallet.com/' },
    ],
  },
  {
    title: 'Agronomics',
    badge: 'AgTech · IoT',
    description:
      'Smart agriculture platform: field mapping, crop simulation, weather and analytics, and IoT-oriented integrations—React Native + TypeScript with scalable architecture.',
    metric: 'Precision farming & farmer tooling',
    tech: ['React Native', 'TypeScript', 'Maps', 'IoT APIs', 'REST'],
    gradient: 'from-green-500 to-emerald-600',
    image:
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Agriculture and precision farming (representative imagery for Agronomics)',
    links: [{ label: 'Agronomics', href: 'https://agronomics.pk/' }],
  },
  {
    title: 'Darzi.Live',
    badge: 'Marketplace · Tailoring',
    description:
      'Bespoke tailoring app: discover tailors in your area, place orders for men, women, and kids, and track delivery with a focus on quality stitching and clear timelines.',
    metric: 'Live on Google Play',
    tech: ['React Native', 'TypeScript', 'Maps', 'E-commerce'],
    gradient: 'from-rose-600 to-amber-600',
    image:
      'https://play-lh.googleusercontent.com/d0gcA042HTUVXm2dFudV5g2hfbEZOlwerVfM13zfnNOVsuc2ijkwma883h9cYealDQ=w1052-h592',
    imageAlt: 'Darzi.Live on Google Play',
    links: [
      { label: 'Website', href: 'https://darzi.live/' },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.darziLiveappLive&hl=en',
      },
    ],
  },
  {
    title: 'PocketFiler',
    badge: 'Business · Contracts',
    description:
      'Contracts and projects in one place: create agreements, run projects with orgs, and collaborate with audio/video calls, secure document sharing, and live chat.',
    metric: 'Live on Google Play',
    tech: ['React Native', 'TypeScript', 'WebRTC', 'Firebase'],
    gradient: 'from-cyan-600 to-indigo-700',
    image:
      'https://play-lh.googleusercontent.com/HyS3ZsL8JWvI4MYIkvsxnuglNUZtwoaDMTaNtzdvqCSei0-s-m3wibgFkO4KTsx09D1xcNv1cNUkg2VHuwlkBR0=w1052-h592',
    imageAlt: 'PocketFiler on Google Play',
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.pocketfiler&hl=en',
      },
    ],
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="section-padding relative bg-black/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 mx-auto mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Production apps and platforms with verified store listings and public references
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative glass rounded-2xl overflow-hidden hover:bg-white/5 transition-all duration-300 flex flex-col"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}
              />

              <div className="relative w-full aspect-[16/10] bg-gray-900">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={index === 0}
                />
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-black/55 backdrop-blur-sm border border-white/10">
                  <span className="text-xs font-semibold tracking-wide text-white/95">{project.badge}</span>
                </div>
              </div>

              <div className="relative z-10 p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 transition-all">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4 leading-relaxed flex-1">{project.description}</p>

                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-purple-600/20 border border-purple-600/30 rounded-full text-sm">
                    {project.metric}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-800/50 border border-gray-700 rounded-full text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-white/5">
                  {project.links.map((link) => {
                    const external = link.href.startsWith('http');
                    const className =
                      'inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors';
                    return external ? (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={className}
                      >
                        {link.label}
                        <FiExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden />
                      </a>
                    ) : (
                      <Link key={link.href} href={link.href} className={className}>
                        {link.label}
                        <span className="text-xs opacity-70" aria-hidden>
                          →
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-purple-600/20 to-cyan-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
