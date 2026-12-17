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

## Écritures simultanées en base jetable

Après la recette précédente, sur cette même instance locale jetable uniquement,
exécuter les commandes suivantes. Le test ajoute des lignes fictives validées par
COMMIT. Détruire l'instance après la recette.

```sh
export PGHOST=127.0.0.1 PGDATABASE=ad_professional_test
psql -v ON_ERROR_STOP=1 -f db/professional/003_lock_version_scope.sql \
  -f db/professional/test_private_read_model.sql -f db/professional/test_append_version.sql
work=$(mktemp -d)
npm install --prefix "$work" --ignore-scripts --no-fund --no-audit pg@8.23.1
cp db/professional/test_concurrency.mjs "$work/"
node "$work/test_concurrency.mjs"
```

La politique d'insertion verrouille en mode partagé l'appartenance puis le système actif
jusqu'à la fin de la transaction. En lecture validée (READ COMMITTED), une suppression
ou un archivage déjà engagé fait attendre l'ajout. Si le changement est validé, l'ajout
échoue (42501). Si l'ajout a pris les verrous en premier, il peut terminer avant le retrait.
Les droits UPDATE limités à deux colonnes permettent FOR SHARE. Les politiques de ligne
interdisent toute nouvelle valeur par WITH CHECK (false). Réexaminer ces politiques
avant d'ajouter un rôle d'édition. Aucun droit nouveau pour le client.

Deux sessions exécutent les opérations. Une troisième vérifie le blocage effectif
avec pg_blocking_pids avant chaque validation. La recette couvre également le conflit
40001 sur deux ajouts et contrôle le contenu final de l'historique.

## Restauration en CI

Le workflow du registre clone la base de recette vide après la migration 003 et
y inscrit trois versions fictives de deux organisations. Les utilitaires du conteneur
PostgreSQL 17 transmettent l'archive en mémoire vers une base vide du même serveur.
Le contrôle compare chaque champ des versions dans l'ordre des clés, puis vérifie
les lectures séparées, les restrictions du compte client et la reprise de numérotation.
L'ajout de contrôle est annulé. Les rôles existent déjà sur cette première cible.

Le second essai utilise une instance PostgreSQL 17 vierge de la même image,
sans réseau externe et avec un répertoire de données en mémoire. Le script
`test_fresh_restore.sh` recrée uniquement les quatre rôles fictifs attendus,
compare leurs attributs et droits hérités à la source, puis restaure l'archive
avec ses permissions. Les deux essais vérifient aussi les restrictions du schéma,
les politiques de ligne forcées et l'absence de lecture sans identité. Le conteneur
est supprimé à la sortie. Ces tests excluent les identités réelles, les secrets,
les fichiers clients et les paramètres d'un hébergeur.

### Historique privé sur base jetable

Après 003, appliquer `004_version_history.sql` avant de créer la sauvegarde.
Sous le rôle `authenticated`, appeler `ad_professional.version_history(org, system_id, avant, taille)`.
La première page utilise un curseur NULL. Pour continuer, transmettre le dernier
numéro reçu avec la même organisation et le même système. Le curseur est exclusif.
La taille vaut 20 par défaut et doit être comprise entre 1 et 50. Une taille
invalide ou un curseur non positif produit SQLSTATE 22023. Une page vide termine
la lecture sans distinguer une cible absente d'une cible inaccessible.

La fonction utilise les droits et les politiques de ligne de l'appelant. La limite
borne cette fonction uniquement, le rôle conserve sa lecture directe sous RLS.
Aucune exposition à la Data API. Après restauration dans `ad_restore_test`,
exécuter `test_version_history.sql` avec arrêt sur erreur. L'ajout intermédiaire
et le retrait d'adhésion sont annulés à la fin du test.

### Sélecteur de systèmes du compte fictif

Créer un lecteur `accountHistory(client)` par transaction de test sous le rôle
`authenticated`. Ne jamais le partager entre sessions. Appeler `systems()` pour
obtenir les systèmes visibles, archives comprises, puis `page(cible)` pour ouvrir
l'historique et `page(cible, true)` pour continuer. Attendre la fin de chaque
appel. Une autre organisation ou un autre système ramène à la première page.
Après épuisement, rouvrir explicitement l'historique pour voir les ajouts.

Le lecteur ne définit aucune identité. Seul le banc de test simule la session.
La CI exécute `test_account_pg.mjs` sur la copie locale restaurée avant les
essais de concurrence. Les changements d'adhésion et les archives fictives
restent dans une transaction annulée.

### Champs affichables d’une version

Le lecteur de test renvoie désormais uniquement `number` (numéro de version),
`date` (date de référence au format AAAA-MM-JJ) et `language` (FR, EN ou DE).
La date civile est formatée dans PostgreSQL avant tout passage au pilote.
La sélection des systèmes conserve les identifiants côté lecteur uniquement.
Si `systems()` est vide, ne pas demander de page. Distinguer ce cas d’un système
accessible dont l’historique est vide. L’aperçu des tarifs reste autonome.
