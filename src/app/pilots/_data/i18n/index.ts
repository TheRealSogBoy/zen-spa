import type { LanguageCode } from "../config";
import type { PilotTranslation } from "./types";
import { EN_ES_FR_DE } from "./en-es-fr-de";
import { IT_PT_PL_NL } from "./it-pt-pl-nl";
import { CS_KO_JA_ZH } from "./cs-ko-ja-zh";
import { TR_SV_NO_RU } from "./tr-sv-no-ru";
import { DA_FI_EL_RO } from "./da-fi-el-ro";

export type { PilotTranslation, ServiceTranslation, FaqItemTranslation } from "./types";

export const TRANSLATIONS: Record<LanguageCode, PilotTranslation> = {
  ...EN_ES_FR_DE,
  ...IT_PT_PL_NL,
  ...CS_KO_JA_ZH,
  ...TR_SV_NO_RU,
  ...DA_FI_EL_RO,
};

export function getTranslation(lang: LanguageCode): PilotTranslation {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.en;
}
