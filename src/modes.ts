import type { PickItem } from "./types";
import { LETTERS, CLUBS, COUNTRIES, AGE_RANGES, MARKET_VALUES } from "./data";

export type ModeId =
  | "letter-letter"
  | "team-team"
  | "age-country"
  | "age-team"
  | "value-team"
  | "value-country";

export type Mode = {
  id: ModeId;
  label: string;
  leftLabel: string;
  rightLabel: string;
  leftPool: PickItem[];
  rightPool: PickItem[];
  allowSame?: boolean;
};

/* =========================
   MODES
========================= */

export const MODES: Mode[] = [
  {
    id: "letter-letter",
    label: "Harf - Harf",
    leftLabel: "Harf 1",
    rightLabel: "Harf 2",
    leftPool: LETTERS,
    rightPool: LETTERS,
    allowSame: true,
  },
  {
    id: "team-team",
    label: "Takım - Takım",
    leftLabel: "Takım 1",
    rightLabel: "Takım 2",
    leftPool: CLUBS,
    rightPool: CLUBS,
    allowSame: false, // 👈 aynı takım gelmez
  },
  {
    id: "age-country",
    label: "Yaş Aralığı - Ülke",
    leftLabel: "Yaş Aralığı",
    rightLabel: "Ülke",
    leftPool: AGE_RANGES,
    rightPool: COUNTRIES,
  },
  {
    id: "age-team",
    label: "Yaş Aralığı - Takım",
    leftLabel: "Yaş Aralığı",
    rightLabel: "Takım",
    leftPool: AGE_RANGES,
    rightPool: CLUBS,
  },
  {
    id: "value-team",
    label: "Piyasa Değeri - Takım",
    leftLabel: "Piyasa Değeri",
    rightLabel: "Takım",
    leftPool: MARKET_VALUES,
    rightPool: CLUBS,
  },
  {
    id: "value-country",
    label: "Piyasa Değeri - Ülke",
    leftLabel: "Piyasa Değeri",
    rightLabel: "Ülke",
    leftPool: MARKET_VALUES,
    rightPool: COUNTRIES,
  },
];

/* =========================
   RANDOM HELPERS
========================= */

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* =========================
   PAIR GENERATOR
========================= */

export function generatePair(mode: Mode): {
  left: PickItem;
  right: PickItem;
} {
  const left = pickRandom(mode.leftPool);
  let right = pickRandom(mode.rightPool);

  if (mode.allowSame === false) {
    let guard = 0;
    while (right.id === left.id && guard < 100) {
      right = pickRandom(mode.rightPool);
      guard++;
    }
  }

  return { left, right };
}
