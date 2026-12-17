// Versioned presentation catalogue; not a separate regulatory engine.
// All EN/DE text is draft and requires independent linguistic/legal review.
// No fallback on missing keys: an incomplete translation cannot be silently emitted.
import {LEGAL_LOCALES,localizeRule,legalSourceUrl} from "./legal-catalog.mjs";
export const RESULT_LOCALE_VERSION="ad-result-locales-2026-12-01.1";
const languages=["fr","en","de"];
const messages={
  "limit_prototype": [
    "Prototype non validé juridiquement. Les résultats reposent sur les faits déclarés et ne démontrent ni conformité ni licéité.",
    "Prototype not legally validated. Results are based on declared facts and establish neither compliance nor lawfulness.",
    "Rechtlich nicht validierter Prototyp. Die Ergebnisse beruhen auf den angegebenen Tatsachen und weisen weder Konformität noch Rechtmäßigkeit nach."
  ],
  "limit_scope": [
    "Les articles 2, 3, 5 et 6 font l’objet d’un préfiltre, non d’une classification définitive. Haut risque, GPAI, autres textes et exceptions complexes hors analyse.",
    "Articles 2, 3, 5 and 6 are subject to preliminary screening, not definitive classification. High-risk systems, general-purpose AI models, other legislation and complex exceptions are outside this assessment.",
    "Die Artikel 2, 3, 5 und 6 werden vorläufig geprüft; es erfolgt keine abschließende Einstufung. Hochrisikosysteme, KI-Modelle mit allgemeinem Verwendungszweck, weitere Rechtsvorschriften und komplexe Ausnahmen sind nicht Gegenstand dieser Prüfung."
  ],
  "limit_date": [
    "Référentiel revu le 1er décembre 2026 ; vérifier les évolutions avant utilisation.",
    "Reference framework reviewed on 1 December 2026; check for subsequent developments before use.",
    "Referenzrahmen am 1. Dezember 2026 überprüft; vor Verwendung auf Änderungen prüfen."
  ],
  "biometric_review": [
    "Usage présent ou incertain ; licéité et exceptions à examiner.",
    "Use present or uncertain; lawfulness and exceptions require assessment.",
    "Nutzung vorhanden oder unklar; Rechtmäßigkeit und Ausnahmen sind zu prüfen."
  ],
  "biometric_action": [
    "Consulter un spécialiste avant toute conclusion.",
    "Consult a specialist before drawing any conclusion.",
    "Vor einer Schlussfolgerung eine fachkundige Person hinzuziehen."
  ],
  "biometric_evidence": [
    "Notice et cadre juridique applicable",
    "Information notice and applicable legal framework",
    "Hinweis und einschlägiger Rechtsrahmen"
  ],
  "provider_absent": [
    "Rôle fournisseur non déclaré.",
    "Provider role not declared.",
    "Anbieterrolle nicht angegeben."
  ],
  "interaction_absent": [
    "Pas d'interaction directe déclarée.",
    "No direct interaction declared.",
    "Keine direkte Interaktion angegeben."
  ],
  "interaction_obvious": [
    "Caractère IA déclaré évident ; exception restrictive à documenter (public, contexte et interface).",
    "AI nature declared obvious; document this narrow exception (audience, context and interface).",
    "KI-Charakter als offensichtlich angegeben; diese eng auszulegende Ausnahme dokumentieren (Zielgruppe, Kontext und Benutzeroberfläche)."
  ],
  "interaction_not_obvious": [
    "Interaction directe déclarée non évidente.",
    "Direct interaction declared not obviously AI-based.",
    "Direkte Interaktion angegeben, bei der der KI-Charakter nicht offensichtlich ist."
  ],
  "conditions_unclear": [
    "Conditions à préciser.",
    "Conditions require clarification.",
    "Voraussetzungen sind zu klären."
  ],
  "interaction_action": [
    "Informer de la nature IA dès la première interaction ; vérifier le contexte.",
    "Inform people of the AI nature of the system from the first interaction; check the context.",
    "Ab der ersten Interaktion über den KI-Charakter des Systems informieren; Kontext prüfen."
  ],
  "interaction_evidence": [
    "Capture datée, texte de la mention, public concerné et scénario de contrôle à la première interaction.",
    "Dated screenshot, notice text, relevant audience and first-interaction test scenario.",
    "Datierter Screenshot, Hinweistext, betroffene Zielgruppe und Prüfszenario für die erste Interaktion."
  ],
  "synthetic_absent": [
    "Pas de contenu synthétique déclaré.",
    "No synthetic content declared.",
    "Keine synthetischen Inhalte angegeben."
  ],
  "output_review": [
    "Type de sortie ou exception à examiner.",
    "Output type or exception requires assessment.",
    "Art der Ausgabe oder Ausnahme ist zu prüfen."
  ],
  "editing_exception": [
    "Fonction limitée à l'édition standard ou non substantielle selon déclaration ; conserver des exemples avant/après.",
    "Function declared limited to standard editing or non-substantial changes; retain before-and-after examples.",
    "Funktion laut Angaben auf Standardbearbeitung oder unwesentliche Änderungen beschränkt; Vorher-Nachher-Beispiele aufbewahren."
  ],
  "marking_transition": [
    "Système déclaré commercialisé avant le 2 août 2026.",
    "System declared placed on the market before 2 August 2026.",
    "System laut Angaben vor dem 2. August 2026 in Verkehr gebracht."
  ],
  "marking_unknown_date": [
    "Obligation de marquage applicable selon les faits déclarés ; date de mise sur le marché à documenter, aucun délai supplémentaire présumé.",
    "Marking obligation applies on the declared facts; document the date of placing on the market, with no additional grace period assumed.",
    "Kennzeichnungspflicht nach den angegebenen Tatsachen anwendbar; Zeitpunkt des Inverkehrbringens dokumentieren, keine zusätzliche Übergangsfrist unterstellen."
  ],
  "marking_applicable": [
    "Génération couverte selon les faits déclarés ; marquage à examiner.",
    "Generation covered on the declared facts; marking must be assessed.",
    "Erzeugung nach den angegebenen Tatsachen erfasst; Kennzeichnung prüfen."
  ],
  "info_missing": [
    "Informations nécessaires non établies.",
    "Required information not established.",
    "Erforderliche Informationen nicht geklärt."
  ],
  "marking_action": [
    "Prévoir un marquage lisible par machine et tester efficacité, fiabilité, robustesse et interopérabilité, selon contenu, état de la technique, limites et coûts.",
    "Provide machine-readable marking and test effectiveness, reliability, robustness and interoperability, considering the content, state of the art, limitations and costs.",
    "Maschinenlesbare Kennzeichnung vorsehen und Wirksamkeit, Zuverlässigkeit, Robustheit und Interoperabilität unter Berücksichtigung der Inhalte, des Stands der Technik, der Grenzen und Kosten prüfen."
  ],
  "marking_evidence": [
    "Méthode par média, version, tests de détection et résistance aux transformations, interopérabilité, limites et justification technique.",
    "Method by medium, version, detection tests and resistance to transformations, interoperability, limitations and technical rationale.",
    "Methode je Medium, Version, Erkennungstests und Beständigkeit gegenüber Veränderungen, Interoperabilität, Grenzen und technische Begründung."
  ],
  "deployer_absent": [
    "Rôle déployeur non déclaré.",
    "Deployer role not declared.",
    "Betreiberrolle nicht angegeben."
  ],
  "biometric_absent": [
    "Aucun usage de cette nature déclaré.",
    "No such use declared.",
    "Keine derartige Nutzung angegeben."
  ],
  "deepfake_prior": [
    "Contenus déclarés antérieurs à l'application ; pas de marquage rétroactif selon la Commission.",
    "Content declared to predate application; no retroactive marking according to the Commission.",
    "Inhalte laut Angaben vor dem Geltungsbeginn erstellt; nach Angaben der Kommission keine rückwirkende Kennzeichnung."
  ],
  "deepfake_absent": [
    "Pas d'hypertrucage déclaré.",
    "No deepfake declared.",
    "Keine Deepfakes angegeben."
  ],
  "artistic_adapted": [
    "Œuvre déclarée artistique : modalité adaptée, pas de dispense générale.",
    "Work declared artistic: adapted disclosure, not a general exemption.",
    "Werk als künstlerisch angegeben: angepasste Offenlegung, keine allgemeine Befreiung."
  ],
  "conditions_declared": [
    "Conditions appréciées sur les réponses déclarées.",
    "Conditions assessed on the declared answers.",
    "Voraussetzungen anhand der angegebenen Antworten beurteilt."
  ],
  "artistic_action": [
    "Divulguer de manière appropriée sans entraver l'œuvre.",
    "Disclose appropriately without hampering the work.",
    "In geeigneter Weise offenlegen, ohne das Werk zu beeinträchtigen."
  ],
  "deepfake_action": [
    "Signaler visiblement ou audiblement le caractère artificiel au point d'exposition.",
    "Visibly or audibly disclose the artificial nature at the point of exposure.",
    "Den künstlichen Charakter bei der Wahrnehmung sichtbar oder hörbar offenlegen."
  ],
  "deepfake_evidence": [
    "Exemple de mention et preuve de diffusion.",
    "Example notice and evidence of dissemination.",
    "Beispielhinweis und Nachweis der Verbreitung."
  ],
  "text_prior": [
    "Contenus déclarés antérieurs à l'application.",
    "Content declared to predate application.",
    "Inhalte laut Angaben vor dem Geltungsbeginn erstellt."
  ],
  "text_absent": [
    "Aucune publication de ce type déclarée.",
    "No publication of this type declared.",
    "Keine derartige Veröffentlichung angegeben."
  ],
  "editorial_exception": [
    "Revue substantielle et responsabilité éditoriale déclarées ; conserver la procédure, la validation et la responsabilité.",
    "Substantive review and editorial responsibility declared; retain records of the procedure, approval and responsibility.",
    "Substanzielle Überprüfung und redaktionelle Verantwortung angegeben; Verfahren, Freigabe und Verantwortlichkeit dokumentieren."
  ],
  "editorial_incomplete": [
    "Au moins une condition de l'exception éditoriale n'est pas remplie.",
    "At least one condition for the editorial exception is not met.",
    "Mindestens eine Voraussetzung der redaktionellen Ausnahme ist nicht erfüllt."
  ],
  "conditions_unestablished": [
    "Conditions non établies.",
    "Conditions not established.",
    "Voraussetzungen nicht geklärt."
  ],
  "text_action": [
    "Signaler l'origine artificielle ou documenter les deux conditions de l'exception si elles sont réunies.",
    "Disclose the artificial origin or document both conditions of the exception if met.",
    "Den künstlichen Ursprung offenlegen oder beide Voraussetzungen der Ausnahme dokumentieren, sofern sie erfüllt sind."
  ],
  "text_evidence": [
    "Mention publiée ou procédure de revue substantielle, compétence du relecteur et responsable éditorial.",
    "Published notice or substantive review procedure, reviewer competence and editorial responsibility.",
    "Veröffentlichter Hinweis oder Verfahren zur substanziellen Überprüfung, Qualifikation der prüfenden Person und redaktionelle Verantwortung."
  ],
  "clarity_marking_only": [
    "Le paragraphe 5 vise aussi le paragraphe 2 ; examiner les modalités d’information associées au marquage, sans déduire une obligation générale de label visible.",
    "Paragraph 5 also refers to paragraph 2; assess the information arrangements associated with marking without inferring a general visible-label obligation.",
    "Absatz 5 erfasst auch Absatz 2; die mit der Kennzeichnung verbundenen Informationsmodalitäten prüfen, ohne eine allgemeine Pflicht zur sichtbaren Kennzeichnung abzuleiten."
  ],
  "clarity_general": [
    "Le paragraphe 5 encadre les informations visées aux paragraphes 1 à 4.",
    "Paragraph 5 governs the information referred to in paragraphs 1 to 4.",
    "Absatz 5 regelt die Informationen nach den Absätzen 1 bis 4."
  ],
  "clarity_action": [
    "Rendre les informations requises claires, reconnaissables et accessibles au plus tard à la première interaction ou exposition ; adapter au contenu et aux obligations applicables.",
    "Make required information clear, recognisable and accessible no later than first interaction or exposure; adapt it to the content and applicable obligations.",
    "Erforderliche Informationen spätestens bei der ersten Interaktion oder Wahrnehmung klar, erkennbar und barrierefrei bereitstellen; an Inhalte und anwendbare Pflichten anpassen."
  ],
  "clarity_evidence": [
    "Mention exacte si requise, modalités d’information, emplacement, première interaction ou exposition et contrôle d’accessibilité.",
    "Exact notice where required, information arrangements, placement, first interaction or exposure and accessibility check.",
    "Genauer Hinweis, soweit erforderlich, Informationsmodalitäten, Platzierung, erste Interaktion oder Wahrnehmung und Prüfung der Barrierefreiheit."
  ],
  "literacy_scope": [
    "Fournisseur ou déployeur professionnel déclaré dans le champ du prototype.",
    "Professional provider or deployer declared within the prototype's scope.",
    "Beruflicher Anbieter oder Betreiber laut Angaben im Anwendungsbereich des Prototyps."
  ],
  "literacy_action": [
    "Adapter les mesures au personnel et aux personnes agissant pour votre compte, à leur expérience et formation, aux usages et aux publics concernés ; aucun niveau individuel garanti.",
    "Adapt measures to staff and persons acting on your behalf, their experience and training, uses and affected audiences; no individual level is guaranteed.",
    "Maßnahmen auf Personal und in Ihrem Auftrag handelnde Personen, deren Erfahrung und Ausbildung, Verwendungen und betroffene Zielgruppen abstimmen; kein individuelles Kompetenzniveau wird garantiert."
  ],
  "literacy_evidence": [
    "Publics internes et externes concernés, besoins, actions, dates et traces des mesures.",
    "Relevant internal and external groups, needs, actions, dates and records of measures.",
    "Betroffene interne und externe Gruppen, Bedarf, Maßnahmen, Zeitpunkte und Nachweise der Maßnahmen."
  ]
};
const labels={
  "status": {
    "applicable": [
      "Applicable selon déclarations",
      "Applicable on declared facts",
      "Anwendbar laut Angaben"
    ],
    "non_applicable": [
      "Non applicable selon déclarations",
      "Not applicable on declared facts",
      "Nicht anwendbar laut Angaben"
    ],
    "indetermine": [
      "À préciser",
      "Requires clarification",
      "Zu klären"
    ],
    "revue_specialisee": [
      "Revue spécialisée",
      "Specialist assessment",
      "Fachkundige Prüfung"
    ],
    "transition": [
      "Délai transitoire",
      "Transitional period",
      "Übergangsfrist"
    ],
    "hors_perimetre": [
      "Hors périmètre",
      "Outside scope",
      "Außerhalb des Anwendungsbereichs"
    ]
  },
  "implementation": {
    "non_verifiee": [
      "Non vérifiée",
      "Not verified",
      "Nicht überprüft"
    ],
    "documentee_declaree": [
      "Documentée selon déclaration",
      "Documented as declared",
      "Laut Angaben dokumentiert"
    ],
    "partielle_declaree": [
      "Partielle selon déclaration",
      "Partial as declared",
      "Laut Angaben teilweise dokumentiert"
    ],
    "non_documentee_declaree": [
      "Non documentée selon déclaration",
      "Not documented as declared",
      "Laut Angaben nicht dokumentiert"
    ],
    "non_renseignee": [
      "Non renseignée",
      "Not specified",
      "Nicht angegeben"
    ]
  },
  "orientation": {
    "review": [
      "Analyse complémentaire nécessaire",
      "Further assessment required",
      "Weitere Prüfung erforderlich"
    ],
    "incomplete": [
      "Questionnaire incomplet",
      "Incomplete questionnaire",
      "Fragebogen unvollständig"
    ],
    "clarify": [
      "Informations à préciser",
      "Information requires clarification",
      "Angaben zu klären"
    ],
    "collected": [
      "Votre orientation réglementaire",
      "Your regulatory guidance",
      "Ihre rechtliche Orientierung"
    ]
  },
  "gate": {
    "scope_review": [
      "Le champ territorial ou professionnel doit être précisé.",
      "The territorial or professional scope requires clarification.",
      "Der räumliche oder berufliche Anwendungsbereich ist zu klären."
    ],
    "system_review": [
      "La qualification du système doit être clarifiée.",
      "The classification of the system requires clarification.",
      "Die Einordnung des Systems ist zu klären."
    ],
    "role_review": [
      "Votre rôle juridique doit être précisé pour ce système.",
      "Your legal role for this system requires clarification.",
      "Ihre rechtliche Rolle für dieses System ist zu klären."
    ],
    "sensitive_review": [
      "Une pratique potentiellement interdite ou sensible doit faire l’objet d’une analyse spécialisée.",
      "A potentially prohibited or sensitive practice requires specialist assessment.",
      "Eine möglicherweise verbotene oder sensible Praxis erfordert eine fachkundige Prüfung."
    ],
    "risk_review": [
      "Un domaine potentiellement à haut risque doit faire l’objet d’une analyse spécialisée.",
      "A potentially high-risk area requires specialist assessment.",
      "Ein möglicher Hochrisikobereich erfordert eine fachkundige Prüfung."
    ],
    "biometric_review": [
      "Les usages biométriques ou de reconnaissance des émotions exigent une analyse spécialisée.",
      "Biometric or emotion recognition uses require specialist assessment.",
      "Biometrische Anwendungen oder Emotionserkennung erfordern eine fachkundige Prüfung."
    ],
    "exception_review": [
      "Une exception ou un régime particulier doit être examiné.",
      "An exception or special regime requires assessment.",
      "Eine Ausnahme oder Sonderregelung ist zu prüfen."
    ]
  }
};
function translate(table,id,locale){const index=languages.indexOf(locale);if(index<0||!Object.hasOwn(table,id)||!table[id][index])throw Error("Missing regulatory translation: "+id);return table[id][index];}
export function message(id){return {id,text:translate(messages,id,"fr")};}
export function regulatoryMessageIds(){return Object.keys(messages);}
export function translateRegulatoryMessage(id,locale){return translate(messages,id,locale);}
export function regulatoryLabel(group,id,locale){if(!Object.hasOwn(labels,group))throw Error("Unknown label group");return translate(labels[group],id,locale);}
export function localizeAssessment(assessment,locale){
 if(!LEGAL_LOCALES.includes(locale))throw Error("Unsupported locale");
 return {...assessment,locale,localeVersion:RESULT_LOCALE_VERSION,
  orientationLabel:regulatoryLabel("orientation",assessment.orientation.kind,locale),
  orientationReason:assessment.orientation.reason?regulatoryLabel("gate",assessment.orientation.reason,locale):"",
  limitations:assessment.limitationIds.map(id=>translateRegulatoryMessage(id,locale)),
  rows:assessment.rows.map(r=>({...r,
   title:locale==="fr"?r.title:localizeRule(r.id,locale).title,
   reason:translateRegulatoryMessage(r.messageIds.reason,locale),
   action:r.messageIds.action?translateRegulatoryMessage(r.messageIds.action,locale):"",
   evidence:r.messageIds.evidence?translateRegulatoryMessage(r.messageIds.evidence,locale):"",
   statusLabel:regulatoryLabel("status",r.status,locale),
   implementationLabel:regulatoryLabel("implementation",r.implementation,locale),
   localizedSources:r.sourceIds.map(id=>({id,url:legalSourceUrl(id,locale),locale:id==="EC_ART_50_FAQ"?"en":locale}))
  }))
 };
}
