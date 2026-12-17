// Versioned display metadata only: no applicability or payment logic here.
// Draft localized labels require legal and linguistic review before commercial publication.
export const LEGAL_CATALOG_VERSION="ad-legal-catalog-2026-12-01.1";
export const LEGAL_LOCALES=Object.freeze(["fr","en","de"]);
const catalog={
  "A4": {
    "article": "4(1)",
    "sourceIds": [
      "AI_ACT_ART_4",
      "EU_2026_1744"
    ],
    "title": {
      "fr": "Maîtrise de l’IA",
      "en": "AI literacy",
      "de": "KI-Kompetenz"
    }
  },
  "T50-1": {
    "article": "50(1)",
    "sourceIds": [
      "AI_ACT_ART_50",
      "EC_ART_50_FAQ"
    ],
    "title": {
      "fr": "Information lors de l’interaction",
      "en": "Information during interaction",
      "de": "Information bei der Interaktion"
    }
  },
  "T50-2": {
    "article": "50(2)",
    "sourceIds": [
      "AI_ACT_ART_50",
      "AI_ACT_ART_111",
      "EU_2026_1744",
      "EC_ART_50_FAQ"
    ],
    "title": {
      "fr": "Marquage détectable par machine",
      "en": "Machine-readable marking",
      "de": "Maschinenlesbare Kennzeichnung"
    }
  },
  "T50-3": {
    "article": "50(3)",
    "sourceIds": [
      "AI_ACT_ART_50"
    ],
    "title": {
      "fr": "Information biométrie et émotions",
      "en": "Biometric and emotion recognition information",
      "de": "Information über Biometrie und Emotionserkennung"
    }
  },
  "T50-4A": {
    "article": "50(4)",
    "sourceIds": [
      "AI_ACT_ART_50",
      "EC_ART_50_FAQ"
    ],
    "title": {
      "fr": "Signalement des hypertrucages",
      "en": "Disclosure of deepfakes",
      "de": "Offenlegung von Deepfakes"
    }
  },
  "T50-4B": {
    "article": "50(4)",
    "sourceIds": [
      "AI_ACT_ART_50",
      "EC_ART_50_FAQ"
    ],
    "title": {
      "fr": "Signalement des textes d’intérêt public",
      "en": "Disclosure of texts on matters of public interest",
      "de": "Offenlegung von Texten zu Angelegenheiten von öffentlichem Interesse"
    }
  },
  "T50-5": {
    "article": "50(5)",
    "sourceIds": [
      "AI_ACT_ART_50",
      "EC_ART_50_FAQ"
    ],
    "title": {
      "fr": "Clarté, accessibilité et moment de l’information",
      "en": "Clarity, accessibility and timing of information",
      "de": "Klarheit, Barrierefreiheit und Zeitpunkt der Information"
    }
  }
};
const langCode={fr:"FR",en:"EN",de:"DE"};
const articles={AI_ACT_ART_4:4,AI_ACT_ART_50:50,AI_ACT_ART_111:111};
export function ruleSourceIds(id){if(!Object.hasOwn(catalog,id))throw Error("Unknown rule");return [...catalog[id].sourceIds];}
export function localizeRule(id,locale){if(!LEGAL_LOCALES.includes(locale)||!Object.hasOwn(catalog,id))throw Error("Unknown locale or rule");const {article,title}=catalog[id];return {id,article,title:title[locale],sourceIds:ruleSourceIds(id)};}
export function legalSourceUrl(id,locale){
 if(!LEGAL_LOCALES.includes(locale))throw Error("Unknown locale");
 // Official authentic EU language editions; article number is displayed separately.
 if(Object.hasOwn(articles,id))return "https://eur-lex.europa.eu/legal-content/"+langCode[locale]+"/TXT/?uri=CELEX%3A02024R1689-20260727";
 if(id==="EU_2026_1744")return "https://eur-lex.europa.eu/legal-content/"+langCode[locale]+"/TXT/?uri=CELEX%3A32026R1744";
 // FAQ is an interpretive source; retain the confirmed English URL until translations are individually verified.
 if(id==="EC_ART_50_FAQ")return "https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act";
 throw Error("Unknown legal source");
}
