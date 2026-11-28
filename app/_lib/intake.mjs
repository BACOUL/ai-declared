// Prototype de collecte, pas un moteur juridique. Aucun paiement autorisé.
export const QUESTIONNAIRE_VERSION = 'ad-intake-0.1';
export const questions = [
  {
    "id": "scope",
    "section": "Périmètre",
    "label": "Cet usage concerne-t-il une activité professionnelle en lien avec l’Union européenne ?",
    "help": "Organisation située dans l’UE, système fourni ou utilisé dans l’UE, ou résultat utilisé dans l’UE. Les cas transfrontières ou exclusions particulières nécessitent une analyse.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non, usage sans lien professionnel avec l’UE"
      },
      {
        "value": "unknown",
        "label": "Situation incertaine ou particulière"
      }
    ],
    "when": {}
  },
  {
    "id": "system",
    "section": "Périmètre",
    "label": "S’agit-il d’un système d’intelligence artificielle ?",
    "help": "Par exemple un assistant conversationnel, un système de génération ou de prédiction. Une automatisation classique n’est pas nécessairement un système IA.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {}
  },
  {
    "id": "role",
    "section": "Responsabilités",
    "label": "Quel est votre rôle pour ce système ?",
    "help": "Choisissez selon ce que fait votre organisation pour ce système précis, pas seulement selon son fournisseur technique.",
    "options": [
      {
        "value": "provider",
        "label": "Nous développons ou faisons développer le système et le proposons ou le mettons en service sous notre nom"
      },
      {
        "value": "deployer",
        "label": "Nous utilisons un système sous notre autorité dans un cadre professionnel"
      },
      {
        "value": "both",
        "label": "Les deux"
      },
      {
        "value": "other",
        "label": "Autre rôle, intégration complexe ou modification importante"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {}
  },
  {
    "id": "prohibited",
    "section": "Situations sensibles",
    "label": "Cet usage soulève-t-il une question de pratique interdite ou particulièrement sensible ?",
    "help": "Exemples : manipulation nuisible, exploitation de vulnérabilités, notation sociale, certaines utilisations biométriques, reconnaissance des émotions au travail ou à l’école. Cette liste n’est pas exhaustive. En cas de doute, choisissez « Je ne sais pas ».",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {}
  },
  {
    "id": "highRisk",
    "section": "Situations sensibles",
    "label": "Le système intervient-il dans un domaine susceptible de relever du haut risque ?",
    "help": "Exemples : recrutement, crédit, éducation, services essentiels, biométrie, justice, migration, infrastructures critiques, ou composant de sécurité d’un produit réglementé. La finalité et les exceptions doivent être examinées.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {}
  },
  {
    "id": "interaction",
    "section": "Usages",
    "label": "Le système est-il conçu pour échanger directement avec des personnes physiques ?",
    "help": "Exemple : chatbot ou assistant vocal interactif. Une réponse positive ne suffit pas à attribuer une obligation à votre organisation.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {}
  },
  {
    "id": "obvious",
    "section": "Transparence",
    "label": "Le caractère IA est-il évident pour les personnes concernées dès la première interaction ?",
    "help": "Appréciez la situation du point de vue du public et du contexte réel.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {
      "interaction": [
        "yes"
      ],
      "role": [
        "provider",
        "both"
      ]
    }
  },
  {
    "id": "synthetic",
    "section": "Usages",
    "label": "Le système génère-t-il ou modifie-t-il du texte, de l’audio, des images ou des vidéos ?",
    "help": "Incluez les fonctions génératives même si elles ne sont utilisées qu’occasionnellement.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {}
  },
  {
    "id": "editingOnly",
    "section": "Transparence",
    "label": "La fonction est-elle limitée à de l’édition standard ou à des modifications non substantielles ?",
    "help": "Si plusieurs fonctionnalités existent ou que la modification est difficile à apprécier, choisissez « Je ne sais pas ».",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {
      "synthetic": [
        "yes"
      ],
      "role": [
        "provider",
        "both"
      ]
    }
  },
  {
    "id": "marketDate",
    "section": "Transparence",
    "label": "Quand le système génératif concerné a-t-il été mis sur le marché ou en service ?",
    "help": "Indiquez la période concernant ce système, pas simplement la date de création de votre entreprise.",
    "options": [
      {
        "value": "before",
        "label": "Avant le 2 août 2026"
      },
      {
        "value": "after",
        "label": "Le 2 août 2026 ou après"
      },
      {
        "value": "unknown",
        "label": "Date inconnue ou situation complexe"
      }
    ],
    "when": {
      "synthetic": [
        "yes"
      ],
      "role": [
        "provider",
        "both"
      ],
      "editingOnly": [
        "no",
        "unknown"
      ]
    }
  },
  {
    "id": "biometric",
    "section": "Usages",
    "label": "Utilisez-vous une fonction de reconnaissance des émotions ou de catégorisation biométrique ?",
    "help": "Cette situation exige une analyse spécialisée du cadre applicable.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {}
  },
  {
    "id": "deepfake",
    "section": "Transparence",
    "label": "Diffusez-vous des images, vidéos ou sons générés ou manipulés pouvant sembler authentiques ?",
    "help": "Par exemple des représentations artificielles de personnes, objets, lieux ou événements. Le caractère artistique ou satirique peut influer sur les modalités.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {
      "synthetic": [
        "yes",
        "unknown"
      ],
      "role": [
        "deployer",
        "both"
      ]
    }
  },
  {
    "id": "artistic",
    "section": "Transparence",
    "label": "S’agit-il manifestement d’une œuvre artistique, créative, satirique ou fictive ?",
    "help": "Cette réponse ne constitue pas une dispense générale de transparence.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {
      "deepfake": [
        "yes"
      ]
    }
  },
  {
    "id": "publicText",
    "section": "Transparence",
    "label": "Publiez-vous des textes générés ou manipulés par IA pour informer le public sur des sujets d’intérêt public ?",
    "help": "Exemples : information publique sur la santé, l’actualité ou des politiques publiques. Un usage interne ne correspond pas à cette seule situation.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {
      "synthetic": [
        "yes",
        "unknown"
      ],
      "role": [
        "deployer",
        "both"
      ]
    }
  },
  {
    "id": "humanReview",
    "section": "Transparence",
    "label": "Le texte fait-il l’objet d’un examen humain ou d’un contrôle éditorial substantiel ?",
    "help": "Une simple correction orthographique ne suffit pas à établir les conditions de l’exception.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {
      "publicText": [
        "yes"
      ]
    }
  },
  {
    "id": "editorial",
    "section": "Transparence",
    "label": "Une personne physique ou morale assume-t-elle la responsabilité éditoriale de la publication ?",
    "help": "Cette condition est distincte de l’examen humain.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {
      "publicText": [
        "yes"
      ]
    }
  },
  {
    "id": "special",
    "section": "Transparence",
    "label": "Votre usage relève-t-il d’une exception, d’un régime sectoriel ou d’un contexte juridique particulier ?",
    "help": "Par exemple un contexte pénal ou une exception technique que vous souhaitez invoquer. Si vous n’êtes pas certain, indiquez-le.",
    "options": [
      {
        "value": "yes",
        "label": "Oui"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {}
  },
  {
    "id": "literacy",
    "section": "Documentation",
    "label": "Des mesures de sensibilisation ou de maîtrise de l’IA sont-elles documentées ?",
    "help": "Réponse déclarative : elle ne démontre ni conformité ni manquement.",
    "options": [
      {
        "value": "yes",
        "label": "Oui, des mesures sont documentées"
      },
      {
        "value": "partial",
        "label": "Partiellement"
      },
      {
        "value": "no",
        "label": "Non"
      },
      {
        "value": "unknown",
        "label": "Je ne sais pas"
      }
    ],
    "when": {}
  }
];
export function gate(answers){if(answers.scope&&answers.scope!=="yes")return "scope_review";if(answers.system&&answers.system!=="yes")return "system_review";if(answers.role&&["other","unknown"].includes(answers.role))return "role_review";if(answers.prohibited&&answers.prohibited!=="no")return "sensitive_review";if(answers.highRisk&&answers.highRisk!=="no")return "risk_review";if(answers.biometric&&answers.biometric!=="no")return "biometric_review";if(answers.special&&answers.special!=="no")return "exception_review";return null;}

export function visibleQuestions(answers){return questions.filter(q=>Object.entries(q.when).every(([key,values])=>values.includes(answers[key])));}

export function nextQuestion(answers){if(gate(answers))return null;return visibleQuestions(answers).find(q=>!q.options.some(o=>o.value===answers[q.id]))??null;}

export function applyAnswer(answers,id,value){const current=nextQuestion(answers);if(!current||current.id!==id||!current.options.some(o=>o.value===value))throw new Error("Réponse inattendue");return {...answers,[id]:value};}

export function orientation(answers){const reason=gate(answers);if(reason)return {kind:"review",reason,canPurchase:false};if(nextQuestion(answers))return {kind:"incomplete",reason:null,canPurchase:false};return {kind:Object.values(answers).includes("unknown")?"clarify":"collected",reason:null,canPurchase:false};}
