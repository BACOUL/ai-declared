// Prototype, aucun paiement.
export const QUESTIONNAIRE_VERSION='ad-intake-0.4';
export const questions=[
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
    "help": "Examinez : manipulation ou tromperie causant un préjudice important, exploitation de vulnérabilités, notation sociale, prédiction individuelle du risque pénal, collecte non ciblée d’images faciales, reconnaissance des émotions au travail ou à l’école, catégorisation biométrique sensible, identification biométrique policière à distance en temps réel, génération de contenus intimes non consentis ou d’abus sexuels sur mineurs (nouvelles interdictions à partir du 2 décembre 2026). Toute situation ou exception incertaine exige une revue spécialisée.",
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
    "help": "Examinez les huit domaines de l’annexe III : biométrie, infrastructures critiques, éducation, emploi, services essentiels publics ou privés, répression, migration/asile/frontières, justice et processus démocratiques. Incluez les produits réglementés de l’annexe I et leurs composants de sécurité. Un profilage dans un cas de l’annexe III ne bénéficie pas de l’exception de l’article 6(3). En cas de doute, choisissez « Je ne sais pas ».",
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
    "help": "Examinez si le système lui-même réalise un véritable échange bidirectionnel directement avec des personnes, sans intermédiaire humain. La collecte passive de données ou les traitements en arrière-plan ne suffisent pas.",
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
    "help": "Appréciez le contexte du point de vue d’une personne raisonnablement attentive et informée, en tenant compte du public et des risques de confusion. L’exception doit être interprétée restrictivement.",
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
    "id": "outputScope",
    "section": "Transparence",
    "label": "Les sorties concernées sont-elles des contenus synthétiques destinés à être exposés à des personnes ?",
    "help": "Code source, séquences courtes, sorties exclusivement machine-à-machine, boucles industrielles fermées et certaines exceptions B2B requièrent un examen spécifique. Choisissez « Non » ou « Je ne sais pas » si le cas n’est pas clairement couvert.",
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
    "id": "editingOnly",
    "section": "Transparence",
    "label": "La fonction est-elle limitée à de l’édition standard ou à des modifications non substantielles ?",
    "help": "L'exception concerne uniquement la mise en forme standard ou les modifications non substantielles des données ou de leur sens. Si plusieurs fonctions existent ou si vous hésitez, choisissez « Je ne sais pas ».",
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
      ],
      "outputScope": [
        "yes"
      ]
    }
  },
  {
    "id": "marketDate",
    "section": "Transparence",
    "label": "Quand ce système a-t-il été mis sur le marché ?",
    "help": "Le délai transitoire vise les systèmes mis sur le marché avant le 2 août 2026. Si le système a seulement été mis en service pour un usage propre, ou si la situation est incertaine, choisissez la troisième réponse. Le délai ciblé prend fin le 2 décembre 2026 ; aucune prolongation n’est présumée.",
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
        "label": "Inconnu, usage propre ou situation particulière"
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
      ],
      "outputScope": [
        "yes"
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
    "label": "Exposez-vous des personnes à des contenus audio, image ou vidéo artificiels ressemblant à des personnes, objets, lieux, entités ou événements existants et pouvant passer à tort pour authentiques ?",
    "help": "Les trois critères doivent être examinés ensemble ; en cas de doute, choisissez « Je ne sais pas ».",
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
    "id": "recentContent",
    "section": "Transparence",
    "label": "Les contenus concernés ont-ils tous été générés ou manipulés à partir du 2 août 2026 ?",
    "help": "Le signalement n'est pas exigé rétroactivement pour les contenus générés auparavant. En cas de mélange de périodes, séparez les contextes ou choisissez « Je ne sais pas ».",
    "options": [
      {
        "value": "yes",
        "label": "Oui, tous à partir du 2 août 2026"
      },
      {
        "value": "no",
        "label": "Non, tous avant cette date"
      },
      {
        "value": "unknown",
        "label": "Périodes mixtes ou inconnues"
      }
    ],
    "when": {}
  },
  {
    "id": "special",
    "section": "Transparence",
    "label": "Votre usage relève-t-il d’une exception, d’un régime sectoriel ou d’un contexte juridique particulier ?",
    "help": "Incluez les exceptions pénales, la recherche avant mise sur le marché, la défense ou sécurité nationale, les licences ouvertes, les systèmes sectoriels, les obligations propres aux fournisseurs de modèles d’IA à usage général (distinctes des systèmes), et les exceptions techniques particulières. Une licence ouverte ne dispense pas de l’article 50 lorsqu’il s’applique. Si vous n’êtes pas certain, indiquez-le.",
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
export function gate(a){if(a.scope&&a.scope!=="yes")return "scope_review";if(a.system&&a.system!=="yes")return "system_review";if(a.role&&["other","unknown"].includes(a.role))return "role_review";if(a.prohibited&&a.prohibited!=="no")return "sensitive_review";if(a.highRisk&&a.highRisk!=="no")return "risk_review";if(a.biometric&&a.biometric!=="no")return "biometric_review";if(a.special&&a.special!=="no")return "exception_review";return null;}

export function visibleQuestions(a){return questions.filter(q=>(q.id!=="recentContent"||a.deepfake==="yes"||a.publicText==="yes")&&Object.entries(q.when).every(([key,values])=>values.includes(a[key])));}

export function nextQuestion(a){if(gate(a))return null;return visibleQuestions(a).find(q=>!q.options.some(o=>o.value===a[q.id]))??null;}

export function applyAnswer(a,id,value){const q=nextQuestion(a);if(!q||q.id!==id||!q.options.some(o=>o.value===value))throw new Error("Réponse inattendue");return {...a,[id]:value};}

export function orientation(a){const reason=gate(a);if(reason)return {kind:"review",reason,canPurchase:false};if(nextQuestion(a))return {kind:"incomplete",reason:null,canPurchase:false};return {kind:Object.values(a).includes("unknown")?"clarify":"collected",reason:null,canPurchase:false};}

export function validateAnswers(input){if(!input||typeof input!=="object"||Array.isArray(input))throw new Error("Réponses invalides");let a={};let q;while((q=nextQuestion(a))&&Object.prototype.hasOwnProperty.call(input,q.id)){a=applyAnswer(a,q.id,input[q.id]);}if(Object.keys(input).length!==Object.keys(a).length)throw new Error("Réponses hors parcours");return a;}
