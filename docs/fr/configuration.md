# ⚙️ Configuration

[← Back to README](../../README.md) · [Installation](./installation.md) · [Fonctionnalités](./features.md) · [Configuration](./configuration.md) · [Dépannage](./troubleshooting.md)

## 📶 Contrôles Wi-Fi et redémarrage

Les boutons **Wi-Fi** et **Redémarrer** permettent de contrôler directement votre Freebox depuis la carte.

Pour éviter toute action accidentelle, une confirmation est demandée avant de modifier l’état du Wi-Fi ou de redémarrer la Freebox.

Pour que ces contrôles fonctionnent, l’intégration Freebox doit disposer de la permission **« Modification des réglages de la Freebox »**.

Activez cette permission dans Freebox OS :

**Paramètres de la Freebox → Gestion des accès → Applications → Home Assistant → Modification des réglages de la Freebox**

Consultez la [documentation officielle de l’intégration Freebox](https://www.home-assistant.io/integrations/freebox) pour plus d’informations.
## 🌐 Accès à Freebox OS

La section **Système** propose un bouton ouvrant l’interface d’administration Freebox OS.

- Sans configuration spécifique, le bouton utilise `http://mafreebox.freebox.fr/`
- Si votre VPN ou votre DNS bloque cette adresse, renseignez `admin_console_ip` avec une adresse IPv4 locale, par exemple `192.168.1.254`
- Le bouton Freebox OS peut être masqué avec `show_admin_console_button: false`
## ⚙️ Configuration

| Nom | Type | Obligatoire | Valeur par défaut | Description |
|---|---|---:|---|---|
| `type` | chaîne | oui | — | `custom:freebox-card` |
| `device_id` | chaîne | non | détection automatique | Identifiant Home Assistant de l’appareil Freebox |
| `name` | chaîne | non | `Freebox` | Titre de la carte |
| `language` | chaîne | non | `auto` | `auto`, `en` ou `fr` |
| `layout` | chaîne | non | `standard` | Mode d’affichage : `standard`, `single` ou `compact` |
| `latency_entity` | chaîne | non | détection automatique | Capteur de latence. Si absent, la carte recherche le premier capteur Ping contenant `average` ou `moyen` |
| `packet_loss_entity` | chaîne | non | détection automatique | Capteur de perte de paquets utilisé par le graphique Qualité réseau |
| `download_bandwidth` | nombre | non | automatique si disponible | Capacité descendante personnalisée en Mbit/s, prioritaire sur le capteur `bandwidth_down` |
| `upload_bandwidth` | nombre | non | automatique si disponible | Capacité montante personnalisée en Mbit/s, prioritaire sur le capteur `bandwidth_up` |
| `show_live_metrics` | booléen | non | `true` | Afficher les mesures de bande passante en temps réel ; contrôle Download et Upload en mode Compact |
| `show_bandwidth_history` | booléen | non | `true` | Afficher le graphique d’historique de la bande passante |
| `show_network_quality_history` | booléen | non | `true` | Afficher l’historique de la latence et de la perte de paquets ; contrôle la tuile Latence en mode Compact |
| `show_history_maximums` | booléen | non | `true` | Afficher les valeurs maximales sur le graphique |
| `show_history_statistics` | booléen | non | `false` | Afficher les statistiques sous les graphiques Bande passante et Qualité réseau |
| `show_history_zoom` | booléen | non | `false` | Activer le zoom et la navigation synchronisés pour les historiques Bande passante et Qualité réseau |
| `history_hours` | nombre | non | `24` | Nombre d’heures affichées dans les graphiques et mini-graphiques réseau, de 1 à 168 |
| `hardware_history_hours` | nombre | non | `24` | Nombre d’heures affichées dans les mini-graphes des températures et ventilateurs, de 1 à 168 |
| `section_order` | liste | non | voir ci-dessous | Ordre d’affichage des sections |
| `show_internet` | booléen | non | `true` | Afficher les informations de bande passante |
| `show_system` | booléen | non | `true` | Afficher les informations système ; contrôle l’état Internet et la disponibilité en mode Compact |
| `show_admin_console_button` | booléen | non | `true` | Afficher le bouton Freebox OS dans la section Système ou dans la zone d’actions du mode Compact |
| `admin_console_ip` | chaîne | non | — | Adresse IPv4 optionnelle utilisée pour accéder à Freebox OS lorsque `mafreebox.freebox.fr` n’est pas accessible |
| `show_hardware` | booléen | non | `true` | Afficher les ports réseau, les répéteurs Wi-Fi, le stockage, le RAID, les ventilateurs et les températures |
| `show_network_ports` | booléen | non | `true` | Afficher les ports réseau détectés dans la section Matériel (modes Standard et Section unique) |
| `show_wifi_repeaters` | booléen | non | `true` | Afficher les tuiles des répéteurs Wi-Fi dans Matériel, sans modifier le compteur automatique Système |
| `show_telephony` | booléen | non | `true` | Afficher la section Téléphonie ; contrôle les appels manqués en mode Compact |
| `show_devices` | booléen | non | `true` | Afficher les statistiques et listes des appareils ; contrôle le compteur d’appareils en mode Compact |
| `show_debug` | booléen | non | `false` | Afficher les informations de diagnostic et les actions d’export |
| `show_header` | booléen | non | `true` | Afficher l’icône et le titre de la carte ; les boutons du mode Compact restent indépendants |
| `show_card_background` | booléen | non | `true` | Afficher le fond, les marges internes, la bordure et l’ombre de la carte |

Ordre des sections par défaut :

```yaml
section_order:
  - internet
  - system
  - hardware
  - telephony
  - devices
  - debug
```
