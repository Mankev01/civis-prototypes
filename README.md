# CIVIS — prototypes

Ce dépôt contient deux prototypes cliquables, avec des données fictives :

- **Application CIVIS** (le conducteur) : à la racine, `…/civis-prototype/`.
- **CIVIS Enforce** (le terminal de l'agent de contrôle) : dans `enforce/`, `…/civis-prototype/enforce/`.

Les deux partagent la page de vérification `verif/`. Chacun s'installe séparément comme une application.

## Application CIVIS

Prototype cliquable de l'application CIVIS. Toutes les données sont fictives et rien ne quitte le navigateur.

## Mettre en ligne sur GitHub Pages

1. Créez un dépôt (par exemple `civis-prototype`) et déposez **tous les fichiers de ce dossier à la racine**, dossier `verif/` compris.
2. Dans le dépôt : **Settings → Pages → Build and deployment**. Choisissez **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis enregistrez.
3. Au bout d'une à deux minutes, le prototype est en ligne à l'adresse `https://<votre-compte>.github.io/civis-prototype/`.

L'adresse doit être en **https** (c'est le cas sur GitHub Pages). Sans https, l'installation et le mode hors connexion ne fonctionnent pas.

## Installer l'application

- **Android (Chrome)** : à l'ouverture, touchez **Installer l'application**. Sinon, menu **⋮ → Installer l'application**.
- **iPhone (Safari)** : **Partager → Sur l'écran d'accueil**.
- **Ordinateur (Chrome, Edge)** : bouton **Installer sur cet ordinateur** dans la vitrine, ou icône d'installation dans la barre d'adresse.

Une fois installée, l'application s'ouvre en plein écran, sans barre de navigateur. Elle fonctionne hors connexion après la première ouverture. Un appui long sur l'icône (Android) propose **Mon QR**, **Mes documents** et **Démarches**.

## Fiche de contrôle et rendez-vous

Dans le panneau de démonstration, « Contrôle routier du Prado » simule le contrôle fait avec CIVIS Enforce : la fiche arrive par notification, apparaît dans Démarches et sur l'accueil, et se clôt quand la vignette 2026 est payée puis émise. Le propriétaire peut vérifier le reçu (même QR que le reçu imprimé par l'agent) et contester la fiche.

Le rendez-vous du contrôle technique suit les usages des applications de réservation : le premier créneau libre est proposé d'emblée (un toucher), sinon un calendrier du mois où seuls les jours disponibles se touchent, puis les heures libres seulement, en pastilles de 24 h groupées matin et après-midi. Le centre se change par une ligne en tête d'écran ; le récapitulatif donne la durée et le prix.

## Sur ordinateur

Le prototype s'affiche comme une vitrine : les missions de démonstration à gauche, le téléphone au centre, et à droite un QR pour l'ouvrir sur son téléphone. La touche **Échap** revient à l'écran précédent.

## Vérification des documents

Les QR des reçus, des fiches de rendez-vous et de « Mon QR » ouvrent la page `…/verif/` du même site. Cette page contrôle la signature, sans application. Le QR de « Mon QR » expire 4 minutes après son affichage : une capture d'écran plus ancienne est refusée.

La clé de signature du prototype est publique dans le fichier : elle sert uniquement à la démonstration. En service, la signature se fera sur les serveurs de CIVIS.

## Mettre à jour

Remplacez les fichiers dans le dépôt. Les téléphones qui ont installé l'application reçoivent la nouvelle version après une ou deux ouvertures (la première la télécharge en arrière-plan).

## CIVIS Enforce

Adresse : `https://<votre-compte>.github.io/civis-prototype/enforce/`

Une journée de service complète : prise de service (ordre, visage), contrôle par le QR de l'application CIVIS ou par la plaque, photo du véhicule, résultat, identification (carte rose, châssis), fiche signée par le visage, reçu de 58 mm, mode hors connexion, alertes, historique, fin de service, blocage et effacement à distance.

Sur ordinateur, le panneau de gauche choisit le véhicule devant l'agent et propose des outils : couper le réseau, mode nuit, passer à 15:06, imprimante éteinte, police sans réponse, etc. Sur téléphone, le même menu s'ouvre par un appui long d'une seconde en haut de l'écran.

Avec l'outil « Caméra réelle » (Chrome sur Android), Enforce lit vraiment le « Mon QR » affiché par l'application CIVIS et vérifie sa signature.

Logique de contrôle appliquée :

| Situation | Résultat | Suite |
|---|---|---|
| Tout valide | En règle | Contrôle suivant |
| Document bientôt expiré | En règle, avec rappel | Contrôle suivant |
| Document expiré | Pas en règle | Fiche signée et reçu, une seule par jour et par motif |
| Quittance non vue | À vérifier | Photo de la quittance, fiche |
| Plaque ou carte rose non conforme | Immobilisation demandée au superviseur | Fiche et reçu |
| Châssis non visible | À vérifier | Trois photos, fiche |
| Véhicule non inscrit | Aucune infraction | Vérification DGI par le superviseur |
| Signalé volé | Garder sur place | Confirmation de la police sous 10 minutes, sinon le véhicule repart |

Pour gagner du temps : aucune photo pour un contrôle par le QR de l'application CIVIS (le QR signé, renouvelé toutes les 3 minutes, prouve que le véhicule est devant l'agent). Sans QR, la photo de la plaque sert de saisie, lue automatiquement ; une plaque tapée au clavier reste possible et la consultation est signalée au superviseur. Une photo du véhicule n'est exigée que pour établir une fiche. Le permis n'est pas montré : c'est un document du conducteur.
