// Pages françaises de travail. Ne pas publier avant validation des mentions et de la recette.
import {DECLARATION_PRICE_LABEL} from "../_lib/offer";
export const pages={
  "product": {
    "label": "La déclaration",
    "title": "Déclaration de transparence IA",
    "intro": "Structurez les informations relatives à un système d’IA, aux obligations de transparence à examiner et aux mesures déclarées, dans un document conçu pour vos échanges professionnels.",
    "sections": [
      [
        "Votre document",
        "Une déclaration principale de deux pages pour présenter le système, le rôle et la finalité, le périmètre réglementaire étudié, les mesures déclarées et les références. Une annexe distincte regroupe les réponses, pistes d’action et éléments justificatifs."
      ],
      [
        "Pour quels destinataires ?",
        "Clients, acheteurs, partenaires ou interlocuteurs internes qui acceptent un document déclaratif. Vérifiez leurs exigences avant toute future commande."
      ],
      [
        "Authenticité documentaire",
        "Le QR renvoie à la page de vérification et affiche la référence du document. Il ne prouve pas l’authenticité du fichier. Les contrôles d’intégrité restent en test, sans garantie de conformité."
      ],
      [
        "Avant utilisation",
        "Le diagnostic est accessible en prévisualisation. La délivrance personnalisée reste en test local. Aucun document commercial n’est disponible."
      ]
    ],
    "links": [
      [
        "Diagnostic gratuit",
        "/fr/diagnostic"
      ],
      [
        "Spécimen de déclaration",
        "/specimens/dossier-exemple.pdf"
      ],
      [
        "Méthodologie",
        "/fr/methodologie"
      ],
      [
        "Périmètre et limites",
        "/fr/compliance"
      ]
    ]
  },
  "reglementation": {
    "label": "AI Act",
    "title": "Comprendre le règlement européen sur l’intelligence artificielle",
    "intro": "Les obligations varient selon le système, son rôle juridique, son usage et les circonstances. AI-Declared examine un périmètre documentaire ciblé, sans se substituer à une analyse juridique complète.",
    "sections": [
      [
        "Transparence et maîtrise de l’IA",
        "Le référentiel de travail examine notamment les articles 4 et 50 du règlement (UE) 2024/1689, en distinguant fournisseurs et déployeurs, interaction, contenus synthétiques et autres contextes."
      ],
      [
        "Les exceptions comptent",
        "Certaines obligations ne s’appliquent qu’à des situations précises. Une réponse incertaine ou un cas potentiellement à haut risque déclenche une orientation vers un examen spécialisé."
      ],
      [
        "Documentation volontaire",
        "L’achat d’une déclaration AI-Declared ne constitue pas une exigence générale du règlement. Le document ne remplace pas les mesures de transparence réellement requises."
      ],
      [
        "Sources et actualisation",
        "Le texte européen fait foi. Les règles de travail sont versionnées et doivent être revues en cas d’évolution. Validation juridique finale encore nécessaire."
      ]
    ],
    "links": [
      [
        "Règlement (UE) 2024/1689",
        "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
      ],
      [
        "AI Act Service Desk",
        "https://ai-act-service-desk.ec.europa.eu/"
      ],
      [
        "Lancer le diagnostic",
        "/fr/diagnostic"
      ]
    ]
  },
  "methodologie": {
    "label": "Méthodologie",
    "title": "Une méthode documentaire traçable",
    "intro": "Le diagnostic part des réponses de l’entreprise et applique un référentiel versionné, sans score de conformité ni certification automatique.",
    "sections": [
      [
        "1. Identifier le périmètre",
        "Le questionnaire précise le rôle, la finalité et les contextes d’utilisation. Les cas sensibles, incertains ou hors périmètre sont orientés vers une analyse complémentaire."
      ],
      [
        "2. Examiner les obligations",
        "Les règles distinguent applicabilité, exceptions et transitions. Chaque résultat est accompagné d’une justification et d’une source européenne."
      ],
      [
        "3. Renseigner les mesures",
        "L’organisation déclare les mesures mises en œuvre, prévues ou manquantes et peut indiquer des références internes de justificatifs."
      ],
      [
        "4. Restituer et vérifier",
        "Le document principal et l’annexe sont versionnés. Le registre de test permet de comparer l’empreinte du PDF, sans contrôle indépendant des déclarations."
      ]
    ],
    "links": [
      [
        "Découvrir le document",
        "/fr/product"
      ],
      [
        "Limites",
        "/fr/compliance"
      ]
    ]
  },
  "compliance": {
    "label": "Périmètre et limites",
    "title": "Ce que la déclaration établit — et ce qu’elle n’établit pas",
    "intro": "AI-Declared est conçu comme un outil documentaire indépendant. Il ne délivre pas d’avis juridique, d’audit ou de certification officielle.",
    "sections": [
      [
        "Périmètre initial",
        "Examen ciblé des situations de transparence et des mesures déclarées relatives à un système d’IA. Le référentiel juridique reste à valider avant ouverture commerciale."
      ],
      [
        "Exclusions",
        "La déclaration n’est pas une déclaration UE de conformité de l’article 47, ni une évaluation des systèmes à haut risque, ni une attestation exhaustive de respect de l’AI Act, du RGPD ou de règles sectorielles."
      ],
      [
        "Responsabilité",
        "Les réponses et justificatifs référencés restent déclaratifs. L’intégrité du PDF ne permet pas de confirmer la mise en œuvre effective des mesures."
      ],
      [
        "Actualisation",
        "Réexaminer le document après un changement de système, d’usage, de rôle ou du droit applicable. Vérifier également l’acceptation du document par son destinataire."
      ]
    ],
    "links": [
      [
        "Cadre réglementaire",
        "/fr/reglementation"
      ],
      [
        "Méthodologie",
        "/fr/methodologie"
      ]
    ]
  },
  "pricing": {
    "label": "Offre et disponibilité",
    "title": "Une offre documentaire, un diagnostic gratuit",
    "intro": "Le diagnostic est librement accessible dans la prévisualisation. La déclaration personnalisée sera proposée après validation réglementaire et technique.",
    "sections": [
      [
        "Diagnostic",
        "Orientation initiale selon les réponses, obligations à examiner et sources. Aucun compte ni paiement nécessaire dans la version actuelle."
      ],
      [
        "Déclaration de transparence IA",
        `Tarif de lancement prévu : ${DECLARATION_PRICE_LABEL} par système IA. Déclaration PDF principale, annexe opérationnelle et QR documentaire. Aucun achat possible pour le moment ; facturation et TVA à valider.`
      ],
      [
        "Disponibilité",
        "Aucun achat, pack, abonnement ou encaissement n’est ouvert. Le parcours de délivrance reste en démonstration locale."
      ]
    ],
    "links": [
      [
        "Essayer le diagnostic",
        "/fr/diagnostic"
      ],
      [
        "Contenu du document",
        "/fr/product"
      ]
    ]
  },
  "about": {
    "label": "À propos",
    "title": "Pourquoi AI-Declared ?",
    "intro": "AI-Declared est un projet de documentation des usages professionnels de l’intelligence artificielle, destiné à rendre les informations déclarées plus structurées et plus faciles à partager.",
    "sections": [
      [
        "Notre approche",
        "Un document clair, une méthode explicable et des références européennes, avec des limites formulées sans ambiguïté."
      ],
      [
        "Indépendance",
        "Le service ne représente pas une institution européenne, un organisme de certification ou une autorité de surveillance."
      ],
      [
        "État du projet",
        "La plateforme est en prévisualisation. L’identité de l’éditeur, les moyens de contact et les conditions commerciales seront confirmés avant ouverture."
      ]
    ],
    "links": [
      [
        "Méthodologie",
        "/fr/methodologie"
      ],
      [
        "Contact",
        "/fr/contact"
      ]
    ]
  },
  "contact": {
    "label": "Contact",
    "title": "Contact et assistance",
    "intro": "Cette page prépare les futurs échanges avec les entreprises, les partenaires et les utilisateurs.",
    "sections": [
      [
        "Questions avant utilisation",
        "Consultez la présentation de la déclaration, son périmètre et ses limites pour déterminer si elle correspond à votre besoin documentaire."
      ],
      [
        "Assistance technique",
        "Le canal de support AI-Declared n’est pas encore ouvert dans cette prévisualisation. Aucun formulaire de contact actif ni adresse non vérifiée n’est publié."
      ],
      [
        "Confidentialité",
        "Ne transmettez pas de justificatifs, secrets d’affaires ou données personnelles via le prototype."
      ]
    ],
    "links": [
      [
        "Questions fréquentes",
        "/fr/faq"
      ],
      [
        "Confidentialité",
        "/fr/privacy"
      ],
      [
        "Présentation du document",
        "/fr/product"
      ]
    ]
  },
  "legal": {
    "label": "Mentions légales",
    "title": "Mentions légales — projet",
    "intro": "Page préparatoire, non validée pour une ouverture commerciale.",
    "sections": [
      [
        "Éditeur et responsable de publication",
        "Identité juridique, immatriculation, adresse et coordonnées à confirmer avant publication commerciale. Les informations de Certif-Scope ne sont pas automatiquement reprises."
      ],
      [
        "Hébergement",
        "La prévisualisation technique est déployée sur Vercel. L’identification juridique de l’hébergeur et ses coordonnées devront être confirmées dans les mentions définitives."
      ],
      [
        "Nature du service",
        "Documentation déclarative indépendante ; aucun document officiel, achat ou engagement commercial dans cette version."
      ],
      [
        "Publication définitive",
        "La version complète des mentions légales et les informations obligatoires doivent être approuvées avant ouverture."
      ]
    ],
    "links": [
      [
        "Conditions de service",
        "/fr/terms"
      ],
      [
        "Confidentialité",
        "/fr/privacy"
      ]
    ]
  },
  "privacy": {
    "label": "Confidentialité",
    "title": "Confidentialité — prévisualisation",
    "intro": "Le traitement actuel est limité à la démonstration. Ne saisissez que des informations fictives.",
    "sections": [
      [
        "Diagnostic",
        "Les réponses au questionnaire sont conservées dans l’état du navigateur pendant le parcours. La génération de test locale transmet les réponses au serveur seulement sur demande."
      ],
      [
        "Délivrance de test",
        "Le prototype local crée les fichiers puis efface le répertoire temporaire ; un enregistrement fictif de vérification est conservé temporairement. La délivrance n’est pas ouverte dans la prévisualisation hébergée."
      ],
      [
        "Vérification",
        "La comparaison de l’empreinte SHA-256 s’effectue sur l’appareil, sans téléverser le PDF. L’identifiant de vérification est envoyé au service de recherche."
      ],
      [
        "Hébergement et droits",
        "Les journaux techniques de l’hébergement et le traitement futur doivent être examinés. L’identité du responsable, les bases juridiques, durées, destinataires, transferts et canaux d’exercice des droits restent à confirmer."
      ]
    ],
    "links": [
      [
        "Traitement des données",
        "/fr/data-processing"
      ],
      [
        "Cookies",
        "/fr/cookies"
      ],
      [
        "Mentions légales",
        "/fr/legal"
      ]
    ]
  },
  "cookies": {
    "label": "Cookies",
    "title": "Cookies et stockage — prévisualisation",
    "intro": "La version de travail n’intègre pas de traceur publicitaire ou d’outil d’analyse ajouté par AI-Declared.",
    "sections": [
      [
        "Navigation et fonctionnement",
        "Les réponses du diagnostic sont en mémoire de l’écran. Les éventuels cookies techniques de la plateforme d’hébergement ou de protection de la prévisualisation sont distincts."
      ],
      [
        "Avant ouverture",
        "Un inventaire réel des cookies, stockages et services tiers sera effectué. Un dispositif de consentement sera mis en place si nécessaire, avant activation de traceurs non essentiels."
      ]
    ],
    "links": [
      [
        "Confidentialité",
        "/fr/privacy"
      ]
    ]
  },
  "data-processing": {
    "label": "Traitement des données",
    "title": "Traitement des données — projet",
    "intro": "Présentation du fonctionnement envisagé et des limites actuelles, non contractuelle.",
    "sections": [
      [
        "Données fictives uniquement",
        "Le questionnaire et les champs d’identité de la démonstration ne doivent contenir aucune information réelle ou confidentielle."
      ],
      [
        "Séparation des documents",
        "Le document principal et l’annexe sont distincts. La vérification publique est conçue pour exposer uniquement les métadonnées nécessaires avec consentement ; les annexes ne sont pas accessibles par QR."
      ],
      [
        "Stockage et sécurité",
        "Le registre PostgreSQL a été testé en environnement éphémère. L’hébergement permanent, les habilitations, la rétention et l’effacement restent à valider."
      ],
      [
        "Avant contractualisation",
        "Préciser les rôles au sens de la protection des données, sous-traitants, garanties, mesures de sécurité, droits et éventuel accord de traitement."
      ]
    ],
    "links": [
      [
        "Confidentialité",
        "/fr/privacy"
      ],
      [
        "Périmètre du service",
        "/fr/compliance"
      ]
    ]
  },
  "terms": {
    "label": "Conditions de service",
    "title": "Conditions de service — projet",
    "intro": "Cette prévisualisation n’est pas une offre de vente. Aucun paiement ne peut être effectué.",
    "sections": [
      [
        "Objet et accès",
        "La version de travail permet d’explorer le diagnostic et la présentation de la déclaration. Le service de délivrance commerciale n’est pas actif."
      ],
      [
        "Nature déclarative",
        "L’utilisation ne constitue ni un audit, ni une certification ni un conseil juridique. Ne pas utiliser les spécimens comme preuves de conformité."
      ],
      [
        "Conditions commerciales à valider",
        "Prix, TVA, facturation, livraison, droit applicable, support, réclamations, remboursements et conditions de responsabilité seront définis avant toute ouverture."
      ],
      [
        "Données",
        "Utilisez exclusivement des informations fictives dans la démonstration. Ne fournissez pas de secrets ou pièces confidentielles."
      ]
    ],
    "links": [
      [
        "Offre et disponibilité",
        "/fr/pricing"
      ],
      [
        "Mentions légales",
        "/fr/legal"
      ],
      [
        "Confidentialité",
        "/fr/privacy"
      ]
    ]
  }
} as const;
