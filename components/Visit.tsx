"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal, RevealWords, AmbientBlob } from "./motion-primitives";

export default function Visit() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const cardY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const cardRotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);
  const textY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const blobAY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const blobBY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section
      id="visit"
      ref={ref}
      className="relative py-24 sm:py-36 bg-cocoa-900 text-cream-100 overflow-hidden"
    >
      <motion.div style={{ y: blobAY }}>
        <AmbientBlob className="absolute -top-32 -right-20 w-[28rem] h-[28rem] rounded-full bg-terracotta-500/25 blur-3xl" />
      </motion.div>
      <motion.div style={{ y: blobBY }}>
        <AmbientBlob
          delay={3}
          className="absolute -bottom-32 -left-20 w-[28rem] h-[28rem] rounded-full bg-honey-500/15 blur-3xl"
        />
      </motion.div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-10 grid lg:grid-cols-12 gap-10 sm:gap-12 items-center">
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <Reveal>
            <p className="font-display text-3xl text-terracotta-400">
              come say hi
            </p>
          </Reveal>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            <RevealWords text="On 11th," />
            <br />
            <RevealWords
              text="just past 10th."
              wordClassName="italic text-terracotta-400"
              delay={0.15}
            />
          </h2>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
            }}
            className="mt-8 grid sm:grid-cols-2 gap-8 font-serif text-base sm:text-lg"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
            >
              <p className="text-cream-100/60 text-xs sm:text-sm uppercase tracking-[0.2em]">
                Visit us
              </p>
              <p className="mt-3 leading-relaxed">
                4612 N 11th Street
                <br />
                <span className="text-cream-100/60">
                  (just up from 10th)
                </span>
                <br />
                McAllen, Texas
              </p>
            </motion.div>
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
            >
              <p className="text-cream-100/60 text-xs sm:text-sm uppercase tracking-[0.2em]">
                Hours
              </p>
              <ul className="mt-3 space-y-1 leading-relaxed">
                <li>Tue – Fri · 9 to 6</li>
                <li>Saturday · 9 to 7</li>
                <li>Sunday · 10 to 4</li>
                <li className="italic text-cream-100/60">Closed Monday</li>
              </ul>
            </motion.div>
          </motion.div>

          <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-3">
            <a
              href="https://maps.google.com/?q=4612+N+11th+St+McAllen+TX"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-cream-50 text-cocoa-900 px-5 sm:px-6 py-3 text-sm font-medium hover:bg-terracotta-400 hover:text-cream-50 transition active:scale-[0.98]"
            >
              Open in Maps →
            </a>
            <a
              href="#order"
              className="rounded-full border border-cream-100/30 text-cream-100 px-5 sm:px-6 py-3 text-sm font-medium hover:border-terracotta-400 hover:text-terracotta-400 transition active:scale-[0.98]"
            >
              Order ahead
            </a>
          </Reveal>
        </motion.div>

        <motion.div
          style={{ y: cardY, rotate: cardRotate }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-5 mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="aspect-square rounded-[2rem] bg-gradient-to-br from-terracotta-400 via-honey-400 to-rose-300 p-1 shadow-2xl shadow-cocoa-900/40">
            <div className="relative w-full h-full rounded-[1.85rem] bg-cocoa-800 flex flex-col items-center justify-center text-center p-8 sm:p-10 overflow-hidden">
              <motion.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 opacity-10 pointer-events-none"
              >
                <p className="font-display text-9xl text-terracotta-400 text-center">
                  ✺
                </p>
              </motion.div>
              <p className="relative font-display text-4xl sm:text-5xl text-terracotta-400">
                Nancy <span className="font-serif italic text-cream-100/70">&amp;</span> Crumb
              </p>
              <p className="relative mt-6 font-serif italic text-cream-100/80">
                — look for the yellow awning —
              </p>
              <div className="relative mt-6 w-16 h-px bg-cream-100/30" />
              <p className="relative mt-6 font-serif text-xl sm:text-2xl leading-snug">
                4612 N 11th St
                <br />
                <span className="text-cream-100/60">McAllen, TX</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
