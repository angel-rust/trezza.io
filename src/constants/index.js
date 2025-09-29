import {
  benefitIcon1,
  benefitIcon2,
  benefitIcon3,
  benefitIcon4,
  benefitImage2,
  chromecast,
  disc02,
  discord,
  discordBlack,
  facebook,
  figma,
  file02,
  framer,
  homeSmile,
  instagram,
  notification2,
  notification3,
  notification4,
  notion,
  photoshop,
  plusSquare,
  protopie,
  raindrop,
  recording01,
  recording03,
  roadmap1,
  roadmap2,
  roadmap3,
  roadmap4,
  searchMd,
  slack,
  sliders04,
  telegram,
  twitter,
  yourlogo,
} from "../assets";

export const navigation = [
  {
    id: "0",
    title: "Features",
    url: "#features",
  },
  {
    id: "1",
    title: "TOKENOMICS",
    url: "#pricing",
  },
  {
    id: "2",
    title: "How to use",
    url: "#how-to-use",
  },
  {
    id: "3",
    title: "Roadmap",
    url: "#roadmap",
  },
  {
    id: "4",
    title: "New account",
    url: "#signup",
    onlyMobile: true,
  },
  {
    id: "5",
    title: "Sign in",
    url: "#login",
    onlyMobile: true,
  },
];

export const heroIcons = [homeSmile, file02, searchMd, plusSquare];

export const notificationImages = [notification4, notification3, notification2];

export const companyLogos = [yourlogo, yourlogo, yourlogo, yourlogo, yourlogo];

export const brainwaveServices = [
  "Early-supporter benefits and exclusive perks",
  "Voting power in our on-chain governance",
  "Merchant fee subsidies to grow adoption",
];

export const brainwaveServicesIcons = [
  recording03,
  recording01,
  disc02,
  chromecast,
  sliders04,
];

export const roadmap = [
  {
    id: "0",
    title: "TREZZA LAUNCH ON SOLANA NETWORK",
    text: "Deploy $TREZZA on Solana mainnet and go live with core features",
    date: "2025",
    status: "progress",
    imageUrl: roadmap1,
    colorful: true,
  },
  {
    id: "1",
    title: "TREZZA TERMINAL POINT OF SALES",
    text: "Launching in Austin, TEXAS.Recruit and onboard local Austin, TX merchants to the TREZZA TERMINAL POS with zero fees",
    date: "2026",
    status: "upcoming",
    imageUrl: roadmap2,
  },
  {
    id: "2",
    title: "TREZZA BLOCKCHAIN PROTOCOL GOES LIVE",
    text: "Official launch of the full TREZZA Protocol stack (L1, L2, L3)",
    date: "2026",
    status: "upcoming",
    imageUrl: roadmap3,
  },
  {
    id: "3",
    title: "CROSS-CHAIN BRIDGE",
    text: "Launch TREZZA bridge to Solana and other major blockchains, expanding token reach",
    date: "2026",
    status: "upcoming",
    imageUrl: roadmap4,
  },
];


export const collabText =
  "TREZZA ECOSYSTEM";

export const collabContent = [
  {
    id: "0",
    title: "SECURE TRANSACTIONS",
    text: collabText,
  },
  {
    id: "1",
    title: "AI-POWERED FRAUD DETECTION",
  },
  {
    id: "2",
    title: "REAL-TIME MONITORING",
  },
];

export const collabApps = [
  {
    id: "0",
    title: "Figma",
    icon: figma,
    width: 26,
    height: 36,
  },
  {
    id: "1",
    title: "Notion",
    icon: notion,
    width: 34,
    height: 36,
  },
  {
    id: "2",
    title: "Discord",
    icon: discord,
    width: 36,
    height: 28,
  },
  {
    id: "3",
    title: "Slack",
    icon: slack,
    width: 34,
    height: 35,
  },
  {
    id: "4",
    title: "Photoshop",
    icon: photoshop,
    width: 34,
    height: 34,
  },
  {
    id: "5",
    title: "Protopie",
    icon: protopie,
    width: 34,
    height: 34,
  },
  {
    id: "6",
    title: "Framer",
    icon: framer,
    width: 26,
    height: 34,
  },
  {
    id: "7",
    title: "Raindrop",
    icon: raindrop,
    width: 38,
    height: 32,
  },
];

export const pricing = [
  {
    id: "0",
    title: "Phase 1: Airdrop Launch",
    description: "Kick off the “Get a Milli” campaign and onboard early adopters",
    price: null,
    features: [
      "Distribute 2.7 T $TREZZA (15 % of supply)",
      "1 000 000 $TREZZA per participant",
      "Claimable directly in Phantom Wallet (coming soon)"
    ],
  },
  {
    id: "1",
    title: "Phase 2: Triggered Burn",
    description: "Automate a one-off burn when our airdrop goal is hit",
    price: null,
    features: [
      "Burn 4.5 T $TREZZA (25 % of supply) at milestone",
      "On-chain verification of the burn event",
      "Instant supply reduction to drive scarcity"
    ],
  },
  {
    id: "2",
    title: "Phase 3: Lockup Period",
    description: "Secure 50 % of supply in a 5-year on-chain lock",
    price: null,
    features: [
      "9 T $TREZZA locked until Q3 2030",
      "No movement or unlock mechanics during lockup",
      "Fully transparent on-chain lock details"
    ],
  },
  {
    id: "3",
    title: "Phase 4: Ongoing Deflation",
    description: "Begin proportional burns tied to transaction volume",
    price: null,
    features: [
      "Reserved tokens burn as on-chain usage grows",
      "Keeps supply lean and aligned with real demand",
      "Community-driven deflation model"
    ],
  },
];

export const benefits = [
  {
    id: "0",
    title: "TREZZA TOKEN AIRDROP",
    text: "Join the evolution and get airdropped $TREZZA tokens. QUALIFY AND JOIN THE TREZZA ECOSYSTEM, RECEIVE 1 MILLION TREZZA TOKENS, AND BECOME A TREZZA PROTOCOL PARTNER. JOIN US ON THIS JOURNEY TO REDEFINE THE FUTURE OF TRANSACTIONS..",
    backgroundUrl: "./src/assets/benefits/card-1.svg",
    iconUrl: benefitIcon1,
    imageUrl: benefitImage2,
  },
  {
    id: "1",
    title: "TREZZA L1 BLOCKCHAIN PROTOCOL",
    text: "Sick of hidden transaction fees? TREZZA Protocol crushes them with lightning-fast, merchant-first blockchain payments.",
    backgroundUrl: "./src/assets/benefits/card-2.svg",
    iconUrl: benefitIcon2,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "2",
    title: "TREZZA L2",
    text: "the evolutionary bridge that turns every real-world sale into an instant, secure, zero-fee blockchain transfer—no middlemen, no delays.",
    backgroundUrl: "./src/assets/benefits/card-3.svg",
    iconUrl: benefitIcon3,
    imageUrl: benefitImage2,
  },
  {
    id: "3",
    title: "TREZZA L3",
    text: "the adaptive, self-learning layer that watches every transaction in real time—predicting fraud, smoothing bottlenecks, and optimizing your zero-fee network for unstoppable, secure payments.",
    backgroundUrl: "./src/assets/benefits/card-4.svg",
    iconUrl: benefitIcon4,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "4",
    title: "TREZZA TERMINAL",
    text: "The sleek, intuitive PWA POS that turns every device into a zero-fee payment portal. No hardware, no hassle—just instant, secure check-out.",
    backgroundUrl: "./src/assets/benefits/card-5.svg",
    iconUrl: benefitIcon1,
    imageUrl: benefitImage2,
  },
  {
    id: "5",
    title: "TREZZA TOKEN ON SOLANA",
    text: "The $TREZZA token is a community and utility it powers of zero fee engine. $TREZZA 18 TRILLION SUPPLY ensures we are able to process the worlds on chain and off chain transactions.",
    backgroundUrl: "./src/assets/benefits/card-6.svg",
    iconUrl: benefitIcon2,
    imageUrl: benefitImage2,
  },
];

export const socials = [
  {
    id: "0",
    title: "Discord",
    iconUrl: discordBlack,
    url: "#",
  },
  {
    id: "1",
    title: "Twitter",
    iconUrl: twitter,
    url: "#",
  },
  {
    id: "2",
    title: "Instagram",
    iconUrl: instagram,
    url: "#",
  },
  {
    id: "3",
    title: "Telegram",
    iconUrl: telegram,
    url: "#",
  },
  {
    id: "4",
    title: "Facebook",
    iconUrl: facebook,
    url: "#",
  },
];
