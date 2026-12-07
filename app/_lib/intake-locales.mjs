// Translation catalogue only. IDs, branching and values remain defined by intake.mjs.
// Draft translations: independent linguistic and legal review required before commercial launch.
import {questions,nextQuestion,visibleQuestions} from "./intake.mjs";
import {LEGAL_LOCALES} from "./legal-catalog.mjs";
export const INTAKE_LOCALE_VERSION="ad-intake-locales-2026-12-01.1";
const catalog={
  "en": {
    "scope": {
      "section": "Scope",
      "label": "Does this use relate to a professional activity connected with the European Union?",
      "help": "An organisation based in the EU, a system supplied or used in the EU, or output used in the EU. Cross-border cases and specific exclusions require further assessment.",
      "options": {
        "yes": "Yes",
        "no": "No, no professional connection with the EU",
        "unknown": "Uncertain or special circumstances"
      }
    },
    "system": {
      "section": "Scope",
      "label": "Is this an artificial intelligence system?",
      "help": "For example, a conversational assistant, a generative system or a prediction system. Conventional automation is not necessarily an AI system.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "role": {
      "section": "Responsibilities",
      "label": "What is your role for this system?",
      "help": "Choose according to what your organisation does with this specific system, not just its technical supplier.",
      "options": {
        "provider": "We develop the system or have it developed and place it on the market or put it into service under our own name",
        "deployer": "We use a system under our authority in a professional context",
        "both": "Both",
        "other": "Another role, complex integration or substantial modification",
        "unknown": "I don't know"
      }
    },
    "prohibited": {
      "section": "Sensitive situations",
      "label": "Does this use raise concerns about prohibited or particularly sensitive practices?",
      "help": "Consider manipulation or deception causing significant harm, exploitation of vulnerabilities, social scoring, individual criminal risk prediction, untargeted collection of facial images, emotion recognition at work or school, sensitive biometric categorisation, real-time remote biometric identification by law enforcement, and generation of non-consensual intimate content or child sexual abuse material (new prohibitions from 2 December 2026). Uncertain situations or exceptions require specialist assessment.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "highRisk": {
      "section": "Sensitive situations",
      "label": "Is the system used in an area that may be high-risk?",
      "help": "Consider the eight areas in Annex III: biometrics, critical infrastructure, education, employment, essential private or public services, law enforcement, migration/asylum/borders, justice and democratic processes. Include regulated products under Annex I and their safety components. Profiling in an Annex III case is not eligible for the Article 6(3) exception. If unsure, choose “I don't know”.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "interaction": {
      "section": "Uses",
      "label": "Is the system intended to interact directly with natural persons?",
      "help": "Consider whether the system itself conducts a genuine two-way exchange directly with people, without a human intermediary. Passive data collection or background processing alone is insufficient.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "obvious": {
      "section": "Transparency",
      "label": "Is the AI nature of the system obvious to the people concerned from the first interaction?",
      "help": "Assess the context from the perspective of a reasonably observant and informed person, considering the audience and risk of confusion. The exception must be interpreted narrowly.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "synthetic": {
      "section": "Uses",
      "label": "Does the system generate or manipulate text, audio, images or video?",
      "help": "Include generative functions even if they are used only occasionally.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "outputScope": {
      "section": "Transparency",
      "label": "Are the relevant outputs synthetic content intended to be presented to people?",
      "help": "Source code, short sequences, purely machine-to-machine outputs, closed industrial loops and certain B2B exceptions require specific assessment. Choose “No” or “I don't know” if the case is not clearly covered.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "editingOnly": {
      "section": "Transparency",
      "label": "Is the function limited to standard editing or non-substantial changes?",
      "help": "The exception concerns only standard editing or changes that do not substantially alter the data or its meaning. If there are multiple functions or you are unsure, choose “I don't know”.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "marketDate": {
      "section": "Transparency",
      "label": "When was the system placed on the market?",
      "help": "The transition concerns systems placed on the market before 2 August 2026. If it was only put into service for own use or circumstances are unclear, select the third answer. The targeted transition ends on 2 December 2026; no extension is assumed.",
      "options": {
        "before": "Before 2 August 2026",
        "after": "On or after 2 August 2026",
        "unknown": "Unknown, own use or special circumstances"
      }
    },
    "biometric": {
      "section": "Uses",
      "label": "Do you use an emotion recognition or biometric categorisation function?",
      "help": "This situation requires specialist assessment of the applicable framework.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "deepfake": {
      "section": "Transparency",
      "label": "Do you expose people to artificial audio, image or video content resembling existing persons, objects, places, entities or events that could falsely appear authentic?",
      "help": "All three criteria must be assessed together; if unsure, choose “I don't know”.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "artistic": {
      "section": "Transparency",
      "label": "Is this clearly an artistic, creative, satirical or fictional work?",
      "help": "This answer does not constitute a general exemption from transparency.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "publicText": {
      "section": "Transparency",
      "label": "Do you publish AI-generated or manipulated text to inform the public about matters of public interest?",
      "help": "Examples include public information about health, current affairs or public policy. Internal use alone does not meet this condition.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "humanReview": {
      "section": "Transparency",
      "label": "Is the text subject to substantive human review or editorial control?",
      "help": "Spelling correction alone is not sufficient to establish the conditions for the exception.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "editorial": {
      "section": "Transparency",
      "label": "Does a natural or legal person hold editorial responsibility for publication?",
      "help": "This condition is distinct from human review.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "recentContent": {
      "section": "Transparency",
      "label": "Was all relevant content generated or manipulated on or after 2 August 2026?",
      "help": "Disclosure is not required retroactively for content generated earlier. If periods are mixed, separate the contexts or choose “I don't know”.",
      "options": {
        "yes": "Yes, all on or after 2 August 2026",
        "no": "No, all before that date",
        "unknown": "Mixed or unknown periods"
      }
    },
    "special": {
      "section": "Transparency",
      "label": "Does your use involve an exception, a sector-specific regime or a particular legal context?",
      "help": "Include criminal law exceptions, research before placing on the market, defence or national security, open licences, sector-specific systems, obligations for providers of general-purpose AI models (distinct from systems), and special technical exceptions. An open licence does not exempt applicable Article 50 obligations. If unsure, indicate this.",
      "options": {
        "yes": "Yes",
        "no": "No",
        "unknown": "I don't know"
      }
    },
    "literacy": {
      "section": "Documentation",
      "label": "Are AI awareness or AI literacy measures documented?",
      "help": "Self-reported answer: it establishes neither compliance nor non-compliance.",
      "options": {
        "yes": "Yes, measures are documented",
        "partial": "Partially",
        "no": "No",
        "unknown": "I don't know"
      }
    }
  },
  "de": {
    "scope": {
      "section": "Anwendungsbereich",
      "label": "Steht diese Nutzung im Zusammenhang mit einer beruflichen Tätigkeit mit Bezug zur Europäischen Union?",
      "help": "Eine Organisation mit Sitz in der EU, ein in der EU bereitgestelltes oder verwendetes System oder ein in der EU genutztes Ergebnis. Grenzüberschreitende Fälle und besondere Ausnahmen erfordern eine weitere Prüfung.",
      "options": {
        "yes": "Ja",
        "no": "Nein, kein beruflicher Bezug zur EU",
        "unknown": "Unklare oder besondere Situation"
      }
    },
    "system": {
      "section": "Anwendungsbereich",
      "label": "Handelt es sich um ein System der künstlichen Intelligenz?",
      "help": "Zum Beispiel ein Dialogassistent, ein generatives System oder ein Vorhersagesystem. Herkömmliche Automatisierung ist nicht zwangsläufig ein KI-System.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "role": {
      "section": "Verantwortlichkeiten",
      "label": "Welche Rolle haben Sie in Bezug auf dieses System?",
      "help": "Wählen Sie anhand der Tätigkeit Ihrer Organisation für dieses konkrete System, nicht allein anhand des technischen Lieferanten.",
      "options": {
        "provider": "Wir entwickeln das System oder lassen es entwickeln und bringen es unter unserem eigenen Namen in Verkehr oder nehmen es in Betrieb",
        "deployer": "Wir verwenden ein System unter unserer Verantwortung im beruflichen Kontext",
        "both": "Beides",
        "other": "Andere Rolle, komplexe Integration oder wesentliche Veränderung",
        "unknown": "Ich weiß es nicht"
      }
    },
    "prohibited": {
      "section": "Sensible Situationen",
      "label": "Gibt diese Nutzung Anlass zur Prüfung verbotener oder besonders sensibler Praktiken?",
      "help": "Prüfen Sie Manipulation oder Täuschung mit erheblichem Schaden, Ausnutzung von Schutzbedürftigkeit, soziale Bewertung, individuelle Vorhersage des Straftatrisikos, ungezielte Sammlung von Gesichtsbildern, Emotionserkennung am Arbeitsplatz oder in der Schule, sensible biometrische Kategorisierung, biometrische Echtzeit-Fernidentifizierung durch Strafverfolgungsbehörden sowie die Erzeugung nicht einvernehmlicher intimer Inhalte oder von Material über sexuellen Missbrauch von Kindern (neue Verbote ab 2. Dezember 2026). Unklare Fälle oder Ausnahmen erfordern eine fachkundige Prüfung.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "highRisk": {
      "section": "Sensible Situationen",
      "label": "Wird das System in einem Bereich eingesetzt, der als Hochrisikobereich in Betracht kommt?",
      "help": "Prüfen Sie die acht Bereiche des Anhangs III: Biometrie, kritische Infrastruktur, Bildung, Beschäftigung, wesentliche private oder öffentliche Dienste, Strafverfolgung, Migration/Asyl/Grenzen, Justiz und demokratische Prozesse. Berücksichtigen Sie regulierte Produkte nach Anhang I und ihre Sicherheitsbauteile. Profiling in einem Fall nach Anhang III fällt nicht unter die Ausnahme des Artikels 6 Absatz 3. Wählen Sie im Zweifel „Ich weiß es nicht“.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "interaction": {
      "section": "Verwendungszwecke",
      "label": "Ist das System für die direkte Interaktion mit natürlichen Personen bestimmt?",
      "help": "Prüfen Sie, ob das System selbst einen echten wechselseitigen Austausch unmittelbar mit Menschen ohne menschliche Vermittlung führt. Passive Datenerfassung oder Hintergrundverarbeitung allein reichen nicht aus.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "obvious": {
      "section": "Transparenz",
      "label": "Ist für die betroffenen Personen bereits bei der ersten Interaktion offensichtlich, dass es sich um KI handelt?",
      "help": "Beurteilen Sie den Kontext aus Sicht einer angemessen aufmerksamen und informierten Person unter Berücksichtigung der Zielgruppe und möglicher Verwechslungen. Die Ausnahme ist eng auszulegen.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "synthetic": {
      "section": "Verwendungszwecke",
      "label": "Erzeugt oder manipuliert das System Texte, Audio, Bilder oder Videos?",
      "help": "Berücksichtigen Sie generative Funktionen auch bei nur gelegentlicher Nutzung.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "outputScope": {
      "section": "Transparenz",
      "label": "Handelt es sich bei den betreffenden Ausgaben um synthetische Inhalte, die Menschen zugänglich gemacht werden sollen?",
      "help": "Quellcode, kurze Sequenzen, reine Maschine-zu-Maschine-Ausgaben, geschlossene industrielle Kreisläufe und bestimmte B2B-Ausnahmen erfordern eine gesonderte Prüfung. Wählen Sie „Nein“ oder „Ich weiß es nicht“, wenn der Fall nicht eindeutig erfasst ist.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "editingOnly": {
      "section": "Transparenz",
      "label": "Ist die Funktion auf Standardbearbeitung oder unwesentliche Änderungen beschränkt?",
      "help": "Die Ausnahme betrifft nur Standardbearbeitung oder Änderungen, die die Daten oder ihre Bedeutung nicht wesentlich verändern. Bei mehreren Funktionen oder Unsicherheit wählen Sie „Ich weiß es nicht“.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "marketDate": {
      "section": "Transparenz",
      "label": "Wann wurde das System in Verkehr gebracht?",
      "help": "Die Übergangsfrist betrifft Systeme, die vor dem 2. August 2026 in Verkehr gebracht wurden. Wurde das System nur zur Eigennutzung in Betrieb genommen oder ist die Situation unklar, wählen Sie die dritte Antwort. Die gezielte Übergangsfrist endet am 2. Dezember 2026; eine Verlängerung wird nicht unterstellt.",
      "options": {
        "before": "Vor dem 2. August 2026",
        "after": "Am oder nach dem 2. August 2026",
        "unknown": "Unbekannt, Eigennutzung oder besondere Situation"
      }
    },
    "biometric": {
      "section": "Verwendungszwecke",
      "label": "Verwenden Sie eine Funktion zur Emotionserkennung oder biometrischen Kategorisierung?",
      "help": "Diese Situation erfordert eine fachkundige Prüfung des einschlägigen Rechtsrahmens.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "deepfake": {
      "section": "Transparenz",
      "label": "Machen Sie Menschen künstliche Audio-, Bild- oder Videoinhalte zugänglich, die bestehenden Personen, Gegenständen, Orten, Einrichtungen oder Ereignissen ähneln und fälschlich als echt erscheinen könnten?",
      "help": "Alle drei Kriterien sind gemeinsam zu prüfen; wählen Sie im Zweifel „Ich weiß es nicht“.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "artistic": {
      "section": "Transparenz",
      "label": "Handelt es sich offensichtlich um ein künstlerisches, kreatives, satirisches oder fiktionales Werk?",
      "help": "Diese Antwort begründet keine allgemeine Ausnahme von der Transparenzpflicht.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "publicText": {
      "section": "Transparenz",
      "label": "Veröffentlichen Sie durch KI erzeugte oder manipulierte Texte, um die Öffentlichkeit über Angelegenheiten von öffentlichem Interesse zu informieren?",
      "help": "Beispiele sind öffentliche Informationen zu Gesundheit, aktuellem Geschehen oder öffentlicher Politik. Eine rein interne Nutzung erfüllt diese Voraussetzung nicht.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "humanReview": {
      "section": "Transparenz",
      "label": "Wird der Text einer substanziellen menschlichen Überprüfung oder redaktionellen Kontrolle unterzogen?",
      "help": "Eine reine Rechtschreibkorrektur reicht nicht aus, um die Voraussetzungen der Ausnahme festzustellen.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "editorial": {
      "section": "Transparenz",
      "label": "Trägt eine natürliche oder juristische Person die redaktionelle Verantwortung für die Veröffentlichung?",
      "help": "Diese Voraussetzung ist von der menschlichen Überprüfung zu unterscheiden.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "recentContent": {
      "section": "Transparenz",
      "label": "Wurden alle betreffenden Inhalte am oder nach dem 2. August 2026 erzeugt oder manipuliert?",
      "help": "Für früher erzeugte Inhalte wird keine rückwirkende Offenlegung verlangt. Bei gemischten Zeiträumen trennen Sie die Kontexte oder wählen Sie „Ich weiß es nicht“.",
      "options": {
        "yes": "Ja, alle am oder nach dem 2. August 2026",
        "no": "Nein, alle vor diesem Datum",
        "unknown": "Gemischte oder unbekannte Zeiträume"
      }
    },
    "special": {
      "section": "Transparenz",
      "label": "Fällt Ihre Nutzung unter eine Ausnahme, eine sektorspezifische Regelung oder einen besonderen rechtlichen Kontext?",
      "help": "Berücksichtigen Sie strafrechtliche Ausnahmen, Forschung vor dem Inverkehrbringen, Verteidigung oder nationale Sicherheit, offene Lizenzen, sektorspezifische Systeme, Pflichten von Anbietern von KI-Modellen mit allgemeinem Verwendungszweck (im Unterschied zu Systemen) und besondere technische Ausnahmen. Eine offene Lizenz befreit nicht von anwendbaren Pflichten des Artikels 50. Geben Sie Unsicherheiten an.",
      "options": {
        "yes": "Ja",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    },
    "literacy": {
      "section": "Dokumentation",
      "label": "Sind Maßnahmen zur Sensibilisierung oder zur KI-Kompetenz dokumentiert?",
      "help": "Selbstauskunft: Sie weist weder Konformität noch einen Verstoß nach.",
      "options": {
        "yes": "Ja, Maßnahmen sind dokumentiert",
        "partial": "Teilweise",
        "no": "Nein",
        "unknown": "Ich weiß es nicht"
      }
    }
  }
};
function checkLocale(locale){if(!LEGAL_LOCALES.includes(locale))throw Error("Unsupported locale");}
export function localizeQuestion(question,locale){
 checkLocale(locale);
 const base=questions.find(q=>q.id===question.id);
 if(!base)throw Error("Unknown question");
 if(locale==="fr")return {...base,options:base.options.map(o=>({...o}))};
 const translated=catalog[locale][base.id];
 if(!translated||!translated.section||!translated.label||!translated.help||Object.keys(translated.options).length!==base.options.length||base.options.some(o=>!Object.hasOwn(translated.options,o.value)))throw Error("Incomplete question translation: "+base.id);
 return {...base,section:translated.section,label:translated.label,help:translated.help,options:base.options.map(o=>({value:o.value,label:translated.options[o.value]}))};
}
export function localizedQuestions(locale){checkLocale(locale);return questions.map(q=>localizeQuestion(q,locale));}
export function localizedNextQuestion(answers,locale){checkLocale(locale);const q=nextQuestion(answers);return q?localizeQuestion(q,locale):null;}
export function localizedVisibleQuestions(answers,locale){checkLocale(locale);return visibleQuestions(answers).map(q=>localizeQuestion(q,locale));}
