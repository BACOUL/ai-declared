# Référentiel réglementaire AI-Declared — v0.1
Date de revue : 2026-11-28. Statut : analyse initiale, non validée juridiquement, non exploitable en production.
Périmètre : entreprises, usages professionnels dans le champ territorial de l'AI Act ; priorité article 50. Pas de certification, pas d'avis juridique, pas de déclaration UE de conformité.

## Sources
S1 — Règlement (UE) 2024/1689, texte consolidé au 27/07/2026 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A02024R1689-20260727
S2 — Règlement modificatif (UE) 2026/1744 : https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=fr
S3 — AI Act Service Desk, art. 50 consolidé : https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-50
S4 — Commission, lignes directrices de transparence : https://digital-strategy.ec.europa.eu/fr/library/guidelines-transparency-obligations-providers-and-deployers-ai-systems
S5 — Commission, FAQ article 50 : https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act
S6 — Art. 4 consolidé : https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4
S7 — Commission, cadre et calendrier : https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
S8 — Commission, contrôle et calendrier : https://digital-strategy.ec.europa.eu/en/policies/enforcement-ai-act
S9 — Commission, code volontaire de transparence : https://digital-strategy.ec.europa.eu/fr/faqs/code-practice-transparency-ai-generated-content
S10 — Commission, maîtrise IA : https://digital-strategy.ec.europa.eu/fr/faqs/ai-literacy-questions-answers
S11 — Commission, lignes directrices haut risque : https://digital-strategy.ec.europa.eu/fr/policies/guidelines-ai-high-risk-systems
S12 — Explorateur officiel des articles : https://ai-act-service-desk.ec.europa.eu/fr/ai-act-explorer
Le texte authentique et ses modifications priment sur les FAQ. La récupération intégrale d'EUR-Lex a échoué pendant cette revue ; les extraits indexés et le Service Desk/Commission permettent la présente matrice initiale. Vérification du texte intégral et des lignes directrices, notamment cas limites, obligatoire avant codage validé. Ne jamais présenter les FAQ comme dispositions contraignantes.

## Calendrier
- 02/02/2025 : interdictions et maîtrise IA, article 4 ensuite amendé.
- 02/08/2025 : obligations GPAI (règles transitoires spécifiques à examiner).
- 27/07/2026 : entrée en vigueur de l'omnibus IA.
- 02/08/2026 : article 50, sauf délai ciblé ci-dessous.
- 02/12/2026 : fin de transition art. 50(2) pour systèmes génératifs concernés déjà commercialisés/mis en service avant le 02/08/2026 ; nouvelles interdictions visant certains systèmes de génération/manipulation de contenus intimes non consentis ou d'abus sexuels sur mineurs (S8), examen juridique détaillé requis.
- 02/12/2027 : régime haut risque annexe III ; 02/08/2028 : haut risque lié aux produits réglementés. Examiner dispositions transitoires et exceptions par système. Les dates ne suffisent pas à déterminer la licéité.
Sources S1–S2, S5, S7–S8.

## Règles transversales
- Art. 2–3 : vérifier système IA, portée UE, contexte professionnel, rôle par système (fournisseur, déployeur, les deux, autre ou inconnu). Importateur/distributeur, modèles GPAI, transformation substantielle, usage personnel, recherche, défense et autres exclusions : analyse spécifique. Ne pas déduire le rôle du seul nom d'un outil.
- Art. 4 : documenter les mesures de développement des connaissances du personnel, adaptées au contexte. Aucun niveau individuel précis, certification ni formation externe obligatoire ne doit être promis/exigé. Source S6/S10 ; examiner texte amendé.
- Art. 5 : préfiltre de pratiques interdites, pas de conclusion automatique de licéité ; si suspect/inconnu, interrompre parcours commercial et orienter vers analyse. Inventaire exhaustif et exceptions à valider avant moteur.
- Art. 6, annexes I/III : détecter indices de haut risque (p. ex. recrutement, éducation, crédit, biométrie, produits réglementés), examiner finalité, conditions et exceptions art. 6(3) y compris profilage. Ne pas laisser un simple choix utilisateur valoir classification.
- Arts. 9–17, 26–27, 43, 47–49 : hors offre initiale ; exigences haut risque et évaluation de conformité réservées à un parcours spécialisé. La déclaration UE de conformité n'est pas le dossier AI-Declared.
- Arts. 53, 55 : obligations modèles GPAI, hors périmètre initial.
- RGPD, droit d'auteur, droit de la consommation et autres textes : non couverts par ce référentiel ; obligation de revue séparée.

## Matrice article 50
| ID | Acteur / condition | Action | Exceptions / escalade | Preuve utile (recommandation documentaire, pas obligation autonome) |
|---|---|---|---|---|
| T50-1 | Fournisseur, système conçu pour interaction directe et bidirectionnelle avec personnes physiques | Information de la nature IA, dès première interaction | Caractère évident apprécié selon public et contexte ; exception légale pénale avec garanties, sauf systèmes accessibles au public pour signaler une infraction ; doute = revue | Capture de l'interface et version du message, scénario d'essai |
| T50-2 | Fournisseur, système générant/modifiant des contenus synthétiques audio/image/vidéo/texte | Marquage détectable par machine, efficacité et interopérabilité | Édition standard ou modification non substantielle ; exclusions et cas B2B/industriels étroits selon lignes directrices ; exception pénale ; transition ciblée jusqu'au 02/12/2026 | Documentation technique, tests de détection, limites, version, date de mise sur marché |
| T50-3 | Déployeur, reconnaissance des émotions ou catégorisation biométrique | Information des personnes exposées ; traitement des données selon droit applicable | Licéité art. 5 d'abord ; exception pénale strictement encadrée ; revue spécialisée | Notice au point d'exposition, date, procédure |
| T50-4A | Déployeur, image/audio/vidéo artificielle assimilable à hypertrucage | Signalement perceptible de l'origine artificielle | Œuvre manifestement artistique/satirique/fictionnelle : modalités adaptées, pas dispense totale ; exception pénale | Exemple de mention, emplacement, capture, vérification à première exposition |
| T50-4B | Déployeur, texte généré/manipulé publié pour informer le public sur sujet d'intérêt public | Signalement de l'origine artificielle | Examen humain ou contrôle éditorial substantiel ET responsabilité éditoriale ; exception pénale ; simple correction grammaticale insuffisante | Mention ou journal de revue éditoriale et responsable |
| T50-5 | Acteurs concernés par obligations d'information | Information claire, distinguable, accessible, au plus tard à première interaction/exposition | Ne pas substituer une page générique au signalement contextuel | Capture, test accessibilité, canal et emplacement |
| T50-7 | Fournisseurs/déployeurs concernés par art. 50(2)/(4) | Code de bonnes pratiques volontaire ou moyens alternatifs adéquats | Ne pas présenter adhésion comme obligatoire ni signer à la place du client | Méthode choisie et éléments justificatifs |
Sources S3–S5, S9. Un déployeur d'un chatbot tiers n'est pas automatiquement fournisseur ; vérifier rôle contractuel et intégration. Le marquage machine du fournisseur ne remplace pas le signalement humain du déployeur. Les obligations peuvent se cumuler. Pas de badge général exigé.

T50-6 : les autres exigences du chapitre III et les obligations de transparence nationales/UE demeurent applicables ; aucune exclusivité du dossier. Les paragraphes 1 à 7 de l’article 50 et le texte amendé de l’article 4 ont été relus intégralement sur le Service Desk officiel. Art. 4 : inclure également les autres personnes agissant pour le compte de l’organisation, adapter les mesures aux connaissances, expériences et populations concernées.

## Statuts du futur moteur
- applicable, non_applicable, indetermine, revue_specialisee, hors_perimetre, transition.
- Aucun statut « conforme » sur seule déclaration. Applicabilité et mise en œuvre sont des axes indépendants.
- Pour chaque résultat : identifiant, article/paragraphe, source, date d'application, raison, hypothèses, exception éventuelle, réponse déclarée, action proposée et preuve disponible/manquante.
- Inconnu n'est jamais non ; absence de preuve n'est jamais preuve de manquement.
- Pas de score de conformité global. Aucun résultat négatif ne doit être présenté comme autorisation d'usage.
- Cas prohibé suspecté, haut risque, rôle ambigu, exception sectorielle ou pénale : alerte et revue, pas de vente trompeuse.
- Date de référence figée par rapport ; moteur versionné, révision à chaque changement de source.

## Revue ciblée du 01/12/2026 — lot 02A
Sources effectivement ouvertes : articles 4 et 50 consolidés au 27/07/2026 (Service Desk anglais), règlement modificatif 2026/1744 (EUR-Lex indexé), article 111 (Service Desk), FAQ article 50 (24/07/2026), page des lignes directrices actualisée le 25/11/2026 et publication du 20/07/2026 (mise à jour 05/11). URL officielles : https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4 ; https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 ; https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111 ; https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=fr ; https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act ; https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations ; https://digital-strategy.ec.europa.eu/en/library/guidelines-transparency-obligations-providers-and-deployers-ai-systems.
- Article 4(1) amendé : mesures adaptées aux personnes travaillant pour l'organisation et au contexte, sans garantie d'un niveau individuel. Registre volontaire, pas de certification obligatoire.
- Article 50(1) : fournisseur, véritable interaction directe avec une personne, exception de caractère évident restrictive. Article 50(2) : fournisseur de système, marquage machine et détection ; exceptions éditoriales et techniques à documenter. Transition article 111 seulement pour systèmes mis sur le marché avant 02/08/2026, fin le 02/12/2026. Aucune prolongation pour 50(1)/(4), aucun délai déduit d'une date inconnue.
- Article 50(4) : disclosure intelligible sans outil technique ; œuvres artistiques = modalité adaptée. Texte d'intérêt public : revue substantielle OU contrôle éditorial substantiel, ET responsabilité éditoriale ; vérifications formelles insuffisantes. Pas de rétroactivité pour contenus antérieurs selon FAQ.
- Article 50(5) : clarté, accessibilité et première interaction/exposition ; le texte vise par. 1–4. Le traitement actuel sépare marquage technique et information humaine ; examiner précisément les cas relevant du seul par. 2 dans le texte intégral des lignes directrices/code avant validation. Article 50(7) : code volontaire, alternative adéquate ; l'opinion de la Commission du 09/07/2026 confirme l'évaluation positive, sans que notre dossier démontre automatiquement l'adhésion ou l'exécution.
- Écarts et garde-fous : conserver l'orientation spécialisée pour biométrie/émotions, haut risque, pratiques interdites, modèles GPAI et exceptions pénales/sectorielles. Préciser distinction modèle/système dans l'aide. Tests ajoutés 01/02/03 décembre, nouveaux systèmes, date inconnue. Identifiants de sources stables et constantes de dates indépendantes de la langue ; prochaine étape de localisation des catalogues.
- FR/EN/DE : la publication officielle contient des téléchargements des lignes directrices pour les trois langues. Version allemande art. 50 accessible mais semblant plus ancienne (crawl antérieur) ; ne pas supposer qu'elle intègre les modifications. Liens du PDF officiel redirigés : récupération EN échouée (erreur de décodage) ; art. 4 allemand 429 ; URL ELI DE non accessible lors du contrôle. Lecture intégrale des lignes directrices/code, vérification des versions authentiques dans les trois langues et revue indépendante toujours **bloquantes pour validation réglementaire**. Ne pas annoncer une validation complète. Pas de changement de tarifs, aucun paiement.

## Revue 02B — 01/12/2026
Articles 4 et 50 consolidés : https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4 ; https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 ; versions FR https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-4 et https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-50. FAQ : https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act ; code : https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content ; règlement modificatif https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ%3AL_202601744 (extrait indexé, ouverture intégrale bloquée).
- Le par. 50(5) porte sur les informations des par. 1–4. Le code officiel traite également 50(2), (4), (5). Le moteur ne doit pas assimiler marquage seul à absence de toute exigence du par. 5. Règle de prudence : rattacher ce cas aux informations requises selon le média, sans déduire un label perceptible général. En cas de seule transition 50(2), rattacher l'échéance au marquage ; aucune extension des obligations humaines indépendantes. Validation précise de cette interprétation par juriste et lecture du texte intégral du code/lignes directrices indispensables.
- Les exceptions d'évidence, d'édition standard et de contrôle éditorial restent déclaratives ; les raisons invitent à conserver la documentation correspondante, même sans obligation retenue.
- Catalogue juridique de travail app/_lib/legal-catalog.mjs : sept IDs, titres FR/EN/DE, références CELEX et identifiants stables, mêmes décisions quelle que soit la langue. Les liens officiels DE et toutes les traductions restent à contrôler. La FAQ demeure en anglais jusqu'à vérification de versions localisées.

## 02D — catalogue de résultats (01/12/2026)
Les messages réglementaires ont des identifiants indépendants de la langue dans app/_lib/regulatory-locales.mjs. Le résultat canonique contient les clés de raisons/actions/justificatifs et limites, sans modification de l'applicabilité ou des échéances. Localisation FR/EN/DE de travail ; vérifier les traductions et les éditions officielles, en particulier allemandes, avant publication. La FAQ est explicitement référencée en anglais tant que les autres versions ne sont pas vérifiées. Aucune conclusion juridique nouvelle dans ce lot.
