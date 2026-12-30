# 📦 Installation

[← Back to README](../../README_EN.md) · [Installation](./installation.md) · [Features](./features.md) · [Configuration](./configuration.md) · [Troubleshooting](./troubleshooting.md)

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
