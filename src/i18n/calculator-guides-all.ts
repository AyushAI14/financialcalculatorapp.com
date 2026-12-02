import type { Lang } from './ui';
import { guidesBatchEsZh } from './calculator-guides-es-zh.ts';
import { guidesBatchEurope } from './calculator-guides-europe.ts';

export const allGuidesTranslations: Record<Lang, Record<string, string>> = {
  en: {},
  es: {},
  de: {},
  pt: {}
};

const guideBatches = [
  guidesBatchEsZh,
  guidesBatchEurope,
];

for (const b of guideBatches) {
  for (const lang of Object.keys(b) as Lang[]) {
    if (!allGuidesTranslations[lang]) {
      allGuidesTranslations[lang] = {};
    }
    if (b[lang]) {
      Object.assign(allGuidesTranslations[lang], b[lang]);
    }
  }
}
