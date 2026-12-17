# ChordLab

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
