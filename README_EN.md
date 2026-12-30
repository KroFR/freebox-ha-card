[![HACS Default](https://img.shields.io/badge/HACS-Default-green.svg)](https://hacs.xyz/)
[![GitHub Release](https://img.shields.io/github/v/release/KroFR/freebox-ha-card)](https://github.com/KroFR/freebox-ha-card/releases)
[![Home Assistant](https://img.shields.io/badge/Home_Assistant-2024.11%2B-blue)](https://www.home-assistant.io/)
[![HACS Validation](https://github.com/KroFR/freebox-ha-card/actions/workflows/hacs.yaml/badge.svg)](https://github.com/KroFR/freebox-ha-card/actions/workflows/hacs.yaml)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

# 🛜 Freebox Card

[Version Française](README.md)

A responsive Lovelace card for [Home Assistant](https://www.home-assistant.io/) designed for the [official Freebox](https://www.home-assistant.io/integrations/freebox) integration. It brings bandwidth, system, hardware, telephony, and device tracker information into one configurable card.

### Bandwidth

| Light Theme | Dark Theme |
|---|---|
| <img width="502" height="688" alt="image" src="https://github.com/user-attachments/assets/b1529338-0d09-49a9-92c6-c6c2bdb3017e" /> | <img width="504" height="690" alt="image" src="https://github.com/user-attachments/assets/a9f1b1e3-6e3f-4bd6-a156-ac3e6586caab" /> |

### System

| Light Theme | Dark Theme |
|---|---|
| <img width="500" height="572" alt="image" src="https://github.com/user-attachments/assets/cd4b6416-d778-443b-86df-ee5bd11e13f0" /> | <img width="502" height="576" alt="image" src="https://github.com/user-attachments/assets/2e5e31af-7059-4063-9daa-5df048a7c76d" /> |

### Hardware

| Light Theme | Dark Theme |
|---|---|
| <img width="502" height="937" alt="image" src="https://github.com/user-attachments/assets/ec256127-0e64-4d46-bdfa-395c04164813" /> | <img width="502" height="937" alt="image" src="https://github.com/user-attachments/assets/c6bbfaf0-9d35-44f6-a430-8ac6f509552e" /> |

### Telephony

| Light Theme | Dark Theme |
|---|---|
| <img width="501" height="122" alt="image" src="https://github.com/user-attachments/assets/41117449-5390-412f-9d4d-a661a343762a" /> | <img width="503" height="123" alt="image" src="https://github.com/user-attachments/assets/53c8b875-2704-439f-a561-9e4ab53ebccc" /> |

### Devices

| Light Theme | Dark Theme |
|---|---|
| <img width="501" height="221" alt="image" src="https://github.com/user-attachments/assets/1e5142ff-b99f-4f70-996d-937514d88f7d" /> | <img width="504" height="223" alt="image" src="https://github.com/user-attachments/assets/6648c416-73ff-4a6e-998c-247a3607853d" /> |

## ✨ Features

- Automatic Freebox and latency sensor detection via the Ping integration
- Download, upload, latency, packet loss, and synchronized history monitoring with period statistics and optional zoom and navigation controls
- System information: WAN, model, hardware, firmware, network, uptime, and Wi-Fi repeater status
- Hardware monitoring: Ethernet, SFP LAN and Freeplug ports, Wi-Fi repeaters, storage, RAID, fans, and temperatures, with mini history graphs when supported
- Wi-Fi control, confirmed Freebox reboot, and direct Freebox OS access with an optional IP address
- Telephony with missed call monitoring and reset
- Connected, disconnected, and disabled device tracking with detailed lists, available names, MAC and IPv4 addresses, connection dates, individual copy actions, and CSV export
- Customizable interface with reorderable sections, visibility controls, and optional header and background
- Three display modes: Standard, Single section, and Compact
- Responsive visual editor with light/dark themes, English and French support, and diagnostic tools

## 📚 Documentation

| Guide | Description |
|---|---|
| [Installation](docs/en/installation.md) | Install Freebox Card in Home Assistant |
| [Features](docs/en/features.md) | Explore features and display modes |
| [Configuration](docs/en/configuration.md) | Customize the card and its settings |
| [Troubleshooting](docs/en/troubleshooting.md) | Resolve common issues |

## 📄 License

Released under the [MIT License](LICENSE).
