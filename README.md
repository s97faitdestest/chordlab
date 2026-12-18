# Évolution audio du 18 décembre 2026 (publiée)

Timbre de corde pincée avec résonance de caisse, généré localement. Réglages rapides de la durée : −/+, 1, 2, 4 ou 8 temps. Pendant l’écoute, le changement reprend l’accord actuel avec la nouvelle durée. Les préécoutes proposent aussi −/+ 10 BPM. Les durées de mélodie restent verrouillées pour conserver les notes synchronisées.

34 tests automatisés réussis. Consulter TEST-REPORT.md pour les vérifications, limites et la publication via Chrome.

# ChordLab

## Générateur de suites par thème

L’onglet Générateur conserve de zéro à sept accords de départ, dans leur ordre, et complète des suites de 2, 3, 4, 6 ou 8 accords. Six orientations : Mélancolique, Rap sombre, Pop lumineuse, Soul / R&B, Acoustique / folk et Cinématique. Demander 10, 20, 50 ou 100 propositions ; le moteur élimine les doublons de noms et ne compte pas les variantes de doigté comme des suites différentes. Le nombre réel peut être inférieur avec des contraintes fortes.

Le niveau s’applique aux nouveaux accords. Le filtre « accords maîtrisés » restreint uniquement les ajouts. Les accords sélectionnés restent inchangés même si leur difficulté dépasse le niveau choisi ; un avertissement le précise. Une tonalité fixée dans Composer s’applique également au générateur ; en automatique, la tonalité est déduite du départ et modulée par le thème.

Depuis le manche, « Générer des suites » prend l’accord identifié comme départ. Dans Composer, « Ouvrir le générateur » reprend la progression (ses sept premiers accords au maximum). Les départs peuvent ensuite être ajoutés ou retirés dans le générateur.

Les résultats sont paginés par dix. « Écouter » utilise le tempo, le nombre de temps et la boucle du compositeur sans modifier son brouillon ; « Utiliser cette suite » charge la proposition. Enregistrer ensuite dans Composer pour la conserver. Les propositions restent temporaires ; aucune requête réseau ni service payant n’est utilisé pour les produire.

Application : https://s97faitdestest.github.io/chordlab/

Code source : https://github.com/s97faitdestest/chordlab

Atelier de composition et d’apprentissage guitare en français. Sans compte, service externe, dépendance de production ou abonnement. Accordage standard Mi–La–Ré–Sol–Si–Mi. Sons synthétiques via Web Audio ; pas de reconnaissance microphone.

## Utiliser le projet

Avec Node.js 22 ou plus récent :

```sh
npm test
npm start
```

Ouvrir http://localhost:4173 dans un navigateur. Les fichiers de production sont `index.html`, `styles.css`, `app.js`, `sw.js`, `manifest.webmanifest`, `icon-192.png` et `icon-512.png`. Aucun build n’est nécessaire.

`ChordLab-portable.html` contient aussi le CSS et le JavaScript dans un fichier. Il sert au dépannage sur ordinateur. Son ouverture dans l’aperçu Fichiers d’un iPhone ne constitue pas un test de l’application Safari et ne permet pas l’installation PWA.

## Fonctionnement

- Composer une suite de 16 accords au maximum, écouter et réordonner les accords.
- Choisir un niveau maximal, une ambiance et une tonalité imposée ou automatique.
- Générer jusqu’à quatre accords et consulter les changements de position par corde.
- Identifier des positions entre les cases 0 et 12, cordes muettes comprises.
- Conserver les accords maîtrisés, enregistrer les compositions et exporter/importer une sauvegarde JSON contenant aussi le brouillon.
- Utiliser un tempo de 40 à 160 BPM, 1, 2, 3, 4 ou 8 temps par accord et une boucle.

Les suggestions, difficultés, tonalités et doigtés personnalisés sont des estimations. Les noms d’accords sont limités aux familles présentes dans le moteur. Les positions complexes sans doigté déterminé portent un avertissement. Arrêter de jouer si une position fait mal.

Les données restent dans le stockage du navigateur (`chordlab-v1`, conservé pour migration). Une autre adresse web ou un autre navigateur possède un stockage distinct. Exporter le JSON avant de changer d’adresse, de réinitialiser Safari ou de supprimer l’application.

## Déployer gratuitement sur GitHub Pages

Un workflow `.github/workflows/pages.yml` est fourni. Il exécute les tests avant publication et ne publie que les fichiers web.

1. Créer un dépôt dédié `chordlab` sur le compte GitHub souhaité. Avec GitHub Free, choisir un dépôt public pour Pages ; le code sera visible publiquement.
2. Depuis le dossier du projet, ajouter son adresse comme remote `origin` et pousser la branche `main` avec une authentification GitHub autorisée.
3. Dans Settings → Pages → Build and deployment, choisir GitHub Actions.
4. Lancer le workflow et attendre le succès du déploiement. Utiliser uniquement l’URL retournée par GitHub Pages ; l’URL publiée figure en tête de ce document.

Source : https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages

## Installation sur iPhone

Après déploiement HTTPS : ouvrir l’URL dans Safari, utiliser Partager → Sur l’écran d’accueil et activer « Ouvrir comme app web » si l’option apparaît. Effectuer une première visite en ligne avant d’essayer le mode avion. Le cache est préparé par le service worker ; attendre son installation. Lors d’une mise à jour, fermer tous les onglets et fenêtres de l’app avant de la rouvrir ; incrémenter `CACHE` dans `sw.js` à chaque nouvelle publication.

Source Apple : https://support.apple.com/guide/iphone/turn-a-website-into-an-app-iphea86e5236/ios

## État de validation

Voir `TEST-REPORT.md`. Les 15 tests Node sont réussis, ainsi que le premier workflow GitHub Actions. Des interactions réelles, les rendus 320/390/430 px et le rechargement hors ligne ont été vérifiés dans Chrome. Safari iOS, l’installation sur iPhone et la qualité sonore audible restent à vérifier.
# Utilisation simplifiée

Le bouton ChordLab en haut de page ouvre l’accueil : identifier un accord, jouer un morceau ou composer pas à pas. Le mode débutant est actif par défaut ; sa préférence est conservée sur l’appareil.

Le parcours guidé propose de zéro à trois accords de départ, une ambiance et trois suites au maximum. « Choisir et jouer » charge la suite ; « Voir d’autres idées » ouvre le générateur complet. Les accords disponibles et le filtre des positions maîtrisées peuvent limiter le nombre de résultats.

« Vue Jouer » dans Composer affiche l’accord actuel, le suivant et les temps avant le changement. Les commandes lecture/boucle/tempo restent accessibles. « Passage et réglages » permet de choisir une plage d’accords, répéter deux accords et ralentir à 60 BPM. La lecture s’arrête quand la page est masquée.

Le brouillon est sauvegardé localement à chaque modification. L’annulation conserve jusqu’à 20 modifications de la progression durant la session ; elle ne remplace pas l’export JSON. Le répertoire comporte 10 motifs de morceaux et classe les fiches par nombre de nouvelles positions à apprendre. Les tests automatisés actuels sont au nombre de 31 ; consulter TEST-REPORT.md pour les vérifications et leurs limites.

