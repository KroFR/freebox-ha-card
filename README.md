[![HACS Default](https://img.shields.io/badge/HACS-Default-green.svg)](https://hacs.xyz/)
[![GitHub Release](https://img.shields.io/github/v/release/KroFR/freebox-ha-card)](https://github.com/KroFR/freebox-ha-card/releases)
[![Home Assistant](https://img.shields.io/badge/Home_Assistant-2024.11%2B-blue)](https://www.home-assistant.io/)
[![HACS Validation](https://github.com/KroFR/freebox-ha-card/actions/workflows/hacs.yaml/badge.svg)](https://github.com/KroFR/freebox-ha-card/actions/workflows/hacs.yaml)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

# 🛜 Freebox Card

[English version](README_EN.md)

Une carte Lovelace responsive pour [Home Assistant](https://www.home-assistant.io/), conçue pour l’intégration [Freebox officielle](https://www.home-assistant.io/integrations/freebox). Elle regroupe la bande passante, les informations système et matérielles, la téléphonie et les suivis d’appareils dans une seule carte configurable.

### Bande Passante

| Thème clair | Thème sombre |
|---|---|
| <img width="501" height="688" alt="image" src="https://github.com/user-attachments/assets/3228338e-7400-4164-808b-a714b32890e9" /> | <img width="503" height="691" alt="image" src="https://github.com/user-attachments/assets/80cc2335-aa83-4fba-adca-be8c5caae41f" /> |

### Système

| Thème clair | Thème sombre |
|---|---|
| <img width="501" height="572" alt="image" src="https://github.com/user-attachments/assets/cc60e44d-c956-40f6-82ae-c19dec13a731" /> | <img width="502" height="577" alt="image" src="https://github.com/user-attachments/assets/d0178cd3-dd94-4907-bd88-a5e05b0bca5f" /> |

### Matériel

| Thème clair | Thème sombre |
|---|---|
| <img width="502" height="937" alt="image" src="https://github.com/user-attachments/assets/7d2c1585-b39b-4445-bc5c-f2f9895fc500" /> | <img width="502" height="937" alt="image" src="https://github.com/user-attachments/assets/e671dcae-ebcd-4c28-a5d3-32ad5d39b14b" /> |

### Téléphonie

| Thème clair | Thème sombre |
|---|---|
| <img width="501" height="121" alt="image" src="https://github.com/user-attachments/assets/527acd72-c4e8-416f-b238-78e8fdb7253c" /> | <img width="505" height="125" alt="image" src="https://github.com/user-attachments/assets/24353bd5-f1e3-4383-83f5-02b9e45f80c7" /> |

### Appareils

| Thème clair | Thème sombre |
|---|---|
| <img width="502" height="221" alt="image" src="https://github.com/user-attachments/assets/e272b553-c890-4d51-a76e-df4cf89ee327" /> | <img width="504" height="221" alt="image" src="https://github.com/user-attachments/assets/747b9a3f-0bbc-4ba6-9ad7-f69662594964" /> |

## ✨ Fonctionnalités

- Détection automatique de la Freebox et du capteur de latence via l’intégration Ping
- Suivi des débits descendant et montant, de la latence, de la perte de paquets et de leurs historiques synchronisés, avec statistiques de période, zoom et navigation optionnels
- Informations système : WAN, modèle, hardware, firmware, réseau, disponibilité et état des répéteurs Wi-Fi
- Surveillance du matériel : ports Ethernet, SFP LAN et Freeplug, répéteurs Wi-Fi, stockage, RAID, ventilateurs et températures, avec mini-graphiques lorsque les capteurs correspondants sont disponibles
- Contrôle du Wi-Fi, redémarrage avec confirmation et accès direct à Freebox OS, avec adresse IP optionnelle
- Téléphonie avec suivi et réinitialisation des appels manqués
- Suivi des appareils connectés, déconnectés et désactivés avec listes détaillées, noms, adresses MAC et IPv4 disponibles, dates de connexion, copie individuelle et export CSV
- Interface personnalisable : sections réorganisables, visibilité, en-tête et fond configurables
- Trois modes d’affichage : Standard, Section unique et Compact
- Configurateur visuel responsive, thèmes clair/sombre, français et anglais, avec outils de diagnostic

## 📚 Documentation

| Guide | Description |
|---|---|
| [Installation](docs/fr/installation.md) | Installer Freebox Card dans Home Assistant |
| [Fonctionnalités](docs/fr/features.md) | Explorer les fonctionnalités et les modes d'affichage |
| [Configuration](docs/fr/configuration.md) | Personnaliser la carte et ses options |
| [Dépannage](docs/fr/troubleshooting.md) | Résoudre les problèmes courants |

## 📄 Licence

Distribué sous [licence MIT](LICENSE).
