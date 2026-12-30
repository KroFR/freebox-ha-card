# ⚙️ Configuration

[← Back to README](../../README_EN.md) · [Installation](./installation.md) · [Features](./features.md) · [Configuration](./configuration.md) · [Troubleshooting](./troubleshooting.md)

## 📶 Wi-Fi and reboot controls

The **Wi-Fi** and **Reboot** buttons let you control your Freebox directly from the card.

To prevent accidental actions, confirmation is required before changing the Wi-Fi state or rebooting the Freebox.

For these controls to work, the Freebox integration must have the **“Modification des réglages de la Freebox”** permission enabled.

Enable this permission in Freebox OS:

**Paramètres de la Freebox → Gestion des accès → Applications → Home Assistant → Modification des réglages de la Freebox**

See the [official Freebox integration documentation](https://www.home-assistant.io/integrations/freebox) for more information.

## 🌐 Freebox OS access

The **System** section provides a button that opens the Freebox OS administration interface.

- Without a custom setting, the button uses `http://mafreebox.freebox.fr/`
- If a VPN or DNS configuration blocks that address, set `admin_console_ip` to a local IPv4 address, for example `192.168.1.254`
- The Freebox OS button can be hidden with `show_admin_console_button: false`

## ⚙️ Configuration

| Name | Type | Required | Default | Description |
|---|---|---:|---|---|
| `type` | string | yes | — | `custom:freebox-card` |
| `device_id` | string | no | auto-detected | Home Assistant device ID of the Freebox |
| `name` | string | no | `Freebox` | Card title |
| `language` | string | no | `auto` | `auto`, `en`, or `fr` |
| `layout` | string | no | `standard` | Display mode: `standard`, `single`, or `compact` |
| `latency_entity` | string | no | auto-detected | Latency sensor. If not configured, the card automatically selects the first Ping integration sensor containing `average` or `moyen` in its name |
| `packet_loss_entity` | string | no | auto-detected | Packet Loss sensor used by the Network Quality history chart |
| `download_bandwidth` | number | no | auto if available | Custom download capacity in Mbit/s, overriding the `bandwidth_down` sensor |
| `upload_bandwidth` | number | no | auto if available | Custom upload capacity in Mbit/s, overriding the `bandwidth_up` sensor |
| `show_live_metrics` | boolean | no | `true` | Show real-time bandwidth metrics; controls Download and Upload in Compact mode |
| `show_bandwidth_history` | boolean | no | `true` | Show the bandwidth history chart |
| `show_network_quality_history` | boolean | no | `true` | Show latency and packet loss history; controls the Latency tile in Compact mode |
| `show_history_maximums` | boolean | no | `true` | Show maximum values on the chart |
| `show_history_statistics` | boolean | no | `false` | Show statistics below the Bandwidth and Network Quality charts |
| `show_history_zoom` | boolean | no | `false` | Enable synchronized zoom and navigation controls for Bandwidth and Network Quality history charts |
| `history_hours` | number | no | `24` | Number of hours displayed in network history charts and sparklines, from 1 to 168 |
| `hardware_history_hours` | number | no | `24` | Number of hours displayed in temperature and fan mini-graphs, from 1 to 168 |
| `section_order` | list | no | see below | Display order for card sections |
| `show_internet` | boolean | no | `true` | Show bandwidth information |
| `show_system` | boolean | no | `true` | Show system information; controls Internet status and uptime in Compact mode |
| `show_admin_console_button` | boolean | no | `true` | Show the Freebox OS button in the System section or the Compact action area |
| `admin_console_ip` | string | no | — | Optional IPv4 address used to access Freebox OS when `mafreebox.freebox.fr` is unavailable |
| `show_hardware` | boolean | no | `true` | Show network ports, Wi-Fi repeaters, storage, RAID, fans, and temperatures |
| `show_network_ports` | boolean | no | `true` | Show detected network ports in Hardware (Standard and Single section modes) |
| `show_wifi_repeaters` | boolean | no | `true` | Show Wi-Fi repeater tiles in Hardware without affecting the automatic System counter |
| `show_telephony` | boolean | no | `true` | Show Telephony information; controls missed calls in Compact mode |
| `show_devices` | boolean | no | `true` | Show device tracker statistics and lists; controls the device count in Compact mode |
| `show_debug` | boolean | no | `false` | Show diagnostic information and export actions |
| `show_header` | boolean | no | `true` | Show the card icon and title; Compact action buttons remain independent |
| `show_card_background` | boolean | no | `true` | Show the outer card background, padding, border, and shadow |

Default section order:

```yaml
section_order:
  - internet
  - system
  - hardware
  - telephony
  - devices
  - debug
```
