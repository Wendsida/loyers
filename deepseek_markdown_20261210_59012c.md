# Gestion Loyers v3.2 — corrections et guide

## Corrections apportées depuis la v3.1

- **PDF** : plus de caractères de contrôle dans le flux PDF (`l1()` filtre désormais la plage imprimable + Latin-1) → PDF toujours lisible, même avec des caractères exotiques dans les noms ou remarques.
- **Loyer modifié pour le mois de départ** : plus de `TypeError` si `t.rents` devenait vide après modification (retour propre à un loyer fixe).
- **Solde affiché sur le reçu** : plus de `NaN FCFA` pour les anciens paiements sans `balanceAfter` (valeur par défaut = 0).
- **Calcul du solde après paiement** : le cache de couverture est invalidé *avant* le calcul → `balanceAfter` exact en création comme en édition.
- **Déconnexion** : `clearIndexedDbPersistence` appelé *avant* `terminate()` → la copie locale est réellement effacée (téléphone partagé).
- **Import vers le cloud** : l'auteur d'origine d'un paiement (`by`) est conservé ; un encaisseur reste encaisseur.
- **Indicatif WhatsApp** : nettoyé des espaces/lettres à l'enregistrement et garde-fou si vide → plus de numéro tronqué.
- **Champs numériques vides** : plus de valeur `"undefined"` ni d'avertissement « excédent » fantôme.
- **Service worker** : un module Firebase en échec ne bloque plus la mise en cache des suivants ; un fichier manquant n'annule plus tout le cache (plus de `cache.addAll` atomique).
- **Export CSV « situation »** : loyer vide géré (plus de `undefined` dans le fichier).

## Deux rôles

| | Administrateur | Encaisseur |
|---|---|---|
| Voir locataires, loyers dus, paiements | oui | oui |
| Encaisser, créer un reçu, relancer | oui | oui |
| Annuler un encaissement (motif obligatoire) | tous | uniquement les siens |
| Rétablir un encaissement annulé, supprimer définitivement | oui | non |
| Ajouter / modifier / supprimer un locataire | oui | non |
| Modifier un paiement | oui | non |
| Dépenses, rapports, caution, notes | oui | non (cachés et refusés par le serveur) |
| Réglages du bailleur, sauvegarde | oui | non |

## Mise en place initiale (environ 15 minutes, gratuit)

1. https://console.firebase.google.com → **Ajouter un projet** (désactivez Google Analytics).
2. **Paramètres du projet** → **Vos applications** → **Web `</>`** → copiez `firebaseConfig` dans `firebase-config.js`.
3. **Authentication** → activer **E-mail/Mot de passe**. Créez 2 comptes. Notez les **UID**.
   - Recommandé : désactiver la création de compte libre dans **Authentication → Paramètres → Actions de l'utilisateur**.
4. **Firestore Database** → **Créer une base** → mode **production**.
5. Onglet **Règles** : collez le contenu de `firestore.rules` (v3.1) → **Publier**.
6. Collection `users` : doc ID = UID admin, champ `role` = `admin` ; doc ID = UID encaisseur, champ `role` = `collector`.
7. Hébergez les fichiers (GitHub Pages, HTTPS) et ajoutez le domaine dans **Authentication → Paramètres → Domaines autorisés**.
8. Ouvrez l'application → connectez-vous → **Réglages → « Envoyer vers le cloud »** (une seule fois).
9. Sur le téléphone de l'encaisseur : connectez-vous avec son compte.

## Déploiement de la v3.2

1. **Sauvegardez** votre `firebase-config.js` (ne le remplacez pas).
2. Remplacez `index.html` et `sw.js` par les versions ci-dessus.
3. Poussez sur GitHub Pages.
4. Au premier chargement, l'ancien cache (`v3-1`) est supprimé, le nouveau (`v3-2`) est installé, un toast « Nouvelle version installée » propose de recharger.
5. Testez dans cet ordre : connexion admin → encaisser → reçu PDF → modifier un loyer → déconnexion/reconnexion.

## Utilisation hors connexion

Chaque téléphone garde une copie locale. Sans réseau, on peut encaisser ; les saisies partent au retour d'Internet (indicateur en haut : « ✓ synchro », « ⟳ en attente », « ⚠ hors ligne »). La toute première ouverture de chaque téléphone doit se faire avec Internet.

## Bon à savoir

- Numéros de reçu : `R-2026-A0001` (admin), `R-2026-C0001` (encaisseur).
- Si l'admin et l'encaisseur modifient la même donnée au même moment, la dernière écriture l'emporte.
- Pour retirer l'accès à l'encaisseur : supprimez son document dans `users` (son téléphone est bloqué à la prochaine synchronisation).
- Sans configuration (`apiKey` vide), l'application reste utilisable en mode local.
- Quota gratuit Firestore : 50 000 lectures/jour, 20 000 écritures/jour — largement suffisant pour quelques dizaines de locataires.
- **Sauvegardez chaque mois** via Réglages → Exporter (le plan gratuit ne fournit pas de sauvegarde automatique).