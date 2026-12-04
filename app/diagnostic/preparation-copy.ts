import type {Locale} from "../_lib/intake-locales.mjs";
// Draft presentation translations. Never used for validation or legal decisions.
const copy:Record<string,{en:string;de:string}>={
  "Les mesures ne peuvent être renseignées pour préparer un dossier tant que les obligations ne sont pas suffisamment déterminées.": {
    "en": "Measures cannot be entered until the applicable obligations have been sufficiently established.",
    "de": "Maßnahmen können erst erfasst werden, wenn die anwendbaren Pflichten ausreichend geklärt sind."
  },
  "Préparer votre déclaration": {
    "en": "Prepare your declaration",
    "de": "Ihre Erklärung vorbereiten"
  },
  "Uniquement les obligations applicables ou en transition. Pour la prévisualisation, décrivez uniquement une situation fictive, sans secrets ni pièces confidentielles. Pour cette version de test, utilisez uniquement une identité fictive. Les réponses restent dans cet écran sauf si vous demandez la génération locale de test.": {
    "en": "Only applicable obligations or obligations in transition. Use a fictitious situation and identity for this preview, without secrets or confidential documents. Answers remain on this screen unless you request local test generation.",
    "de": "Nur anwendbare Pflichten oder Pflichten in der Übergangsfrist. Verwenden Sie für die Vorschau ausschließlich fiktive Angaben und Identitäten, keine Geheimnisse oder vertraulichen Dokumente. Die Antworten bleiben auf dieser Seite, sofern Sie keine lokale Testerstellung anfordern."
  },
  "Tarif prévu :": {
    "en": "Planned price:",
    "de": "Geplanter Preis:"
  },
  "Aperçu gratuit": {
    "en": "Free preview",
    "de": "Kostenlose Vorschau"
  },
  "Remplir avec une entreprise fictive": {
    "en": "Fill with a fictitious company",
    "de": "Mit einem fiktiven Unternehmen ausfüllen"
  },
  "Article": {
    "en": "Article",
    "de": "Artikel"
  },
  "État réel": {
    "en": "Actual status",
    "de": "Tatsächlicher Stand"
  },
  "Mesure décrite (180 caractères maximum)": {
    "en": "Describe the measure (180 characters maximum)",
    "de": "Maßnahme beschreiben (maximal 180 Zeichen)"
  },
  "Référence interne du justificatif (facultative)": {
    "en": "Internal evidence reference (optional)",
    "de": "Interne Nachweisreferenz (optional)"
  },
  "Justificatif utile :": {
    "en": "Useful supporting evidence:",
    "de": "Hilfreicher Nachweis:"
  },
  "Points à documenter": {
    "en": "Points to document",
    "de": "Zu dokumentierende Punkte"
  },
  "Le code européen de bonnes pratiques est volontaire. Documentez le chapitre signé, s’il y a lieu, ou les moyens alternatifs adéquats. Aucune adhésion n’est présumée.": {
    "en": "The European code of practice is voluntary. Document the signed chapter, where applicable, or suitable alternative means. Adherence is not assumed.",
    "de": "Der europäische Verhaltenskodex ist freiwillig. Dokumentieren Sie gegebenenfalls das unterzeichnete Kapitel oder geeignete alternative Mittel. Ein Beitritt wird nicht unterstellt."
  },
  "Consulter le code européen (FR)": {
    "en": "Read the European code (French)",
    "de": "Europäischen Verhaltenskodex lesen (Französisch)"
  },
  "Identification de l’organisation et du déclarant — données fictives uniquement": {
    "en": "Organisation and declarant identification — fictitious data only",
    "de": "Identifikation der Organisation und der erklärenden Person — nur fiktive Daten"
  },
  "Le nom du déclarant figurera uniquement dans l’annexe privée, sa fonction dans la déclaration principale.": {
    "en": "The declarant's name appears only in the private annex; their position appears in the main declaration.",
    "de": "Der Name der erklärenden Person erscheint nur im privaten Anhang, ihre Funktion in der Haupterklärung."
  },
  "Je déclare être habilité à représenter l’organisation pour ce document.": {
    "en": "I declare that I am authorised to represent the organisation for this document.",
    "de": "Ich erkläre, dass ich befugt bin, die Organisation für dieses Dokument zu vertreten."
  },
  "Je confirme que ces renseignements correspondent à la situation déclarée, à ma connaissance. Ils ne constituent pas une vérification indépendante.": {
    "en": "I confirm that these details reflect the declared situation to the best of my knowledge. They do not constitute independent verification.",
    "de": "Ich bestätige, dass diese Angaben nach meinem Kenntnisstand der erklärten Situation entsprechen. Sie stellen keine unabhängige Überprüfung dar."
  },
  "Contrôler mes renseignements": {
    "en": "Check my information",
    "de": "Meine Angaben prüfen"
  },
  "Création de l’aperçu…": {
    "en": "Creating preview…",
    "de": "Vorschau wird erstellt…"
  },
  "Voir ma déclaration personnalisée": {
    "en": "Preview my personalised declaration (in French)",
    "de": "Vorschau meiner personalisierten Erklärung (auf Französisch)"
  },
  "Aperçu de votre dossier": {
    "en": "Dossier preview",
    "de": "Dossiervorschau"
  },
  "Votre dossier personnalisé — exemple non valable": {
    "en": "Your personalised dossier — invalid sample",
    "de": "Ihr personalisiertes Dossier — ungültiges Muster"
  },
  "Déclaration": {
    "en": "Declaration",
    "de": "Erklärung"
  },
  "Annexe": {
    "en": "Annex",
    "de": "Anhang"
  },
  "Aperçu de la déclaration": {
    "en": "Declaration preview (French)",
    "de": "Vorschau der Erklärung (Französisch)"
  },
  "Aperçu de l’annexe": {
    "en": "Annex preview (French)",
    "de": "Vorschau des Anhangs (Französisch)"
  },
  "Imprimer / enregistrer en PDF": {
    "en": "Print / save French PDF",
    "de": "Französisches PDF drucken / speichern"
  },
  "Aperçu produit dans votre navigateur, sans signature ni QR actif. L’enregistrement PDF utilise la fonction d’impression de votre appareil. La délivrance automatique reste à connecter.": {
    "en": "Preview generated in your browser, without signature or active QR. Saving uses your device's print function. Automatic issuance is not connected yet.",
    "de": "Vorschau im Browser, ohne Signatur oder aktiven QR-Code. Zum Speichern wird die Druckfunktion Ihres Geräts verwendet. Die automatische Ausstellung ist noch nicht angebunden."
  },
  "Génération…": {
    "en": "Generating…",
    "de": "Wird erstellt…"
  },
  "Générer les PDF fictifs (local uniquement)": {
    "en": "Generate fictitious French PDFs (local only)",
    "de": "Fiktive französische PDFs erstellen (nur lokal)"
  },
  "exemple non valable": {
    "en": "invalid sample",
    "de": "ungültiges Muster"
  },
  "Télécharger la déclaration PDF": {
    "en": "Download French declaration PDF",
    "de": "Französische PDF-Erklärung herunterladen"
  },
  "Télécharger l’annexe privée": {
    "en": "Download French private annex",
    "de": "Französischen privaten Anhang herunterladen"
  },
  "Vérifier le document": {
    "en": "Verify the document (French)",
    "de": "Dokument prüfen (Französisch)"
  },
  "Prototype non commercial : aucun paiement. Aperçu personnalisé dans votre navigateur ; délivrance automatique en test local uniquement.": {
    "en": "Non-commercial prototype: no payment. Personalised preview in your browser; automatic issuance in local testing only.",
    "de": "Nichtkommerzieller Prototyp: keine Zahlung. Personalisierte Vorschau im Browser; automatische Ausstellung nur im lokalen Test."
  },
  "Documents fictifs générés. Aucun paiement.": {
    "en": "Fictitious documents generated. No payment.",
    "de": "Fiktive Dokumente erstellt. Keine Zahlung."
  },
  "Génération impossible": {
    "en": "Generation failed",
    "de": "Erstellung fehlgeschlagen"
  },
  "Utilisez une organisation et un déclarant fictifs pour cet aperçu.": {
    "en": "Use a fictitious organisation and declarant for this preview.",
    "de": "Verwenden Sie eine fiktive Organisation und erklärende Person für diese Vorschau."
  },
  "Logo indisponible": {
    "en": "Logo unavailable",
    "de": "Logo nicht verfügbar"
  },
  "Aperçu personnalisé créé. Aucun document officiel ni paiement.": {
    "en": "Personalised preview created. No official document or payment.",
    "de": "Personalisierte Vorschau erstellt. Kein amtliches Dokument und keine Zahlung."
  },
  "Aperçu indisponible": {
    "en": "Preview unavailable",
    "de": "Vorschau nicht verfügbar"
  },
  "Impression indisponible sur cet appareil.": {
    "en": "Printing unavailable on this device.",
    "de": "Drucken auf diesem Gerät nicht verfügbar."
  },
  "Confirmez les informations déclarées.": {
    "en": "Confirm the declared information.",
    "de": "Bestätigen Sie die erklärten Angaben."
  },
  "Identification et mesures contrôlées. Vous pouvez consulter l’aperçu personnalisé gratuitement.": {
    "en": "Identity and measures checked. You can view the personalised preview free of charge.",
    "de": "Identität und Maßnahmen geprüft. Sie können die personalisierte Vorschau kostenlos ansehen."
  },
  "Informations invalides": {
    "en": "Invalid information",
    "de": "Ungültige Angaben"
  },
  "Identification invalide": {
    "en": "Invalid identity details",
    "de": "Ungültige Identitätsangaben"
  },
  "Champ d'identification inattendu": {
    "en": "Unexpected identity field",
    "de": "Unerwartetes Identitätsfeld"
  },
  "Confirmer l'habilitation et l'exactitude des renseignements": {
    "en": "Confirm your authority and the accuracy of the information",
    "de": "Bestätigen Sie Ihre Befugnis und die Richtigkeit der Angaben"
  },
  "Analyse complémentaire nécessaire": {
    "en": "Further assessment required",
    "de": "Weitere Prüfung erforderlich"
  },
  "Mesures invalides": {
    "en": "Invalid measures",
    "de": "Ungültige Maßnahmen"
  },
  "Mesure hors périmètre ou invalide": {
    "en": "Measure outside scope or invalid",
    "de": "Maßnahme außerhalb des Anwendungsbereichs oder ungültig"
  },
  "Champ documentaire invalide": {
    "en": "Invalid documentary field",
    "de": "Ungültiges Dokumentationsfeld"
  },
  "Décrire la mesure déclarée": {
    "en": "Describe the declared measure",
    "de": "Angegebene Maßnahme beschreiben"
  },
  "Article 4 : des mesures documentées ont été déclarées au diagnostic, puis aucune mise en œuvre. Clarifiez la situation.": {
    "en": "Article 4: documented measures were declared in the assessment, but no implementation was reported. Clarify the situation.",
    "de": "Artikel 4: Im Check wurden dokumentierte Maßnahmen angegeben, anschließend jedoch keine Umsetzung. Klären Sie die Situation."
  },
  "Article 4 : une documentation partielle a été déclarée, puis aucune mise en œuvre. Clarifiez la situation.": {
    "en": "Article 4: partial documentation was declared, but no implementation was reported. Clarify the situation.",
    "de": "Artikel 4: Eine teilweise Dokumentation wurde angegeben, anschließend jedoch keine Umsetzung. Klären Sie die Situation."
  },
  "Raison sociale": {
    "en": "Company name",
    "de": "Name des Unternehmens"
  },
  "Pays de l'organisation": {
    "en": "Organisation country",
    "de": "Land der Organisation"
  },
  "Identifiant professionnel (SIREN, registre local, facultatif)": {
    "en": "Business identifier (local register, optional)",
    "de": "Unternehmenskennzeichen (lokales Register, optional)"
  },
  "Système IA et version": {
    "en": "AI system and version",
    "de": "KI-System und Version"
  },
  "Finalité et contexte d'utilisation": {
    "en": "Purpose and context of use",
    "de": "Zweck und Verwendungskontext"
  },
  "Nom du déclarant habilité": {
    "en": "Authorised declarant's name",
    "de": "Name der befugten erklärenden Person"
  },
  "Fonction du déclarant": {
    "en": "Declarant's position",
    "de": "Funktion der erklärenden Person"
  },
  "Justification du rôle déclaré (ex. contrat ou usage interne)": {
    "en": "Basis for declared role (e.g. contract or internal use)",
    "de": "Begründung der angegebenen Rolle (z. B. Vertrag oder interne Nutzung)"
  },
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
  },
  "L’aperçu et les PDF restent en français. Aucune traduction automatique de vos données saisies.": {
    "en": "Preview and PDFs remain in French. Your entered data is not automatically translated.",
    "de": "Vorschau und PDFs bleiben auf Französisch. Ihre eingegebenen Daten werden nicht automatisch übersetzt."
  }
};
export function preparationText(text:string,locale:Locale):string{if(locale==="fr"||!text)return text;return Object.hasOwn(copy,text)?copy[text][locale]:locale==="en"?"Check the information entered.":"Prüfen Sie die eingegebenen Angaben.";}
export function preparationError(text:string,locale:Locale):string{if(locale==="fr")return text;if(text.startsWith("Renseignez : ")){const field=text.slice("Renseignez : ".length);return (locale==="en"?"Complete: ":"Ausfüllen: ")+preparationText(field,locale);}return preparationText(text,locale);}
