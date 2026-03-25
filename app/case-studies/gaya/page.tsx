import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import {
  GAYA_SOURCE,
  gayaFeatures,
  gayaImages,
  gayaLinks,
  gayaOverview,
  gayaProblem,
  gayaSolutions,
  gayaStats,
  gayaTechStack,
} from '@/lib/case-studies/gaya';

export const metadata: Metadata = {
  title: 'Case study: Gaya Wallet | Shahbaz Ahmad',
  description:
    'Multichain Web3 mobile wallet—Solana, Ethereum, XRP, BNB Smart Chain. Product story, features, tech stack, and visuals.',
  openGraph: {
    title: 'Case study: Gaya Wallet',
    description: gayaOverview.summary,
    images: [{ url: gayaImages.hero, width: 1080, height: 608, alt: 'Gaya Wallet' }],
  },
};

export default function GayaCaseStudyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0A0A]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
          >
            <span aria-hidden>←</span> Back to portfolio
          </Link>
          <div className="flex flex-wrap gap-2">
            <a
              href={gayaLinks.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              Google Play
              <span className="text-xs opacity-70" aria-hidden>
                ↗
              </span>
            </a>
            <a
              href={gayaLinks.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-purple-600 to-cyan-500 text-white hover:opacity-95 transition-opacity"
            >
              App Store
              <span className="text-xs opacity-90" aria-hidden>
                ↗
              </span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-white/5">
          <div className="absolute inset-0 animated-bg opacity-50 pointer-events-none" aria-hidden />
          <div className="max-w-6xl mx-auto px-6 pt-16 pb-12 md:pt-20 md:pb-16">
            <p className="text-cyan-400 text-sm font-medium tracking-wide uppercase mb-3">{gayaOverview.eyebrow}</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">{gayaOverview.title}</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl leading-relaxed">{gayaOverview.summary}</p>
          </div>
          <div className="max-w-6xl mx-auto px-6 pb-12">
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-900/20">
              <Image
                src={gayaImages.hero}
                alt="Gaya Wallet — product visuals"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1152px) 100vw, 1152px"
                priority
              />
            </div>
          </div>
        </section>

        <section className="section-padding border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">{gayaProblem.title}</h2>
              <p className="text-cyan-400 text-sm font-semibold uppercase tracking-wide mb-4">{gayaProblem.subtitle}</p>
              <p className="text-gray-400 leading-relaxed">{gayaProblem.body}</p>
            </div>
            <div className="glass rounded-2xl p-8">
              <h3 className="text-lg font-semibold mb-4 text-white">How Gaya addresses this</h3>
              <ul className="space-y-3 text-gray-300">
                {gayaSolutions.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-purple-400 shrink-0">▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section-padding border-b border-white/5 bg-black/20">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-2 text-center">
              Features <span className="gradient-text">at a glance</span>
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
              Core product capabilities as shipped in the mobile app.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gayaFeatures.map((f) => (
                <div key={f.title} className="glass rounded-xl p-6 hover:bg-white/[0.03] transition-colors">
                  <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-10 text-center">
              Status &amp; <span className="gradient-text">analytics</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {gayaStats.map((s) => (
                <div key={s.label} className="glass rounded-2xl p-6 text-center">
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">{s.label}</p>
                  <p className="text-2xl font-bold gradient-text mb-1">{s.value}</p>
                  <p className="text-xs text-gray-400">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding border-b border-white/5 bg-black/20">
          <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Tech <span className="gradient-text">stack</span>
              </h2>
              <dl className="space-y-4 text-sm">
                <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-white/5 pb-4">
                  <dt className="text-gray-500 shrink-0 sm:w-36">Frontend</dt>
                  <dd className="text-gray-300">{gayaTechStack.frontend}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-white/5 pb-4">
                  <dt className="text-gray-500 shrink-0 sm:w-36">Backend</dt>
                  <dd className="text-gray-300">{gayaTechStack.backend}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-white/5 pb-4">
                  <dt className="text-gray-500 shrink-0 sm:w-36">Blockchain</dt>
                  <dd className="text-gray-300">{gayaTechStack.blockchain}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-white/5 pb-4">
                  <dt className="text-gray-500 shrink-0 sm:w-36">Database</dt>
                  <dd className="text-gray-300">{gayaTechStack.database}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-white/5 pb-4">
                  <dt className="text-gray-500 shrink-0 sm:w-36">Infrastructure</dt>
                  <dd className="text-gray-300">{gayaTechStack.infrastructure}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-white/5 pb-4">
                  <dt className="text-gray-500 shrink-0 sm:w-36">AI layer</dt>
                  <dd className="text-gray-300">{gayaTechStack.ai}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-4">
                  <dt className="text-gray-500 shrink-0 sm:w-36">Integrations</dt>
                  <dd className="text-gray-300">{gayaTechStack.integrations}</dd>
                </div>
              </dl>
            </div>
            <div className="space-y-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
                <Image src={gayaImages.tech} alt="Technology diagram" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10">
                  <Image src={gayaImages.feature} alt="Feature highlights" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
                </div>
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10">
                  <Image src={gayaImages.status} alt="Status and analytics" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-2 text-center">
              Product <span className="gradient-text">screens</span>
            </h2>
            <p className="text-gray-400 text-center mb-10 max-w-2xl mx-auto">
              UI explorations and flows from the public case study gallery.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {gayaImages.gallery.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-[781/1200] rounded-xl overflow-hidden border border-white/10 bg-gray-900/50"
                >
                  <Image
                    src={src}
                    alt={`Gaya Wallet screen ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
              ))}
            </div>
            <div className="mt-10 grid md:grid-cols-2 gap-6">
              <div className="relative aspect-[2/1] rounded-2xl overflow-hidden border border-white/10">
                <Image src={gayaImages.user} alt="User flow" fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div className="relative aspect-[2/1] rounded-2xl overflow-hidden border border-white/10">
                <Image src={gayaImages.tab} alt="Wallet tab experience" fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-2xl font-bold mb-6">Try the app</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={gayaLinks.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold bg-white/5 border border-white/15 hover:bg-white/10 transition-colors"
              >
                Google Play <span aria-hidden>↗</span>
              </a>
              <a
                href={gayaLinks.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold bg-gradient-to-r from-purple-600 to-cyan-500 text-white hover:opacity-95 transition-opacity"
              >
                App Store <span aria-hidden>↗</span>
              </a>
            </div>
            <p className="mt-10 text-sm text-gray-500 leading-relaxed">
              Content and imagery are compiled from BlockMob Labs’ public case study for educational and portfolio
              purposes. Original publication:{' '}
              <a href={GAYA_SOURCE} target="_blank" rel="noopener noreferrer" className="text-cyan-400/90 hover:underline">
                blockmob.io/case-studies/gaya
              </a>
              . Images load from their CDN; if URLs change, update the paths in{' '}
              <span className="font-mono text-xs text-gray-400">lib/case-studies/gaya.ts</span>.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
