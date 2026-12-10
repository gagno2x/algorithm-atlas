import type { Lang } from "../i18n/strings";

/** Hero-only UI words. */
export const HERO_TEXT: Record<Lang, { sceneLabel: string; tracksLabel: string }> = {
  en: {
    sceneLabel: "A globe made of a network of ideas. Glowing routes cross it, and three satellites, one per track, circle it. Drag to turn it.",
    tracksLabel: "Tracks",
  },
  ru: {
    sceneLabel: "Глобус из сети идей. По нему прокладываются светящиеся маршруты, а вокруг летают три спутника, по одному на раздел. Его можно вращать.",
    tracksLabel: "Разделы",
  },
  ka: {
    sceneLabel: "გლობუსი, რომელიც იდეების ქსელისგან შედგება. მასზე მანათობელი მარშრუტები გადის, გარშემო კი სამი თანამგზავრი ტრიალებს, თითო განყოფილებაზე. მისი დატრიალება შეიძლება.",
    tracksLabel: "განყოფილებები",
  },
};
