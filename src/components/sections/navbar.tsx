"use client";

import { NavMenu } from "@/components/nav-menu";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const INITIAL_WIDTH = "70rem";
const MAX_WIDTH = "960px";

// Animation variants
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const drawerVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: "spring",
      damping: 15,
      stiffness: 200,
      staggerChildren: 0.03,
    },
  },
  exit: {
    opacity: 0,
    y: 100,
    transition: { duration: 0.1 },
  },
};

const drawerMenuContainerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const drawerMenuVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export function Navbar() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const onTokenomics = pathname?.startsWith("/tokenomics");
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = siteConfig.nav.links.map((item) =>
        item.href.substring(1),
      );

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setHasScrolled(latest > 10);
    });
    return unsubscribe;
  }, [scrollY]);

  const toggleDrawer = () => setIsDrawerOpen((prev) => !prev);
  const handleOverlayClick = () => setIsDrawerOpen(false);

  return (
    <header
      className={cn(
        "sticky z-50 mx-4 flex justify-center transition-all duration-300 md:mx-0",
        hasScrolled ? "top-6" : "top-4 mx-0",
      )}
    >
      <motion.div
        initial={{ width: INITIAL_WIDTH }}
        animate={{ width: hasScrolled ? MAX_WIDTH : INITIAL_WIDTH }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ maxWidth: "100%" }}
      >
        <div
          className={cn(
            "mx-auto max-w-7xl rounded-2xl transition-all duration-300  xl:px-0",
            hasScrolled
              ? "px-2 border border-border backdrop-blur-lg bg-background/75"
              : "shadow-none px-7",
          )}
        >
          <div className="flex h-[56px] items-center justify-between p-4">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo-t.svg" alt="stealf" width={40} height={40} className="size-7 md:size-10 object-contain" priority />
              <p className="text-xl font-bold text-foreground tracking-tight">stealf</p>
            </Link>

            <NavMenu />

            <div className="flex flex-row items-center gap-1 md:gap-3 shrink-0">
              <Link
                href="/tokenomics"
                className={cn(
                  "px-4 py-2 hidden md:flex items-center rounded-full text-sm font-medium tracking-tight transition-colors duration-200",
                  onTokenomics
                    ? "text-foreground bg-accent/60 border border-border"
                    : "text-foreground/60 hover:text-foreground",
                )}
              >
                Tokenomics
              </Link>
              <Link
                href="/#download"
                className="hidden md:flex h-9 items-center rounded-full bg-foreground px-4 text-sm font-medium tracking-tight text-background transition-opacity hover:opacity-85"
              >
                Download
              </Link>
              <button
                className="md:hidden border border-border size-8 rounded-md cursor-pointer flex items-center justify-center"
                onClick={toggleDrawer}
              >
                {isDrawerOpen ? (
                  <X className="size-5" />
                ) : (
                  <Menu className="size-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={overlayVariants}
              transition={{ duration: 0.2 }}
              onClick={handleOverlayClick}
            />

            <motion.div
              className="fixed inset-x-0 w-[95%] mx-auto bottom-3 bg-background border border-border p-4 rounded-xl shadow-lg"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={drawerVariants}
            >
              {/* Mobile menu content */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <Link href="/" className="flex items-center gap-3">
                    <Image src="/logo-t.svg" alt="stealf" width={40} height={40} className="size-7 md:size-10 object-contain" priority />
                    <p className="text-xl font-bold text-foreground tracking-tight">
                      stealf
                    </p>
                  </Link>
                  <button
                    onClick={toggleDrawer}
                    className="border border-border rounded-md p-1 cursor-pointer"
                  >
                    <X className="size-5" />
                  </button>
                </div>

                <motion.ul
                  className="flex flex-col text-sm mb-4 border border-border rounded-md"
                  variants={drawerMenuContainerVariants}
                >
                  <AnimatePresence>
                    {siteConfig.nav.links.map((item) => (
                      <motion.li
                        key={item.id}
                        className="p-2.5 border-b border-border last:border-b-0"
                        variants={drawerMenuVariants}
                      >
                        {isHome ? (
                          <a
                            href={item.href}
                            onClick={(e) => {
                              e.preventDefault();
                              const element = document.getElementById(
                                item.href.substring(1),
                              );
                              element?.scrollIntoView({ behavior: "smooth" });
                              setIsDrawerOpen(false);
                            }}
                            className={`underline-offset-4 hover:text-foreground/80 transition-colors ${
                              activeSection === item.href.substring(1)
                                ? "text-foreground font-medium"
                                : "text-foreground/60"
                            }`}
                          >
                            {item.name}
                          </a>
                        ) : (
                          <Link
                            href={`/${item.href}`}
                            onClick={() => setIsDrawerOpen(false)}
                            className="underline-offset-4 text-foreground/60 hover:text-foreground/80 transition-colors"
                          >
                            {item.name}
                          </Link>
                        )}
                      </motion.li>
                    ))}
                    <motion.li
                      className="p-2.5 border-b border-border last:border-b-0"
                      variants={drawerMenuVariants}
                    >
                      <Link
                        href="/tokenomics"
                        onClick={() => setIsDrawerOpen(false)}
                        className={`underline-offset-4 hover:text-foreground/80 transition-colors ${
                          onTokenomics
                            ? "text-foreground font-medium"
                            : "text-foreground/60"
                        }`}
                      >
                        Tokenomics
                      </Link>
                    </motion.li>
                  </AnimatePresence>
                </motion.ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
