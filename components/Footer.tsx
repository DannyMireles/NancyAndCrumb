"use client";

import { motion } from "framer-motion";
import { Reveal } from "./motion-primitives";

export default function Footer() {
  return (
    <footer className="relative bg-cream-100 border-t border-cocoa-900/10 overflow-hidden">
      {/* Giant scroll-into-view wordmark */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 0.06, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden
        className="absolute inset-x-0 -bottom-6 sm:-bottom-12 pointer-events-none select-none text-center"
      >
        <p className="font-display text-[28vw] sm:text-[18vw] leading-none text-terracotta-500">
          nancy &amp; crumb
        </p>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-10 py-14 grid sm:grid-cols-3 gap-10 items-start">
        <Reveal>
          <p className="font-display text-4xl text-terracotta-500 leading-none">
            Nancy{" "}
            <span className="font-serif italic text-cocoa-800">&amp;</span> Crumb
          </p>
          <p className="mt-3 font-serif italic text-cocoa-700">
            Three milks. One small kitchen.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="text-sm text-cocoa-800 leading-relaxed">
          <p className="text-xs uppercase tracking-[0.2em] text-cocoa-700/70">
            Find us
          </p>
          <p className="mt-3">
            4612 N 11th Street
            <br />
            <span className="text-cocoa-700/70">(just up from 10th)</span>
            <br />
            McAllen, Texas
          </p>
        </Reveal>
        <Reveal delay={0.2} className="text-sm text-cocoa-800">
          <p className="text-xs uppercase tracking-[0.2em] text-cocoa-700/70">
            Stay sweet
          </p>
          <p className="mt-3 font-serif italic">Follow along @nancyandcrumb</p>
        </Reveal>
      </div>
      <div className="relative border-t border-cocoa-900/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cocoa-700/70">
          <p>
            © {new Date().getFullYear()} Nancy &amp; Crumb · Made with butter and
            patience.
          </p>
          <p className="italic">A demo — pretend orders only, for now.</p>
        </div>
      </div>
    </footer>
  );
}
