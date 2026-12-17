# AI-Declared — plan directeur unique V2
Date : 30 novembre 2026. Statut : développement en prévisualisation, aucune vente ouverte.
Ce fichier est LA source de vérité pour le périmètre, l'ordre de travail, les décisions et l'avancement. Les spécifications et tests détaillent les exigences ; en cas de contradiction, relever l'écart ici avant de modifier le code. L'ancien plan est conservé dans [l'archive V1](archives/PLAN_DIRECTEUR_V1_2026-11-30.md) et ne pilote plus le travail.

## 0. Tableau de bord (à actualiser à chaque livraison)
- Dépôt unique : BACOUL/ai-declared. PR de travail : #1 (draft), branche refonte/base-certif-scope-20261128. Ne pas modifier main, Certif-Scope, SpiderEvidence ou les autres projets.
- Socle de référence confirmé : 16a96ed6c18af241181504c0413ab67c735efcad. Sept workflows réussis sur ce SHA : compilation 46381439804 ; navigateur 46381439855 ; PDF 46381439822 ; spécimens/audit 46381439761 ; dépendances 46381439836 ; registre test 46381440143 ; worker test 46381439787. PDF 2 pages et annexe 4 pages dans le cas de référence ; 85 tests PDF/émission locale. Inspection visuelle de la première page seulement. Ces résultats ne prouvent pas la qualité de futurs commits.
- Réellement présent : site FR de prévisualisation, questionnaire conditionnel, moteur ciblé art. 4/50, proposition 89 EUR HT, aperçu fictif dans le navigateur, PDF v0.8 généré en CI, QR de référence et guide /verify, migrations de test, worker de test, tests Stripe isolés. Le spécimen statique de la branche est synchronisé sur le modèle FR 0.8 ; aucune promotion en production. Pas de délivrance commerciale hébergée, pas de compte client réel ni abonnement ; aucune validation juridique indépendante achevée.
- Étape en cours : 05, registre privé Professional sur base jetable. Le parcours de préparation et les quatre livrables fictifs existent en FR/EN/DE (sections 22 à 27). Site commercial et spécimens statiques encore français. Cas longs et revue indépendante ouverts.
- Dernière livraison : champs affichables du registre et aperçu du compte sans système (section 43). Étape 05 en cours.

## 1. Vision et principes non négociables
Un seul produit documentaire, deux modalités commerciales, une base technique. Cible : PME, agences, prestataires et éditeurs SaaS européens, avec un système et un contexte identifiés. Le diagnostic aide à comprendre les obligations et limites ; le dossier fournit des outils de mise en œuvre ; le suivi en ligne permet de les tenir à jour. Pas de promesse de conformité globale, d'audit, de certification officielle, de classement exhaustif des risques ni de contrôle de l'exactitude des réponses. Le QR, une page générale ou un PDF ne remplacent pas une mention au point d'interaction/exposition ni le marquage technique requis. Le registre de suivi général et la page publique sont des services volontaires ; ne pas les présenter comme des obligations universelles.
Préserver logo, palette, structure et acquis de Certif-Scope, sans recopier ses clés, ses données ou ses produits Stripe. Ne pas réécrire le moteur ou le site si une adaptation suffit. Aucune donnée réelle dans les démos, aucun coût engagé, aucun déploiement commercial et aucun encaissement avant validation explicite.

## 2. Catalogue et droits (source de prix unique)
| Fonction | Diagnostic gratuit | Essential : 89 EUR HT une fois | Professional : 19,90 EUR HT/mois (proposition) |
|---|---|---|---|
| Orientation, obligations et sources, alertes hors périmètre | Oui, sans compte | Oui | Oui |
| PDF principal 2 pages + annexe variable (~4 pages cas simple) | Aperçu fictif, non valable | Dossier personnalisé pour 1 système/contexte | Dossiers actualisables dans le quota souscrit |
| Registre | Non | Export modifiable (CSV UTF-8, tableur si utile) | Registre privé en ligne + export |
| Mentions adaptées et recommandations | Résumé de l'orientation | Oui | Oui, actualisables |
| Page de transparence | Non | HTML statique exportable, à intégrer par le client | Page hébergée, URL stable pendant publication |
| QR de référence | Spécimen | Oui | Oui |
| Espace client, historique, rappels | Non | Accès limité à la récupération selon contrat, pas de suivi continu | Oui |
| Veille | Sources publiques | Référentiel daté lors de la délivrance | Notifications d'évolutions validées et pertinentes |
89 EUR HT est décidé ; 19,90 EUR HT/mois est l'hypothèse retenue pour conception, à valider avant paiement. Propositions à arbitrer : abonnement autonome (pas de droit d'entrée supplémentaire présumé), une organisation, quota de systèmes/émissions/utilisateurs configurable avec simulation de coûts ; formule mensuelle résiliable, aucune promesse illimitée ni tarif annuel/packs non décidés. Pas de conversion automatique d'un achat Essential en abonnement ni double facturation. TVA, prix total, droit de rétractation si applicable, territoires, renouvellement, résiliation, période d'accès/téléchargement et politique de remboursements à faire valider. Tous prix affichés depuis un catalogue partagé, serveur seul autorise montant/devise/droits. Le modèle d'abonnement ne doit pas rendre le diagnostic ou les obligations légales payants.

## 3. Parcours de bout en bout
Gratuit : visite -> diagnostic adaptatif sans identité -> résultats, alertes, sources et limites -> si éligible, choix des deux offres -> informations complémentaires strictement nécessaires -> aperçu et récapitulatif du périmètre, tarif et livrables. Si cas non résolu, sensible, interdit ou potentiellement haut risque : orientation gratuite, pas de commande automatique.
Essential : achat unique (à activer en dernier) -> confirmation serveur du paiement -> dossier figé daté/versionné, annexe privée, export du registre et mentions/HTML -> téléchargement sécurisé et récupération selon conditions. Pas de mise à jour implicite d'une émission passée.
Professional : création/connexion et organisation -> système initial -> état des mesures/actions -> registre privé -> génération nouvelle version -> validation humaine des informations publiables -> prévisualisation -> publication volontaire -> lien stable à intégrer au site du client. L'abonnement donne accès aux fonctionnalités, ne valide ni les faits ni le droit. Changer les données crée un brouillon ; une nouvelle version validée remplace la publication, sans altérer un PDF antérieur.
Annulation : pas de nouvelle facturation après échéance effective ; droits d'édition/émission déterminés côté serveur. Proposition : export/récupération des dossiers acquis selon une fenêtre contractuelle et désactivation de la page hébergée à l'échéance, sans laisser de page trompeuse « à jour » ; prévoir transition avec statut indisponible/non publié et suppression conforme à la rétention. Pas de rétention forcée des données pour retenir le client.

## 4. Architecture cible (choix à confirmer par tests et coûts)
- Next.js App Router/Vercel existants. Une interface FR/EN/DE ; un catalogue, un questionnaire et un moteur versionné ; données de domaine partagées par PDF/annexe/export/page publique. Pas de logique juridique dupliquée dans l'UI.
- PostgreSQL dédié ; Supabase Auth + PostgreSQL/RLS + stockage privé envisagés pour Professional. Examiner le projet, les régions UE, coûts, limites et docs actuelles avant provisionnement. Jamais de réutilisation d'une base d'un autre projet. Les migrations locales/test existantes restent isolées ; pas de DB commerciale via les schémas de démo.
- Modèle conceptuel : organisations, membres/rôles, systèmes et contextes, versions d'évaluation immuables, mesures/états/échéances, références justificatives (pas d'upload de preuves sensibles en V1), versions de dossiers et fichiers privés, publications publiques séparées, journal d'événements minimisé, droits/abonnements, commandes et événements de paiement. Chaque relation privée rattachée à l'organisation ; éviter données personnelles inutiles.
- Génération serveur à partir d'une version validée, contrôle serveur des droits, isolation du moteur de rendu, quota, timeout, idempotence, validation de la pagination, stockage privé, lien de téléchargement court ; réutiliser le worker testé seulement après revue et environnement approuvé. Aucun navigateur privilégié ni clé dans le client.
- RLS sur toutes les tables exposées, vérification d'appartenance à l'organisation côté serveur et SQL, moindre privilège, comptes authentifiés, récupération et suppression sûres, invitations contrôlées si retenues, protection anti-abus et CSRF, sessions sûres, secrets hors Git et logs, sauvegarde/restauration, tests de fuite inter-organisations et erreurs. Aucun accès via simple ID devinable. Stockage privé avec politiques d'accès et rétention. Pas de service_role dans le navigateur, pas de views contournant la RLS. Revue des fonctions privilégiées et de leurs grants.
- Publication : copie publique à champs autorisés distincte des données privées, aperçu et accord explicite de l'organisation (pas de publication par défaut). URL /transparence/<identifiant opaque> ou variante stable choisie. Date de dernière validation visible, périmètre, responsabilité, mentions utiles et limites ; retrait immédiat possible, suppression/cache/indexation cohérents ; pas de nom personnel, pièces privées, réponses complètes, prompts, e-mail ou secrets exposés. Pas d'indexation des pages clients par défaut ; décision séparée.
- QR : reprendre Certif-Scope, URL stable /verify?id=... et référence distincte de tout jeton privé. Le QR ne prouve pas l'authenticité ; choisir avant ouverture un mécanisme minimal de contrôle d'origine/intégrité adapté (signature propre ou comparaison serveur d'un document à un enregistrement, avec divulgation minimale). Pas de revendication tant que non testé ; pas d'architecture cryptographique superflue. Page de transparence et guide de vérification ont des fonctions distinctes.
- Stripe en dernier : achat unique et abonnement ; mode test isolé, webhook signé/idempotent, droits établis depuis état serveur et événement authentifié, pas de confiance dans redirection/client ; gérer échec, renouvellement, résiliation, remboursement, litige, TVA et portail, doublons et événements hors ordre. Séparer test/prod et autres produits. Aucun enregistrement de carte chez nous.
- Veille : sources officielles UE, changements datés et vérifiés, revue avant nouvelle version du moteur, scénario de tests à chaque changement, notification ciblée et préférences. Jamais de changement automatique d'une ancienne déclaration ni d'annonce de conformité automatique. Pas de promesse de veille exhaustive/temps réel.

## 5. Étapes et portes de validation
Statuts : A FAIRE, EN COURS, BLOQUE, VALIDE. Une seule étape active. Une étape partiellement réalisée n'est pas validée. Pour chaque porte : code/commit, tests associés, résultat réel, lien CI ou preuve, risques et décision. Les travaux antérieurs sont réutilisés ; aucun pourcentage fictif.

| ID | Etape | Statut initial | Preuve exigée pour clôture |
|---|---|---|---|
| 01 | Cadrage et plan directeur | EN COURS | Offre, tarifs, quotas, conditions, budget et périmètre arbitrés ; feuille de route unique. Le plan est écrit, les choix restants explicités. |
| 02 | Référentiel réglementaire et limites | EN COURS (lot 02A) | Lecture des textes authentiques consolidés, orientations et codes utiles ; matrice rôle/usage/obligation/exception/dates/preuves ; comparaison avec règles existantes ; revue indépendante avant lancement ; scénarios de tests dont inconnus, exclusions et transition. |
| 03 | Livrables Essential et validation PDF | A FAIRE (PDF 0.8 existe) | Inspecter les 6 pages réelles et cas limites, corriger débordements, publier vrais spécimens ; registre modifiable exporté, HTML et mentions personnalisées, validation contenu et confidentialité, cohérence diagnostic/PDF/exports. Test QR sur origine stable, contrôle d'origine/intégrité explicite. |
| 04 | Parcours gratuit + choix des offres | A FAIRE (parcours 89 EUR testé) | Choix simple Essential/Professional, prix cohérents, présentation des livrables et limites, aide et retour en arrière, cas hors périmètre bloqués, recette mobile/tablette/desktop. |
| 05 | Infrastructure dédiée et sécurité de base | EN COURS (socle SQL privé) | Budget et région approuvés, environnement de test séparé, modèle de données, migrations versionnées, Auth et RLS, stockage privé, tests d'isolement A/B, sauvegarde et restauration ; vérification des docs Supabase actuelles. |
| 06 | Espace client et registre Professional | A FAIRE | Créer/éditer/archiver systèmes et contextes, mesures de maîtrise IA et transparence, historique, brouillon et version validée, filtres, export, réexamen après changement. UX accessible ; tests d'accès et de suppression. |
| 07 | Page publique et QR | A FAIRE | Publication volontaire depuis aperçu, champs autorisés, lien stable, copie du lien pour pied de page, mises à jour explicites, date de validation, retrait, réponse correcte sur expiration/révocation ; tests anonymes et inter-organisations, scan QR physique. |
| 08 | Délivrance automatique, hors paiement | A FAIRE (worker test existe) | Dossier personnalisé en HTTPS dans environnement isolé sans paiement, PDF/annexe/exports, même version des données, accès privé, reprise après échec sans doublon, téléchargement et intégrité, tests cas longs/cumulatifs et quotas. |
| 09 | Suivi continu et rappels | A FAIRE | Rappels configurables, échéances réelles, veille officielle revue/versionnée, notifications pertinentes, désinscription, tests de non-régression et gestion des erreurs ; pas d'alertes inventées. |
| 10 | Site international et crédibilité | A FAIRE (socle FR existe) | Accueil, produit, offres, réglementation, méthodologie, FAQ, contact actif, mentions, confidentialité, cookies, conditions, traitement données ; FR/EN/DE complets y compris interface, emails et PDF. SEO canonicals/hreflang/sitemap/robots, noindex des previews et pages privées ; accessibilité WCAG AA cible, performance mesurée. Aucun faux avis, badge ou chiffre. |
| 11 | Recette générale et validation avant paiement | A FAIRE | Diagnostic -> livrables Essential et parcours Professional de bout en bout avec identité fictive, 7 contrôles historiques + tests nouveaux, aucune vulnérabilité critique non traitée, audit accès et RGPD, légalité et contenu validés, tests manuels et retours de vrais professionnels volontaires, validation utilisateur du site/documents. |
| 12 | Stripe test, achat et abonnement | A FAIRE — EN DERNIER | Contrats/TVA/prix/droits validés, test complet achat unique et cycle abonnement, webhook, fraude, échec, résiliation, export et suppression ; aucun live. |
| 13 | Autorisation de mise en production | A FAIRE | Domaine stable, emails et secrets, monitoring, sauvegardes, rollback, migration éprouvée, conditions et validation indépendante, recette et vérification facture/QR, accord explicite du propriétaire. Ne promouvoir que le SHA validé. |
| 14 | Exploitation et amélioration | A FAIRE — après lancement | Suivi incidents, support, fiabilité, coût par dossier/client, conversion, résiliation, retours, veille et maintenance. Prioriser données réelles, pas de promesse de revenus. |

## 6. Tests obligatoires et qualité
- Internationalisation transversale dès l'étape 02 (voir section 11) : aucune nouvelle fonctionnalité client considérée achevée sans couverture FR/EN/DE et tests de cohérence. L'étape 10 est la recette internationale finale, pas le début des traductions.
- Fonctionnels : toutes les routes, menus et liens, navigation précédente/suivante, erreurs et saisies inconnues, offre correcte et gratuite, paiement jamais avant étape 12. Desktop 1440, tablette 768, mobile 360/390 et smartphone réel.
- Documents : source/version/date identiques dans résultat et livrables, pas de débordement (champs maximum, accents FR/EN/DE, cas cumulés), numérotation réelle, sources, pas de faux score, annexe privée, QR décodé depuis PDF rasterisé et scan mobile ; vérification du document modifié selon mécanisme retenu. Export CSV protège contre injection tableur ; HTML échappé sans script externe ni données privées.
- Sécurité : RLS et API négatives (A ne lit/modifie/publie/télécharge jamais B), IDOR, accès anonyme, retrait et expirations, logs sans secrets/PII, injection/XSS/CSRF, authentification, quotas, cache privé/public, sauvegarde, restauration ; audit dépendances, configuration et tests sur environnement réel autorisé.
- Commercial : distinction 89 EUR et 19,90 EUR/mois, pas de double facturation, affichage fiscal validé, pas de fonctionnalité annoncée comme disponible si non livrée ; validation de compréhension et de valeur auprès de PME. Mesurer temps de parcours, taux de complétion, intention d'achat et coût, sans données personnelles inutiles.
- Réglementaire : le moteur et le contenu suivent le référentiel versionné revu ; aucune alerte sensible masquée ; recommandations séparées des obligations ; validation juridique externe documentée. Tests verts ne valident pas la loi.
- Aucune mise en production avec régression ou porte bloquante non levée.

## 7. Organisation GitHub — discipline obligatoire
1. Avant chaque intervention lire ce plan, AGENTS.md, le dernier état de la PR #1 et les tests du SHA courant. Identifier l'étape active et le lot minimal à traiter.
2. Travailler dans la branche existante et PR unique tant qu'elle reste le chantier principal ; pas de nouveau dépôt, branche permanente, plan concurrent, duplication du moteur, migration de main ou autre projet. Un commit cohérent par lot, avec message explicite. Préserver les données de référence. Si conflit de HEAD, relire et réconcilier avant d'écrire, jamais force-push.
3. Chaque lot comprend code + tests + documentation utile + mise à jour du tableau de bord et journal ci-dessous. Ne pas lancer l'étape suivante avant vérification de la porte, sauf travail indépendant explicitement justifié et consigné. Si un test échoue, corriger ou documenter le blocage avant d'annoncer « validé ».
4. Si demande nouvelle : la comparer au périmètre, consigner arbitrage (accepté/reporté/refusé), modifier une seule fois ce plan ; pas de changement silencieux de prix, de fonctionnalités ou de technologies. Ne pas ouvrir de service payant ni lancer une migration réelle sans autorisation.
5. Conserver les spécifications historiques en référence, les actualiser au moment du lot concerné ; les anciens tarifs et plans ne sont plus normatifs. Les liens README et AGENTS pointent ici.
6. Rendre compte après chaque lot : réalisé, preuve/commit, tests verts/rouges/en cours, étape active, reste à faire, décisions et blocages. Ne pas confondre prototype, test, preview et production.

## 8. Journal et décisions
| Date | Décision/livraison | Preuve ou statut |
|---|---|---|
| 30/11/2026 | Socle v0.8 confirmé ; PDF 2+4 pages sur exemple ; 7 CI réussies | SHA 16a96ed ; workflow 46381439822 PDF et 46381439855 navigateur |
| 30/11/2026 | 89 EUR HT Essential ; offre Professional à 19,90 EUR HT/mois proposée ; registre et page publique volontaire | Cadrage V2 ; quota, coûts, modalités contractuelles à valider |
| 30/11/2026 | Plan unique, archive historique, règles de reprise | Commit de cadrage ; aucun déploiement ou changement applicatif |

## 9. Références de travail
- [Revue réglementaire V1](REVUE_REGLEMENTAIRE_V1.md), [référentiel](REFERENTIEL_AI_ACT_2026.md), [cas de recette](CAS_RECETTE_REGLEMENTAIRE.md) : à actualiser étape 02.
- [Spécification produit V1](SPECIFICATION_PRODUIT_V1.md), [PDF](SPECIFICATION_PDF.md), [questionnaire](QUESTIONNAIRE_CONDITIONNEL.md), [générateur](GENERATEUR_PDF.md) : historique technique, à aligner sur V2.
- [Délivrance portable](DELIVRANCE_PORTABLE.md), [serveur de démo](SERVEUR_DEMO.md), [registre démo](REGISTRE_DEMO_HEBERGE.md), [vérification documentaire](VERIFICATION_DOCUMENTAIRE.md) : essais non commerciaux à réutiliser, pas preuve de service live.
- [Qualité internationale](QUALITE_INTERNATIONALE.md) et [paiement test](PAIEMENT_TEST.md) : à aligner lors des étapes 10 et 12.
- Sources réglementaires : EUR-Lex et Commission européenne/AI Act Service Desk, consulter versions et dates authentiques lors de l'étape 02.

## 10. Priorité utilisateur — adéquation réglementaire, automatisation et maîtrise des réclamations (30/11/2026)
Ce sont des critères de lancement prioritaires, non de nouvelles fonctionnalités hors périmètre. Aucun objectif de zéro réclamation garanti.
- **Réglementation** : lors de l'étape 02 confronter le moteur aux articles 4 et 50 consolidés (règlement 2024/1689 modifié par 2026/1744), aux exceptions et aux orientations officielles actualisées. L'article 4 modifié exige des mesures favorisant la maîtrise IA, pas la garantie d'un niveau individuel. Art. 50(1) : information pour interaction directe, obligation du fournisseur et exceptions ; 50(2) : marquage détectable par machine, obligation du fournisseur concerné et transition jusqu'au 02/12/2026 pour les systèmes concernés mis sur le marché avant le 02/08/2026 ; 50(4) : divulgation de certains hypertrucages et textes d'intérêt public, exceptions ; 50(5) : première interaction/exposition, clarté et accessibilité ; 50(3) reste orienté vers analyse spécialisée. Les mentions, registre de suivi et page volontaire ne sont ni audit ni garantie de conformité ; le service ne réalise pas le marquage technique ni la formation. Vérifier indépendamment la qualification juridique avant lancement. Sources de cadrage vérifiées le 30/11/2026 : https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng ; https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=fr ; https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations (page actualisée le 25/11/2026) ; https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4 ; https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50. Lecture intégrale des lignes directrices et des codes et validation des scénarios restent à réaliser.
- **Automatisation** : diagnostic gratuit puis orientation déterministe, contrôle cohérence et champs nécessaires, aperçu exact de l'offre et confirmation, paiement en dernier, génération/stockage/livraison automatisés après confirmation serveur. Versionner le référentiel, le résultat et les livrables ; si donnée inconnue/cas complexe/hors périmètre, pas de vente automatique. Tester les pannes, la reprise et l'idempotence. Réexamen et mises à jour sous validation explicite du client, pas de nouvelle déclaration silencieuse. Les notifications réglementaires reposent sur revue des sources et pas sur un robot juridique sans contrôle.
- **Réclamations et support (portes 10–13)** : contact réel et page aide/réclamation, accusé de réception automatique avec référence, accès sécurisé à la commande/facture/document, typologie (paiement, non-livraison, erreur technique ou de données, demande réglementaire, résiliation, confidentialité), procédure humaine d'escalade et correction ; historique minimal et privé. Correction gratuite des erreurs imputables au service ; possibilité de remboursement selon droit et conditions validées, notamment en cas de non-livraison irrécupérable ; pas de refus automatique abusif. Distinguer corrections du service et changement des faits déclarés. Définir délai de réponse soutenable et règles de remboursement/résiliation avant ouverture. Aucune promesse de support juridique personnalisé ni réponse de fond automatique sur un cas litigieux. Tester doublon de paiement, défaut de livraison, réédition, résiliation, données erronées, demande d'effacement et contestation. Conditions transparentes ne dispensent pas de nos propres obligations.
- **Tarification** : 89 EUR HT reste le prix décidé. Modèle de supplément mensuel 19,90 EUR HT après achat initial, suggéré pour éviter l'arbitrage d'un abonnement d'un mois, reste à arbitrer ; trois systèmes inclus est une hypothèse non validée. Ne modifier ni prix ni catalogue applicatif avant décision. Pas de fonctionnalité payante présentée comme une obligation légale.
- **Porte de lancement** : tout parcours courant automatisé et testé ; les cas d'exception, réclamations et mises à jour du référentiel gardent une supervision humaine. Ne pas engager de coûts ni promettre une absence de litige.


## 11. Internationalisation dès la conception — décision utilisateur du 01/12/2026
- **Langues de lancement : français, anglais, allemand**, comme Certif-Scope. Pas de quatrième langue au lancement sans arbitrage. Le site FR actuel est un socle à préserver, non un produit international achevé.
- Référence interne : BACOUL/certif-scopev01 ; inventaire en lecture seule du dossier src/app effectué le 01/12/2026, présence des routes fr et de et des routes non préfixées. Examiner ses dictionnaires, layouts, sélecteur, SEO et PDF avant de fixer l'architecture d'AI-Declared ; ne pas recopier clés, données, anciennes affirmations réglementaires ou défauts. Ne jamais modifier Certif-Scope.
- Étape 02 : référentiel juridique unique avec identifiants stables, versions et dates indépendantes de la langue ; libellés, explications, exceptions et sources dans des catalogues localisés relus contre les textes officiels UE disponibles en FR/EN/DE. La langue n'est pas le pays, la juridiction ou le statut réglementaire ; aucun changement d'applicabilité dû au choix de langue.
- Dès les étapes 03–04 : prévoir un choix de langue de l'interface et du document ; même modèle de données et moteur pour toutes les langues, sans triplication des règles, prix ou parcours. Traduire les messages, questions, aides, résultats, exclusions, mentions de transparence, PDF, annexe, exports, HTML et guide QR ; garder les faits déclarés intacts et ne pas les traduire automatiquement sans accord. Dates, devises, pluriels, nombres et caractères spéciaux correctement formatés ; prix HT constant et TVA distincte selon situation validée. Pas de mélange de langues ni de texte juridique généré librement.
- Étapes 05–09 : internationaliser dès leur implémentation comptes, tableau de bord, registre, historique, publication, notifications, emails transactionnels, consentements, aide et réclamations. Préférence de langue enregistrable, changement possible sans perdre la progression ni les données. Page publique : langue publiée choisie par le client, autres versions seulement après validation du contenu ; ne jamais publier une traduction automatique non approuvée. Document émis : langue et version immuables, nouvelle émission si nécessaire selon droits contractuels.
- Étape 10 : routes localisées cohérentes et compatibles avec les routes existantes, sélecteur visible desktop/mobile, attribut lang, métadonnées traduites, canonical/hreflang/sitemap et absence d'indexation des pages privées/preview ; revue linguistique professionnelle et réglementaire des trois langues, pages commerciales et légales complètes. Choix précis du routage après étude de l'existant, sans casser les liens et QR.
- Étapes 11–13 : recette navigateur et documentaire pour chacune des trois langues, textes longs allemands, accents et caractères spéciaux, vérification des exports, absence de clés manquantes, exactitude des prix et égalité des résultats réglementaires à réponses identiques, liens et emails ; tester changement de langue en cours de diagnostic et dans l'espace client, factures/résiliation/réclamations. Aucun lancement partiellement traduit présenté comme multilingue. Support de base disponible dans les trois langues ; exceptions nécessitent une réponse humaine adaptée.
- Porte transversale : toute nouvelle fonctionnalité doit séparer textes et logique et inclure ses clés FR/EN/DE ainsi que ses tests ; ne pas déclarer une traduction juridique validée sans relecture compétente. Les anciennes pages FR peuvent être migrées par lots ; l'étape 10 vérifie la couverture complète. Aucun nouveau dépôt, aucune infrastructure payante ni modification de production pour cette décision.
- État au 01/12/2026 : exigence inscrite, implémentation et vérification encore à faire. Étape active inchangée (01), audit réglementaire suivant. Prix de 89 EUR HT maintenu ; abonnement proposé à 19,90 EUR HT/mois, conditions à arbitrer.


## Journal du 01/12/2026 — lot 02A
Articles 4/50, FAQ, amendement et article 111 revus sur sources officielles ; échéance du 02/12/2026 confirmée. Code : constantes de calendrier, référence article 111, informations plus précises, aide sur modèles GPAI, tests 01/02/03 décembre. Versions FR/EN/DE des lignes directrices identifiées mais PDF EN inaccessible, revue intégrale/indépendante non terminée. CI à contrôler, étape 02 non validée. Arbitrages commerciaux 01 restent ouverts ; ce travail juridique n'en dépend pas.

## 12. Lot 02B — 01/12/2026
- Sources officielles : article 4 et 50 consolidés (EN, FR), règlement 2026/1744 indexé, FAQ 24/07, page lignes directrices 25/11 et code volontaire. Accès allemand Service Desk limité (429/erreur), texte intégral des lignes directrices/code et validation externe à terminer.
- Ajout des identifiants de sources dans les résultats, catalogue des sept obligations en trois langues et URLs EUR-Lex par langue (liens construits à partir des CELEX ; à vérifier individuellement). Aucun changement du rendu FR ni traduction intégrale déclarée disponible. Les statuts et échéances restent issus d'un moteur unique. Article 50(5) vise les par. 1–4 : ne plus déclarer non applicable par défaut pour marquage seul, sans créer un label visible universel. Tests ajoutés avant/après échéance, exception et éligibilité.
- CI du lot 02A : six workflows réussis, spécimens réussis, audit full en échec (cross-spawn critique en développement ; audit production à confirmer dans le log). Porte sécurité bloquée. Corriger via mise à jour vérifiée du verrou de dépendances, pas d'exception au contrôle. Nouvelle CI du lot 02B à vérifier. Aucun coût, tarif ou production modifié.

## 13. Correctif de sécurité — 01/12/2026
- GHSA-ghv9-86vm-4v8m (CVE-2026-137199) : version corrigée 7.1.0 ou supérieure dans la branche 7.x (https://github.com/advisories/GHSA-ghv9-86vm-4v8m). Le candidat 7.1.2, produit par npm audit fix sans désactiver les contrôles, passe les audits production et complet (0), npm ci/build et 102 tests (run 46732270869, job 142946580031).
- Intégration exacte du verrou candidat (SHA-256 annoncé par la CI : 8da1a50f3d9de088e0f61d65f6c25bb99551d3f811c403d75460f0dbb5a907f7). Une seule dépendance transitive modifiée, aucun changement de package.json. Rejouer les workflows sur le nouveau SHA avant de fermer le blocage de sécurité. Ni modification de main ni déploiement commercial ni dépenses.

## 14. Lot 02C — 01/12/2026
- SHA c708782 : 7/7 workflows réussis (PDF 46732560116, sécurité candidat 46732560193, registre 46732559868, audit et spécimens 46732560121, navigateur 46732560044, build 46732560572, worker 46732560225). Correctif cross-spawn confirmé par CI ; porte de sécurité de ce SHA levée, contrôler chaque nouvelle version.
- Catalogue `app/_lib/intake-locales.mjs` : les 20 questions, sections, aides et options en FR/EN/DE, FR d'origine, EN/DE traductions de travail. Aucun changement de branchement, valeur, date, rôle ou moteur. Fonctions d'accès typées et tests de complétude/parcours à langue variable, égalité d'évaluation ; tests du questionnaire intégrés au workflow de compilation. Aucune interface EN/DE annoncée comme disponible à ce stade. Ne pas traduire les faits déclarés.
- Prochain lot : localiser les raisons/actions/justificatifs/statuts et limites du résultat avec identifiants stables, puis raccordement interface et documents selon portes. Lecture intégrale des lignes directrices/code, vérification des versions officielles FR/EN/DE et revue indépendante restent bloquantes pour validation juridique. Aucune dépense, modification de prix ou production.

## 15. Lot 02D — 01/12/2026
- SHA 4daabd1 : 7 workflows réussis (build 46733798684, navigateur 46733798382, audit 46733798331, PDF 46733798712, registre 46733798176, worker 46733798286, candidat 46733798351).
- Résultats réglementaires : 45 messages FR/EN/DE avec clés explicites dans le moteur, titres, statuts, états documentaires, orientations et motifs de blocage. Les phrases FR originales sont conservées ; une fonction pure localizeAssessment prépare le rendu dans la langue souhaitée, avec liens de sources et langue réelle de la FAQ. Aucun calcul, seuil, date, éligibilité ni prix changé. Catalogue versionné séparément ; aucune traduction automatique libre ni fallback silencieux. Le moteur émet toujours son résultat canonique FR avec identifiants ; les consommateurs existants restent compatibles. Tests : couverture des clés, cas métier avant/après échéance, égalité d'applicabilité/dates/éligibilité, non-mutation et refus des langues inconnues.
- Raccordement à l'interface et aux PDF à réaliser dans les lots suivants. Catalogue EN/DE de travail non validé juridiquement ; relecture des sources officielles et validation indépendante restent nécessaires. Pas de modification commerciale, de production ou de coûts. Ne pas clôturer 02 comme validation juridique acquise.

## 16. Lot 02E — intégration du diagnostic
- SHA 3d62fbf : 7 workflows réussis (build 46752794012, navigateur 46752794194, audit 46752793855, PDF 46752794010, registre 46752793988, worker 46752794005, candidat 46752794136).
- Sélecteur FR/EN/DE dans le diagnostic existant (/diagnostic et /fr/diagnostic), sans changement de route ni remise à zéro de l'historique ou de la réponse sélectionnée. Sections, questions, réponses, résultats, statuts, aides, sources et offre de préparation localisés ; attribut lang du contenu, aucun suivi ni stockage supplémentaire. Prix unique 89 EUR HT affiché selon langue. Le moteur canonique reste indépendant de la locale.
- Limite visible et volontaire : formulaire de préparation et PDF toujours FR ; avertissement EN/DE et CTA explicite vers la préparation française, pas de promesse de document traduit. Le formulaire reste monté si la langue change pour préserver les données. En-tête/pied de page du site et routes commerciales restent FR. Aucun paiement, aucune génération commerciale, aucune nouvelle infrastructure. Tests navigateur de changement de langue en cours de réponse, résultats EN/DE, récapitulatif, éligibilité et débordement mobile ; parcours FR préexistant conservé. Tests de ce lot à confirmer.
- Suite : catalogue de préparation, identité, mesures, justificatifs et messages de validation ; puis documents PDF FR/EN/DE et recette complète. Revue indépendante nécessaire avant vente ; ne pas déclarer la conformité acquise.

## 17. Lot 02F — 02/12/2026
- SHA 5ae8c45 : 7 workflows réussis (build 46753637418, navigateur 46753637414, audit 46753637529, PDF 46753637725, registre 46753637484, worker 46753637338, candidat 46753637249).
- Formulaire de préparation : catalogue de présentation FR/EN/DE pour les états de mesures, identité, aides documentaires et messages de validation. Les données saisies et les règles de validation ne changent pas au changement de langue ; test navigateur de conservation de l'identité. Le générateur PDF demeure FR, avertissement explicite et exemple fictif uniquement ; les messages techniques inconnus restent génériques en EN/DE. Traductions de travail à relire. Aucun tarif ou paiement modifié. Prochain lot : générateur et spécimens PDF multilingues. CI du lot à confirmer.

## 18. Correctif 02F — 02/12/2026
- Les workflows build 46851269170 et navigateur 46851269347 du SHA 8cef309 ont échoué à cause d'un appel de traduction imbriqué dans une chaîne JSX (MeasuresForm.tsx ligne 60). Correction ciblée : titre complet traduit en une seule clé, statut de spécimen émis également localisé. Aucun changement de logique, de tarif, de dépendance ou de PDF. Nouvelle CI à confirmer avant passage au générateur multilingue.

## 19. Recette 02F — 04/12/2026
- Sur le SHA `6a424195b5983d59e560faa07f0b0017571a110c`, les sept workflows GitHub ont réussi, dont [compilation](https://github.com/BACOUL/ai-declared/actions/runs/46851463900), [navigateur](https://github.com/BACOUL/ai-declared/actions/runs/46851463851) et [PDF de démonstration](https://github.com/BACOUL/ai-declared/actions/runs/46851463829). Le blocage JSX constaté sur `8cef309` est levé.
- Le bouton EN/DE annonce maintenant un aperçu en français et non un téléchargement PDF. En local, build et TypeScript réussis, 65 tests questionnaire/règles réussis, recette Chromium réussie à 360/390/768/1440 px. Sur mobile 390 px : préparation sur chacune des 3 interfaces pour un cas admissible fictif, mentions de langue EN/DE, double confirmation, déclaration et annexe en français, nom du déclarant absent de la déclaration mais présent dans l’annexe privée, zéro POST, pas de QR actif dans l’aperçu, ancien aperçu supprimé si les données changent. Cas hors périmètre : aucun accès à la préparation. Les téléchargements du spécimen public répondent et sont bien des PDF.
- Écart vérifié avec `pdfinfo` : le dossier public contient 2 pages et l’annexe statique 5 pages ; le plan décrit 4 pages d’annexe pour le cas de référence généré. Comparer les sources du rendu et régénérer les spécimens seulement après vérification de leur contenu, de la pagination et du QR. La recette de l’aperçu ne prouve ni l’enregistrement sur un vrai téléphone, ni la délivrance commerciale, ni un document réellement traduit. Aucun paiement, aucune modification de production.

## 20. Spécimen téléchargeable FR — 04/12/2026
- Session de 2 h : les sept workflows du SHA `e0f1f548` ont réussi, y compris [recette navigateur](https://github.com/BACOUL/ai-declared/actions/runs/47242216796) et [PDF de démonstration](https://github.com/BACOUL/ai-declared/actions/runs/47242216813).
- Cause de l'écart de pagination : les trois fichiers statiques de la page produit étaient encore issus du modèle 0.6. Sur cette branche, déclaration, annexe et miniature sont désormais générées à partir du cas fictif 0.8, sans changer le dossier ni le moteur : 2 pages de déclaration et 4 d'annexe, soit 6 au lieu de 7 au total. Noms et URL des téléchargements inchangés. Tous les documents sont en français.
- Vérification locale : rendu Chromium de six pages inspecté, `pdfinfo` et `pdftotext` valident la pagination, les pieds de page, le marquage d'exemple et la séparation de l'identité fictive. Le QR reste volontairement inactif sur les spécimens téléchargeables (pas de vérification commerciale). L'intégrité, la version et le nombre réel de pages des fichiers proposés au téléchargement sont désormais contrôlés dans la CI.
- Ensuite : préparer la localisation de la déclaration et de l'annexe à partir du même cas et du même moteur, sans traduire les données saisies ni présenter les textes comme juridiquement validés. Aucune mise en production ni activation de paiement.

## 21. Préparation des PDF multilingues — 04/12/2026
- Session de 4 h : les sept workflows du SHA `68dc929e` ont réussi, dont [spécimens](https://github.com/BACOUL/ai-declared/actions/runs/47256975572), [PDF de démonstration](https://github.com/BACOUL/ai-declared/actions/runs/47256975513) et [navigateur](https://github.com/BACOUL/ai-declared/actions/runs/47256975580).
- Modèle de présentation partagé, indépendant des décisions du moteur : rôles, libellés de réponses, raisons, actions, états des mesures et conseils documentaires peuvent être sélectionnés en FR/EN/DE. Les pièces et descriptions saisies ne sont pas traduites. Les sources conservent leur langue réelle (FAQ EN et code de bonnes pratiques FR) ; il faudra l'afficher dans les modèles traduits. Aucun nouveau calcul, date, tarif, consentement, QR actif ou mode de délivrance.
- Le rendu FR utilise ce modèle, sans changement visible : comparaison avec le commit précédent, HTML de la déclaration et de l'annexe strictement identiques sur 16 variantes (quatre dates, avec/sans mesures et identifiant). 93 tests de document, réglementation, identité, vérification et émission simulée réussis, et les trois spécimens FR contrôlés à nouveau. Deux nouveaux tests vérifient la couverture des libellés et la cohérence des décisions/dates/confidentialité quelle que soit la langue.
- La localisation des textes fixes du dossier et de l'annexe, les rendus et la recette de pagination EN/DE, puis leur activation conjointe dans l'aperçu restent à faire. Ne pas présenter ces documents comme disponibles ni comme validés juridiquement. Les fichiers téléchargeables FR restent inchangés. Aucun paiement ni déploiement.

## 22. Registre exportable — 07/12/2026
- Périmètre du lancement confirmé : diagnostic gratuit, Essential (89 EUR HT en achat unique) et Professional (19,90 EUR HT/mois de travail, à valider). Aucun changement du périmètre ni promesse que l'abonnement est disponible. Les deux offres restent à préparer ; l'export du registre est un jalon commun indépendant de la traduction du gabarit PDF fixe et de l'ouverture du paiement.
- Depuis l'aperçu fictif, télécharger un CSV UTF-8 privé et modifiable depuis l'interface FR/EN/DE. Il reprend la référence, la date et la version du référentiel du dossier, les mesures et leurs états déclarés, les échéances et une source. Il ne contient pas l'identité du déclarant ni l'identifiant de l'entreprise. Marquage « exemple non valable », cellules susceptibles de devenir des formules neutralisées, aucune transmission au serveur. Les PDF téléchargés et le comportement de paiement ne changent pas.
- 95 tests ciblés réussis, spécimens vérifiés par Poppler ; contrôles navigateur du téléchargement, du lien avec le dossier et de l'absence de données d'identification. Prochaines portes : mentions et HTML de transparence exportables, puis registre privé et versionnement Professional. Traduction et pagination des PDF EN/DE, délivrance sécurisée et validations commerciales/juridiques restent à réaliser. Paiement en dernier, aucune mise en production.
- Contrôle suite au [signal CI](https://github.com/BACOUL/ai-declared/actions/runs/47797169440) : les spécimens passaient déjà et l'audit production était à zéro ; un avis faible concernait seulement la dépendance de développement transitive minimatch. Le verrou passe de 11.0.9 à 11.0.10, [version corrigée](https://github.com/advisories/GHSA-3924-r96c-gp9w), sans autre modification du catalogue ni des dépendances de production. Relancer la CI et conserver le contrôle bloquant.

## 23. Mentions et page de transparence exportables — 07/12/2026
- Étape 03 : depuis le même dossier fictif que les PDF et le CSV, téléchargement local d'un fichier HTML en FR/EN/DE. Il affiche la référence et la date du dossier, et uniquement les exemples de mentions associés aux cas applicables d'interaction, d'hypertrucage ou de texte d'intérêt public. Aucun questionnaire, nom, justificatif ni champ libre ne passe dans le HTML. Aucun script, dépôt distant ni publication. Le fichier porte « ne pas publier » et un noindex.
- Revoir le contenu avant vente. Selon [l'article 50, notamment § 5](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng/pdf#page=83), adapter les mentions au point de première interaction/exposition lorsque requis ; une page volontaire ne les remplace pas et ne réalise pas le marquage technique. Le fichier ne prétend ni constater l'exactitude des faits ni démontrer la conformité.
- Contrôles locaux : 97 tests ciblés, compilation, spécimens vérifiés ; téléchargement et lecture sur mobile simulé en FR/EN/DE et absence d'identification privée. Le site et les ventes restent fermés hors prévisualisation ; aucun tarif changé. À poursuivre : livraison sécurisée avec dossier immuable et registre Professional privé/versionné, puis page hébergée volontaire ; textes fixes et pagination PDF EN/DE à terminer avant validation des offres.

## 24. Dossier fictif délivré d’un seul bloc — 07/12/2026
- [CI du lot HTML précédent](https://github.com/BACOUL/ai-declared/actions/runs/47798730467) : sept workflows réussis. L’aperçu protégé Vercel sur `b9d96179` est prêt et contient les exports de prévisualisation. Aucun endpoint commercial.
- Orchestrateur de test : déclaration et annexe PDF, registre CSV et page de transparence HTML utilisent le même instantané de dossier, la même référence fictive et la même date. Les fichiers ne sont jamais stockés dans le registre, et le fichier HTML n’embarque pas l’annexe, les justificatifs ni le jeton privé. Aucune restitution partielle si le rendu ou le registre échoue. UI locale et worker de test raccordés ; le lot délivré reste français, sans changement de la prévisualisation multilingue.
- Les tests couvrent la modification des données pendant le rendu, la cohérence du paquet et l’absence de fichiers dans le registre. La recette HTTP locale vérifie aussi le verrouillage hors développement ; le worker PostgreSQL est couvert par le workflow. Ce lot ne vaut ni délivrance hébergée commerciale ni conservation d’un dossier client au sens de l’étape 08. Prochaines portes : PDF EN/DE et stockage privé versionné ; prix inchangés, paiement en dernier.

## 25. Comparatif des formules — 07/12/2026
- [Sept workflows du dossier fictif](https://github.com/BACOUL/ai-declared/actions/runs/47799616911) réussis. L'édition fixe PDF EN/DE reste un chantier distinct ; le comparatif de l'étape 04 ne dépend pas de la langue ou du mécanisme de délivrance et ne les déverrouille pas.
- La page Tarifs et le résultat éligible séparent désormais diagnostic gratuit, Essential (89 EUR HT en achat unique) et Professional (19,90 EUR HT/mois proposé, à valider). Essential prévoit le dossier et les fichiers à intégrer soi-même ; Professional le suivi privé, l'historique et la publication volontaire hébergée. Même catalogue d'affichage, aucun changement fiscal, aucun bouton d'abonnement ou d'achat. Le seul bouton existant prépare un dossier fictif.
- Les cas bloqués ne voient pas d'offre. Recette locale : page Tarifs aux quatre largeurs, ouverture/fermeture du comparatif dans les trois interfaces, distinction prix/rythme, absence de paiement ou d'abonnement. Prochaines portes : textes PDF EN/DE, registre privé/versionné Professional et délivrance sécurisée avant vente. Aucun déploiement dans ce lot.

## 26. Rendu documentaire FR/EN/DE — 07/12/2026
- [Les sept workflows du comparatif](https://github.com/BACOUL/ai-declared/actions/runs/47804445921) sont réussis. Aucun changement de tarif ni de disponibilité.
- La déclaration et son annexe de démonstration ont désormais des gabarits EN/DE, en plus du FR. Les titres, avertissements, textes fixes, légendes, mentions et pieds sont traduits ; les champs libres du déclarant et la date de référence ISO sont préservés. La langue n'a aucun effet sur le diagnostic. Les sources disponibles seulement en FR ou en EN sont signalées ; les fichiers et leurs métadonnées restent des exemples non délivrés, sans signature.
- Chromium et Poppler : 12 PDF fictifs A4 (3 langues × 2 dates × 2 fichiers), 2 pages de déclaration et 4 d'annexe pour chaque dossier de référence ; titres, avis, pieds et séparation des données vérifiés. Comparaison HTML avec le commit parent sur 16 variantes : FR identique à l'octet près. Commande reproductible : `AD_BROWSER_MODULE=/chemin/playwright CHROME_BIN=/chemin/chrome node scripts/check-localized-pdfs.mjs`.
- Ces gabarits ne sont pas encore raccordés aux boutons ni au service de délivrance. Prochaine reprise : intégrer le choix FR/EN/DE dans la préparation du dossier, conserver ce choix jusqu'aux livrables et tester le parcours navigateur. Vérifier les cas longs et effectuer la revue linguistique/juridique indépendante avant vente. Aucun paiement, aucune publication ni mise en production.

## 27. Choix de la langue des quatre livrables — 07/12/2026
- [Les sept workflows du rendu documentaire](https://github.com/BACOUL/ai-declared/actions/runs/47815387331) sont réussis. Depuis la préparation fictive, choisir FR, EN ou DE indépendamment de la langue de l’interface. La déclaration, l’annexe, le registre CSV et la page HTML utilisent la langue et la référence du même aperçu ; changer la langue des fichiers invalide le rendu, pas les champs ni leur confirmation. Changer la langue de l’interface ne change pas les documents déjà préparés.
- Même langue transmise et validée pour le dossier de test local ; le FR reste le défaut des appels historiques. La langue n’ajoute aucun champ au registre de vérification. Ni nouveau droit d’accès, ni paiement, ni publication. Les spécimens statiques restent français et l’enregistrement de l’aperçu en PDF passe toujours par l’impression de l’appareil.
- Recette : 144 tests ciblés, compilation, Chromium à quatre largeurs et parcours trois langues document/interface (dont choix distincts), contrôles des références/exports, préservation des saisies, aucun POST pour l’aperçu. HTTP local : deux dossiers fictifs FR/DE retournés avec PDF, annexe, CSV et HTML ; texte et empreinte de la déclaration allemande vérifiés, langue invalide refusée et génération toujours fermée hors développement.
- Suite : vérifier cette version uniquement en aperçu protégé puis poursuivre le stockage isolé et le registre privé Professional. Les cas documentaires longs, la revue indépendante et la délivrance commerciale restent à valider avant vente.


## 28. Premier socle du registre Professional — 07/12/2026
- [Sept workflows du parcours multilingue](https://github.com/BACOUL/ai-declared/actions/runs/47825091674) réussis. L’aperçu Vercel sur `2db7147` est prêt et exige une connexion ; aucune promotion.
- Étape 05 : [migration privée](../db/professional/README.md) séparée de la démo : organisations, membres, systèmes et métadonnées de versions, sans champs du questionnaire ni documents. Lecture réservée aux membres et isolation imposée par PostgreSQL ; aucun droit d’écriture applicatif et aucune fonction privilégiée. Aucun abonnement ou changement de prix.
- Migration et recette A/B, compte tiers, retrait du membre, droits anonymes/écriture et référence inter-organisation exécutés sur PGlite (PostgreSQL 19) jetable. Le workflow du registre lance aussi cette recette dans une base de test séparée, sur PostgreSQL 17 ; vérifier son résultat au SHA du lot.
- Pas de provisionnement : budget/région, vraie intégration Auth, test des permissions et de la sauvegarde/restauration sur un projet dédié restent ouverts. Le prochain lot local peut définir l’écriture atomique des versions avec contrôles d’appartenance et conservation des versions précédentes ; ne pas raccorder de données réelles tant que l’infrastructure n’est pas approuvée.


## 29. Ajout de versions privées en base jetable — 15/12/2026
- Sept workflows réussis sur le parent `9717082`, dont le [registre PostgreSQL](https://github.com/BACOUL/ai-declared/actions/runs/47836657922).
- Étape 05 : [migration 002 et recette](../db/professional/README.md). Numéro attendu, conflit de version, historique conservé et accès limité au système actif du membre. Métadonnées uniquement. Aucun accès client supplémentaire.
- PGlite 0.6.3 / PostgreSQL 19 jetable : lecture avant et après migration, ajout FR/EN/DE, refus client, autre organisation à identifiant de système identique, version périmée, langue invalide, archivage et retrait réussis. CI PostgreSQL 17 à contrôler sur le SHA du lot.
- Suite : éprouver les accès concurrents et le retrait simultané sur PostgreSQL jetable. Aucune intégration Auth réelle, publication, facturation ou migration hébergée.

## 30. Accès simultanés au registre privé — 15/12/2026
- Sept workflows réussis sur le parent `c1f679e`, dont le [registre](https://github.com/BACOUL/ai-declared/actions/runs/49571206361).
- Étape 05. La [migration 003](../db/professional/003_lock_version_scope.sql) verrouille les deux lignes contrôlées à l'insertion. Les droits de verrouillage du rôle technique restent soumis aux politiques de ligne.
- PostgreSQL 17.12 local jetable, données fictives. Recettes de lecture et ajout FR/EN/DE réussies avant et après migration. Trois blocages observés entre sessions, puis un conflit de version et deux refus après archivage ou retrait. Une seule version intacte. Deux modifications directes refusées. Tests intégrés au workflow du registre, résultat à vérifier sur ce commit.
- Suite : sauvegarder puis restaurer les versions fictives dans une seconde base jetable, vérifier l'historique et l'isolation. Auth réelle, hébergement et activation commerciale restent hors périmètre.

## 31. Restauration du registre privé — 15/12/2026

Les sept contrôles du parent b99f4dc ont réussi. Ajout au workflow PostgreSQL 17
d'une sauvegarde et d'une restauration entre bases jetables du même serveur, avec
comparaison des trois versions FR/EN/DE, isolation A/B et reprise des écritures.
Vérifier la CI du lot. Reste à tester la recréation des rôles sur un serveur vierge.
Aucune base réelle raccordée.

## 32. Priorité utilisateur — site IA-first et visibilité internationale — 15/12/2026

Décision transversale pour les étapes 04, 05, 10 et 11. Le parcours gratuit doit
partir du problème du visiteur. Cette amélioration indépendante du stockage privé
ne débloque ni la commercialisation ni l'indexation.

- Premier lot : aide facultative en FR/EN/DE sur le diagnostic. Détection locale par
  mots-clés, pistes cumulables et question de repli. Aucun modèle génératif branché.
  Aucune saisie libre dans les réponses, les documents, les URL ou les journaux.
  Titres et descriptions distincts pour le diagnostic et la FAQ FR. Liens vers
  la méthode et le diagnostic. Prévisualisations maintenues en noindex.
- Suite IA-first : construire un corpus fictif trilingue avec ambiguïtés et négations,
  évaluer l'extraction d'usages et les erreurs avant tout modèle. Montrer les hypothèses,
  permettre de corriger chaque proposition et conserver le parcours manuel.
  Les règles versionnées restent seules responsables de l'orientation. Relier chaque
  explication à sa source datée. En cas de doute, demander une clarification ou une
  revue humaine. Aucun transfert externe de texte client ni service payant autorisé.
- Recherche classique et réponses IA : produire des pages originales par usage avec
  réponse courte, exemple, périmètre, sources primaires, auteur et date de revue.
  Vérifier HTML lisible sans script, titres, maillage, données structurées fidèles,
  URL canonique et hreflang réciproques uniquement pour les traductions publiables.
  Au lancement autorisé, sitemap limité aux pages publiques et contrôles des robots.
  Ne jamais indexer les dossiers privés, résultats, comptes et liens de récupération.
  [Guide Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- Qualité attendue : tester clavier et lecteur d'écran, WCAG 2.2 AA, affichage de
  360 à 1440 px. Cibles au 75e percentile par appareil : LCP ≤ 2,5 s, INP ≤ 200 ms,
  CLS ≤ 0,1. Après ouverture, mesurer par langue les impressions et clics hors marque,
  les citations observables sur un panel de questions, la complétion et les erreurs.
  Aucune promesse de classement. Comparer les résultats à une mesure initiale.
- Restauration du lot 31 réussie sur [PostgreSQL 17](https://github.com/BACOUL/ai-declared/actions/runs/49645488774).
  Vérifier les tests navigateur du présent lot (métadonnées, trois langues,
  absence de présélection et de POST, effacement). Prochain lot 05 : vérifier la
  restauration avec recréation des rôles dans une instance jetable vierge.

## 33. Restauration sur une instance vierge — 16/12/2026

Les sept contrôles de f772357 ont réussi, dont la [recette navigateur](https://github.com/BACOUL/ai-declared/actions/runs/49645780382).
Le workflow du registre recrée quatre rôles de test sur une seconde instance isolée,
compare leurs attributs et les trois versions FR/EN/DE, puis teste l'isolation et
la reprise de numérotation. Les deux restaurations vérifient aussi le cas sans sujet.
Syntaxe Bash et structure YAML contrôlées localement. Vérifier la recette Docker
sur le SHA du lot. Les tests ne couvrent pas les comptes réels ni les fichiers privés.
Suite locale sans infrastructure : constituer le corpus trilingue de la section 32
et mesurer les erreurs de l'aide par mots-clés sur négations et formulations ambiguës.
L'étape 05 reste ouverte pour Auth, stockage et validation sur environnement approuvé.

## 34. Correction de la recette SQL de restauration — 16/12/2026

Six contrôles sur sept réussis sur 6c278c0. Le [journal du registre](https://github.com/BACOUL/ai-declared/actions/runs/49669792072)
montre un arrêt dès la première restauration, avant l'essai sur instance vierge.
Deux blocs DO avaient un délimiteur incomplet. Remplacement par des délimiteurs
nommés. La recette vérifie désormais les quatre tables sans identité et exige
exactement la bonne organisation pour chaque membre, même en cas de résultat vide.
Erreur reproduite sur le parent avec pglast. Les 13 instructions SQL et cinq blocs
PL/pgSQL corrigés passent l'analyse syntaxique locale. Contrôler les deux restaurations
et la concurrence sur PostgreSQL 17 en CI. Si réussite, poursuivre avec le corpus
fictif de préparation FR/EN/DE prévu en section 33.

## 35. Audit npm — 16/12/2026

La [recette PostgreSQL 17](https://github.com/BACOUL/ai-declared/actions/runs/49706349683)
du commit a6d7503 a validé les deux restaurations et les accès concurrents.
Six contrôles sur sept réussis. L'audit complet a signalé [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6)
sur semver en développement, sans alerte sur les dépendances de production.
Deux entrées du verrou npm corrigées, de 6.3.1 à 6.3.2 et de 7.7.4 à 7.8.6.
Versions directes et exigences de contrôle inchangées. Simulation npm ci réussie
et audit complet local à zéro alerte. Vérifier la CI du correctif avant de reprendre
le corpus FR/EN/DE prévu en section 33.

## 36. Aide au diagnostic et négations — 16/12/2026

Les sept contrôles du parent 37a68c7 ont réussi, y compris [l'audit](https://github.com/BACOUL/ai-declared/actions/runs/49706618785).
Le registre versionné et ses restaurations en base jetable sont déjà testés.
Suite indépendante des services réels conformément aux sections 32 et 33.

- 22 situations fictives déclinées dans les trois langues. Comparaison exacte des thèmes proposés avant la question générale de repli.
- Mesure locale sur le même corpus de développement avec Node. Avant correction, 10/22 FR, 10/22 EN, 11/22 DE. Après correction, 22/22 dans chaque langue. Ces exemples ont servi à ajuster les règles et ne mesurent pas la précision en conditions réelles.
- Les règles locales conservent les thèmes positifs avant une négation simple et reprennent après un contraste explicite. Limites connues pour les coordinations, la négation après le nom et les hypothèses. Aucune présélection ni modification de l'orientation réglementaire.
- Rejouer avec `node --test tests/preparation.test.mjs`. Vérifier le workflow navigateur qui couvre aussi les trois langues dans l'interface.
- Suite locale : permettre de retirer une suggestion erronée et de préciser un usage manquant, sans recopier la note dans le dossier. Évaluer séparément les formulations inédites et ambiguës.

## 37. Thèmes modifiables avant le diagnostic — 16/12/2026

Les sept contrôles du parent 5b7421a sont réussis, dont la [recette navigateur](https://github.com/BACOUL/ai-declared/actions/runs/49739567902).
Dans l'aide facultative, chaque visiteur peut retirer ou ajouter un des trois thèmes,
revenir aux suggestions et changer de langue sans perdre ses ajustements. Sans thème,
la question générale reste affichée. Modifier ou effacer la note réinitialise les choix.
Ces données restent locales, hors questionnaire, moteur réglementaire et documents.

Tests locaux Node réussis sur les 66 exemples de développement. Sur le jeu distinct
`node tests/evaluate-preparation.mjs`, 9 correspondances exactes sur 18, soit 3/6 par
langue. Les erreurs concernent les exclusions après le nom, les CV et les assistants
humains. Six situations traduites ne permettent pas d'estimer la précision réelle.
La correction manuelle est donc utile même si les tests de développement passent.
Contrôler la CI sur ce commit pour le clavier, les langues, le retour aux suggestions,
l'effacement et l'absence de présélection ou d'envoi POST.

Suite locale : traiter les trois familles d'erreurs, convertir les cas utilisés pour
les corrections en tests de régression et mesurer sur un nouveau jeu distinct.

## 38. Suggestions locales et évaluation distincte — 16/12/2026

Sept contrôles réussis sur le parent 6e1ef5a, dont la [recette navigateur](https://github.com/BACOUL/ai-declared/actions/runs/49781481186).
Les règles de préparation reconnaissent les CV et plusieurs mentions explicites
d'assistants humains ou d'usages exclus. Un autre usage positif reste possible.
Aucun changement des réponses, du moteur juridique ou des données conservées.

- `node --test tests/preparation.test.mjs` réussit sur 102 cas locaux, dont les
  18 formulations de l'évaluation précédente, désormais intégrées aux régressions.
- `node tests/evaluate-preparation.mjs` compare les thèmes exacts de huit nouvelles
  situations fictives traduites. Sur ces mêmes 24 formulations, le parent obtient
  6/24 et ce lot 18/24 (6/8 par langue). Cet échantillon ciblé ne mesure pas
  la performance en clientèle. Les six erreurs portent sur un assistant décrit
  indirectement comme une personne et un chatbot dont l'usage a cessé.
- Vérifier la CI du lot. Suite locale proposée pour traiter ces ambiguïtés sans
  multiplier les exceptions lexicales : permettre de distinguer usage actuel,
  usage abandonné et intervention humaine avant de suggérer les thèmes.
  Garder les corrections manuelles et la séparation stricte du questionnaire.

## 39. Clarification facultative dans la préparation — 16/12/2026

Sept contrôles réussis sur le parent 5a2b011, dont la [recette navigateur](https://github.com/BACOUL/ai-declared/actions/runs/49827069212).
Lorsqu'un assistant est repéré, le visiteur peut préciser s'il s'agit d'une personne
sans IA, d'un outil en service ou d'un outil abandonné. Le choix reste facultatif
et local. Il ajuste seulement la suggestion conversationnelle. Les corrections
manuelles sur les autres thèmes sont conservées. Modifier ou effacer la note
réinitialise la précision. Aucune réponse au questionnaire n'est modifiée.

Les 102 tests locaux passent. La détection sans précision reste à 18/24 sur le jeu
distinct. Six scénarios de clarification assistée sont ajoutés au test navigateur,
avec contrôle des usages multiples, des changements de langue, de la remise à zéro
et de l'absence de POST. Vérifier la CI du lot. Les choix du visiteur ne sont pas
comptabilisés comme des prédictions automatiques.

Suite étape 05 : utiliser les versions déjà enregistrées en base jetable pour tester
une première lecture d'historique par compte fictif, limitée aux organisations
du membre, avec tri, pagination et retrait d'accès. Préparer l'espace client
sans secrets ni raccordement à un fournisseur d'identité réel.

## 40. Historique privé par compte fictif — 17/12/2026

Les sept workflows de la PR #1 sur `c8984a0` ont réussi, dont le registre
49878190157 et le navigateur 49878190112. L'écriture versionnée est déjà couverte.

La migration 004 ajoute la lecture décroissante par organisation et système sous
les droits du membre. Le test après restauration vérifie FR/EN/DE, l'isolement
des comptes, l'absence d'identité, les bornes, la fin de liste, un ajout entre
deux pages et le retrait d'accès avec un curseur déjà obtenu.

Validation locale réussie sur PGlite 0.6.3 avec les migrations 001 à 004, les
contrôles de lecture, les données fictives et le test de restauration avant et
après le nouveau scénario. La restauration physique PostgreSQL reste vérifiée
en CI. Aucun compte réel, déploiement, service externe ou paiement activé.

Suite de l'étape 05 — préparer la sélection des systèmes accessibles au compte
fictif, y compris deux organisations pour un même membre. Vérifier la remise à
zéro du curseur au changement de système et le cas d'un compte sans adhésion.

## 41. Sélection des systèmes du compte fictif — 17/12/2026

Les sept workflows de la PR #1 sur `dee4898` ont réussi, dont [le registre](https://github.com/BACOUL/ai-declared/actions/runs/49927278679).
L'adaptateur de test liste les systèmes visibles sous RLS et utilise la lecture
de la migration 004. Les archives restent consultables et signalées comme telles.
Le curseur privé dépend du couple organisation et système.

Test local réussi sur PGlite 0.6.3 avec les migrations 001 à 004 et les données
fictives. Le scénario couvre un compte sans adhésion, deux organisations avec un
identifiant de système commun, le changement de système, FR/EN/DE, la fin de
liste et le retrait d'accès. Le test SQL d'historique repasse après annulation.
La CI exécute ce scénario sur PostgreSQL restauré. Aucune connexion réelle.

Suite de l'étape 05 — préparer la prévisualisation du sélecteur en FR/EN/DE
avec données fictives locales, états vide et archivé, et effacement des lignes
précédentes au changement de sélection. Conserver le registre privé hors des
routes publiques.

## 42. Aperçu des versions Professional — 17/12/2026

Les sept workflows de la PR #1 sur `f755b49` ont réussi, dont [le registre](https://github.com/BACOUL/ai-declared/actions/runs/49964481259).
L’écriture et la lecture versionnées sont déjà testées sur base jetable.

Sur `/fr/pricing`, le bloc sous le comparatif permet de changer la langue
de l’aperçu et de consulter trois systèmes fictifs dans deux organisations.
Ouvrir les versions précédentes du premier, sélectionner l’archive, puis
le système vide et revenir au premier. Seules les deux versions récentes
doivent réapparaître. Les dates sont affichées en UTC dans la langue choisie.
Les données sont intégrées au composant, sans accès au registre ni stockage.

La recette locale React 18 et jsdom a réussi dans les trois langues, ainsi que
le contrôle de syntaxe du script navigateur. La recette Chromium couvre aussi
les largeurs 360, 390, 768 et 1440 px dans la CI de la PR.

Suite de l’étape 05 — tester la correspondance entre les résultats du lecteur
sur base jetable et les champs affichables dans l’aperçu, notamment la date
de référence et la langue documentaire. Prévoir le cas sans système accessible.
Garder les identifiants internes et les accès à la base hors de la page.

## 43. Correspondance des versions et compte sans système — 17/12/2026

Les sept workflows de la PR #1 sur `d4b42f0` ont réussi, dont [le navigateur](https://github.com/BACOUL/ai-declared/actions/runs/49997689627).
La lecture de chaque page se limite au numéro, à la date de référence et à la
langue du document. Le test vérifie les objets complets sous un format de date
jour/mois/année et le fuseau UTC+14. Les identifiants restent côté lecteur.

Sur `/fr/pricing`, cocher la simulation sans système masque la sélection et
l’historique. Décocher revient à la première page. Aucun accès à la base depuis
l’aperçu. Après correction d’une fermeture JSX, compilation du composant,
tests React/jsdom FR/EN/DE, syntaxe du script navigateur et scénario PGlite
avec migrations 001 à 004 réussis localement. Les contrôles PostgreSQL et
Chromium sont intégrés à la CI.

Suite de l’étape 05 — tester la perte d’accès pendant la consultation et
l’effacement des versions déjà affichées, y compris si une réponse antérieure
arrive en retard. Rester en simulation locale sans identité réelle.
