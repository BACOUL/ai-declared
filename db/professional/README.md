# Registre Professional — lecture et ajout de versions en test

Base dédiée à terme. Ne pas appliquer ces fichiers dans la base de démo, de paiement,
de Certif-Scope ou dans une base de production. Aucune donnée réelle dans les fixtures.

La migration crée un schéma indépendant : organisations, liens avec les comptes Auth,
systèmes et métadonnées des versions d'évaluation. Les références composites interdisent
de rattacher une version de dossier au système d'une autre organisation. Les métadonnées
ne contiennent ni réponses, ni pièces, ni identité du déclarant, ni document ou tarif.
L'appartenance est relue en base à la demande ; un retrait prend effet sur la prochaine
lecture. Aucune fonction privilégiée ni rôle d'administrateur applicatif ajouté.

Les membres authentifiés peuvent uniquement consulter leur périmètre. Aucun accès
anonyme, ni droit universel du rôle générique `service_role` sur ce schéma ; les droits
de superutilisateur et de gestion du fournisseur restent à auditer sur l'environnement
réel. La configuration de l'API ne fait pas partie du lot : ne pas exposer ce schéma.
Il n'existe pas encore d'écriture applicative, d'identification réelle, de stockage de
fichiers, de droits d'abonnement ni d'espace Professional utilisable.

## Reproduire sur PostgreSQL jetable

Sur une instance **locale jetable**, en administrateur, créer une base vide séparée puis
exécuter depuis la racine du dépôt :

```sh
createdb ad_professional_test
psql --dbname=ad_professional_test -v ON_ERROR_STOP=1 \
  -f db/professional/test_bootstrap.sql \
  -f db/professional/001_private_read_model.sql \
  -f db/professional/test_private_read_model.sql \
  -f db/professional/002_append_version.sql \
  -f db/professional/test_append_version.sql
```

Le bootstrap simule les rôles et le sujet de la requête ; il ne valide pas de jeton et
ne doit jamais être installé dans Supabase. Vérifications : utilisateurs A/B, compte
sans organisation, sujet absent, droits anonymes et d'écriture, référence croisée,
retrait d'une appartenance. Le test ne remplace ni la recette avec les vrais jetons
Auth, ni les vérifications de l'API, des sauvegardes et du stockage avant ouverture.

Références : [RLS Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security),
[Politiques PostgreSQL](https://www.postgresql.org/docs/17/ddl-rowsecurity.html).

## Ajout de versions en base jetable

La migration 002 réserve la fonction `append_version` au rôle technique sans connexion
`ad_version_writer`. Il hérite des lectures de membre et reste soumis aux politiques
de ligne. Seule la recette simule le sujet. Aucun client ne doit pouvoir choisir le
sujet ni prendre ce rôle. La fonction s'exécute avec les droits de l'appelant.
Le rôle technique dispose donc aussi de l'insertion directe sur les colonnes utiles.
La numérotation séquentielle est garantie par la fonction pour les appels qui passent
par elle. Ne pas exposer ce rôle ni cette fonction à une API.

Fournir l'organisation, le système, le dernier numéro lu (0 au départ), les versions
des règles et du questionnaire, la langue et la date. La fonction renvoie le numéro
créé. Un conflit (40001) impose de relire l'historique avant de décider de réessayer.
Le contrôle d'accès dépend de la visibilité transactionnelle. Il reste à tester les
courses entre deux sessions, notamment retrait ou archivage pendant une écriture.
