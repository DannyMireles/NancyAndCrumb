"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { FLAVORS } from "@/lib/menu";
import { Reveal, RevealWords, AmbientBlob } from "./motion-primitives";

function FlavorPanel({
  flavor,
  index,
  total,
}: {
  flavor: (typeof FLAVORS)[number];
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const textY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.15]);
  const clip = useTransform(
    scrollYProgress,
    [0.05, 0.45],
    ["inset(20% 20% 20% 20% round 2rem)", "inset(0% 0% 0% 0% round 2rem)"],
  );
  const numberY = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const numberRotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);

  const reverse = index % 2 === 1;

  return (
    <div
      ref={ref}
      className={`relative grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center py-16 sm:py-24 lg:py-28 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Image with clip-path reveal */}
      <motion.div
        style={{ y: imgY, clipPath: clip }}
        className="lg:col-span-7 relative aspect-[5/4] rounded-[2rem] overflow-hidden shadow-2xl shadow-cocoa-900/20"
      >
        <motion.div style={{ scale: imgScale }} className="absolute inset-0">
          <Image
            src={flavor.image}
            alt={flavor.name}
            fill
            sizes="(max-width: 1024px) 100vw, 700px"
            className="object-cover"
          />
        </motion.div>
        <div
          className={`absolute inset-0 bg-gradient-to-tr ${flavor.accent} mix-blend-multiply opacity-25`}
        />
        {/* Floating large numeral on the image */}
        <motion.div
          style={{ y: numberY, rotate: numberRotate }}
          className={`absolute ${reverse ? "left-4 sm:left-8" : "right-4 sm:right-8"} top-4 sm:top-8 pointer-events-none select-none`}
        >
          <span className="font-display text-7xl sm:text-9xl text-cream-50/90 drop-shadow-lg">
            {String(index + 1).padStart(2, "0")}
          </span>
        </motion.div>
      </motion.div>

      <motion.div style={{ y: textY }} className="lg:col-span-5">
        <Reveal>
          <div className="flex items-center gap-3 text-cocoa-700">
            <span className="font-display text-3xl text-terracotta-500">
              {String(index + 1).padStart(2, "0")}
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="h-px flex-1 bg-cocoa-700/30 origin-left"
            />
            <span className="font-serif italic text-sm">
              of {String(total).padStart(2, "0")}
            </span>
          </div>
        </Reveal>

        <h3 className="mt-5 sm:mt-6 font-serif text-3xl sm:text-4xl lg:text-5xl text-cocoa-900 leading-[1.05]">
          <RevealWords text={flavor.name} />
        </h3>
        <Reveal delay={0.2}>
          <p className="mt-3 sm:mt-4 font-display text-xl sm:text-2xl text-terracotta-500">
            {flavor.tagline}
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mt-5 sm:mt-6 font-serif text-base sm:text-lg text-cocoa-800 leading-relaxed">
            {flavor.description}
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <a
            href="#order"
            className="group mt-6 sm:mt-8 inline-flex items-center gap-3 text-cocoa-900 font-medium border-b border-cocoa-900/30 hover:border-terracotta-500 hover:text-terracotta-500 transition pb-1"
          >
            Order this one
            <motion.span
              aria-hidden
              className="inline-block"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </a>
        </Reveal>
      </motion.div>
    </div>
  );
}

export default function Offerings() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section
      id="menu"
      ref={ref}
      className="relative bg-cream-100 overflow-hidden"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-0">
        <AmbientBlob className="absolute top-1/4 -right-40 w-[36rem] h-[36rem] rounded-full bg-honey-400/20 blur-3xl" />
        <AmbientBlob
          delay={4}
          className="absolute bottom-10 -left-32 w-[32rem] h-[32rem] rounded-full bg-rose-300/30 blur-3xl"
        />
      </motion.div>

      <motion.div
        style={{ y: headingY }}
        className="relative max-w-7xl mx-auto px-5 sm:px-10 pt-20 sm:pt-28 pb-6 sm:pb-10"
      >
        <Reveal>
          <p className="font-display text-3xl text-terracotta-500">the menu</p>
        </Reveal>
        <h2 className="mt-3 font-serif text-4xl sm:text-6xl lg:text-7xl text-cocoa-900 leading-[1] max-w-3xl">
          <RevealWords text="Three tres leches." />
          <br />
          <RevealWords
            text="Two sizes."
            wordClassName="italic text-terracotta-500"
            delay={0.15}
          />{" "}
          <RevealWords text="Endless second helpings." delay={0.3} />
        </h2>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-10 divide-y divide-cocoa-900/10">
        {FLAVORS.map((f, i) => (
          <FlavorPanel key={f.id} flavor={f} index={i} total={FLAVORS.length} />
        ))}
      </div>
    </section>
  );
}
