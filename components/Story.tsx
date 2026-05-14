"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Reveal, RevealWords, AmbientBlob } from "./motion-primitives";

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);
  const numScroll = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const bgX = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      id="story"
      ref={ref}
      className="relative py-24 sm:py-40 bg-cream-50 overflow-hidden"
    >
      {/* Ambient color */}
      <motion.div style={{ x: bgX }} className="absolute inset-0 -z-10">
        <AmbientBlob className="absolute top-20 left-1/4 w-[28rem] h-[28rem] rounded-full bg-honey-400/20 blur-3xl" />
        <AmbientBlob
          delay={2}
          className="absolute bottom-10 right-10 w-[24rem] h-[24rem] rounded-full bg-rose-300/30 blur-3xl"
        />
      </motion.div>

      {/* Giant background numerals that drift on scroll */}
      <motion.div
        style={{ y: numScroll }}
        aria-hidden
        className="absolute -top-10 left-0 right-0 text-center pointer-events-none select-none"
      >
        <p className="font-display text-[28vw] sm:text-[18vw] leading-none text-terracotta-500/[0.06]">
          tres
        </p>
      </motion.div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-10 grid lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-20 items-center">
        <motion.div
          style={{ y, rotate }}
          className="lg:col-span-5 relative"
        >
          {/* Image lives in its own clipped wrapper */}
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-cocoa-900/20">
            <motion.div style={{ scale: imgScale }} className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1726802545508-68560f2d2dae?auto=format&fit=crop&w=1200&q=80"
                alt="A slice of tres leches cake on a plate"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </motion.div>
          </div>
          {/* Floating sticker — sibling of the clipped wrapper so it can hang off the corner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              delay: 0.4,
              type: "spring",
              stiffness: 120,
            }}
            className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-8 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-terracotta-500 text-cream-50 flex items-center justify-center text-center font-display text-lg sm:text-2xl leading-tight p-3 shadow-xl z-10"
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="block"
            >
              soaked
              <br />
              24 hours
            </motion.span>
          </motion.div>
        </motion.div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-display text-3xl text-terracotta-500">
              our story
            </p>
          </Reveal>

          <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl text-cocoa-900 leading-[1.05]">
            <RevealWords text="One cake." />
            <br />
            <RevealWords
              text="Three milks."
              wordClassName="italic text-terracotta-500"
              delay={0.15}
            />
            <br />
            <RevealWords
              text="A whole afternoon of patience."
              delay={0.3}
            />
          </h2>

          <Reveal delay={0.5} className="mt-8 space-y-5 font-serif text-lg text-cocoa-800 leading-relaxed max-w-xl">
            <p>
              Sponge at sunrise. Pricked a hundred times. Three milks, poured
              slow — the way Nancy&apos;s mother taught her in Reynosa, three
              decades ago.
            </p>
            <p>
              Then it rests for a day. By the time you walk in, the crumb has
              forgotten it was ever dry.
            </p>
            <p className="font-display text-2xl text-terracotta-500 not-italic">
              That&apos;s the whole shop. That&apos;s the whole point.
            </p>
          </Reveal>

          {/* Tag list with stagger */}
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ staggerChildren: 0.08, delayChildren: 0.7 }}
            className="mt-10 flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-cocoa-700"
          >
            {[
              "hand-whipped",
              "small batch",
              "no preservatives",
              "made each morning",
            ].map((tag) => (
              <motion.li
                key={tag}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                className="rounded-full border border-cocoa-700/20 px-3 py-1.5 bg-cream-50"
              >
                {tag}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
