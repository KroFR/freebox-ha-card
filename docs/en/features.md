# ✨ Features

[← Back to README](../../README_EN.md) · [Installation](./installation.md) · [Features](./features.md) · [Configuration](./configuration.md) · [Troubleshooting](./troubleshooting.md)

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
