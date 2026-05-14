"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Nav() {
  const { scrollY } = useScroll();
  const bg = useTransform(
    scrollY,
    [0, 120],
    ["rgba(253, 248, 240, 0)", "rgba(253, 248, 240, 0.88)"],
  );
  const blur = useTransform(scrollY, [0, 120], ["blur(0px)", "blur(12px)"]);
  const border = useTransform(
    scrollY,
    [0, 120],
    ["rgba(180,120,80,0)", "rgba(180,120,80,0.18)"],
  );

  return (
    <motion.nav
      style={{
        backgroundColor: bg,
        backdropFilter: blur,
        WebkitBackdropFilter: blur,
        borderBottomColor: border,
      }}
      className="fixed top-0 inset-x-0 z-50 border-b"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 py-4 sm:py-5 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-1.5">
          <span className="font-display text-xl sm:text-3xl text-terracotta-500 leading-none">
            Nancy
          </span>
          <span className="font-serif italic text-xs sm:text-sm text-cocoa-700">
            &amp;
          </span>
          <span className="font-display text-xl sm:text-3xl text-cocoa-800 leading-none">
            Crumb
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-cocoa-800">
          <a href="#story" className="hover:text-terracotta-500 transition">
            Our Story
          </a>
          <a href="#menu" className="hover:text-terracotta-500 transition">
            Menu
          </a>
          <a href="#visit" className="hover:text-terracotta-500 transition">
            Visit
          </a>
        </div>
        <a
          href="#order"
          className="rounded-full bg-cocoa-800 text-cream-50 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium hover:bg-terracotta-500 transition shadow-sm active:scale-[0.98]"
        >
          Order ahead
        </a>
      </div>
    </motion.nav>
  );
}
