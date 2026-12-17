# Spécification du dossier PDF — V1
Date : 28/11/2026. Maquette de structure ; aucun PDF client généré à ce stade.

## Principes de mise en page
A4, identité historique AI-Declared (logo original, bleu #243E5A, accent #5F86B3, fond #F8FAFC), cohérente avec Certif-Scope, titres hiérarchisés, tableaux lisibles, pagination et pied de page avec identifiant/version. Cible 4 pages pour cas simple ; 3 à 6 selon les obligations et annexes, sans tronquer les informations. Pas de remplissage artificiel, de diagramme de conformité ou de logo UE. Si plusieurs lignes, répéter les en-têtes et conserver les références.
Graphique recommandé : répartition des actions par état documentaire (déclarées mises en œuvre / à compléter / non renseignées), avec nombres et dénominateur, sans pourcentage de conformité. Supprimer si peu de lignes. Aucun score de risque global.

## Page 1 — Synthèse et identification
Titre : Dossier de transparence IA.
Sous-titre : Documentation déclarative de l'usage au regard du règlement (UE) 2024/1689, tel que modifié.
Identifiant unique, date et heure UTC, date de référence réglementaire, version du questionnaire, version du référentiel, langue.
Organisation, pays, identifiant professionnel facultatif, rôle(s) déclaré(s), nom et version du système, finalité, publics concernés, canal, périmètre explicite.
Synthèse : obligations à examiner, échéances, points non résolus ; avertissement prominent si périmètre incomplet. Aucun cachet « conforme ».

## Page 2 — Matrice d'applicabilité
Colonnes : article/paragraphe ; obligation ; statut d'applicabilité ; raison et réponse pertinente ; date d'application ; action attendue.
Statuts : applicable, non applicable, indéterminé, transition, revue spécialisée, hors périmètre. Aucun statut « non applicable » à partir d'une réponse manquante. Les exceptions doivent préciser conditions et fait déclaré. Les obligations cumulées apparaissent séparément.
Pour chaque ligne, état de mise en œuvre déclaré distinct et justificatifs éventuels. Les sources officielles sont citées avec URL et version/date. Les lignes non couvertes sont explicites, notamment haut risque, GPAI, RGPD.

## Page 3 — Plan d'actions et mentions
Actions adaptées aux règles applicables, responsable fonctionnel proposé ou renseigné, priorité liée à l'échéance réelle, preuve utile, état. Ne pas imposer de date inventée.
Modèles de mentions selon contexte, étiquetés « à adapter et à afficher ». Exemple chatbot : « Vous échangez avec un assistant utilisant l'intelligence artificielle. » Exemple hypertrucage : « Cette image a été générée ou manipulée artificiellement. » Adapter la langue, le média et les modalités ; pas de modèle générique de décharge.
Pour marquage machine : checklist et preuves techniques à réunir, pas une simple mention visuelle. Si une obligation n'est pas applicable, ne pas générer une action obligatoire fictive.

## Page 4 — Traçabilité, responsabilité et sources
Tableau des réponses déterminantes (données minimales, pas de prompts ni secrets ni données de personnes exposées). Liste des preuves déclarées, références internes facultatives, aucune pièce sensible jointe par défaut. Mesures de maîtrise IA déclarées si renseignées.
Confirmation par l'organisation : données fournies sous sa responsabilité ; déclaration exacte à sa connaissance et autorisation d'agir. Date, version et conditions de réexamen (nouvel usage, nouveau rôle, évolution significative du système ou du texte).
Limites : pas d'audit, de conseil juridique, d'évaluation de conformité ni de déclaration UE de conformité ; intégrité du fichier distincte de la véracité des faits. Sources officielles article par article.
Bloc de vérification technique seulement une fois service validé. Prévoir URL/QR opaque sans données client, empreinte du manifeste canonique et signature d'émetteur à étudier. Ne jamais prétendre vérifier la conformité réglementaire.

## Données de rendu
documentId, issuedAt, evaluationDate, rulesetVersion, questionnaireVersion, language, organization, system, contexts, roles, answers, applicabilityResults[], declaredMeasures[], evidenceReferences[], actions[], noticeTemplates[], exclusions[], sourceReferences[], declarationConfirmation.
Validation serveur avant rendu. Un même résultat réglementaire alimente écran et PDF. Échappement des textes, limites de taille, aucune donnée dans URL, génération POST, pas de transfert vers un service tiers sans revue. Éviter les champs libres sensibles.
Tests : accents/FR EN DE, réponses longues, pages multiples, inconnus, cas sans obligation, exception, transition, cumul, refus de génération hors périmètre, échec de génération, contrôle d'accès, absence de faux badge et de données dans les logs/URL.

## Exemple fictif — ne pas délivrer
Organisation : Société Exemple (fictive), France. Système : assistant de site web v1, rôle déclaré : fournisseur et déployeur, dialogue direct avec visiteurs, nature IA déclarée non évidente.
T50-1 : applicable sous ces hypothèses ; information au premier échange. T50-5 : information à rendre claire et accessible. Mise en œuvre : non renseignée. Action : ajouter une mention dans l'interface et vérifier sa visibilité avant le premier échange. Preuve proposée : capture datée et version de l'interface. Les autres obligations exigent des réponses distinctes, notamment la génération de contenus (T50-2) ; elles ne sont pas présumées non applicables.
Ce cas ne constitue ni une évaluation complète ni une décision de conformité.

## Référence visuelle et maquette — 28/11/2026
- Source graphique Certif-Scope : `BACOUL/certif-scopev01`, branche `refonte/conserver-site-existant-20261114`, `src/lib/attestation-pdf-template.ts` (blob d86303121ac76e72cb27d57b4e962714fd7fbd2f).
- Reprendre l'en-tête logo + métadonnées, filet institutionnel, titre, grille de synthèse, cartes structurées, blocs références/vérification et pied paginé. Ne pas importer les calculs, les signatures, les clés ni les mentions carbone.
- Logo original `public/logo.png` récupéré de `BACOUL/ai-scope` v1, blob 40f29a100dcd2003b6f8fb78b37e4540a1f289a3, contrôlé visuellement, sans retouche.
- Maquette HTML imprimable `public/sample-ai-declared.html` : quatre sections A4, exemple fictif, vérification inactive explicitement indiquée. Ce n'est pas le moteur de rendu PDF final. Tester impression Chromium, pagination, débordements, contrastes et traductions avant validation.
- Prévoir police de corps confortable, pagination fluide et absence de troncature (ne pas reproduire overflow:hidden du modèle Certif-Scope). Ne pas afficher un QR factice ni une signature fictive.

## Arbitrage de présentation — 28/11/2026
Le format de quatre pages décrit ci-dessus est remplacé : attestation principale deux pages, inspirée du PDF public Certif-Scope https://www.certif-scope.com/api/sample ; annexe indépendante pour actions, mentions et détails déclarés. Le dossier commercial reste le produit complet. Aucun score de conformité, aucune signature ou QR factices. Le logo et la palette AI Declared restent inchangés.

## Alignement juridique du document — 28/11/2026
Titre retenu : Déclaration de transparence IA. Le règlement ne prescrit pas ce document universel ; il s'agit d'une documentation volontaire, distincte de la déclaration UE de conformité (article 47). Le document principal conserve les deux pages et le style Certif-Scope, mais remplace le rôle seul par la synthèse des mesures déclarées, avec statut, description, référence justificative facultative et distinction des obligations applicables/transitoires. Les informations de mise en œuvre sont autodéclarées, non vérifiées ; aucun score de conformité. Les notices contextuelles, exigences techniques et actions restent en annexe. Art. 50(6) : autres obligations inchangées ; art. 50(7) : code volontaire, ne pas revendiquer une adhésion non confirmée.
Sources revues : https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-50 ; https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-4 ; https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-47 ; https://digital-strategy.ec.europa.eu/fr/library/guidelines-transparency-obligations-providers-and-deployers-ai-systems ; https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act ; https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=fr .
Pas de délivrance pour les cas biométriques, haut risque, interdits ou non résolus en V1. La collecte réelle des mesures, le contrôle des exceptions, la cohérence article 4 et les tests de pagination doivent encore être validés. Le PDF demeure une maquette fictive.

## Version 0.7 — présentation commerciale et responsabilité
Le prix cible est 89 € HT par système IA. Le principal reste sur deux pages et le dossier opérationnel en annexe. La synthèse indique les articles concernés et les mesures à documenter, jamais un taux de conformité. Identifiant professionnel facultatif, non vérifié. Engagement déclaratif de l'organisation, responsabilité et réexamen explicites. Le QR ouvre le guide /verify?id=… ; aucune signature active n'est revendiquée. Le nom du déclarant reste privé. L'annexe indique les échéances réglementaires pertinentes, pilotes suggérés et justificatifs. Les spécimens restent non valables jusqu'à validation. Contrôler notamment le débordement des champs longs et des cas cumulatifs.


## Version 0.8 — compacité et confidentialité
Cible : deux pages principales et quatre pages d'annexe pour le scénario de référence. L'annexe reste variable selon le nombre de mesures, sans supprimer les preuves ou recommandations. Les références justificatives et l'identité du déclarant restent dans l'annexe. En-tête compact, synthèse personnalisée, intitulés des obligations, rôle d'AI-Declared et version en pied. QR de démonstration vers le guide, sans preuve d'authenticité ; domaine stable et contrôle de lecture à valider.
