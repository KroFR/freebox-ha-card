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
| <img width="501" height="531" alt="image" src="https://github.com/user-attachments/assets/ec7cc11a-c97d-4623-96c2-1f3d83b648f1" /> | <img width="504" height="534" alt="image" src="https://github.com/user-attachments/assets/b9037c6e-a59b-4b27-9570-53254df2d001" /> |

### Hardware

| Light Theme | Dark Theme |
|---|---|
| <img width="503" height="754" alt="image" src="https://github.com/user-attachments/assets/ed83555a-0206-4870-a3e5-dc35bff30fd9" /> | <img width="504" height="756" alt="image" src="https://github.com/user-attachments/assets/f0ca7638-3146-40d3-a004-02e0edeaa8be" /> |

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
- System information: WAN, model, hardware, firmware, network, and uptime
- Hardware monitoring: Ethernet, SFP LAN and Freeplug ports, storage, RAID, fans, and temperatures, with mini history graphs when supported
- Wi-Fi control, confirmed Freebox reboot, and direct Freebox OS access with an optional IP address
- Telephony with missed call monitoring and reset
- Connected, disconnected, and disabled device tracking with detailed lists, available names, MAC and IPv4 addresses, connection dates, individual copy actions, and CSV export
- Customizable interface with reorderable sections, visibility controls, and optional header and background
- Three display modes: Standard, Single section, and Compact
- Responsive visual editor with light/dark themes, English and French support, and diagnostic tools

## ℹ️ Requirements

- Home Assistant 2024.11 or newer recommended
- Official Home Assistant [Freebox integration](https://www.home-assistant.io/integrations/freebox) configured
- A Freebox device with a `device_tracker.freebox` or `device_tracker.freebox_*` entity
- Optional: [Ping (ICMP)](https://www.home-assistant.io/integrations/ping) integration configured for automatic latency detection and display

Some features depend on the entities exposed by your Freebox model and integration version. Unavailable options are automatically disabled in the visual editor, and their corresponding actions are not displayed on the card.

## 📦 Installation

### Marketplace (HA 2026.11 and newer)

[![Open your Home Assistant instance and open the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=KroFR&repository=freebox-ha-card)

or

1. Open the Marketplace → search for **Freebox Card**
2. Click it → install
3. The Marketplace installs the plugin into www/community/freebox-ha-card/ and adds it as a dashboard resource

### HACS (HA before 2026.11)

1. Install HACS if you don't have it already
2. Open HACS in Home Assistant
3. Search for **Freebox Card**
4. Click the download button

### Manual

1. Download `freebox-card.js` from this repository.
2. Copy the file to `/config/www/freebox-card.js`.
3. Open **Settings > Dashboards > Resources**.
4. Add `/local/freebox-card.js` as a **JavaScript module**.
5. Refresh the browser.

## ➕ Adding the card

1. Edit a Home Assistant dashboard.
2. Select **Add card**.
3. Search for **Freebox Card**.
4. Select the detected Freebox device and configure the card through the visual editor.

The card attempts to select the Freebox automatically by locating a `device_tracker.freebox` entity associated with a device whose name, model, or manufacturer contains `Freebox`.

## 🧩 Display modes

The card provides three modes, selectable with `layout` or from the visual editor:

- **Standard** (`standard`): displays all sections vertically. Sections remain reorderable and collapsible.
- **Single section** (`single`): displays one section at a time with a navigation menu. The last selected section is remembered for each Home Assistant user.

| Light Theme | Dark Theme |
|---|---|
| <img width="501" height="735" alt="image" src="https://github.com/user-attachments/assets/d2975683-bc3f-4ba3-8195-61023d298e46" /> | <img width="504" height="737" alt="image" src="https://github.com/user-attachments/assets/6dc03363-6ace-4e16-8f2e-1cb28ad3fe2a" /> |

- **Compact** (`compact`): displays essential information in a reduced format, with real-time download, upload, and latency values and their sparklines, followed by a summary of Internet status, uptime, connected devices, used storage, missed calls, and CPU temperature when those values are available.

| Light Theme | Dark Theme |
|---|---|
| <img width="502" height="269" alt="image" src="https://github.com/user-attachments/assets/f38f2d76-16af-4920-9068-40d387d43389" /> | <img width="504" height="273" alt="image" src="https://github.com/user-attachments/assets/4194c7ac-0411-426d-9c40-f3ee97fee8f3" /> |

In Compact mode, sparklines use the period defined by `history_hours`. Aggregation adapts to the selected duration to preserve readability. The status summary automatically changes from three to two, then one column based on the card’s actual width.

The visual editor hides settings that have no effect in the selected mode. In Compact mode, the **Header buttons**, **Live metrics**, and **Status information** groups are collapsible. Options unsupported by the selected Freebox remain disabled with an explanatory message.

## 🔌 Network port monitoring

In the **Hardware** section, Freebox Card automatically detects Ethernet, SFP LAN, and Freeplug ports exposed by the Freebox integration. The number of ports depends on the Freebox model and available entities. Network ports appear before **Storage & RAID**.

- The icon shows link status: green when connected, gray when disconnected, and orange when unknown. It pulses irregularly when traffic is measured, unless reduced-motion preferences are enabled.
- The speed next to the port name is the **negotiated link speed**, not the port's theoretical maximum capacity.
- When `port_rx_rate` and/or `port_tx_rate` sensors are available, a mini graph shows traffic history over the **last five minutes**. Live rates are automatically formatted in kbit/s, Mbit/s, or Gbit/s.
- Click a received (↓) or sent (↑) rate to open the corresponding Home Assistant sensor details. Graphs and rates are hidden for disconnected ports.

Discovery uses the `port_link`, `port_link_speed`, `port_rx_rate`, and `port_tx_rate` entities belonging to the selected Freebox. Ports without a recognized link-state sensor are not displayed. Unavailable sensors do not produce fabricated readings.

Monitoring is enabled by default in **Standard** and **Single section** modes. Disable it in the visual editor with **Show network ports**, or set `show_network_ports: false`.

## 📶 Automatic connection capacity detection

When the Freebox integration exposes `bandwidth_down` and `bandwidth_up` entities, the card automatically uses their values as the maximum capacities for the Download and Upload gauges. Values are normalized to Mbit/s.

A manually configured `download_bandwidth` or `upload_bandwidth` always takes priority. If it differs from the detected capacity, the visual editor shows a warning and offers a **Use detected value** button. Clicking it removes the custom override and restores automatic detection without saving a fixed value.

If no capacity sensor is available, the card retains its existing behavior. Availability depends on the Freebox integration version.

## 📱 Device details and copying

The **Connected devices** and **Disconnected devices** lists show each device's name, IPv4 address and MAC address when available, and connection date. Subtle separators distinguish individual devices.

The IP address comes from the Freebox integration's `device_tracker` `ip` attribute. When available, it may contain the last known IPv4 address of a disconnected device. If the integration does not expose an IP, the field is omitted. Displaying these details requires no additional Freebox API requests.

## 📤 Device CSV export

In the **Devices** section, the save icon exports the connected and disconnected device lists separately as CSV files.

The file uses a semicolon as the delimiter and contains the **device**, **date**, **time**, **MAC**, and **IP** columns. Dates and times follow the Home Assistant user preferences. For connected devices, the date indicates the start of the current connection. For disconnected devices, it indicates the last reachable time reported by the Freebox. MAC and IP cells remain empty when those values are unavailable.

## 📶 Wi-Fi and reboot controls

The **Wi-Fi** and **Reboot** buttons let you control your Freebox directly from the card.

To prevent accidental actions, confirmation is required before changing the Wi-Fi state or rebooting the Freebox.

For these controls to work, the Freebox integration must have the **“Modification des réglages de la Freebox”** permission enabled.

Enable this permission in Freebox OS:

**Paramètres de la Freebox → Gestion des accès → Applications → Home Assistant → Modification des réglages de la Freebox**

See the [official Freebox integration documentation](https://www.home-assistant.io/integrations/freebox) for more information.

## 📈 History charts

The **Bandwidth** section includes synchronized Download/Upload and Latency/Packet Loss history charts. Bandwidth values are normalized regardless of the source unit. Live metrics use Mbit/s or Gbit/s, while history charts use Mbit/s.

Bandwidth values are automatically normalized regardless of the unit configured in Home Assistant. Real-time metrics are displayed in Mbit/s or Gbit/s, while history charts use Mbit/s.

The charts:

- Use Home Assistant history data from available Download, Upload, Latency, and Packet Loss sensors
- Display 24 hours by default, configurable from 1 to 168 hours
- Adapt aggregation to the visible period: 1 minute up to 1 hour, 2 minutes up to 6 hours, 5 minutes up to 24 hours, 10 minutes up to 48 hours, 30 minutes up to 96 hours, then 1 hour
- Keep tooltips aligned with real measurements and ignore values outside the current aggregation tolerance
- Use responsive axes and adaptive scales on desktop and mobile
- Show optional maximum-value markers
- Can display Cacti-style statistics below the charts for the visible period: Current, Average, Maximum, and Total for bandwidth; Current, Average, and Maximum for latency and packet loss
- Calculate these statistics from the same aggregated series used by the charts, keeping the values consistent with the curves and maximum markers
- Use time-weighted averaging for packet loss and display `0%` when no loss occurs in the visible period
- Recalculate statistics when zooming or navigating history without making additional History API requests
- Can be hidden independently from the **Bandwidth** section

The history settings are available under **Card layout > Bandwidth** in the visual editor.

### Zoom and navigation

Set `show_history_zoom: true` to enable synchronized zoom and navigation for both history charts. The feature is disabled by default to preserve the classic chart behavior.

When enabled:

| Feature | Desktop | Mobile |
|---|---|---|
| Zoom in / out | `+` / `−` buttons | `+` / `−` buttons |
| Select zoom area | Click directly on the chart | — |
| Zoom around the pointer | `Ctrl` / `Cmd` + mouse wheel | — |
| Navigate through history | Click and drag, or `←` / `→` buttons | `←` / `→` buttons |
| Navigation step | 25% of the visible period | 25% of the visible period |
| Inspect values | Mouse hover | One-finger movement |
| Reset zoom | Double-click or Reset button | Reset button |
| Minimum zoom window | 30 minutes | 30 minutes |

The Bandwidth and Latency & Packet Loss charts remain synchronized: zooming or navigating the visible period updates both charts.

Zoom and navigation reuse the history already loaded by Home Assistant and do not trigger additional History API requests.

History options are available under **Card layout > Bandwidth > History** in the visual editor.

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
| `show_hardware` | boolean | no | `true` | Show network ports, storage, RAID, fans, and temperatures |
| `show_network_ports` | boolean | no | `true` | Show detected network ports in Hardware (Standard and Single section modes) |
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

## 🛠️ Troubleshooting

- Confirm that the official Freebox integration is loaded and its entities are available.
- If automatic detection fails, select the Freebox manually in the visual editor.
- Confirm that the main tracker is named `device_tracker.freebox` or starts with `device_tracker.freebox_`.
- Enable the **Debug** section to review integration entities, the selected Freebox `device_attr` values, and device trackers.
- Use the save icon in **Debug > Configuration** or **Debug > Device trackers** to export diagnostic data.
- Use the save icon in each **Debug** group to export diagnostic data as JSON.
- Use the save icon in the **Connected devices** and **Disconnected devices** lists to export device data as CSV.

## 🔒 Security

The card validates its configuration, entity IDs, supported actions, and Material Design icon names. Dynamic values are escaped before being inserted into rendered HTML.

## 📄 License

Released under the [MIT License](LICENSE).
