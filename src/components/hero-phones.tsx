"use client";

import { Phone } from "@/components/phone";
import { motion } from "motion/react";

const PHONES = [
  { src: "/screens/v2/4-wallet-prive.png", alt: "Stealf private balance", side: true, delay: 0.25, float: 7 },
  { src: "/screens/v2/1-accueil.png", alt: "Stealf home screen", side: false, delay: 0.1, float: 10 },
  { src: "/screens/v2/3b-earn-prive.png", alt: "Stealf earn screen", side: true, delay: 0.35, float: 6 },
];

export function HeroPhones() {
  return (
    <div
      className="relative z-10 mt-14 md:mt-20 flex w-full max-w-4xl items-start justify-center gap-4 md:gap-8"
      style={{
        maskImage: "linear-gradient(to bottom, black 55%, transparent 98%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 98%)",
      }}
    >
      {PHONES.map((p) => (
        <motion.div
          key={p.src}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
          className={p.side ? "hidden sm:block w-[30%] mt-16 md:mt-24" : "w-[72%] sm:w-[34%]"}
        >
          <motion.div
            animate={{ y: [0, -p.float, 0] }}
            transition={{ duration: 6 + p.float / 3, repeat: Infinity, ease: "easeInOut", delay: 1.2 + p.delay }}
          >
            <Phone src={p.src} alt={p.alt} priority={!p.side} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
