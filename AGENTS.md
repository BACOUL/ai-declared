<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AI-Declared — règles de reprise du projet
- Lire en premier `docs/PLAN_DIRECTEUR.md` : source unique de vérité, étape active, critères d'acceptation et journal. Le plan V1 est archivé et non normatif.
- Contrôler le HEAD de la PR #1, branche `refonte/base-certif-scope-20261128`, et les workflows du SHA exact. Ne pas modifier main, les autres dépôts, ou créer de chantier parallèle sans accord.
- Un lot cohérent par commit : code, tests, documentation et mise à jour du plan. En cas d'échec, documenter/corriger avant de déclarer validé. Pas de force-push ni de régression tolérée silencieusement.
- Conserver les acquis, tarifs décidés et contraintes de sécurité ; signaler les arbitrages. Données fictives en prévisualisation, secrets hors dépôt, validation juridique indépendante avant vente.
- Stripe en dernier. Aucun service payant, changement de production ou migration réelle sans approbation explicite.

- Multilingue dès la conception : FR/EN/DE, moteur et catalogue uniques, dictionnaires et tests à chaque lot, pas de traduction juridique non relue ni de régression des routes existantes. Voir section 11 du plan directeur.
