# Questionnaire conditionnel V0.1
28/11/2026 — prototype de collecte uniquement. Référentiel et moteur juridique non validés.
## Parcours
Une question par écran, pas de formulaire interminable. Aucune identité ni carte avant le diagnostic. Un seul système et contexte par parcours ; les usages multiples nécessitent un autre dossier ou une analyse spécialisée.
Les 18 questions possibles sont réparties entre périmètre, rôle, situations sensibles, usages, transparence, documentation. Le chemin interne simple compte 10 réponses ; les branches génératives, publication et exceptions n'apparaissent que si pertinentes. Durée réelle à mesurer.
Les réponses « inconnues » sont distinctes des réponses négatives. Retour arrière supprime les réponses ultérieures, évitant les données obsolètes. Les alertes de champ, rôle, pratiques sensibles, haut risque, biométrie et exceptions orientent gratuitement vers une analyse. Les questions de tri sont non exhaustives et ne démontrent pas la licéité.
## Schéma
Record questionId → valeur autorisée, version ad-intake-0.1. Contrôles de valeurs et progression dans intake.mjs. Les réponses restent en mémoire React, sans URL, localStorage, requête métier ni envoi externe. Aucun paiement autorisé. Le futur serveur devra valider son propre schéma et ne jamais faire confiance au résultat client.
## Étape suivante
Établir le moteur article par article à partir du texte applicable vérifié : statut par obligation, raison, hypothèses, exception, source et date ; séparer mise en œuvre déclarée. Ajouter ensuite les champs payants (organisation, système/version, preuves et confirmation), uniquement pour un périmètre validé. Les cas de revue ne doivent pas être convertis en autorisation d'achat.
## Tests
20 assertions de logique de parcours exécutées sur les mêmes fonctions que celles exportées dans intake.mjs ; fichier node:test enregistré pour répétition. Ce ne sont pas les 24 cas de recette juridique, ni des tests navigateur, TypeScript ou build. Aucun lancement.

## V0.2 — 28/11/2026
20 questions possibles ; chemin simple toujours 10. Ajout du type de sortie synthétique et de l'antériorité des contenus publiés. Le délai transitoire vise la mise sur le marché, pas toute mise en service. Les 20 tests historiques sont à réexécuter en CI après adaptation aux nouvelles branches.

## Internationalisation — lot 02C du 01/12/2026
Les 20 questions existantes (labels, aides, sections, options) sont disponibles comme données de traduction de travail FR/EN/DE dans app/_lib/intake-locales.mjs. Les valeurs et conditions d'affichage restent exclusivement dans intake.mjs. Les fonctions localizedNextQuestion, localizedVisibleQuestions et localizedQuestions n'altèrent jamais les réponses. Tests de couverture et équivalence réglementaire sur trois locales ; validation linguistique/juridique indépendante et raccordement UI/PDF à venir. Pas de nouvelle logique d'éligibilité ni changement de questionnaire FR.
