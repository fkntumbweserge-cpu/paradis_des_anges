# Paradis des Anges — démarrage et sécurité Firebase

## Fichiers du site
- `index.html` : structure et contenu de la page.
- `style.css` : thème visuel, navigation responsive et animations.
- `script.js` : menu mobile, animations au défilement, dates et formulaire.
- `database.rules.json` : règles de sécurité de départ pour Firebase Realtime Database.

## Avant la mise en ligne
1. Vérifier le logo et les coordonnées officielles de l'école.
2. Confirmer le numéro WhatsApp ou l'adresse e-mail à afficher. Le formulaire actuel prépare un message et ne l'envoie pas automatiquement.
3. Tester les liens, le menu mobile et le formulaire sur téléphone et ordinateur.
4. Ne jamais placer une clé privée de service account, un mot de passe ou un secret Firebase dans les fichiers HTML/JavaScript.

## Firebase Realtime Database — règles
Le fichier `database.rules.json` est un modèle restrictif :
- Tout accès non explicitement autorisé est refusé.
- `siteContent` et `announcements` sont lisibles publiquement, mais modifiables uniquement par un utilisateur authentifié avec le custom claim `admin: true`.
- `enrollmentRequests` est réservé à la lecture par les administrateurs ; l'écriture publique est volontairement désactivée.
- `private` est réservé aux administrateurs.

Ces règles supposent que les données utilisent ces chemins. Elles ne donnent pas automatiquement le rôle administrateur à un compte. Le custom claim doit être attribué côté serveur avec Firebase Admin SDK, jamais depuis le navigateur.

### Application
1. Ouvrir Firebase Console > Realtime Database > Rules.
2. Copier le contenu de `database.rules.json` dans l'éditeur Rules.
3. Vérifier d'abord les chemins réellement utilisés par l'application et créer les comptes/claims administrateurs côté serveur.
4. Publier seulement après les tests avec le Firebase Rules Playground ou l'émulateur.

Attention : les écritures directes des visiteurs ne sont pas activées. Pour recevoir des demandes d'inscription publiquement, utiliser une Cloud Function/endpoint serveur qui valide les champs, limite le débit et écrit dans `enrollmentRequests` avec les privilèges serveur. Ne pas ouvrir `.write: true` pour contourner ce contrôle.

## Déploiement
Le dépôt GitHub fourni est actuellement vide. Le dossier de travail local contient les fichiers du site, mais n'est pas encore un dépôt Git initialisé. Avant le premier push, initialiser Git dans le bon dossier, ajouter le dépôt distant, puis vérifier les fichiers à envoyer.
