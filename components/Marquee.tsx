"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const TOP = [
  "Baked at sunrise",
  "Soaked for a day",
  "Whipped on order",
  "Boxed for you",
  "Eaten too quickly",
];

const BOTTOM = [
  "Three milks, no shortcuts",
  "Order 24 hours ahead",
  "Small batch, slow soak",
  "Tuesday through Sunday",
  "McAllen, Texas",
];

function Row({
  items,
  reverse,
  size,
}: {
  items: string[];
  reverse?: boolean;
  size: "lg" | "sm";
}) {
  const tripled = [...items, ...items, ...items];
  return (
    <div
      className={`flex whitespace-nowrap will-change-transform ${
        reverse ? "marquee-reverse" : "marquee"
      }`}
    >
      {tripled.map((p, i) => (
        <span
          key={i}
          className={`font-serif italic flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12 ${
            size === "lg"
              ? "text-2xl sm:text-4xl"
              : "text-sm sm:text-base text-cream-100/60 not-italic uppercase tracking-[0.25em]"
          }`}
        >
          {p}
          <span className="text-terracotta-400 not-italic">✺</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      ref={ref}
      aria-hidden
      className="relative bg-cocoa-900 text-cream-100 py-8 sm:py-10 overflow-hidden border-y border-cocoa-700/40"
    >
      <motion.div style={{ x }} className="space-y-3 sm:space-y-4">
        <Row items={TOP} size="lg" />
        <Row items={BOTTOM} reverse size="sm" />
      </motion.div>
    </section>
  );
}
