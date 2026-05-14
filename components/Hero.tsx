"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AmbientBlob } from "./motion-primitives";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const cueY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-[100svh] overflow-hidden"
    >
      {/* Background wash */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-cream-100 via-rose-200/60 to-cream-50" />
        <motion.div style={{ scale }}>
          <AmbientBlob className="absolute -top-20 -right-32 w-[42rem] h-[42rem] rounded-full bg-gradient-to-br from-honey-400/40 via-terracotta-400/30 to-transparent blur-3xl" />
          <AmbientBlob
            delay={3}
            className="absolute -bottom-32 -left-32 w-[36rem] h-[36rem] rounded-full bg-gradient-to-tr from-rose-300/50 via-honey-400/20 to-transparent blur-3xl"
          />
        </motion.div>
      </div>

      <motion.div
        style={{ opacity, y: titleY }}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 pt-32 sm:pt-48 pb-24 flex flex-col min-h-[100svh]"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif italic text-cocoa-700 text-sm sm:text-lg tracking-wide"
        >
          — a small bakery in McAllen, Texas
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-4 font-display text-[22vw] sm:text-[14vw] lg:text-[11rem] leading-[0.85] text-cocoa-900"
        >
          Nancy{" "}
          <span className="font-serif italic text-terracotta-500 text-[16vw] sm:text-[10vw] lg:text-[8rem]">
            &amp;
          </span>{" "}
          Crumb
        </motion.h1>

        <div className="mt-auto pt-12 sm:pt-16 grid sm:grid-cols-12 gap-6 sm:gap-10 items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="sm:col-span-7 font-serif text-lg sm:text-2xl text-cocoa-800 leading-snug max-w-xl"
          >
            Small-batch tres leches —
            <span className="italic">
              {" "}for the people you&apos;d actually invite over.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="sm:col-span-5 sm:justify-self-end"
          >
            <a
              href="#order"
              className="group inline-flex items-center gap-3 rounded-full bg-cocoa-900 text-cream-50 px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base font-medium hover:bg-terracotta-500 transition-all shadow-lg shadow-cocoa-900/10 active:scale-[0.98]"
            >
              Reserve a cake
              <motion.span
                aria-hidden
                className="inline-block"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </a>
            <p className="mt-3 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-cocoa-700/70">
              Order a day ahead · open Tue–Sun
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ y: cueY, opacity }}
        className="absolute left-1/2 -translate-x-1/2 bottom-6 flex flex-col items-center gap-2 text-cocoa-700 z-10"
      >
        <span className="font-serif italic text-xs sm:text-sm">scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block w-px h-8 sm:h-10 bg-cocoa-700"
        />
      </motion.div>
    </section>
  );
}
