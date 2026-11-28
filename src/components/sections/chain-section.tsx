"use client";

import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/utils";
import { Lock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Mode = "public" | "private";

type Row = { label: string; detail: string; value: string; hidden?: boolean };

// Mock data, for illustration only.
const EXPLORER: Record<Mode, { balance: string; hidden: boolean; rows: Row[] }> = {
  public: {
    balance: "2,336.46 USDC",
    hidden: false,
    rows: [
      { label: "Received", detail: "from 9aLm…Q2rT", value: "+1,200.00 USDC" },
      { label: "Swap", detail: "3.00 SOL to USDC", value: "+412.80 USDC" },
      { label: "Sent", detail: "to Bx4n…Hh8w", value: "-250.00 USDC" },
      { label: "Received", detail: "from 4dQe…pL7s", value: "+980.00 USDC" },
    ],
  },
  private: {
    balance: "Encrypted",
    hidden: true,
    rows: [
      { label: "Move to private", detail: "into the Umbra pool", value: "500.00 USDC" },
      { label: "Private transfer", detail: "inside the pool", value: "Encrypted", hidden: true },
      { label: "Private transfer", detail: "inside the pool", value: "Encrypted", hidden: true },
      { label: "Move to public", detail: "out of the Umbra pool", value: "120.00 USDC" },
    ],
  },
};

const APP: Record<Mode, { balance: string; caption: string }> = {
  public: { balance: "$2,336.46", caption: "Public balance" },
  private: { balance: "$3,601.55", caption: "Private balance" },
};

function Masked({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-xs text-muted-foreground">
      <Lock className="size-3" />
      {children}
    </span>
  );
}

export function ChainSection() {
  const [mode, setMode] = useState<Mode>("private");
  const explorer = EXPLORER[mode];

  return (
    <section id="chain" className="w-full relative">
      <SectionHeader>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          On-chain
        </p>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tighter text-center text-balance pb-1">
          See what the chain sees
        </h2>
        <p className="text-muted-foreground text-center text-balance font-medium">
          Every Solana wallet is an open book. Switch to your private balance
          and compare.
        </p>
      </SectionHeader>

      <div className="flex flex-col items-center gap-10 px-6 md:px-14 py-14 md:py-20">
        <div className="relative grid grid-cols-2 rounded-full border border-border bg-accent/50 p-1 text-sm font-medium">
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 400, damping: 34 }}
            className={cn(
              "absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-foreground",
              mode === "public" ? "left-1" : "left-[calc(50%+3px)]",
            )}
          />
          {(["public", "private"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                "relative z-10 cursor-pointer rounded-full px-6 py-2 capitalize transition-colors",
                mode === m ? "text-background" : "text-muted-foreground",
              )}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="grid w-full max-w-5xl grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-4">
          {/* What anyone can read */}
          <div className="rounded-2xl border border-border bg-accent/30 p-6 md:p-7">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Public block explorer
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                Hq7c…n2Ys
              </p>
            </div>
            <div className="mt-6 flex items-baseline justify-between border-b border-border pb-5">
              <p className="text-sm text-muted-foreground">Balance</p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, filter: "blur(6px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.25 }}
                >
                  {explorer.hidden ? (
                    <Masked>{explorer.balance}</Masked>
                  ) : (
                    <span className="text-xl font-medium tracking-tight">
                      {explorer.balance}
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait">
              <motion.ul
                key={mode}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col"
              >
                {explorer.rows.map((r, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between gap-4 border-b border-border/60 py-3.5 last:border-b-0"
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{r.label}</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {r.detail}
                      </span>
                    </div>
                    {r.hidden ? (
                      <Masked>{r.value}</Masked>
                    ) : (
                      <span className="font-mono text-sm">{r.value}</span>
                    )}
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          {/* What you see */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-gradient-to-b from-accent/60 to-background p-6 md:p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              In your Stealf app
            </p>
            <div className="py-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-sm text-muted-foreground">
                    {APP[mode].caption}
                  </p>
                  <p className="mt-1 text-5xl font-medium tracking-tighter">
                    {APP[mode].balance}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {mode === "private"
                ? "You see everything. Explorers see that funds moved in, not what you hold or what you do with it."
                : "You see your balance. So does anyone who has your address."}
            </p>
          </div>
        </div>

        <p className="max-w-2xl text-center text-xs text-muted-foreground/80">
          Illustrative data. Moving funds into or out of the private balance is
          visible on-chain; what you hold and move inside it is encrypted.
        </p>
      </div>
    </section>
  );
}
