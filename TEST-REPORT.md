# Publication audio vérifiée — 18 décembre 2026

Publication effectuée via Chrome connecté à GitHub. Déploiement réussi : https://github.com/s97faitdestest/chordlab/actions/runs/50281799444 (commit distant f10c4c4). Les 34 tests Node ont été relancés avec succès sur le PC. Sur le site HTTPS : lecture démarrée, passage de 4 à 2 temps pendant la lecture, puis boutons − vers 1 temps et + vers 2 temps, décompte adapté et arrêt vérifiés. Rendu contrôlé dans Chrome en émulation 390 × 844. Le réalisme perceptif du son et Safari sur iPhone réel restent à valider.

Les notes suivantes décrivent aussi la préparation initiale dans un environnement distinct, avant résolution du blocage de publication.

# Son acoustique et durée rapide — 18 décembre 2026

État : changements préparés localement, **non publiés** au moment de ce rapport. L’API GitHub a renvoyé 403 « Resource not accessible by integration » sur une création de blob ; aucune branche distante n’a été modifiée.

Le moteur à oscillateurs triangle/sinus est remplacé par une corde pincée à retard fractionnaire, amortissement et modes résonants de caisse. Les notes sont générées et mises en cache localement (16 notes au maximum). Aucun échantillon externe, abonnement ou téléchargement au lancement. Le timbre reste une synthèse : son réalisme perceptif n’est pas considéré comme validé par les tests numériques.

Commandes −/+ et raccourcis 1/2/4/8 temps dans Composer, la vue Jouer et les préécoutes (morceaux/générateur/guide). Une modification durant l’écoute reprend l’accord actuel avec la nouvelle durée, sans repartir au début. Le tempo des préécoutes peut être ajusté par pas de 10 BPM. Les durées de la mélodie de Beethoven restent fixes pour conserver sa synchronisation ; son tempo est réglable. Les préférences sont sauvegardées sur l’appareil.

Vérifications : **34/34 tests Node réussis**, incluant les 31 contrôles existants. Nouveaux contrôles : échantillons bornés et finis, décroissance naturelle et fréquence fondamentale sur trois registres à 44,1 et 48 kHz ; changement de durée pendant la lecture sans perdre l’index ni modifier les accords ; limites des boutons et protection de la mélodie.

Contrôle d’intégration DOM (jsdom, Web Audio simulé) : clics réels sur les boutons du DOM, génération des six sources audio d’Em, passage à un temps pendant la lecture, changement du tempo, mise à jour des temps affichés, barre de préécoute des morceaux et disparition après arrêt. Cette vérification ne constitue ni un test Safari ni une écoute humaine.

Limites de l’environnement actuel : navigateur distant incapable d’accéder au serveur local ; Chromium local incomplet ; téléchargement officiel du navigateur de test refusé par le réseau. Aucun nouveau contrôle visuel dans un navigateur, test Safari/iOS ou jugement d’écoute n’est revendiqué. La version portable est reconstruite et son JavaScript analysé par les tests.

Validation reproductible : `npm test`. Contrôle DOM optionnel : installer jsdom dans un dossier de QA séparé, puis lancer `CHORDLAB_JSDOM=/chemin/node_modules/jsdom node scripts/dom-audio.cjs`. Reconstruction du fichier portable : `node scripts/build-portable.cjs`.

# Rapport de développement et de tests — 17 décembre 2026

## Ajout du générateur de suites

Version avec six thèmes et jusqu’à 100 résultats distincts. Dernier passage local : **22 tests réussis, zéro échec**. Aux 15 tests précédents s’ajoutent sept contrôles : 100 suites uniques conservant le départ et le niveau ; variation entre les six thèmes ; respect du répertoire maîtrisé et de la tonalité ; recherche limitée sans doublons inventés ; pagination et chargement sans mutation préalable du brouillon ; départ depuis le manche et invalidation des résultats après changement de réglage ; limite de sept accords de départ et filtre maîtrisé vide.

Ces nouveaux contrôles automatisés sont exécutés avec le DOM simulé du banc Node. Le générateur a également été vérifié dans Chrome Windows après publication du commit distant `3d94a08` :

- Ouverture de l’onglet Générateur et reprise des quatre accords du brouillon.
- Choix Rap sombre et génération réelle de **100 propositions**, de six accords chacune, départ conservé.
- Écoute d’une proposition : bouton passé à Arrêter et carte mise en évidence ; arrêt testé. Le son audible n’a pas été évalué.
- Retour dans Composer après préécoute : le brouillon contient toujours ses quatre accords, sans remplacement.
- Ouverture des diagrammes et du détail des déplacements par corde.
- Pagination : passage de la page 1/10 à la page 2/10, idées 11 à 20 affichées.
- Chargement de l’idée 20 : compositeur passé à six accords et titre « Rap sombre · idée 20 ».
- Contrôle visuel du départ et des six thèmes à **390 px** dans Chrome : texte, sélecteurs et navigation à quatre onglets lisibles, sans débordement constaté sur les vues inspectées. Simulation de largeur uniquement ; Safari iOS non testé.

Le workflow https://github.com/s97faitdestest/chordlab/actions/runs/50044208557 a réussi à sa deuxième tentative. La première avait terminé les tests et créé l’archive, mais l’étape de déploiement ne retrouvait pas encore cette archive ; relance réussie sans changement du code. L’activation du nouveau cache a nécessité de fermer puis rouvrir l’onglet ChordLab. Les tests Chrome historiques ci-dessous concernent les fonctionnalités de la version précédente.

## Périmètre et conclusion

Source auditée : `ChordLab.html`, fournie localement par l’utilisateur (34 243 octets). L’original a été conservé sans modification dans le dossier parent. Projet amélioré : ce dossier `chordlab`.

**15 tests automatisés réussis, zéro échec. Le site est publié en HTTPS et des tests réels dans Chrome sont désormais réussis. Safari iOS et l’installation sur iPhone restent non validés.**

Application : https://s97faitdestest.github.io/chordlab/

Dépôt public : https://github.com/s97faitdestest/chordlab

Premier workflow réussi : https://github.com/s97faitdestest/chordlab/actions/runs/50036395680 (commit 4645da0).

Les tests exécutent réellement le JavaScript et ses gestionnaires d’événements dans Node, avec un DOM simulé et des doubles pour le stockage, les minuteries, le cache et Web Audio. Ils ne reproduisent pas les interactions tactiles, le rendu CSS, le matériel audio ni les restrictions Safari.

## Audit initial

| Constat | Action |
| --- | --- |
| La syntaxe du JavaScript original est valide dans Node. | Aucune erreur de syntaxe confirmée comme cause des boutons inactifs. |
| Le fichier référence un manifeste, un service worker et des icônes absents du dossier fourni. | Ajout des fichiers PWA, du cache et des icônes PNG 192/512. Cela ne démontre pas la cause du problème des boutons. |
| Le stockage local est fusionné sans validation détaillée. | Validation des accords, compositions, réglages, limites et onglet avant restauration. |
| Le doigté estimé pouvait assigner le même doigt à des positions séparées par une corde à vide ou masquer un besoin de plus de quatre doigts. | Barrés estimés uniquement si les cordes intermédiaires le permettent ; avertissement si aucun doigté n’est déterminé. |
| L’analyse du déplacement affichait seulement un score global. | Détail par corde des cases conservées, modifiées, libérées ou étouffées. |
| L’export excluait le brouillon en cours. | Ajout du brouillon à l’export et restauration contrôlée lors de l’import. |
| La lecture pouvait continuer après passage en arrière-plan. | Arrêt et remise à jour de l’interface quand le document est masqué. |
| Le cycle de vie des filtres/gains audio n’était pas nettoyé après chaque note. | Déconnexion à la fin des deux oscillateurs de chaque note. |
| L’utilisation de `Array.at` limitait les anciennes versions de Safari. | Remplacement par un accès indexé ; aucune garantie ajoutée concernant les autres API des anciens iOS. |
| L’interface ne donnait aucune indication lorsque les scripts ne démarrent pas. | Message de chargement/secours et aide expliquant l’ouverture par URL dans Safari. |

Sur iPhone, l’ouverture du HTML dans un aperçu de fichier est une hypothèse expliquant les boutons inactifs. Elle n’a pas été reproduite sur l’appareil de l’utilisateur. Le navigateur et la version iOS utilisés lors de l’incident restent inconnus.

## Vérifications exécutées

Commande : `node --test tests/*.test.cjs` depuis ce dossier. Deux fichiers de tests, 15 cas, tous réussis lors du dernier passage.

| Cas | Couverture | Résultat |
| --- | --- | --- |
| 1 | Démarrage, rendu du compositeur et enregistrement des événements | Réussi en DOM simulé |
| 2 | Concordance de toutes les positions du catalogue avec leurs noms | Réussi |
| 3 | Majeur, mineur, septième, renversement, silence et note isolée | Réussi |
| 4 | Ajouter, réordonner, retirer, vider, limite de 16 accords | Réussi via gestionnaires d’événements |
| 5 | Filtrage des trois niveaux, changement d’ambiance, compatibilité et tonalité | Réussi |
| 6 | Génération de quatre accords pour les 12 couples niveau/ambiance | Réussi |
| 7 | Actions du manche, identification Em, mémorisation et ajout | Réussi via gestionnaires d’événements |
| 8 | Estimation des barrés, refus de franchir une corde à vide, description du mouvement | Réussi |
| 9 | Enregistrement, chargement et restauration après redémarrage | Réussi en stockage simulé |
| 10 | Stockage corrompu ou indisponible, réglages invalides | Réussi |
| 11 | Rejet des sauvegardes contenant des accords invalides | Réussi |
| 12 | Import, dédoublonnage, restauration du brouillon, rejet des fichiers trop volumineux | Réussi avec fichiers simulés |
| 13 | Planification de lecture, boucle, arrêt et arrière-plan | Réussi avec Web Audio et temps simulés ; aucun son écouté |
| 14 | Présence des ressources PWA, dimensions PNG, syntaxe de la version portable | Réussi, contrôle statique |
| 15 | Installation du cache, suppression ciblée des anciens caches et navigation hors ligne | Réussi avec service worker simulé |

## Limites initiales rencontrées, puis contournées par la session Chrome autorisée

- Le serveur Node a été lancé, mais les requêtes vers `localhost` et `127.0.0.1:4173` ont échoué ou expiré depuis l’environnement. Le navigateur intégré a affiché `ERR_CONNECTION_TIMED_OUT`.
- Le navigateur intégré refuse les URL `file:`. Cette restriction a été respectée ; aucun contournement n’a été utilisé.
- Une session Chrome invité a été ouverte, mais un écran de choix du moteur de recherche a bloqué la navigation. Aucun réglage du navigateur n’a été changé.
- Aucun iPhone, simulateur iOS ou moteur WebKit de test n’est disponible dans les outils utilisés. La préparation PWA n’équivaut pas à une validation sur Safari.
- Le connecteur GitHub reconnaît le compte `s97faitdestest` mais ne fournit pas d’action de création de dépôt et n’a listé aucun dépôt accessible. GitHub CLI n’est pas authentifié. Cette limitation a ensuite été résolue par la création et le transfert des fichiers dans Chrome. Le connecteur reste limité en écriture (403) ; les changements distants ont été effectués via l’interface GitHub.

## Tests réels exécutés dans Chrome Windows

- Ouverture de l’URL HTTPS : interface affichée, boutons actifs.
- Exemple Em/Em7 : deux accords ajoutés ; déplacement vers la droite : ordre Em7/Em constaté.
- Génération : suite étendue à quatre accords, suggestions actualisées.
- Composition « Test ChordLab HTTPS » enregistrée et retrouvée après rechargement.
- Manche : cases 2 des cordes La et Ré sélectionnées, identification Em et notes E/G/B constatées.
- Mémorisation : compteur passé de zéro à une position maîtrisée et bouton « Déjà maîtrisé ».
- Écouter : action déclenchée sans message d’échec ; lecture de progression : bouton passé à « Arrêter », puis retour à « Jouer la suite » après arrêt. Aucun enregistrement audio n’a pu être obtenu ; son audible et précision temporelle non évalués.
- Boucle : état activé vérifié dans l’interface. Le franchissement réel d’un tour reste couvert uniquement par le test automatisé.
- Capture visuelle à 390 px : compositeur et navigation lisibles. Captures à 320 et 430 px : manche contenu dans sa zone de défilement, page et navigation lisibles. Tests limités aux vues affichées ; pas d’audit exhaustif de tous les écrans.
- DevTools « Offline », puis rechargement : application et accord maîtrisé affichés. Profil réseau ensuite rétabli à « No throttling » et DevTools fermé.
- Console : erreur de favicon 404 et avertissement de balise mobile obsolète identifiés. Ajout du favicon et de la balise standard, puis incrément du cache pour publication corrective. Aucun autre défaut fonctionnel observé pendant ces scénarios.

## Matrice restante

| Plateforme et scénario | Statut |
| --- | --- |
| Chrome ordinateur : navigation, composition et sauvegarde | Réussi sur les scénarios décrits ci-dessus ; import/export réel restant à tester |
| Largeurs 320, 390 et 430 px et affichage bureau | Contrôle visuel partiel réussi ; toutes les vues ne sont pas couvertes |
| Safari iPhone : manche tactile et conservation du défilement horizontal | À tester |
| Safari iPhone : audio après toucher, tempo audible, boucle et arrêt | À tester |
| Safari iPhone : ajout à l’écran d’accueil et lancement autonome | À tester |
| PWA : rechargement hors ligne dans Chrome | Réussi via DevTools Offline ; lancement installé et mode avion iPhone restant à tester |
| URL HTTPS publiée et code source dans un dépôt GitHub dédié | Réussi |

## Prochaine étape nécessaire

Effectuer les scénarios Safari iPhone et installation sur l’écran d’accueil, vérifier le son audible et l’import/export réel, puis corriger et retester toute anomalie observée. La validation iPhone ne peut pas être déclarée depuis Chrome Windows.
# Répertoire de morceaux — 17 décembre 2026

10 motifs d'étude : pop/rock, rap/hip-hop, classique, soul et folk. Accords simplifiés/transposés explicitement signalés, sources pédagogiques accessibles depuis chaque fiche. La mélodie du thème de Beethoven est proposée ; les autres écoutes jouent les accords seuls.

Tests automatisés : **25/25 réussis** (`node --test tests/*.test.cjs`). Nouveaux contrôles : toutes les variantes correspondent à des positions valides du catalogue ; recherche et filtres de genre/accords maîtrisés ; chargement du motif dans Composer ; départ du générateur conservant la composition ; mémorisation sans doublons ; programmation des notes de mélodie à 96 BPM sans modifier le brouillon. Cache PWA étendu au répertoire.

La programmation audio est testée avec un double Web Audio ; ce contrôle ne constitue pas une écoute humaine. Safari/iOS sur appareil réel reste à vérifier.

Vérification Chrome sur URL HTTPS : répertoire de 10 morceaux affiché, filtre Rap / hip-hop ramenant à 2 morceaux, boutons de préécoute passant à Arrêter puis revenant à Écouter les accords, chargement de Gangsta’s Paradise dans Composer avec C–Am–B7–Em, tonalité Mi mineur et titre d'étude. Contrôle visuel à largeur de fenêtre 659 px : fiches en une colonne et commandes lisibles. Ce contrôle ne remplace pas un test mobile réel. Déploiement GitHub Actions réussi : [run 50078048197](https://github.com/s97faitdestest/chordlab/actions/runs/50078048197).

# Simplification de l’utilisation — 17 décembre 2026

Accueil à trois entrées, parcours guidé (accords → ambiance → trois propositions), accès au générateur complet, mode débutant et noms français, tri des morceaux selon les nouvelles positions à apprendre, vue Jouer avec accord courant/suivant et décompte des temps, passage sélectionnable à boucler, ralentissement à 60 BPM et annulation de 20 modifications du brouillon. Le brouillon reste enregistré localement ; l’historique d’annulation est limité à la session.

Tests automatisés : **31/31 réussis**. Les six nouveaux scénarios vérifient les trois parcours et la préférence débutant persistée ; les trois propositions sans écrasement du brouillon ; l’absence de résultat avec un répertoire maîtrisé vide ; le transfert des contraintes au générateur ; l’annulation après suppression/remplacement et la récupération après rechargement ; la plage d’accords, le ralentissement, les temps intermédiaires, le retour en boucle et l’arrêt des temporisateurs ; la vue vide et le nombre d’accords à apprendre.

La lecture utilise Web Audio ; les tests de programmation utilisent un double de cette API. Aucun test Safari sur iPhone réel n’est revendiqué.

Chrome réel, URL HTTPS, émulation 390 × 844 : accueil à trois entrées, passage des trois étapes, sélection du thème Rap sombre, génération de trois idées et chargement d’une idée dans la vue Jouer vérifiés. Lecture démarrée et arrêtée ; accord courant et décompte observés pendant la lecture. Une première disposition plaçait les commandes trop bas : corrigée avec une barre permanente lecture/boucle/tempo et les réglages de passage repliés. Tests automatisés relancés après correction : 31/31. Premier déploiement de cette évolution réussi : [run 50103367427](https://github.com/s97faitdestest/chordlab/actions/runs/50103367427).

Correction finale déployée avec succès : [run 50104394722](https://github.com/s97faitdestest/chordlab/actions/runs/50104394722), commit distant 2277d9e. Rendu final vérifié sur l’URL HTTPS en 390 × 844 : accord actuel, accord suivant, diagramme et barre lecture/boucle/BPM visibles. Contrôle supplémentaire de la version portable : lecture et saisie du tempo à 60 BPM vérifiées. Une actualisation complète a été nécessaire dans Chrome pour quitter l’ancien cache ; aucune donnée locale n’a été effacée.

