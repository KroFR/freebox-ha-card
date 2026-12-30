# ✨ Fonctionnalités

[← Back to README](../../README.md) · [Installation](./installation.md) · [Fonctionnalités](./features.md) · [Configuration](./configuration.md) · [Dépannage](./troubleshooting.md)

## 🧩 Modes d’affichage

La carte propose trois modes, sélectionnables avec `layout` ou depuis le configurateur visuel :

- **Standard** (`standard`) : affiche toutes les sections les unes sous les autres. Les sections restent réorganisables et repliables.
- **Section unique** (`single`) : affiche une seule section à la fois avec un menu de navigation. La dernière section sélectionnée est mémorisée par utilisateur Home Assistant.

| Thème clair | Thème sombre |
|---|---|
| <img width="502" height="736" alt="image" src="https://github.com/user-attachments/assets/e02cccca-e878-4037-a34b-6c13bee686f5" /> | <img width="505" height="739" alt="image" src="https://github.com/user-attachments/assets/296d2e57-d530-4cf3-8499-c6021338016b" /> |

- **Compact** (`compact`) : affiche les informations essentielles dans un format réduit, avec les débits descendant et montant, la latence et leurs mini-graphiques, puis un résumé de l’état Internet, de la disponibilité, des appareils connectés, de l’espace utilisé, des appels manqués et de la température CPU lorsque ces données sont disponibles.

| Thème clair | Thème sombre |
|---|---|
| <img width="501" height="269" alt="image" src="https://github.com/user-attachments/assets/2e8a8b09-e5f7-4026-bb7d-2a76e39f2b48" /> | <img width="505" height="272" alt="image" src="https://github.com/user-attachments/assets/1d5f17bb-2899-4cb8-82a7-7ee87c3d3801" /> |

En mode Compact, les mini-graphiques utilisent la période définie par `history_hours`. L’agrégation s’adapte à la durée sélectionnée pour préserver la lisibilité. Le résumé passe automatiquement de trois à deux, puis une colonne selon la largeur réelle de la carte.

Le configurateur masque les options sans effet dans le mode sélectionné. En mode Compact, les groupes **Boutons du bandeau**, **Mesures en temps réel** et **Informations d’état** sont repliables. Les options non prises en charge par la Freebox restent désactivées avec un message explicatif.
## 📈 Graphiques d’historique

La section **Bande passante** inclut deux graphiques : l’historique des débits descendant et montant, ainsi que l’historique de la latence et de la perte de paquets.

Les valeurs de bande passante sont automatiquement normalisées quelle que soit l’unité configurée dans Home Assistant. Les mesures en temps réel sont affichées en Mbit/s ou Gbit/s, tandis que les graphiques d’historique utilisent Mbit/s.

Les graphiques :

- Utilisent l’historique Home Assistant des capteurs Download, Upload, Latence et Perte de paquets disponibles
- Affichent 24 heures par défaut, avec une période configurable de 1 à 168 heures
- Adaptent l’agrégation à la période visible : 1 minute jusqu’à 1 heure, 2 minutes jusqu’à 6 heures, 5 minutes jusqu’à 24 heures, 10 minutes jusqu’à 48 heures, 30 minutes jusqu’à 96 heures, puis 1 heure
- Affichent les valeurs Download et Upload, ou Latence et Perte de paquets, au survol
- Utilisent des axes responsives et des échelles adaptatives sur ordinateur et mobile
- Affichent facultativement les valeurs maximales
- Peuvent afficher sous les graphiques des statistiques de style Cacti calculées sur la période visible : valeur actuelle, moyenne, maximum et volume total pour la bande passante ; valeur actuelle, moyenne et maximum pour la latence et la perte de paquets
- Calculent ces statistiques à partir des mêmes séries agrégées que les graphiques afin de conserver des valeurs cohérentes avec les courbes et les marqueurs maximum
- Utilisent une moyenne pondérée dans le temps pour la perte de paquets et affichent `0 %` lorsqu’aucune perte n’est présente dans la période visible
- Recalculent les statistiques lors d’un zoom ou d’un déplacement dans l’historique, sans nouvel appel à l’API History
- Peuvent être masqués indépendamment de la section **Bande passante**

### Zoom et navigation

Configurez `show_history_zoom: true` pour activer le zoom et la navigation synchronisés sur les deux graphiques. La fonction est désactivée par défaut afin de conserver le comportement classique.

Lorsque la fonction est activée :

| Fonction | Ordinateur | Mobile |
|---|---|---|
| Zoom avant / arrière | Boutons `+` / `−` | Boutons `+` / `−` |
| Choisir la zone du zoom | Clic directement sur le graphique | — |
| Zoom autour du pointeur | `Ctrl` / `Cmd` + molette | — |
| Naviguer dans l’historique | Clic maintenu + déplacement, ou boutons `←` / `→` | Boutons `←` / `→` |
| Pas de navigation | 25% de la période visible | 25% de la période visible |
| Consulter les valeurs | Survol avec la souris | Déplacement à un doigt |
| Réinitialiser le zoom | Double-clic ou bouton Reset | Bouton Reset |
| Fenêtre minimale | 30 minutes | 30 minutes |

Les graphiques Bande passante et Latence & perte de paquets restent synchronisés : le zoom ou le déplacement de la période met à jour les deux graphiques.

Le zoom et la navigation réutilisent l’historique déjà chargé par Home Assistant et ne déclenchent aucun appel supplémentaire à l’API History.

Les options sont disponibles dans **Disposition de la carte > Bande passante > Historique** dans le configurateur visuel.
