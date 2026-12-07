// Shared presentation strings for measures and supporting evidence. Review before commercial use.
import {LEGAL_LOCALES} from "./legal-catalog.mjs";
const labels={
  "Mise en œuvre déclarée": {
    "en": "Implementation declared",
    "de": "Umsetzung angegeben"
  },
  "Partielle selon déclaration": {
    "en": "Partial as declared",
    "de": "Laut Angaben teilweise umgesetzt"
  },
  "Prévue": {
    "en": "Planned",
    "de": "Geplant"
  },
  "Non mise en œuvre déclarée": {
    "en": "Non-implementation declared",
    "de": "Nichtumsetzung angegeben"
  },
  "Non renseignée": {
    "en": "Not specified",
    "de": "Nicht angegeben"
  },
  "Mention exacte et langue": {
    "en": "Exact notice and language",
    "de": "Genauer Hinweis und Sprache"
  },
  "Emplacement au début du premier échange": {
    "en": "Placement at the start of the first exchange",
    "de": "Platzierung zu Beginn des ersten Austauschs"
  },
  "Public et contexte d'interaction": {
    "en": "Audience and interaction context",
    "de": "Zielgruppe und Interaktionskontext"
  },
  "Capture ou scénario de test": {
    "en": "Screenshot or test scenario",
    "de": "Screenshot oder Prüfszenario"
  },
  "Média et méthode de marquage lisible par machine": {
    "en": "Medium and machine-readable marking method",
    "de": "Medium und Methode zur maschinenlesbaren Kennzeichnung"
  },
  "Version et tests d'efficacité/détection": {
    "en": "Version and effectiveness/detection tests",
    "de": "Version und Wirksamkeits-/Erkennungstests"
  },
  "Robustesse, fiabilité et interopérabilité": {
    "en": "Robustness, reliability and interoperability",
    "de": "Robustheit, Zuverlässigkeit und Interoperabilität"
  },
  "Limites, état de la technique et justification des choix": {
    "en": "Limitations, state of the art and rationale",
    "de": "Grenzen, Stand der Technik und Begründung der Auswahl"
  },
  "Type de contenu et mention réellement utilisée": {
    "en": "Content type and notice actually used",
    "de": "Inhaltstyp und tatsächlich verwendeter Hinweis"
  },
  "Emplacement et moment de première exposition": {
    "en": "Placement and timing of first exposure",
    "de": "Platzierung und Zeitpunkt der ersten Wahrnehmung"
  },
  "Modalité adaptée à une œuvre artistique le cas échéant": {
    "en": "Adapted disclosure for artistic works where relevant",
    "de": "Gegebenenfalls angepasste Offenlegung bei künstlerischen Werken"
  },
  "Exemple ou référence de diffusion": {
    "en": "Example or dissemination reference",
    "de": "Beispiel oder Verbreitungsreferenz"
  },
  "Mention et publication concernée": {
    "en": "Notice and relevant publication",
    "de": "Hinweis und betreffende Veröffentlichung"
  },
  "Exposition et mode de présentation": {
    "en": "Exposure and presentation method",
    "de": "Wahrnehmung und Darstellungsweise"
  },
  "Responsabilité éditoriale et trace de contrôle humain, si exception revendiquée": {
    "en": "Editorial responsibility and records of human review if claiming an exception",
    "de": "Redaktionelle Verantwortung und Nachweis menschlicher Überprüfung bei beanspruchter Ausnahme"
  },
  "Mention claire et reconnaissable": {
    "en": "Clear and recognisable notice",
    "de": "Klarer und erkennbarer Hinweis"
  },
  "Moment de première interaction/exposition": {
    "en": "Timing of first interaction/exposure",
    "de": "Zeitpunkt der ersten Interaktion/Wahrnehmung"
  },
  "Accessibilité selon les exigences applicables": {
    "en": "Accessibility under applicable requirements",
    "de": "Barrierefreiheit gemäß anwendbaren Anforderungen"
  },
  "Test ou preuve de mise en œuvre": {
    "en": "Test or evidence of implementation",
    "de": "Test oder Umsetzungsnachweis"
  },
  "Personnel et autres personnes agissant pour le compte de l'organisation": {
    "en": "Staff and other persons acting on the organisation's behalf",
    "de": "Personal und andere im Auftrag der Organisation handelnde Personen"
  },
  "Connaissances, expérience et besoins identifiés": {
    "en": "Identified knowledge, experience and needs",
    "de": "Ermittelte Kenntnisse, Erfahrung und Bedarf"
  },
  "Contexte d'usage et publics affectés": {
    "en": "Use context and affected groups",
    "de": "Nutzungskontext und betroffene Gruppen"
  },
  "Actions, dates et traces de sensibilisation": {
    "en": "Awareness actions, dates and records",
    "de": "Sensibilisierungsmaßnahmen, Daten und Nachweise"
  }
};

export function documentCopyLabel(text,locale){
 if(!LEGAL_LOCALES.includes(locale))throw Error("Unsupported document locale");
 if(!Object.hasOwn(labels,text))return undefined;
 return locale==="fr"?text:labels[text][locale];
}
