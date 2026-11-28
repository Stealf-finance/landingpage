import {
  ArrowLeftRight,
  ArrowUpRight,
  CreditCard,
  Gift,
  KeyRound,
  Lock,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export const Highlight = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={cn(
        "p-1 py-0.5 font-medium dark:font-semibold text-secondary",
        className,
      )}
    >
      {children}
    </span>
  );
};

export const BLUR_FADE_DELAY = 0.15;

// Single source of truth — referenced by hero, navbar, mobile drawer, and CTA section.
export const WAITLIST_URL = "https://form.typeform.com/to/ZA5GecRj";
export const DOCS_URL = "https://stealf-fi.gitbook.io/docs";

// App download links (beta).
export const TESTFLIGHT_URL = "https://testflight.apple.com/join/TXbFmeER";
export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.stealf.app";

export const siteConfig = {
  name: "Stealf",
  description:
    "Stealf is a crypto app on Solana with two balances: a public one for everyday moves and a private one where your amounts are encrypted on-chain. Buy with your card, earn, swap and spend.",
  cta: "Download",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://stealf.xyz",
  keywords: [
    "Solana",
    "privacy",
    "private balance",
    "Umbra",
    "crypto wallet",
    "self-custody",
    "buy crypto with card",
    "gift cards",
    "eSIM",
    "staking",
  ],
  links: {
    email: "louis@stealf.xyz",
    twitter: "https://x.com/STEALFxyz",
    discord: "https://discord.com/invite/7w2TFCm6Ft",
    github: "https://github.com/Stealf-finance",
    telegram: "https://t.me/+1KiIlJTX5WIzMmM0",
  },
  nav: {
    links: [
      { id: 1, name: "Home", href: "#hero" },
      { id: 2, name: "How it works", href: "#how" },
      { id: 3, name: "Private money", href: "#private" },
      { id: 4, name: "Features", href: "#features" },
      { id: 5, name: "FAQ", href: "#faq" },
    ],
  },
  hero: {
    badgeIcon: (
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground opacity-60" />
        <span className="relative inline-flex size-1.5 rounded-full bg-foreground" />
      </span>
    ),
    badge: "Live on Google Play. iOS beta on TestFlight",
    title: "Your money.",
    titleMuted: "Your business.",
    description:
      "Stealf is the self-custodial crypto app with a private balance built in. Buy, earn, swap and spend on Solana, with what you hold privately encrypted on-chain.",
  },
  howSection: {
    eyebrow: "Dual architecture",
    title: "Two balances. One app.",
    description:
      "A public layer for everyday moves and a private layer for what you'd rather keep to yourself. Move funds between them in a tap.",
    layers: [
      {
        name: "Public balance",
        tag: "Everyday layer",
        image: "/screens/v2/1-accueil.png",
        description:
          "A regular Solana wallet secured by Turnkey. Receive from anyone, buy by card, swap and send like you always do.",
        points: [
          "Buy SOL or USDC with your card",
          "Swap at the best route with Jupiter",
          "Send and receive with any Solana wallet",
        ],
      },
      {
        name: "Private balance",
        tag: "Privacy layer",
        image: "/screens/v2/4-wallet-prive.png",
        description:
          "Built on Umbra and Arcium. Once you move funds to private, the amount you hold there is encrypted on-chain.",
        points: [
          "Shield USDC or SOL in a tap",
          "Amounts encrypted on-chain",
          "Move back to public whenever you want",
        ],
      },
    ],
  },
  privateSection: {
    eyebrow: "Private money",
    title: "Private money you can actually use",
    description:
      "Your private balance is made to be used. Fund it, grow it and spend it without moving back to public first.",
    items: [
      {
        title: "Buy straight into private",
        description:
          "Pay by card and your SOL or USDC lands directly in your private balance, through Onramper.",
        icon: CreditCard,
      },
      {
        title: "Earn privately",
        description:
          "Stake from your private balance into liquid staking tokens like jupSOL, INF or hSOL.",
        icon: TrendingUp,
      },
      {
        title: "Spend privately",
        description:
          "Buy gift cards and eSIMs paid from your private balance, provided by Bitrefill.",
        icon: Gift,
      },
      {
        title: "Send privately",
        description:
          "Send from your private balance to any Solana address.",
        icon: ArrowUpRight,
      },
    ],
    images: ["/screens/v2/3b-earn-prive.png", "/screens/v2/2-gift-cards-cashback.png"],
  },
  featuresSection: {
    eyebrow: "In the app",
    title: "Everything your money needs",
    description: "One app to buy, grow and spend your crypto.",
    items: [
      {
        title: "Buy with your card",
        description:
          "Get SOL or USDC by card through Onramper, to your public or private balance.",
        icon: CreditCard,
      },
      {
        title: "Swap",
        description:
          "Swap between SOL, USDC, STEALF and more at the best available route, powered by Jupiter.",
        icon: ArrowLeftRight,
      },
      {
        title: "Send and receive",
        description:
          "Move funds with any Solana wallet, from your public or your private balance.",
        icon: ArrowUpRight,
      },
      {
        title: "Earn",
        description:
          "Stake SOL into liquid staking tokens like JitoSOL and earn staking yield.",
        icon: TrendingUp,
      },
      {
        title: "Gift cards",
        description:
          "Major brands in many countries, paid in crypto, with cashback. Provided by Bitrefill.",
        icon: Gift,
      },
      {
        title: "Travel eSIMs",
        description:
          "Mobile data for your trips, by country or by region, paid in crypto.",
        icon: Smartphone,
      },
      {
        title: "Private balance",
        description:
          "Shield funds in a tap. The amount you hold privately is encrypted on-chain with Umbra.",
        icon: Lock,
      },
      {
        title: "Self-custodial",
        description:
          "Your keys are secured by Turnkey in secure hardware. Stealf never holds your funds.",
        icon: KeyRound,
      },
    ],
  },
  compareSection: {
    eyebrow: "Why Stealf",
    title: "The best of both, in one app",
    description:
      "Self-custody like a wallet, discretion like an exchange, and the everyday features of a fintech app.",
    columns: ["Regular wallet", "Exchange app", "Stealf"],
    rows: [
      { label: "You hold your keys", values: ["yes", "no", "yes"] },
      { label: "Balance not readable on explorers", values: ["no", "yes", "yes"] },
      { label: "Buy crypto by card", values: ["some", "yes", "yes"] },
      { label: "Staking yield", values: ["some", "yes", "yes"] },
      { label: "Gift cards and eSIMs", values: ["no", "some", "yes"] },
      { label: "Spend from a private balance", values: ["no", "no", "yes"] },
    ] as { label: string; values: ("yes" | "no" | "some")[] }[],
  },
  downloadSection: {
    title: "Get Stealf",
    description:
      "Available now on Google Play. The iOS beta is open on TestFlight while the App Store release is on its way.",
  },
  companyShowcase: {
    companyLogos: [
      {
        id: 1,
        name: "Arcium",
        role: "encrypted compute (MPC)",
        href: "https://www.arcium.com",
        logo: (
          <Image
            src="/icons-protocols/arcium.svg"
            alt="Arcium"
            width={140}
            height={32}
            className="h-7 w-auto object-contain brightness-0 invert opacity-85"
          />
        ),
      },
      {
        id: 2,
        name: "Umbra",
        role: "private transfers",
        href: "https://www.umbraprivacy.com",
        logo: (
          <Image
            src="/icons-protocols/umbra.svg"
            alt="Umbra"
            width={160}
            height={40}
            className="h-7 w-auto object-contain brightness-0 invert opacity-85"
          />
        ),
      },
      {
        id: 3,
        name: "Solana",
        role: "settlement",
        href: "https://solana.com/",
        logo: (
          <Image
            src="/icons-protocols/solana.svg"
            alt="Solana"
            width={140}
            height={32}
            className="h-9 w-auto object-contain brightness-0 invert opacity-85"
          />
        ),
      },
      {
        id: 4,
        name: "Turnkey",
        role: "key management (TEE)",
        href: "https://www.turnkey.com",
        logo: (
          <Image
            src="/icons-protocols/turnkey.svg"
            alt="Turnkey"
            width={140}
            height={32}
            className="h-9 w-auto object-contain brightness-0 invert opacity-85"
          />
        ),
      },
      {
        id: 5,
        name: "Onramper",
        role: "card payments",
        href: "https://onramper.com",
        logo: (
          <span className="flex items-center gap-2 opacity-85">
            <Image
              src="/icons-protocols/onramper-mark.svg"
              alt=""
              width={48}
              height={27}
              className="h-5 w-auto"
            />
            <span className="text-xl font-bold tracking-tight text-white">
              onramper
            </span>
          </span>
        ),
      },
      {
        id: 6,
        name: "Bitrefill",
        role: "gift cards & eSIMs",
        href: "https://www.bitrefill.com",
        logo: (
          <span className="text-2xl font-bold tracking-tight text-white opacity-85">
            bitrefill
          </span>
        ),
      },
    ],
  },
  faqSection: {
    title: "Frequently Asked Questions",
    description:
      "Answers to the most common questions about Stealf. If something isn't covered here, reach out directly.",
    faQitems: [
      {
        id: 1,
        question: "What is Stealf?",
        answer:
          "A crypto app on Solana with two balances. Your public balance works like any wallet. Your private balance is built on Umbra, so the amount you hold there is encrypted on-chain. From the app you can buy crypto by card, swap, stake and buy gift cards or eSIMs.",
      },
      {
        id: 2,
        question: "How does the private balance work?",
        answer:
          "When you move funds to private, they go into Umbra's shielded pool on Solana and your balance there is encrypted. Explorers can see that a deposit or a withdrawal happened, but not what your private balance holds or what you do with it inside the pool.",
      },
      {
        id: 3,
        question: "Is Stealf self-custodial?",
        answer:
          "Yes. Your wallet keys are secured by Turnkey inside secure hardware, and Stealf never holds your funds. You can export your keys at any time.",
      },
      {
        id: 4,
        question: "Do I need to verify my identity?",
        answer:
          "Not to use the app. If you buy crypto by card, the payment provider may ask you to verify your identity, as the law requires.",
      },
      {
        id: 5,
        question: "Where can I download it?",
        answer:
          "Stealf is live on Google Play. On iPhone, join the beta on TestFlight; the App Store release is on its way.",
      },
      {
        id: 6,
        question: "What is $STEALF?",
        answer:
          "The Stealf token, on Solana. Supply, allocation and lockups are on the Tokenomics page.",
      },
      {
        id: 7,
        question: "How can I contact the founders?",
        answer: "Reach us on Telegram: @CECOR2B",
      },
    ],
  },
  footerLinks: [
    {
      title: "Company",
      links: [
        { id: 1, title: "About", url: "#" },
        { id: 2, title: "Contact", url: "#" },
        { id: 3, title: "Blog", url: "#" },
        { id: 4, title: "Story", url: "#" },
      ],
    },
    {
      title: "Products",
      links: [
        { id: 5, title: "Company", url: "#" },
        { id: 6, title: "Product", url: "#" },
        { id: 7, title: "Press", url: "#" },
        { id: 8, title: "More", url: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { id: 9, title: "Press", url: "#" },
        { id: 10, title: "Careers", url: "#" },
        { id: 11, title: "Newsletters", url: "#" },
        { id: 12, title: "More", url: "#" },
      ],
    },
  ],
};

export type SiteConfig = typeof siteConfig;
