"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { FLAVORS, SIZES, getPickupSlots, type Flavor, type Size } from "@/lib/menu";
import { Reveal, RevealWords, AmbientBlob } from "./motion-primitives";

type Step = 0 | 1 | 2 | 3 | 4;

const STEP_LABELS = ["Flavor", "Size", "Pickup", "Details", "Done"];

export default function Order() {
  const [step, setStep] = useState<Step>(0);
  const [flavor, setFlavor] = useState<Flavor | null>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [pickupDate, setPickupDate] = useState<string | null>(null);
  const [pickupTime, setPickupTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");

  const slots = useMemo(() => getPickupSlots(), []);
  const selectedSlot = slots.find((s) => s.date === pickupDate);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const cardY = useTransform(scrollYProgress, [0, 1], [60, -30]);
  const blobY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  const canNext = (() => {
    if (step === 0) return !!flavor;
    if (step === 1) return !!size;
    if (step === 2) return !!pickupDate && !!pickupTime;
    if (step === 3) return name.trim().length > 1 && phone.trim().length >= 7;
    return false;
  })();

  function next() {
    if (!canNext) return;
    setStep((s) => (Math.min(4, s + 1) as Step));
  }
  function back() {
    setStep((s) => (Math.max(0, s - 1) as Step));
  }
  function reset() {
    setStep(0);
    setFlavor(null);
    setSize(null);
    setPickupDate(null);
    setPickupTime(null);
    setName("");
    setPhone("");
    setNote("");
  }

  return (
    <section
      id="order"
      ref={sectionRef}
      className="relative py-20 sm:py-36 bg-gradient-to-b from-cream-100 via-rose-200/50 to-cream-100 overflow-hidden"
    >
      <motion.div style={{ y: blobY }} className="absolute inset-0 -z-0 pointer-events-none">
        <AmbientBlob className="absolute top-0 right-0 w-[28rem] h-[28rem] rounded-full bg-honey-400/20 blur-3xl" />
        <AmbientBlob
          delay={3}
          className="absolute bottom-0 left-0 w-[24rem] h-[24rem] rounded-full bg-terracotta-400/20 blur-3xl"
        />
      </motion.div>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-10">
        <motion.div style={{ y: headingY }}>
          <Reveal>
            <p className="font-display text-3xl text-terracotta-500">
              place an order
            </p>
          </Reveal>
          <h2 className="mt-3 font-serif text-4xl sm:text-6xl text-cocoa-900 leading-[1.05]">
            <RevealWords text="Tell us when." />
            <br />
            <RevealWords
              text="We'll have it boxed."
              wordClassName="italic text-terracotta-500"
              delay={0.15}
            />
          </h2>
          <Reveal delay={0.3}>
            <p className="mt-5 font-serif text-base sm:text-lg text-cocoa-800 max-w-xl">
              A few taps. Boxed, ribboned, and waiting on the counter when you
              walk in.
            </p>
            <p className="mt-3 font-serif italic text-sm sm:text-base text-terracotta-500 max-w-xl">
              Please order at least 24 hours ahead — every cake needs a full
              day to soak.
            </p>
          </Reveal>
        </motion.div>

        {/* Stepper */}
        <motion.div
          style={{ y: cardY }}
          className="mt-10 sm:mt-12 flex items-center gap-2 sm:gap-4 text-xs sm:text-sm"
        >
          {STEP_LABELS.map((label, i) => (
            <div key={label} className="flex items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={
                    i === step
                      ? { scale: [1, 1.08, 1] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.6 }}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-serif text-sm transition ${
                    i < step
                      ? "bg-terracotta-500 text-cream-50"
                      : i === step
                        ? "bg-cocoa-900 text-cream-50 ring-4 ring-cocoa-900/10"
                        : "bg-cream-200 text-cocoa-700/60"
                  }`}
                >
                  {i < step ? "✓" : i + 1}
                </motion.div>
                <span
                  className={`hidden sm:inline ${
                    i === step
                      ? "text-cocoa-900 font-medium"
                      : "text-cocoa-700/60"
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < STEP_LABELS.length - 1 && (
                <span className="h-px w-4 sm:w-10 bg-cocoa-700/20" />
              )}
            </div>
          ))}
        </motion.div>

        {/* Step content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-10 bg-cream-50 rounded-[2rem] p-5 sm:p-10 shadow-xl shadow-cocoa-900/5 ring-1 ring-cocoa-900/5 min-h-[440px] sm:min-h-[460px]"
        >
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="flavor"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="font-serif text-xl sm:text-2xl text-cocoa-900">
                  Which one is calling your name?
                </h3>
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.08 } },
                  }}
                  className="mt-5 sm:mt-6 grid sm:grid-cols-3 gap-3 sm:gap-4"
                >
                  {FLAVORS.map((f) => {
                    const selected = flavor?.id === f.id;
                    return (
                      <motion.button
                        key={f.id}
                        variants={{
                          hidden: { opacity: 0, y: 16 },
                          show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                        }}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setFlavor(f)}
                        className={`group text-left rounded-2xl p-4 sm:p-5 transition-colors border-2 ${
                          selected
                            ? "border-terracotta-500 bg-rose-200/40"
                            : "border-transparent bg-cream-100 hover:bg-cream-200/60"
                        }`}
                      >
                        <div className="relative h-24 sm:h-32 rounded-xl mb-3 sm:mb-4 overflow-hidden">
                          <Image
                            src={f.image}
                            alt={f.name}
                            fill
                            sizes="(max-width: 640px) 50vw, 260px"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div
                            className={`absolute inset-0 bg-gradient-to-tr ${f.accent} mix-blend-multiply opacity-20`}
                          />
                          {selected && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.6 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{
                                type: "spring",
                                stiffness: 280,
                                damping: 18,
                              }}
                              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-terracotta-500 text-cream-50 flex items-center justify-center text-sm shadow-lg"
                            >
                              ✓
                            </motion.div>
                          )}
                        </div>
                        <p className="font-serif text-base sm:text-lg text-cocoa-900 leading-tight">
                          {f.name}
                        </p>
                        <p className="mt-1 font-display text-base sm:text-lg text-terracotta-500">
                          {f.tagline}
                        </p>
                      </motion.button>
                    );
                  })}
                </motion.div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="size"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="font-serif text-xl sm:text-2xl text-cocoa-900">
                  How many are coming over?
                </h3>
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.1 } },
                  }}
                  className="mt-5 sm:mt-6 grid sm:grid-cols-2 gap-3 sm:gap-4"
                >
                  {SIZES.map((s) => {
                    const selected = size?.id === s.id;
                    return (
                      <motion.button
                        key={s.id}
                        variants={{
                          hidden: { opacity: 0, y: 16 },
                          show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                        }}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSize(s)}
                        className={`text-left rounded-2xl p-5 sm:p-6 transition-colors border-2 ${
                          selected
                            ? "border-terracotta-500 bg-rose-200/40"
                            : "border-transparent bg-cream-100 hover:bg-cream-200/60"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <p className="font-serif text-xl sm:text-2xl text-cocoa-900">
                            {s.name}
                          </p>
                          <p className="font-display text-2xl text-terracotta-500">
                            ${s.price}
                          </p>
                        </div>
                        <p className="mt-1 font-serif italic text-cocoa-700">
                          {s.serves}
                        </p>
                        <p className="mt-3 text-sm text-cocoa-700/80">
                          {s.id === "petite"
                            ? "Six inches across. Just right for a small table."
                            : "Nine inches across. The one people still talk about."}
                        </p>
                      </motion.button>
                    );
                  })}
                </motion.div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="pickup"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="font-serif text-xl sm:text-2xl text-cocoa-900">
                  When should it be waiting for you?
                </h3>
                <p className="mt-2 font-serif italic text-cocoa-700 text-sm sm:text-base">
                  Tue–Sun · closed Mondays · 24 hours notice, please
                </p>

                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.05 } },
                  }}
                  className="mt-5 sm:mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3"
                >
                  {slots.map((s) => {
                    const selected = pickupDate === s.date;
                    return (
                      <motion.button
                        key={s.date}
                        variants={{
                          hidden: { opacity: 0, y: 12 },
                          show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                        }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          setPickupDate(s.date);
                          setPickupTime(null);
                        }}
                        className={`rounded-2xl p-3 sm:p-4 text-left transition-colors border-2 ${
                          selected
                            ? "border-terracotta-500 bg-rose-200/40"
                            : "border-transparent bg-cream-100 hover:bg-cream-200/60"
                        }`}
                      >
                        <p className="font-serif text-sm sm:text-base text-cocoa-900 leading-tight">
                          {s.label}
                        </p>
                        <p className="mt-1 text-[10px] sm:text-xs uppercase tracking-wider text-cocoa-700/70">
                          {s.times.length} times open
                        </p>
                      </motion.button>
                    );
                  })}
                </motion.div>

                <AnimatePresence mode="wait">
                  {selectedSlot && (
                    <motion.div
                      key={selectedSlot.date}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-7 sm:mt-8">
                        <p className="font-serif italic text-cocoa-700 text-sm sm:text-base">
                          Available pickup times
                        </p>
                        <motion.div
                          initial="hidden"
                          animate="show"
                          variants={{
                            hidden: {},
                            show: { transition: { staggerChildren: 0.04 } },
                          }}
                          className="mt-3 flex flex-wrap gap-2"
                        >
                          {selectedSlot.times.map((t) => {
                            const selected = pickupTime === t;
                            return (
                              <motion.button
                                key={t}
                                variants={{
                                  hidden: { opacity: 0, scale: 0.9 },
                                  show: {
                                    opacity: 1,
                                    scale: 1,
                                    transition: { duration: 0.3 },
                                  },
                                }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setPickupTime(t)}
                                className={`rounded-full px-4 sm:px-5 py-2.5 text-sm transition-colors border ${
                                  selected
                                    ? "bg-cocoa-900 text-cream-50 border-cocoa-900"
                                    : "bg-cream-100 text-cocoa-800 border-cocoa-900/10 hover:border-terracotta-500"
                                }`}
                              >
                                {t}
                              </motion.button>
                            );
                          })}
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="font-serif text-xl sm:text-2xl text-cocoa-900">
                  One more thing.
                </h3>
                <p className="mt-2 font-serif italic text-cocoa-700 text-sm sm:text-base">
                  Who should we look for when you walk in?
                </p>

                <div className="mt-5 sm:mt-6 grid sm:grid-cols-2 gap-3 sm:gap-4">
                  <label className="block">
                    <span className="block text-sm font-medium text-cocoa-800">
                      Your name
                    </span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nancy García"
                      className="mt-2 w-full rounded-xl bg-cream-100 border border-cocoa-900/10 px-4 py-3 text-cocoa-900 placeholder:text-cocoa-700/40 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-sm font-medium text-cocoa-800">
                      Phone
                    </span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(956) 555-0142"
                      className="mt-2 w-full rounded-xl bg-cream-100 border border-cocoa-900/10 px-4 py-3 text-cocoa-900 placeholder:text-cocoa-700/40 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                    />
                  </label>
                </div>
                <label className="mt-4 block">
                  <span className="block text-sm font-medium text-cocoa-800">
                    Anything special?{" "}
                    <span className="font-serif italic text-cocoa-700/70">
                      (a name to write, an allergy, a note)
                    </span>
                  </span>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    placeholder="Please write 'Happy Birthday, Sofía' on top, in pink."
                    className="mt-2 w-full rounded-xl bg-cream-100 border border-cocoa-900/10 px-4 py-3 text-cocoa-900 placeholder:text-cocoa-700/40 focus:outline-none focus:ring-2 focus:ring-terracotta-500 resize-none"
                  />
                </label>

                <Summary
                  flavor={flavor}
                  size={size}
                  pickupLabel={selectedSlot?.label}
                  pickupTime={pickupTime}
                />
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="text-center py-6"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  className="relative mx-auto w-20 h-20 rounded-full bg-terracotta-500 text-cream-50 flex items-center justify-center text-3xl"
                >
                  <motion.span
                    aria-hidden
                    animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-full bg-terracotta-500"
                  />
                  <span className="relative">✓</span>
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 font-display text-4xl sm:text-5xl text-cocoa-900"
                >
                  Thank you, {name.split(" ")[0] || "friend"}.
                </motion.h3>
                <p className="mt-3 font-serif text-lg text-cocoa-800 max-w-md mx-auto">
                  Your {size?.name.toLowerCase()}{" "}
                  <span className="italic">{flavor?.name.toLowerCase()}</span>{" "}
                  will be ready{" "}
                  <span className="font-medium text-terracotta-500">
                    {selectedSlot?.label} at {pickupTime}
                  </span>
                  .
                </p>
                <p className="mt-4 font-serif italic text-cocoa-700">
                  We&apos;ll text {phone} when it&apos;s boxed and waiting.
                </p>
                <div className="mt-8 inline-flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={reset}
                    className="rounded-full bg-cocoa-900 text-cream-50 px-6 py-3 text-sm font-medium hover:bg-terracotta-500 transition"
                  >
                    Place another order
                  </button>
                  <a
                    href="#visit"
                    className="rounded-full border border-cocoa-900/20 px-6 py-3 text-sm font-medium text-cocoa-900 hover:border-terracotta-500 hover:text-terracotta-500 transition"
                  >
                    Get directions
                  </a>
                </div>
                <p className="mt-10 text-xs uppercase tracking-[0.2em] text-cocoa-700/60">
                  Demo · no real order placed
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls */}
          {step < 4 && (
            <div className="mt-8 sm:mt-10 flex items-center justify-between gap-3">
              <button
                onClick={back}
                disabled={step === 0}
                className="text-sm text-cocoa-700 hover:text-terracotta-500 transition disabled:opacity-30 disabled:hover:text-cocoa-700 px-2 py-2"
              >
                ← Back
              </button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={next}
                disabled={!canNext}
                className="rounded-full bg-cocoa-900 text-cream-50 px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-medium hover:bg-terracotta-500 transition disabled:bg-cocoa-700/30 disabled:cursor-not-allowed flex-1 sm:flex-none sm:min-w-[180px]"
              >
                {step === 3 ? "Place order" : "Continue"} →
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function Summary({
  flavor,
  size,
  pickupLabel,
  pickupTime,
}: {
  flavor: Flavor | null;
  size: Size | null;
  pickupLabel?: string;
  pickupTime: string | null;
}) {
  if (!flavor || !size) return null;
  return (
    <div className="mt-8 rounded-2xl bg-cream-100 p-5 border border-cocoa-900/5">
      <p className="text-xs uppercase tracking-[0.2em] text-cocoa-700/70">
        Your order
      </p>
      <div className="mt-3 flex items-baseline justify-between font-serif">
        <p className="text-cocoa-900">
          <span className="italic">{flavor.name}</span> · {size.name}
        </p>
        <p className="font-display text-2xl text-terracotta-500">
          ${size.price}
        </p>
      </div>
      {pickupLabel && pickupTime && (
        <p className="mt-2 font-serif italic text-cocoa-700">
          Pickup {pickupLabel} at {pickupTime}
        </p>
      )}
    </div>
  );
}
