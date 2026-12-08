# Gestion Loyers v3 : synchronisation de 2 téléphones

Deux rôles :

| | Administrateur | Encaisseur |
|---|---|---|
| Voir locataires, loyers dus, paiements | oui | oui |
| Encaisser, créer un reçu, relancer | oui | oui |
| Annuler un encaissement | tous | **uniquement les siens** |
| Rétablir un encaissement annulé, supprimer définitivement | oui | non |
| Ajouter / modifier / supprimer un locataire | oui | non |
| Modifier un paiement | oui | non |
| Dépenses, rapports, caution, notes | oui | non (cachés **et** refusés par le serveur) |
| Réglages du bailleur, sauvegarde | oui | non |

Les droits sont appliqués par le serveur (fichier `firestore.rules`) : même en modifiant l'application, l'encaisseur ne peut pas dépasser ses droits.

## Mise en place (environ 15 minutes, gratuit)

1. Allez sur https://console.firebase.google.com → **Ajouter un projet** (désactivez Google Analytics, inutile).
2. **Paramètres du projet** (roue dentée) → **Vos applications** → icône **Web `</>`** → donnez un nom → copiez le bloc `firebaseConfig` dans le fichier **`firebase-config.js`** (valeurs entre guillemets).
3. Menu **Authentication** → **Commencer** → activez **E-mail/Mot de passe**. Onglet **Users** → **Ajouter un utilisateur** : créez 2 comptes (le vôtre et celui de l'encaisseur) avec un mot de passe chacun. Notez l'**UID** affiché pour chaque compte.
4. Menu **Firestore Database** → **Créer une base de données** → mode **production** → choisissez la région la plus proche.
5. Onglet **Règles** de Firestore : remplacez tout par le contenu de **`firestore.rules`** → **Publier**.
6. Onglet **Données** → **Démarrer une collection** nommée `users` :
   - document dont l'ID est l'UID de **votre** compte, champ `role` (texte) = `admin` ;
   - document dont l'ID est l'UID du compte de l'**encaisseur**, champ `role` (texte) = `collector`.
7. Hébergez les fichiers (HTTPS obligatoire) là où vous hébergez déjà l'application, tous dans le même dossier. Puis, dans Firebase → **Authentication → Paramètres → Domaines autorisés**, ajoutez le nom de domaine d'hébergement.
8. Ouvrez l'application sur votre téléphone, connectez-vous, puis **Réglages → « Envoyer vers le cloud »** pour transférer les données déjà saisies sur ce téléphone (une seule fois).
9. Sur le téléphone de l'encaisseur : ouvrez l'application, connectez-vous avec son compte. Il reçoit les données automatiquement.

## Annulation avec trace

Annuler un encaissement ne le supprime pas : il reste visible **barré** avec la mention « ANNULÉ », la date et l'auteur (administrateur ou encaisseur). Le montant n'est plus compté dans les loyers, les arriérés ni les rapports. L'encaisseur ne voit plus les paiements annulés ; l'administrateur peut les **rétablir** ou les **supprimer définitivement**. Le numéro de reçu annulé n'est jamais réutilisé.

**Important si vous avez déjà publié les règles de la v3 : republiez `firestore.rules` (étape 5).**

## Fonctionnement hors connexion

Chaque téléphone garde une copie locale. Sans réseau, on peut encaisser ; les saisies partent automatiquement au retour d'Internet (indicateur en haut : « ✓ synchro », « ⟳ en attente », « ⚠ hors ligne »). La toute première ouverture de chaque téléphone doit se faire avec Internet.

## Bon à savoir

- Les numéros de reçu portent un préfixe : `R-2026-A0001` (administrateur), `R-2026-C0001` (encaisseur), pour éviter les doublons entre téléphones.
- Si l'administrateur et l'encaisseur modifient la même donnée au même moment, la dernière écriture l'emporte.
- Pour retirer l'accès à l'encaisseur : supprimez son document dans la collection `users` (ou son compte dans Authentication).
- Sans configuration (`apiKey` vide), l'application reste utilisable en mode local, comme la v2.
