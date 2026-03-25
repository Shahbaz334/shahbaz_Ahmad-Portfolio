'use client';

import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="relative border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-gray-400">
              Built with{' '}
              <FiHeart className="inline w-4 h-4 text-red-500 animate-pulse" />{' '}
              by{' '}
              <span className="gradient-text font-semibold">Shahbaz Ahmad</span>
            </p>
            <p className="text-gray-500 text-sm mt-1">Islamabad, Pakistan · © {new Date().getFullYear()} Shahbaz Ahmad</p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/shahbaz334"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 glass rounded-lg hover:bg-white/10 transition-all hover:scale-110"
            >
              <FiGithub className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/shahbaz-ahmad-0191281ba/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 glass rounded-lg hover:bg-white/10 transition-all hover:scale-110"
            >
              <FiLinkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:shahbax.rajput237@gmail.com"
              className="p-3 glass rounded-lg hover:bg-white/10 transition-all hover:scale-110"
            >
              <FiMail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
