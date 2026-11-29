# Délivrance de test portable — 29 novembre 2026
Le module interne `app/_lib/demo-issuance.mjs` orchestre la génération fictive. Il valide les réponses et l'identité avant le QR, génère la déclaration et l'annexe via un adaptateur, contrôle pagination, format et taille, puis enregistre uniquement la métadonnée de démonstration avant restitution des fichiers. Les PDF restent marqués EXEMPLE NON VALABLE.
La route localhost existante utilise ce moteur. Aucun nouvel endpoint public, service distant ou paiement. Les adaptateurs QR, rendu et registre ne constituent pas encore une infrastructure hébergée. Les tests injectent des adaptateurs simulés ; la recette historique Chromium reste obligatoire.
## Conditions avant ouverture d'un environnement hébergé
- Origine HTTPS fixe configurée côté serveur (pas déduite des en-têtes client), accès restreint, données synthétiques, consentement distinct à la visibilité du registre.
- Rendu isolé sans accès réseau aux données saisies ; délais, limites et contrôle réel de pagination, QR et empreintes.
- Registre de démonstration séparé du registre commercial (ce dernier refuse les références AD-DEMO), jetons hachés, expiration, purge et limitation de débit durable.
- Aucune conservation des PDF privés dans le registre de démonstration ; aucune exposition du déclarant, des réponses, des preuves ou des secrets.
- Recette HTTPS depuis un autre appareil, cas d'erreur, absence de données réelles et verrouillage production. Ne pas activer Stripe.
