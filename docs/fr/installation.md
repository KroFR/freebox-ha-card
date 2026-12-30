# 📦 Installation

[← Back to README](../../README.md) · [Installation](./installation.md) · [Fonctionnalités](./features.md) · [Configuration](./configuration.md) · [Dépannage](./troubleshooting.md)

## ℹ️ Prérequis

- Home Assistant 2024.11 ou version plus récente recommandé
- Intégration [Freebox officielle](https://www.home-assistant.io/integrations/freebox) configurée dans Home Assistant
- Appareil Freebox possédant une entité `device_tracker.freebox` ou `device_tracker.freebox_*`
- Optionnel : intégration [Ping (ICMP)](https://www.home-assistant.io/integrations/ping) configurée pour la détection automatique et l’affichage de la latence

Certaines fonctionnalités dépendent des entités exposées par votre modèle de Freebox et la version de l’intégration. Les options non disponibles sont automatiquement désactivées dans le configurateur et les actions correspondantes ne sont pas affichées sur la carte.
## 📦 Installation

### Marketplace (HA 2026.11 et versions ultérieures)

[![Open your Home Assistant instance and open the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=KroFR&repository=freebox-ha-card)

ou

1. Ouvrez le Marketplace → recherchez Freebox Card
2. Cliquez sur **Freebox Card** → installez-le
3. Le Marketplace installe le plugin dans www/community/freebox-ha-card/ et l’ajoute automatiquement comme ressource du tableau de bord.

### HACS (HA avant 2026.11)

1. Installez HACS si ce n’est pas déjà fait
2. Ouvrez HACS dans Home Assistant
3. Recherchez **Freebox Card**
4. Cliquez sur le bouton Télécharger

### Installation manuelle

1. Téléchargez `freebox-card.js` depuis ce dépôt.
2. Copiez le fichier dans `<config>/www/freebox-card.js`.
3. Ouvrez **Paramètres > Tableaux de bord > Ressources**.
4. Ajoutez `/local/freebox-card.js` comme **module JavaScript**.
5. Actualisez le navigateur.
## ➕ Ajouter la carte

1. Modifiez un tableau de bord Home Assistant.
2. Sélectionnez **Ajouter une carte**.
3. Recherchez **Freebox Card**.
4. Sélectionnez la Freebox détectée et configurez la carte depuis l’éditeur visuel.

La carte essaie de sélectionner automatiquement la Freebox en recherchant une entité `device_tracker.freebox` associée à un appareil dont le nom, le modèle ou le fabricant contient `Freebox`.
