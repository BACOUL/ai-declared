# Générateur documentaire de développement
- app/_lib/document-renderer.mjs : moteur déterministe, validation des champs, échappement, source officielle autorisée, logo PNG embarqué, statuts et preuves séparés.
- scripts/sample-document.mjs : cas fictif (fournisseur d'un chatbot génératif commercialisé avant le 02/08/2026), référence figée au 28/11/2026. Aucune donnée réelle.
- scripts/render-demo-pdf.mjs : génération locale via Chromium, sans dépendance de rendu externe, sans données en URL ni transfert PDFShift. Exécuter CHROME_BIN=/chemin/vers/chrome node scripts/render-demo-pdf.mjs depuis la racine.
- tests/document-renderer.test.mjs : tests structure, échappement, cas incomplets, logo et limites.
- CI : vérification PDF, pagination, extrait texte et images, artifact de démonstration. Aucun déploiement.
- La maquette ne doit jamais être utilisée comme justificatif. Toute identité doit être fictive. Identifiant AD-DEMO uniquement, pas de signature ni QR, pas de route de délivrance. Le renderer est un prototype FR ; le packaging Chromium sur hébergeur, le serveur POST protégé, la vérification d'intégrité et le moteur juridique final restent à valider.
- Pagination cible : 4 à 6 pages selon actions. Le PDF de référence doit être contrôlé visuellement ; les tests de nombre de pages détectent seulement les débordements importants.

## Correction du 28/11/2026 — référence publique
Le PDF public https://www.certif-scope.com/api/sample a été consulté (2 pages). Remplacer le rapport de cinq pages par une attestation déclarative de 2 pages : page 1 logo, zone QR inactive, titre centré, résultat principal (rôle déclaré), bandeau métadonnées, sections 1–5, trois encadrés et bandeau statut ; page 2 méthode, matrice et références, vérification, données techniques inactives, limites, synthèse. Filigrane exemple non valable. Les actions, mentions et réponses détaillées sont dans une annexe indépendante. Aucun QR/signature fictifs, aucune validité juridique artificielle. V0.2 à rendre et inspecter ; 2 pages visées, pas de troncature autorisée. Ancienne V0.1 (5 pages) : CI verte, non retenue comme document principal.
