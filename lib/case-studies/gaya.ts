/**
 * Gaya Wallet — case study content and media references.
 * Narrative and metrics are adapted from BlockMob’s public case study; images load from their published CDN.
 * @see https://www.blockmob.io/case-studies/gaya
 */

export const GAYA_SOURCE = 'https://www.blockmob.io/case-studies/gaya';

const CDN = 'https://cdn.prod.website-files.com/6780bd5f041792bae94bd8b9';

export const gayaImages = {
  hero: `${CDN}/684fee88f4e4821da7815de6_gayawalletcs-p-1080.png`,
  feature: `${CDN}/6895a46421fe0e87d677d40e_feature.png`,
  status: `${CDN}/6895a464a44e877acae1cb98_status.png`,
  tech: `${CDN}/6895a4640bb39c64942b1fa6_tech-img.png`,
  user: `${CDN}/6895a2a1a513d943086aaffc_user.png`,
  tab: `${CDN}/69a9b166db9ada687c1388b8_gaya-wallet-tab-img.webp`,
  gallery: [
    `${CDN}/69a9b82d19635025f683cd34_g1.webp`,
    `${CDN}/69a9b82c3fb18aad582e5c64_g2.webp`,
    `${CDN}/69a9b82bf2fbeea48e14b76b_g3.webp`,
    `${CDN}/69a9b82b44f4783832dc5ec2_g4.webp`,
    `${CDN}/69a9b82b9ad61921991e0b5c_g5.webp`,
    `${CDN}/69a9b82889edf467c6b93562_g6.webp`,
    `${CDN}/69a9b8277f21046a429b7b62_g7.webp`,
    `${CDN}/69a9b828cc2ea8c1802f71d9_g8.webp`,
    `${CDN}/69a9b8285ee91958373f5fcf_g9.webp`,
  ],
} as const;

export const gayaLinks = {
  playStore: 'https://play.google.com/store/apps/details?id=com.gayawalletmobapp',
  appStore: 'https://apps.apple.com/pk/app/gaya-wallet/id6741714278',
} as const;

export const gayaOverview = {
  eyebrow: 'Multichain Web3 mobile wallet',
  title: 'Gaya Wallet',
  summary:
    'Gaya Wallet is a mobile application on iOS and Android: a secure, non-custodial, AI-assisted Web3 wallet. It supports Solana, Ethereum, XRP, and BNB Smart Chain so users can manage, trade, and grow digital assets while keeping full control of keys and seed phrase—no custodial middle ground.',
};

export const gayaProblem = {
  title: 'Product essentials',
  subtitle: 'Use case',
  body:
    'Demand for multichain wallets has grown as users diversify across ecosystems. Many wallets still struggle with usability, lack of integrated earning tools, and weak engagement.',
};

export const gayaSolutions = [
  'A true multichain experience inside one app.',
  'AI-enhanced insights to simplify trading and asset management.',
  'Gamified rewards and referral systems to drive engagement.',
  'Lower barrier to entry with on-ramp/off-ramp partners and Dollar-Cost Averaging (DCA).',
] as const;

export const gayaFeatures = [
  {
    title: 'Multiple wallets & addresses',
    text: 'Create or import wallets across Solana, Ethereum, XRP, and BNB Smart Chain, with multiple addresses per chain.',
  },
  {
    title: 'Token swapping',
    text: 'Integrated DEX routes for fast, seamless exchanges.',
  },
  {
    title: 'Buy & sell crypto',
    text: 'On-ramp and off-ramp partners for fiat ↔ crypto.',
  },
  {
    title: 'DCA automation',
    text: 'Recurring buys to build positions over time.',
  },
  {
    title: 'Tasks & rewards',
    text: 'Incentivised on-chain and social actions—referrals, swaps, logins.',
  },
  {
    title: 'Send & receive',
    text: 'Secure transfers via QR codes or addresses.',
  },
  {
    title: 'WalletConnect',
    text: 'Safe dApp connectivity with QR scanning.',
  },
  {
    title: 'Token insights',
    text: 'Real-time pricing, charts, and history.',
  },
] as const;

export const gayaStats = [
  { label: 'User base', value: '100,000+', detail: 'Active users' },
  { label: 'Engagement', value: 'High retention', detail: 'Rewards and simplified multichain UX' },
  { label: 'Trading volume', value: 'Significant', detail: 'Across Solana, Ethereum, and BNB Smart Chain' },
  { label: 'Adoption', value: 'Organic growth', detail: 'Referrals and task rewards' },
] as const;

export const gayaTechStack = {
  frontend: 'React Native (mobile app)',
  backend: 'Node.js with Express',
  blockchain: 'Solana Web3.js, Ethers.js, XRPL',
  database: 'MySQL',
  infrastructure: 'Google Cloud Platform (GCP) with CI/CD',
  ai: 'Custom models for predictive insights and task optimisation',
  integrations: 'WalletConnect, DEX APIs, fiat on-ramp/off-ramp providers',
};
