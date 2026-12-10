import type { Lang } from "../i18n/strings";

/** Hero-only UI words. */
export const HERO_TEXT: Record<
  Lang,
  { glyphList: string; lensHint: string; lensLabel: string; sceneLabel: string }
> = {
  en: {
    glyphList: "Hidden solutions, one for each chapter",
    lensHint: "Drag the lens",
    lensLabel: "Lens. Drag it over the tangle to see the solved network. Arrow keys move it too.",
    sceneLabel: "A tangled network of people and places. Through the glass lens it turns into six solutions.",
  },
  ru: {
    glyphList: "Скрытые решения, по одному на каждую главу",
    lensHint: "Перетащите линзу",
    lensLabel: "Линза. Проведите ею над сетью, чтобы увидеть решение. Её можно двигать и стрелками.",
    sceneLabel: "Запутанная сеть людей и мест. Сквозь стеклянную линзу она превращается в шесть решений.",
  },
  ka: {
    glyphList: "დამალული ამოხსნები, თითო ყოველ თავში",
    lensHint: "გადაათრიეთ ლინზა",
    lensLabel: "ლინზა. გადაატარეთ ქსელს და დაინახავთ ამოხსნას. მისი გადაადგილება ისრებითაც შეიძლება.",
    sceneLabel: "ადამიანებისა და ადგილების ჩახლართული ქსელი. შუშის ლინზაში ის ექვს ამოხსნად იქცევა.",
  },
};
