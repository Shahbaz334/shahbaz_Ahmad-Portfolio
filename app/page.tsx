import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import TechStack from '@/components/TechStack';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingBackground from '@/components/FloatingBackground';

export default function Home() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shahbaz-ahmad.netlify.app';
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Shahbaz Ahmad',
    jobTitle: 'Senior React Native Engineer',
    url: siteUrl,
    email: 'mailto:shahbax.rajput237@gmail.com',
    sameAs: [
      'https://www.linkedin.com/in/shahbaz-ahmad-0191281ba/',
      'https://github.com/shahbaz334',
    ],
    knowsAbout: [
      'React Native',
      'TypeScript',
      'Web3 Wallet Development',
      'Mobile App Architecture',
      'Fintech',
      'AgTech',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Islamabad',
      addressCountry: 'Pakistan',
    },
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Shahbaz Ahmad Portfolio',
    url: siteUrl,
    author: {
      '@type': 'Person',
      name: 'Shahbaz Ahmad',
    },
  };

  return (
    <main className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <FloatingBackground />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <TechStack />
      <Contact />
      <Footer />
    </main>
  );
}
