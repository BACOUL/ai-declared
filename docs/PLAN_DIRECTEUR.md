# AI-Declared — plan directeur
Date : 28 novembre 2026. Branche de travail uniquement, aucune ouverture commerciale.

## Sources de référence
- Certif-Scope : BACOUL/certif-scopev01, PR 108, branche refonte/conserver-site-existant-20261114 (WIP, non stabilisée).
- Architecture internationale de Certif-Scope : fix/multilingual-fr-en-de-20261001.
- Ancien questionnaire AI-Declared : BACOUL/ai-scope, branche v1, src/app/generate/page.tsx.
- Ancien PDF : src/app/api/ai-declared/attestation/route.ts.
- Ancien AI-Declared : préserver main et src/ jusqu'à la migration.

## Ordre et portes de validation
1. Base graphique : réutiliser les composants de Certif-Scope, identité et contenus propres ; maquette FR avant intégration du site complet.
2. Inventaire de l'existant, routes et dépendances ; stabiliser une seule racine App Router ; comparer les versions stables et la PR 108 avant migration complète.
3. Vérifier le droit applicable et les dates sur EUR-Lex et Commission ; établir une matrice rôle/système/contexte/article/exception avec sources et version. Aucun badge ni déclaration générale obligatoire présumé. L'article 50 est la cible initiale, sous réserve d'étude.
4. Définir produit principal (dossier de transparence) et registre ultérieur ; valider prix et périmètre, tests utilisateurs.
5. Adapter les sept étapes historiques, réponses inconnues/ambiguës, cas à orienter vers analyse spécialisée ; résultat gratuit sans fausse assurance.
6. PDF propre, validation des données, génération serveur POST, intégrité/versionnage ; pas de réponses en URL, pas de transmission externe non validée. Page publique uniquement sur consentement explicite ; badge ne prouve pas la conformité.
7. Délivrance de démonstration de bout en bout sans paiement, registre de test, vérification QR, confidentialité et contrôles de téléchargement.
8. Traductions FR/EN/DE, SEO, accessibilité, mentions légales et politique de confidentialité distinctes.
9. Tests unitaires, intégration, navigateur, build, sécurité, validation juridique et recette complète du produit sans paiement.
10. En dernier : Stripe test, packs/crédits, facturation et TVA, intégration de la délivrance après paiement, tests de bout en bout ; clés, produits, webhooks, données et infrastructure distincts. Déploiement production seulement après autorisation.
 
## État
- Branche de travail créée.
- Composants d'accueil réutilisés ; migration complète, moteur, paiement et PDF non achevés.
- Certif-Scope ne doit pas être modifié ; aucune donnée client ni secret à recopier.

## Avancement réglementaire — 28/11/2026
- [x] Référentiel initial : `docs/REFERENTIEL_AI_ACT_2026.md` (articles 4 et 50 relus sur Service Desk, sources, calendrier, matrice et limites).
- [x] 24 cas de recette spécifiés : `docs/CAS_RECETTE_REGLEMENTAIRE.md`.
- [ ] Relecture intégrale du texte authentique et des lignes directrices, inventaire exhaustif articles 2–6, cas limites et validation juridique.
- [ ] Définir les livrables et le questionnaire conditionnel avant implémentation du moteur.

## Cadrage produit V1 — 28/11/2026
- [x] Spécification de travail : `docs/SPECIFICATION_PRODUIT_V1.md` (offre, diagnostic gratuit, limites, prix hypothétique, portes de validation).
- [x] Spécification du PDF : `docs/SPECIFICATION_PDF.md` (structure, données, exemples, critères de test).
- [ ] Valider demande et prix, revue juridique et cadrage des exceptions.
- [ ] Concevoir questionnaire conditionnel et schéma de données, puis implémenter moteur et tests.
- [ ] Générer maquette PDF réelle après validation de la structure. Aucun achat ouvert.

## Charte graphique et PDF — 28/11/2026
- [x] Logo original de AI-Declared récupéré, vérifié par SHA et visuellement.
- [x] Palette historique réappliquée : #243E5A, #5F86B3, #F8FAFC.
- [x] Structure visuelle du modèle PDF Certif-Scope étudiée et maquette HTML imprimable ajoutée.
- [ ] Rendu PDF réel, contrôle visuel des quatre pages, adaptation dynamique, traduction et vérification cryptographique.

## Questionnaire conditionnel — 28/11/2026
- [x] Prototype FR à /fr/diagnostic, collecte sans compte ni paiement.
- [x] Schéma versionné et branchement, 20 assertions de logique exécutées ; tests Node enregistrés.
- [ ] Vérification exhaustive du référentiel puis moteur article par article et 24 cas de recette juridique.
- [ ] Tests navigateur, compilation, mesure de durée et validation juridique ; aucun achat ouvert.

## Moteur réglementaire — 28/11/2026
- [x] Prototype déterministe articles 4 et 50, statut par obligation et source, intégré à l'écran gratuit.
- [x] 34 assertions du moteur exécutées dans l'environnement de travail ; tests Node enregistrés (non exécutés via CI).
- [x] Questionnaire v0.2 : sorties synthétiques et dates des contenus ; transition limitée aux systèmes mis sur le marché avant le 02/08/2026.
- [ ] Revue juridique exhaustive, couverture des 24 scénarios historiques (certains uniquement partiels), vérification compilation/CI et tests navigateur.
- [ ] Validation serveur, dossier PDF dynamique et paiement après les portes de validation.

## Génération documentaire — 28/11/2026
- [x] Gabarit HTML dynamique FR alimenté par le moteur, logo historique embarqué, pagination par sections.
- [x] Script de rendu Chromium et tests de sécurité/structure, fixture fictive uniquement.
- [ ] Exécuter le rendu réel, vérifier le nombre de pages et inspecter les images (CI prévue), puis adapter aux cas longs.
- [ ] Valider infrastructure de génération serveur, champs payants, signature, accès privé, traductions et revue juridique. Aucun endpoint commercial ouvert.

## Correction graphique sur le PDF public Certif-Scope
- [x] Comparaison des deux pages du PDF réellement diffusé sur certif-scope.com/api/sample.
- [x] V0.2 : attestation principale 2 pages, annexe opérationnelle distincte, modèle proche de la mise en page publique.
- [ ] Rendu et inspection visuelle V0.2 avant validation. La CI V0.1 était verte mais le format rapport est écarté.
- [ ] QR et signature réels, uniquement après implémentation du dispositif de vérification.

- [x] V0.3 : contenu de la déclaration de transparence IA centré sur les mesures déclarées et références réglementaires ; schéma prototype de mesures, cas fictif et tests ajoutés.
- [ ] Formulaire complémentaire de mesures, validation juridique et CI/rendu réel V0.3. Pas de vente.

## Collecte des mesures et recette PDF — 28/11/2026
- [x] CI V0.3 : 43 tests Node réussis ; génération exécutée, contrôle pagination échoué. Ne pas considérer le rendu validé.
- [x] Formulaire complémentaire limité aux obligations applicables/transitoires, contrôles partagés avec le générateur, confirmation déclarative, aucun stockage serveur ni achat.
- [x] V0.4 : réduction des espacements, sans troncature ; CI affiche le nombre de pages réel et conserve les fichiers même si échec.
- [ ] Confirmer CI V0.4, inspecter pages et tester cas longs ; intégration serveur, signature et validation juridique restent nécessaires.

## Revue réglementaire ciblée — 28/11/2026
- [x] Matrice de couverture et limites : docs/REVUE_REGLEMENTAIRE_V1.md.
- [x] Préfiltre renforcé et guide des preuves conditionnel ; annexe détaillée ; code volontaire distingué des obligations.
- [ ] CI nouvelle version, vérification pagination et lecture intégrale des lignes directrices/code, collecte déclarant habilité, validation juridique externe.

## Identification et cohérence — 28/11/2026
- [x] CI du commit 77ff370c : succès, pagination contrôlée.
- [x] Identification structurée, justification du rôle, fonction et déclarant habilité ; confirmation explicite ; données fictives seulement pour le prototype.
- [x] Validation partagée UI/générateur, contrôle de cohérence article 4, nom dans annexe privée uniquement, fonction dans document principal.
- [ ] CI V0.5, inspection du rendu, intégration serveur et signature (aucune vente). L'habilitation demeure déclarée, pas vérifiée.

## Vérification simplifiée — décision utilisateur
- [x] Abandon signature numérique complexe : QR opaque, SHA-256 du PDF final, registre et contrôle navigateur.
- [x] Prototype local : QR réel, registre fictif JSON, page et API bloquée en production, tests ajoutés.
- [ ] CI et test navigateur/scan, stockage durable et consentement, révocation et protection avant ouverture. Aucun registre commercial actif.

## Registre permanent — préparation
- [x] CI 08a60084 : 72/72 tests, PDF 2 pages et annexe 5 pages.
- [x] Migration PostgreSQL dédiée, registre opaque, empreintes, révocation, rétention temporaire des fichiers, idempotence, adaptateur et recette SQL.
- [ ] Exécuter CI de la base éphémère, choisir/configurer hébergement isolé, rôles, politique de conservation et autorisation propriétaire/paiement. API commerciale toujours désactivée.

## Paiement — mode test
- [x] CI registre ad75b2d : migration PostgreSQL et tests SQL réussis ; CI PDF verte.
- [x] Adaptateur Checkout Stripe test uniquement, prix fixe fictif, vérification serveur, signature webhook, commande et file de délivrance idempotente en SQL, tests ajoutés.
- [ ] CI nouvelle version ; connexion sandbox Stripe et base dédiée, autorisation propriétaire, worker PDF, test de bout en bout, prix/TVA et packs. Aucun paiement live ni endpoint d'achat ouvert.

## Réorganisation du plan — décision utilisateur du 28/11/2026
Le paiement est la dernière étape de développement avant la recette commerciale et l'autorisation de production. Conserver le prototype Stripe déjà codé, sans l'activer ni poursuivre son intégration pour l'instant. Aucun paiement, pack/crédit ou configuration Stripe à effectuer avant validation du produit.
Ordre prioritaire : (1) revue juridique complète du périmètre et des exceptions ; (2) finalisation du parcours diagnostic et déclaration, simplicité et contrôles ; (3) génération serveur et remise du PDF/annexe en environnement de test sans paiement, registre isolé et QR ; (4) comparaison visuelle des PDF, tests de cas limites, accessibilité, FR/EN/DE, SEO et contenus légaux ; (5) build et recette navigateur complète, validation du produit ; (6) seulement alors reprendre Stripe, packs, crédits, TVA et facturation, recette commerciale ; (7) production après accord explicite. Les validations de sécurité, confidentialité et droit restent bloquantes. Les sections historiques antérieures relatives au paiement ne déterminent plus l'ordre de travail.

## Site — prévisualisation prioritaire
- [x] Inspection Vercel : dernier aperçu READY au commit 15e337d ; déploiements ultérieurs ERROR. Erreur TS dans MeasuresForm (status spécifié deux fois) corrigée sur la branche de travail ; CI build ajoutée.
- [ ] Confirmer compilation et nouveau preview READY, tester navigation mobile et desktop, remplacer la maquette HTML obsolète par le PDF réel de démonstration ; revoir contenu, design, parcours complet, langues et SEO. Paiement en dernier. Aucun déploiement production.

## Étape 7 — délivrance locale sans paiement
- [x] Vercel : preview du commit 94230591 READY ; CI npm ci échoue sur picomatch/lockfile, génération d’un lockfile synchronisé en CI avant installation propre (à reporter au dépôt).
- [x] Route POST opt-in locale, validation serveur, rendu PDF + annexe par Chromium, QR et comparaison d’empreinte, téléchargement navigateur. Registre fictif local temporaire 1 h, pas de PDF conservé ; limite 30 références, génération en série. Pas de génération sur Vercel, aucune donnée réelle ni paiement.
- [ ] Confirmer CI et test de navigation sur localhost, intégrer un moteur de rendu compatible hébergement et un registre PostgreSQL de test isolé, contrôle accès, cas longs, revue juridique. Étape 7 non terminée ; Stripe demeure en dernier.

- [x] CI du commit 8b64c190 : tests PDF et registre réussis. Échec build identifié : chemin relatif de route POST incorrect. Correction de l'import et intégration du lockfile régénéré par CI (picomatch 4.0.7 racine, 2.3.2 pour dépendances historiques), contrôle de l'égalité avec l'artefact, retour à npm ci strict.
- [ ] Confirmer compilation CI/Vercel du correctif et recette navigateur HTTP locale.

- [x] Correctif b74662e : CI PDF et PostgreSQL réussies. Ajout d'une recette HTTP avec vraie instance Next (production verrouillée, développement local avec données fictives, génération PDF et annexe, vérification QR/SHA-256, absence de données privées dans la réponse, cas invalides). Référence inconnue sans registre exemple retourne 404.
- [ ] Confirmer exécution de la nouvelle recette HTTP et compilation Vercel. Ce test n'active aucun service hébergé.

## Étape 8 — architecture commerciale anticipée, demande utilisateur
- Référence : Certif-Scope branche stable fix/multilingual-fr-en-de-20261001, src/lib/site-locales.ts, src/app/client-layout.tsx, pages product/contact/legal. Étape 7 reste ouverte (délivrance hébergée et vérification en ligne). Aucun paiement.
- [x] En-tête et pied de page communs, menu mobile avec fermeture et navigation, routes FR produit, réglementation, méthodologie, limites, offre, FAQ, à propos, contact, mentions légales, confidentialité, cookies, traitement, conditions ; page 404 et robots bloqués. Spécimen HTML issu du vrai gabarit, pas une ancienne maquette. Navigation interne revue.
- [ ] Vérifier CI/build et aperçu, tests navigateur mobile/desktop (menu, focus, largeur, liens, accessibilité), intégrer PDF exemple réel en téléchargement, visuels produit, harmoniser pages et copies, simplifier diagnostic, traductions EN/DE, SEO et métadonnées définitives ; valider coordonnées et textes juridiques, données/hébergement, contact réel. Pas de coordonnées inventées ni promesses de conformité. Paiement en dernier, production après accord.

## Étape 8 — niveau international, vitrine et critères de qualité
- [x] CI b7cb2ce : compilation, recette HTTP, PDF et registre réussis ; preview Vercel READY.
- [x] Benchmark public initial et critères mesurables : docs/QUALITE_INTERNATIONALE.md. Diagnostic gratuit non différenciant ; priorité au document et à la simplicité.
- [x] Vitrine recentrée (besoins clients, trois livrables, confiance), spécimen issu du gabarit intégré dans l'accueil et page produit, navigation et focus améliorés.
- [ ] Confirmer compilation, preview et recette navigateur ; audit visuel, téléchargement PDF réel, délivrance hébergée, test utilisateurs, accessibilité et performance, traductions, juridique/contact/SEO. Les critères ne sont pas encore atteints. Paiement en dernier.

- [x] Ajout de contrôles HTTP des 17 routes, spécimen courant, 404 et non-indexation ; correction du titre mobile. Recette automatisée à confirmer. Les tests navigateur visuels restent à faire.

## Recette de la vitrine — 29/11/2026
- [x] CI cb47bd3 : compilation, 17 routes HTTP, 404, non-indexation, délivrance locale et verrouillage production, PDF et registre réussis ; Vercel READY.
- [x] Ajout d'une recette Chrome aux largeurs 360/390/768/1440 px, 16 routes, débordements, titre principal, menu et fermeture clavier, captures accueil/produit. Playwright installé dans un répertoire CI isolé, sans dépendance de production.
- [x] Préparation de deux vrais spécimens PDF publics fictifs à partir du générateur validé ; publication uniquement après contrôle et récupération des octets de CI. Aucun accès aux PDF privés. Le QR de la fixture locale reste un exemple non valable.
- [ ] Confirmer recette navigateur, inspecter captures et corriger défauts ; intégrer PDF dans le site ; compléter internationalisation, juridique, hébergement et vérification. Stripe en dernier.

- [x] 705d5378 : build, PDF, registre et recette HTTP réussis ; Vercel READY. Échec navigateur identifié : le locator fondé sur « Ouvrir le menu » cesse de correspondre après ouverture (libellé « Fermer le menu »). Correction avec sélecteur stable aria-controls, contrôles des deux libellés, visibilité et fermeture, capture préalable. Aucun test neutralisé.
- [ ] Confirmer les quatre tailles et inspecter les captures ; revue de sécurité obligatoire : npm ci a signalé 19 vulnérabilités (1 critique, 8 hautes, 9 modérées, 1 faible), qualifier précisément production/dev et corriger avant commercialisation. Ne pas lancer npm audit fix --force sans analyse.

## Audit du 29/11 — correctifs prioritaires
- [x] a0e2791 : quatre CI vertes, recette 64 contrôles de pages (16 × 4 tailles), menu et aperçu DOM testés. Inspection visuelle : iframe vide sur captures mobiles malgré les tests, à remplacer par une image statique issue du PDF.
- [x] Workflow dédié : audit npm production séparé du développement, rapport JSON ; création de deux spécimens publics fictifs à partir du gabarit actuel, sans QR localhost ni registre public, image WebP générée de la première page. Contrôle de pagination, marquage et empreintes des trois assets.
- [ ] Récupérer et contrôler les fichiers générés, intégrer les téléchargements et le WebP au site, tester le chargement effectif sur chaque largeur. Examiner les avis npm et corriger les versions vulnérables sans mise à jour forcée. Délivrance réelle, juridique, langues, SEO, paiements restent non validés.

- [x] Workflow 46248263053 : audit réussi, 6 alertes de production (1 critique Next.js 16.2.4, 4 élevées, 1 modérée), 19 au total. Correctif Next 16.4.6 recommandé par npm, lockfile à régénérer et tester ; ne pas déclarer la sécurité validée.
- [x] Spécimens publics sans QR local générés par Chrome, pagination et marquage validés. Trois fichiers binaires récupérés des logs CI avec taille vérifiée et empreintes de référence dans le manifeste. Aperçu WebP statique responsive, téléchargements PDF principal et annexe, titre mobile réduit, espacement accueil réduit ; tests navigateur renforcés sur le chargement effectif de l'image et liens de téléchargement.
- [ ] Confirmer les nouveaux tests et inspecter les captures, vérifier SHA-256 des fichiers déposés par CI, corriger dépendances. Aucun paiement, aucun déploiement commercial.

- [x] Candidat de sécurité isolé ajouté : Next.js et eslint-config-next 16.4.6, correction npm sans force, audit résiduel, npm ci, compilation et tests de compatibilité. Export du lockfile uniquement après tests ; ne pas modifier la dépendance active tant que le candidat n'est pas contrôlé. Vérification SHA-256 des trois fichiers publics intégrée au build.


## Intégration du candidat de sécurité — 29/11/2026
- [x] Workflow 46248488553, job 141301015404 : 0 vulnérabilité npm en production et au total, npm ci et compilation réussis, 90/90 tests. Fichiers exportés après tests, taille et SHA-256 vérifiés avant intégration.
- [x] Intégration atomique de package.json et package-lock.json (Next.js et eslint-config-next 16.4.6) sur la branche de travail. Audit des dépendances actives désormais bloquant si le total est non nul.
- [ ] Confirmer les nouveaux contrôles CI et le preview Vercel ; ne pas assimiler l'audit npm à une validation de sécurité complète. Délivrance hébergée, validation juridique, langues et SEO restent ouverts. Paiement en dernier, main inchangée.


## Délivrance portable de test — 29/11/2026
- [x] Les six workflows du commit a6a5cd87 sont réussis, y compris audit bloquant des dépendances actives.
- [x] Moteur de délivrance fictive découplé du rendu et du stockage locaux ; route locale conservée, contrôles de pagination et intégrité, enregistrement avant remise des documents, tests de défaillance et spécification hébergée.
- [ ] Confirmer CI de cette refactorisation, intégrer les adaptateurs hébergés dans un environnement isolé, registre de test distinct et accès restreint ; recette HTTPS et validation juridique. Aucun service commercial, Stripe en dernier.


## Registre de démonstration séparé — 29/11/2026
- [x] Les six workflows f489c419 réussissent ; Vercel preview READY.
- [x] Migration dédiée ad_demo, jetons hachés, consentement, expiration, purge et plafond de stockage, adaptateur paramétré et recettes de confidentialité ; UI respecte la disponibilité effective de la route locale et propose le spécimen si désactivée.
- [ ] Confirmer CI, configurer base et worker isolés, quota avant rendu, accès restreint, purge planifiée, recette HTTPS. Aucun hébergement supplémentaire provisionné ; Stripe en dernier.


## Serveur de délivrance de test — 29/11/2026
- [x] Serveur HTTP interne de démonstration, authentification, scénario fictif fermé, quota durable avant rendu, adaptateur psql et rendu Chromium réel, recette intégrée CI sur base éphémère.
- [ ] Confirmer CI et environnement sandbox ; provisionner un hébergement isolé après choix des coûts, droits SQL et secrets, relier le site via proxy authentifié et vérifier QR HTTPS. Aucun paiement, aucun accès commercial.


## QR code — décision utilisateur du 29/11/2026
- [x] Référence Certif-Scope main : src/app/api/attestation/issue/route.ts et src/app/verify/page.tsx. QR vers /verify?id=identifiant ; aucun registre public nécessaire à cette page. La signature Ed25519 de Certif-Scope est distincte du QR et n'est pas reprise ni revendiquée.
- [x] AI-Declared : page publique explicative, identifiant distinct du jeton de registre, QR des PDF de test vers /verify, aucune donnée privée dans l'URL. Registre historique maintenu pour la recette interne /verification, indépendant du scan public. Navigation et tests adaptés.
- [ ] Confirmer CI, définir l'origine commerciale stable et régénérer les spécimens publics ; vérifier physiquement le QR sur téléphone. Décider du mécanisme d'authenticité réel avant ouverture ; un lien seul ne prouve pas l'authenticité. Paiement en dernier.


## Parcours commercial — 29/11/2026
- [x] Tarif de lancement accepté : 79 € HT par système IA. Diagnostic gratuit, proposition conditionnelle et bouton explicite après résultat, formulaire de préparation et remplissage fictif. Aperçu personnalisé du dossier principal et de l'annexe dans le navigateur, impression PDF native sans paiement, QR/signature inactifs dans cet aperçu. Cas hors périmètre bloqués ; prix partagé avec la page Offre.
- [ ] Confirmer compilation et parcours navigateur mobile, connecter la délivrance PDF automatique et définir le mécanisme d'authenticité définitif. Stripe toujours en dernier.


## Arbitrage commercial et renforcement de la déclaration — 29/11/2026
- [x] Tarif unitaire décidé : 89 € HT par système IA, même principe que Certif-Scope. Source de prix centralisée, aucun encaissement.
- [x] PDF v0.7 : synthèse personnalisée plutôt que ratio de conformité, identification professionnelle facultative, engagement formel de l'organisation, réexamen, QR documentaire, distinction entre référence et authenticité. Annexe : état, échéance pertinente, pilote à désigner, justificatifs et libellés complets des réponses. Aucun identifiant ou mandat prétendument vérifié.
- [ ] Confirmer compilation, pagination sur cas simples et complexes, recette navigateur (échec précédent à diagnostiquer), régénérer et intégrer les PDF publics puis valider visuellement. Signature propre AI-Declared non active ; revue juridique et délivrance commerciale toujours bloquées.


## Finalisation 0.8 — 30/11/2026
- [x] v0.7 : six workflows réussis, 84 tests PDF/local, 2+5 pages ; aperçu première page inspecté. Recette navigateur en échec au bouton Continuer (interaction avant hydratation ou réinitialisation de sélection à confirmer).
- [x] v0.8 : synthèse centrée sur la situation, libellés complets, en-tête plus compact, version en pied, rôle du service explicite, références justificatives réservées à l'annexe. Fusion des justificatifs et de l'identification privée pour les cas de quatre mesures ou moins, sans suppression de contenu ; autres cas gardent une page distincte. Sélection questionnaire remise à zéro lors de la navigation, contrôles désactivés avant hydratation, test instrumenté.
- [ ] Confirmer pagination et recette navigateur, contrôler toutes les pages et champs longs, publier les vrais spécimens v0.8. QR final sur domaine stable et validation juridique/technique avant commercialisation ; prix 89 € HT, paiement en dernier.
