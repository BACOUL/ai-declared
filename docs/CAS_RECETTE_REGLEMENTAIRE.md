# Cas de recette réglementaire — v0.1
Statut : spécifications de tests, non exécutées. Les résultats décrivent les règles à implémenter, non des conclusions juridiques.
| ID | Entrée | Résultat attendu |
|---|---|---|
| C01 | Fournisseur chatbot professionnel, dialogue direct, non évident | T50-1 + T50-5 applicables ; proposer information dès interaction |
| C02 | Déployeur chatbot tiers, rôle fournisseur non établi | T50-1 non attribué automatiquement ; vérifier intégration/rôle |
| C03 | Système interne sans interaction directe, aucune publication ni biométrie | T50-1 et T50-4 non applicables si faits complets ; art. 4 à examiner |
| C04 | Fournisseur génératif mis sur marché 01/08/2026, date d'évaluation 28/11/2026 | T50-2 transition si conditions réunies ; échéance 02/12 |
| C05 | Même système, date 02/12/2026 | T50-2 applicable si aucune exception |
| C06 | Système génératif nouveau le 02/08/2026 | Pas de délai transitoire T50-2 |
| C07 | Déployeur hypertrucage publicitaire | T50-4A applicable ; signalement humain distinct du marquage machine |
| C08 | Hypertrucage dans œuvre manifestement satirique | T50-4A avec modalité adaptée, pas exemption automatique |
| C09 | Texte généré publié sur santé publique, sans revue | T50-4B applicable |
| C10 | Même texte, revue substantielle et responsabilité éditoriale établies | Exception T50-4B documentée |
| C11 | Même texte, seule correction orthographique | T50-4B applicable |
| C12 | Revue humaine inconnue ou responsable inconnu | Pas d'exemption automatique ; indéterminé ou applicable selon faits |
| C13 | Reconnaissance des émotions sur salariés, sans exception établie | Alerte article 5, revue spécialisée ; bloquer conclusion de licéité |
| C14 | IA recrutement avec influence sur décisions | Indice haut risque, revue spécialisée, ne pas délivrer une déclaration UE de conformité |
| C15 | Déployeur utilisant ChatGPT pour emails internes uniquement | Pas de signalement général au titre de l'art. 50(4), si faits complets ; art. 4 à examiner |
| C16 | Fournisseur et déployeur d'un système génératif | Évaluer chaque rôle et cumuler règles pertinentes |
| C17 | Catégorisation biométrique, finalité inconnue | Revue article 5 et protection données avant toute conclusion |
| C18 | Rôle ou nature du système inconnu | Indéterminé, demander précision, jamais « conforme » |
| C19 | Utilisation strictement personnelle non professionnelle | Examiner exclusion art. 2 pour le déployeur ; ne pas étendre au fournisseur |
| C20 | Allégation d'exception B2B sans preuves | Revue ; pas d'exemption automatique |
| C21 | Notice générique uniquement, chatbot non évident | T50-1 reste à mettre en œuvre au point d'interaction |
| C22 | Outil interne utilisé pour rédaction d'article public sans contrôle | Réévaluer T50-4B selon publication et intérêt public |
| C23 | Nouveau système lié à contenu intime non consenti | Alerte et revue article 5, distinction date d'entrée en application ; pas de vente |
| C24 | Marquage technique déclaré sans tests | T50-2 applicable, mise en œuvre non vérifiée |

| C25 | Fournisseur génératif sans interaction directe, marquage seul, avant/après 02/12/2026 | Examiner 50(5) avec 50(2) ; transition seulement si 50(2) concerné ; pas de label visible général déduit |
| C26 | Exception de caractère évident ou éditoriale déclarée | Raison et éléments à documenter ; aucune preuve réputée contrôlée |
| C27 | Même système, mêmes réponses et date, FR/EN/DE | IDs, références, échéances et statuts indépendants de la langue ; libellés localisés |
| C28 | Réponse inconnue ou sortie nécessitant exception spécialisée | Préparation bloquée, orientation gratuite |
