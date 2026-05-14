export type Size = {
  id: "petite" | "grand";
  name: string;
  serves: string;
  price: number;
};

export type Flavor = {
  id: "traditional" | "espresso" | "masa-pan";
  name: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
};

export const SIZES: Size[] = [
  {
    id: "petite",
    name: "Petite",
    serves: "Serves 4–6",
    price: 28,
  },
  {
    id: "grand",
    name: "Grand",
    serves: "Serves 10–12",
    price: 52,
  },
];

export const FLAVORS: Flavor[] = [
  {
    id: "traditional",
    name: "Traditional Tres Leches",
    tagline: "The one your mother orders.",
    description:
      "Vanilla sponge, soaked slowly in three milks. Hand-whipped cream, a snowfall of cinnamon.",
    image:
      "https://images.unsplash.com/photo-1654469464634-ae7db1a5475c?auto=format&fit=crop&w=1400&q=80",
    accent: "from-cream-200 to-rose-200",
  },
  {
    id: "espresso",
    name: "Espresso Tres Leches",
    tagline: "For the four o'clock crowd.",
    description:
      "Our traditional soak, spiked with espresso. A whisper of mascarpone in the whip — bitter, sweet, awake.",
    image:
      "https://images.unsplash.com/photo-1634343547451-d3ca9ecc613a?auto=format&fit=crop&w=1400&q=80",
    accent: "from-honey-400 to-cocoa-700",
  },
  {
    id: "masa-pan",
    name: "Masa Pan Tres Leches",
    tagline: "The one we made up.",
    description:
      "Toasted masa in the sponge, brown-butter milk, piloncillo cream. Sunday in cake form.",
    image:
      "https://images.unsplash.com/photo-1673974798330-23e8f4c9ae05?auto=format&fit=crop&w=1400&q=80",
    accent: "from-honey-500 to-terracotta-500",
  },
];

export type PickupSlot = {
  date: string;
  label: string;
  times: string[];
};

function fmtDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function dayLabel(d: Date, idx: number): string {
  const opts: Intl.DateTimeFormatOptions = {
    weekday: "long",
    month: "long",
    day: "numeric",
  };
  if (idx === 1) return `Tomorrow, ${d.toLocaleDateString("en-US", opts)}`;
  return d.toLocaleDateString("en-US", opts);
}

const ALL_TIMES = [
  "10:00 AM",
  "11:30 AM",
  "1:00 PM",
  "2:30 PM",
  "4:00 PM",
  "5:30 PM",
];

function timeToDate(day: Date, t: string): Date {
  const [hm, ap] = t.split(" ");
  const [hStr, mStr] = hm.split(":");
  let h = parseInt(hStr, 10);
  const m = parseInt(mStr, 10);
  if (ap === "PM" && h !== 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  const d = new Date(day);
  d.setHours(h, m, 0, 0);
  return d;
}

/**
 * Every tres leches needs at least 24 hours to soak.
 * Pickup slots must therefore be ≥ 24 hours from now AND on an open day
 * (Tuesday–Sunday; closed Monday).
 */
export function getPickupSlots(now: Date = new Date()): PickupSlot[] {
  const slots: PickupSlot[] = [];
  const earliest = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  const cursor = new Date(now);
  cursor.setHours(0, 0, 0, 0);

  let dayIdx = 1; // never today — soak takes a full day
  while (slots.length < 6 && dayIdx < 16) {
    const day = new Date(cursor);
    day.setDate(cursor.getDate() + dayIdx);
    const isClosed = day.getDay() === 1; // Monday

    if (!isClosed) {
      const times = ALL_TIMES.filter(
        (t) => timeToDate(day, t).getTime() >= earliest.getTime(),
      );
      if (times.length > 0) {
        slots.push({
          date: fmtDate(day),
          label: dayLabel(day, dayIdx),
          times,
        });
      }
    }
    dayIdx++;
  }
  return slots;
}
