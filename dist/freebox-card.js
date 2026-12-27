/*
 * Freebox Card for Home Assistant
 * ===============================
 * Responsive Lovelace card for the official Freebox integration.
 *
 * License: MIT
 */

const CARD_VERSION = "2026.12.6";

/* ---------------------------------------------------------------------- */
/* Entity Discovery Configuration                                         */
/* ---------------------------------------------------------------------- */

const FREEBOX_RATE_UNITS = Object.freeze(["bit/s", "kbit/s", "Mbit/s", "Gbit/s", "B/s", "kB/s", "MB/s", "GB/s", "KiB/s", "MiB/s"]);

const FREEBOX_DISCOVERY_RULES = Object.freeze({
	download: { domain: "sensor", translationKey: "rate_down", deviceScope: "main", excludedKeys: ["bandwidth_down", "bandwidth_up"], units: FREEBOX_RATE_UNITS },
	upload: { domain: "sensor", translationKey: "rate_up", deviceScope: "main", excludedKeys: ["bandwidth_down", "bandwidth_up"], units: FREEBOX_RATE_UNITS },
	wanStatus: { domain: "sensor", translationKey: "connection_state", deviceScope: "main", platform: "freebox" },
	missedCalls: { domain: "sensor", translationKey: "missed", deviceScope: "main", platform: "freebox", units: ["calls"] },
	missedCallsReset: { domain: "button", translationKey: "mark_calls_as_read", deviceScope: "main", platform: "freebox" },
	wifi: { domain: "switch", translationKey: "wifi", deviceScope: "main", platform: "freebox" },
	reboot: { domain: "button", deviceClass: "restart", deviceScope: "main", platform: "freebox" },
	uptime: { domain: "sensor", translationKey: "uptime", deviceScope: "linkedUpnp", platform: "upnp", units: ["s"] },
	hardwareTemperatures: { domain: "sensor", deviceScope: "main", deviceClass: "temperature", multiple: true },
	hardwareFans: { domain: "sensor", deviceScope: "main", units: ["rpm"], multiple: true },
	hardwareStorage: { domain: "sensor", deviceScope: "integration", multiple: true, match: "storage" },
	hardwareRaid: { domain: "binary_sensor", deviceScope: "integration", multiple: true, match: "raid" },
	trackers: { domain: "device_tracker", deviceScope: "integration", multiple: true, includeDisabled: true, includeMissingState: true },
	networkPorts: { deviceScope: "main", platform: "freebox", multiple: true, match: "networkPorts" },
});

/* ---------------------------------------------------------------------- */
/*  Languages                                                             */
/* ---------------------------------------------------------------------- */
const TRANSLATIONS = {
	en: {
		meta: {
			name: "English"
		},
		card: {
			name: "Freebox",
			connected: "Connected",
			offline: "Offline",
			connecting: "Connecting",
			disconnecting: "Disconnecting",
			confirm_wifi_on: "Turn Wi-Fi on?",
			confirm_wifi_off: "Turn Wi-Fi off?",
			confirm_reboot_popup: "Reboot the Freebox?",
			disconnected: "Disconnected",
			internet: "Bandwidth",
			system: "System",
			hardware: "Hardware",
			telephony: "Telephony",
			reset_missed_calls: "Reset",
			temperatures: "Temperatures",
			fans: "Fans",
			disks: "Storage & RAID",
			port_unknown: "Unknown",
			port_link_speed: "Link speed",
			network_ports: "Network ports",
			wifi_repeaters: "Wi-Fi repeaters",
			repeater_connected: "Connected",
			repeater_disconnected: "Disconnected",
			repeater_unknown: "Unknown",
			repeater_last_connection: "Last connection",
			port_received: "Received",
			port_sent: "Sent",
			storage: "Storage",
			wifi: "Wi-Fi",
			devices: "Devices",
			device_trackers: "Devices",
			total_devices: "Total",
			home_devices: "Connected",
			away_devices: "Disconnected",
			disabled_devices: "Disabled",
			connected_devices_list: "Connected devices",
			away_devices_list: "Disconnected devices",
			connected_since: "Connected since",
			last_connection: "Last connection",
			download: "Download",
			live_bandwidth: "Real-time bandwidth",
			bandwidth_history: "Bandwidth history",
			history_method: "5 min average",
			history: "History",
			history_average: "{value} average",
			history_max: "Max",
			bandwidth_current: "Cur",
			bandwidth_average: "Avg",
			bandwidth_maximum: "Max",
			bandwidth_total: "Total",
			no_history: "No history available",
			latency: "Latency",
			packet_loss: "Packet loss",
			network_quality_history: "Latency & packet loss history",
			latency_history: "Latency history",
			packet_loss_history: "Packet loss history",
			excellent: "Excellent",
			correct: "Fair",
			poor: "Poor",
			internet_status: "Internet status",
			freebox_model: "Model",
			source_type: "Mode",
			mac: "MAC",
			ipv4: "IPv4",
			ipv6: "IPv6",
			connection_type: "Connection type",
			uptime: "Uptime",
			firmware_version: "Firmware version",
			hardware_version: "Hardware version",
			serial: "Serial",
			upload: "Upload",
			used_space: "Space used",
			missed_calls: "Missed calls",
			raid: "RAID",
			healthy: "Healthy",
			degraded: "Degraded",
			reboot: "Reboot",
			admin_console: "Access to Freebox OS",
			no_device: "Select a Freebox device in the card editor.",
			no_entities: "No compatible Freebox entities were found.",
			unavailable: "Unavailable",
			language: "Language",
			auto: "Auto",
			debug: "DEBUG",
			expand_section: "Expand section",
			collapse_section: "Collapse section",
			zoom_in: "Zoom in",
			zoom_out: "Zoom out",
			reset_zoom: "Reset zoom",
			pan_older: "Move to older data",
			pan_newer: "Move to newer data",
			copy_value: "Copy value",
			copied: "Copied",
			export_csv: "Save as CSV",
			csv_device: "device",
			csv_mac: "MAC",
			csv_ip: "IP",
			csv_date: "date",
			csv_time: "time",
		},
		editor: {
			device_id: "Freebox device",
			name: "Card name",
			language: "Card display language",
			download_bandwidth: "Download bandwidth (Mbit/s)",
			capacity_detected: "Automatic: {value} Mbit/s",
			capacity_warning: "Freebox reports {value} Mbit/s.",
			capacity_use_detected: "Use detected value",
			upload_bandwidth: "Upload bandwidth (Mbit/s)",
			latency_entity: "Latency sensor",
			packet_loss_entity: "Packet loss sensor",
			live_metrics: "Live metrics",
			show_live_metrics: "Show real-time bandwidth metrics",
			show_history_maximums: "Show maximum values",
			show_history_statistics: "Show history statistics",
			show_history_zoom: "Show zoom & pan controls",
			history_settings: "History",
			general: "General",
			card_layout: "Card layout",
			layout_mode: "Layout mode",
			layout_standard: "Standard",
			layout_single: "Single section",
			layout_compact: "Compact",
			compact_content: "Status information",
			compact_bandwidth_metrics: "Show bandwidth metrics",
			compact_latency_metric: "Show latency metric",
			compact_system_status: "Show Internet status and uptime",
			compact_devices: "Show connected devices",
			compact_storage: "Show storage usage",
			compact_missed_calls: "Show missed calls",
			compact_temperature: "Show CPU temperature",
			header_actions: "Header buttons",
			show_header: "Show card icon and title",
			show_card_background: "Show card background",
			show_wifi_button: "Show Wi-Fi button",
			show_reboot_button: "Show Reboot button",
			show_admin_console_button: "Show Freebox OS button",
			admin_console_ip: "Freebox OS IP address (Keep empty to use default url)",
			show_bandwidth_history: "Show bandwidth history",
			show_network_quality_history: "Show latency and packet loss history",
			history_hours: "History period (hours)",
			hardware_history_hours: "Hardware history period (hours)",
			internet: "Bandwidth",
			system: "System",
			hardware: "Hardware",
			telephony: "Telephony",
			devices: "Device trackers",
			debug: "Debug",
			drag_section: "Drag to reorder",
			section_options: "Section options",
			show_storage_raid: "Show Storage & RAID",
			unsupported_network_ports: "No network ports detected for this Freebox.",
			show_network_ports: "Show network ports",
			show_wifi_repeaters: "Show Wi-Fi repeaters",
			show_fans: "Show fans",
			show_temperatures: "Show temperatures",
			unsupported_wifi: "No Wi-Fi switch is available for this Freebox.",
			unsupported_reboot: "No reboot button is available for this Freebox.",
			unsupported_storage_raid: "No storage or RAID sensor is available for this Freebox.",
			unsupported_fans: "No fan sensor is available for this Freebox.",
			unsupported_temperatures: "No temperature sensor is available for this Freebox.",
			unsupported_bandwidth: "No bandwidth sensor is available for this Freebox.",
			unsupported_latency: "No latency sensor is configured or available.",
			unsupported_system_status: "No Internet status or uptime sensor is available for this Freebox.",
			unsupported_missed_calls: "No missed calls sensor is available for this Freebox.",
			show_connected_tile: "Show Connected tile",
			show_disconnected_tile: "Show Disconnected tile",
			show_disabled_tile: "Show Disabled tile",
			show_total_tile: "Show Total tile",
			show_connected_devices_list: "Show connected devices list",
			show_disconnected_devices_list: "Show disconnected devices list",
			auto: "Automatic",
		},
	},
	fr: {
		meta: {
			name: "Français"
		},
		card: {
			name: "Freebox",
			connected: "Connectée",
			offline: "Hors ligne",
			connecting: "Connexion en cours",
			disconnecting: "Déconnexion en cours",
			confirm_wifi_on: "Allumer le Wi-Fi ?",
			confirm_wifi_off: "Éteindre le Wi-Fi ?",
			confirm_reboot_popup: "Redémarrer la Freebox ?",
			disconnected: "Déconnectée",
			internet: "Bande passante",
			system: "Système",
			hardware: "Matériel",
			telephony: "Téléphonie",
			reset_missed_calls: "Réinitialiser",
			temperatures: "Températures",
			fans: "Ventilateurs",
			disks: "Stockage et RAID",
			port_unknown: "Inconnu",
			port_link_speed: "Vitesse du lien",
			network_ports: "Ports réseau",
			wifi_repeaters: "Répéteurs Wi-Fi",
			repeater_connected: "Connecté",
			repeater_disconnected: "Déconnecté",
			repeater_unknown: "Inconnu",
			repeater_last_connection: "Dernière connexion",
			port_received: "Reçu",
			port_sent: "Envoyé",
			storage: "Stockage",
			wifi: "Wi-Fi",
			devices: "Appareils",
			device_trackers: "Appareils",
			total_devices: "Total",
			home_devices: "Connectés",
			away_devices: "Déconnectés",
			disabled_devices: "Désactivés",
			connected_devices_list: "Appareils connectés",
			away_devices_list: "Appareils déconnectés",
			connected_since: "Connecté depuis",
			last_connection: "Dernière connexion",
			download: "Téléchargement",
			live_bandwidth: "Bande passante en temps réel",
			bandwidth_history: "Historique de la bande passante",
			history_method: "Moyenne sur 5 min",
			history: "Historique",
			history_average: "Moyenne sur {value}",
			history_max: "Max",
			bandwidth_current: "Act",
			bandwidth_average: "Moy",
			bandwidth_maximum: "Max",
			bandwidth_total: "Total",
			no_history: "Aucun historique disponible",
			latency: "Latence",
			packet_loss: "Perte de paquets",
			network_quality_history: "Historique latence et perte de paquets",
			latency_history: "Historique de la latence",
			packet_loss_history: "Historique de la perte de paquets",
			excellent: "Excellent",
			correct: "Correcte",
			poor: "Mauvais",
			internet_status: "État Internet",
			freebox_model: "Modèle",
			source_type: "Mode",
			mac: "MAC",
			ipv4: "IPv4",
			ipv6: "IPv6",
			connection_type: "Type de connexion",
			uptime: "Disponibilité",
			firmware_version: "Version du firmware",
			hardware_version: "Version du matériel",
			serial: "Numéro de série",
			upload: "Envoi",
			used_space: "Espace utilisé",
			missed_calls: "Appels manqués",
			raid: "RAID",
			healthy: "Sain",
			degraded: "Dégradé",
			reboot: "Redémarrer",
			admin_console: "Accéder à Freebox OS",
			no_device: "Sélectionnez un appareil Freebox dans le configurateur.",
			no_entities: "Aucune entité Freebox compatible trouvée.",
			unavailable: "Indisponible",
			language: "Langue",
			debug: "DEBUG",
			expand_section: "Déplier la section",
			collapse_section: "Replier la section",
			zoom_in: "Zoom avant",
			zoom_out: "Zoom arrière",
			reset_zoom: "Réinitialiser le zoom",
			pan_older: "Afficher des données plus anciennes",
			pan_newer: "Afficher des données plus récentes",
			copy_value: "Copier la valeur",
			copied: "Copié",
			export_csv: "Enregistrer en CSV",
			csv_device: "appareil",
			csv_mac: "MAC",
			csv_ip: "IP",
			csv_date: "date",
			csv_time: "heure",
		},
		editor: {
			device_id: "Appareil Freebox",
			name: "Nom de la carte",
			language: "Langue d’affichage de la carte",
			download_bandwidth: "Débit descendant (Mbit/s)",
			capacity_detected: "Automatique : {value} Mbit/s",
			capacity_warning: "Freebox indique {value} Mbit/s.",
			capacity_use_detected: "Utiliser la valeur détectée",
			upload_bandwidth: "Débit montant (Mbit/s)",
			latency_entity: "Capteur de latence",
			packet_loss_entity: "Capteur de perte de paquets",
			live_metrics: "Mesures en temps réel",
			show_live_metrics: "Afficher les mesures de bande passante en temps réel",
			show_history_maximums: "Afficher les valeurs maximales",
			show_history_statistics: "Afficher les statistiques de l’historique",
			show_history_zoom: "Afficher les contrôles de zoom et déplacement",
			history_settings: "Historique",
			general: "Général",
			card_layout: "Disposition de la carte",
			layout_mode: "Mode d’affichage",
			layout_standard: "Standard",
			layout_single: "Section unique",
			layout_compact: "Compact",
			compact_content: "Informations d’état",
			compact_bandwidth_metrics: "Afficher la bande passante",
			compact_latency_metric: "Afficher la latence",
			compact_system_status: "Afficher l’état Internet et la disponibilité",
			compact_devices: "Afficher les appareils connectés",
			compact_storage: "Afficher l’espace utilisé",
			compact_missed_calls: "Afficher les appels manqués",
			compact_temperature: "Afficher la température CPU",
			header_actions: "Bouttons du bandeau",
			show_header: "Afficher l’icône et le titre de la carte",
			show_card_background: "Afficher le fond de la carte",
			show_wifi_button: "Afficher le bouton Wi-Fi",
			show_reboot_button: "Afficher le bouton Redémarrer",
			show_admin_console_button: "Afficher le bouton Freebox OS",
			admin_console_ip: "Adresse IP de Freebox OS (Garder vide pour utiliser l'url par défaut)",
			show_bandwidth_history: "Afficher l’historique de la bande passante",
			show_network_quality_history: "Afficher l’historique de la latence et de la perte de paquets",
			history_hours: "Période de l’historique (heures)",
			hardware_history_hours: "Période de l’historique matériel (heures)",
			internet: "Bande passante",
			system: "Système",
			hardware: "Matériel",
			telephony: "Téléphonie",
			devices: "Suivis d’appareils",
			debug: "Debug",
			drag_section: "Faire glisser pour réorganiser",
			section_options: "Options de la section",
			show_storage_raid: "Afficher le stockage et le RAID",
			unsupported_network_ports: "Aucun port réseau détecté pour cette Freebox.",
			show_network_ports: "Afficher les ports réseau",
			show_wifi_repeaters: "Afficher les répéteurs Wi-Fi",
			show_fans: "Afficher les ventilateurs",
			show_temperatures: "Afficher les températures",
			unsupported_wifi: "Aucun interrupteur Wi-Fi n’est disponible pour cette Freebox.",
			unsupported_reboot: "Aucun bouton de redémarrage n’est disponible pour cette Freebox.",
			unsupported_storage_raid: "Aucun capteur de stockage ou RAID n’est disponible pour cette Freebox.",
			unsupported_fans: "Aucun capteur de ventilateur n’est disponible pour cette Freebox.",
			unsupported_temperatures: "Aucun capteur de température n’est disponible pour cette Freebox.",
			unsupported_bandwidth: "Aucun capteur de bande passante n’est disponible pour cette Freebox.",
			unsupported_latency: "Aucun capteur de latence n’est configuré ou disponible.",
			unsupported_system_status: "Aucun capteur d’état Internet ou de disponibilité n’est disponible pour cette Freebox.",
			unsupported_missed_calls: "Aucun capteur d’appels manqués n’est disponible pour cette Freebox.",
			show_connected_tile: "Afficher la tuile Connectés",
			show_disconnected_tile: "Afficher la tuile Déconnectés",
			show_disabled_tile: "Afficher la tuile Désactivés",
			show_total_tile: "Afficher la tuile Total",
			show_connected_devices_list: "Afficher la liste des appareils connectés",
			show_disconnected_devices_list: "Afficher la liste des appareils déconnectés",
			auto: "Automatique",
		},
	},
};

/* ---------------------------------------------------------------------- */
/* Shared utilities                                                       */
/* ---------------------------------------------------------------------- */
function resolveLanguage(hass, configuredLanguage = "auto") {
	if (configuredLanguage !== "auto" && TRANSLATIONS[configuredLanguage]) return configuredLanguage;
	const language = (hass?.locale?.language || hass?.language || "en").toLowerCase().split("-")[0];
	return TRANSLATIONS[language] ? language : "en";
}

function translate(language, path) {
	const readPath = (source) => path.split(".").reduce((value, key) => value?.[key], source);
	return String(readPath(TRANSLATIONS[language]) ?? readPath(TRANSLATIONS.en) ?? path);
}

function escapeHtml(value) {
	return String(value ?? "").replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
}

function isEntityAvailable(hass, entityId) {
	const state = entityId ? hass?.states?.[entityId]?.state : "";
	return Boolean(state && !["unknown", "unavailable"].includes(state));
}

function isRebootAvailable(hass, entityId) {
	const state = entityId ? hass?.states?.[entityId] : null;
	return Boolean(state && state.state !== "unavailable");
}

const ONLINE_STATES = new Set(["connected", "on", "online", "home", "up", "ok", "true", "1", "connecté", "connecte", "en ligne"]);

function isWanOnline(hass, entityId) {
	return ONLINE_STATES.has(String(hass?.states?.[entityId]?.state || "").trim().toLowerCase());
}

function getWanStatus(hass, entityId) {
	if (!isEntityAvailable(hass, entityId)) return null;
	const state = hass.states[entityId];
	const value = String(state.state).trim().toLowerCase();
	if (state.attributes?.device_class === "enum") {
		const statuses = {
			up: { label: "connected", tone: "success", icon: "mdi:check-circle" },
			down: { label: "offline", tone: "danger", icon: "mdi:alert-circle" },
			going_up: { label: "connecting", tone: "warning", icon: "mdi:progress-clock" },
			going_down: { label: "disconnecting", tone: "warning", icon: "mdi:progress-clock" },
		};
		return statuses[value] || null;
	}
	const online = isWanOnline(hass, entityId);
	return online
		? { label: "connected", tone: "success", icon: "mdi:check-circle" }
		: { label: "offline", tone: "danger", icon: "mdi:alert-circle" };
}

function getStorageDisplay(hass, entityId, locale = "en") {
	const state = hass?.states?.[entityId];
	const raw = Number.parseFloat(state?.state);
	if (!state || !Number.isFinite(raw)) return null;
	const unit = String(state.attributes?.unit_of_measurement || "").trim();
	if (unit === "%") {
		const usedPercent = Math.max(0, Math.min(100, 100 - raw));
		return { usedPercent, text: `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(usedPercent)} %` };
	}
	return { usedPercent: null, text: `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(raw)}${unit ? ` ${unit}` : ""}` };
}

function getFreeboxCapacity(hass, deviceId, direction) {
	if (!hass || !deviceId || !["download", "upload"].includes(direction)) return null;
	const key = direction === "download" ? "bandwidth_down" : "bandwidth_up";
	const candidates = Object.values(hass.entities || {})
		.filter((entry) => entry?.device_id === deviceId && entry.platform === "freebox" && !entry.disabled_by && entry.entity_id?.startsWith("sensor.") && entry.translation_key === key)
		.sort((a, b) => a.entity_id.localeCompare(b.entity_id));
	for (const entry of candidates) {
		const state = hass.states?.[entry.entity_id];
		if (!state || ["unknown", "unavailable"].includes(state.state)) continue;
		const value = Number(state.state);
		const factors = {
			"bit/s": 0.000001, "kbit/s": 0.001, "Mbit/s": 1, "Gbit/s": 1000,
			"B/s": 0.000008, "kB/s": 0.008, "MB/s": 8, "GB/s": 8000,
			"KiB/s": 0.008192, "MiB/s": 8.388608,
		};
		const factor = factors[String(state.attributes?.unit_of_measurement || "").trim()];
		const mbit = value * factor;
		if (Number.isFinite(mbit) && mbit > 0) return { entityId: entry.entity_id, value: mbit };
	}
	return null;
}

/* ---------------------------------------------------------------------- */
/* Return the Freebox devices exposed by Home Assistant's entity registry */
/* ---------------------------------------------------------------------- */
function getFreeboxDeviceIds(hass) {
	if (!hass) return [];
	const entities = Object.values(hass.entities || {});
	const devices = Object.values(hass.devices || {});
	const candidates = [];

	for (const entity of entities) {
		if (!entity?.device_id || !entity.entity_id?.startsWith("device_tracker.")) continue;
		const device = devices.find((item) => item.id === entity.device_id);
		if (!device) continue;

		const entityText = String(entity.entity_id || "").toLowerCase();
		const deviceText = [device.name, device.name_by_user, device.model, device.manufacturer]
			.filter(Boolean).join(" ").toLowerCase();
		const looksLikeFreeboxTracker = /^device_tracker\.freebox(?:$|_)/i.test(entity.entity_id);
		const hasFreeboxDeviceIdentity = /freebox/i.test(deviceText);
		if (!looksLikeFreeboxTracker || !hasFreeboxDeviceIdentity) continue;

		let score = 100;
		if (entityText === "device_tracker.freebox") score += 100;
		if (/freebox/i.test(String(device.name || ""))) score += 40;
		if (/freebox/i.test(String(device.model || ""))) score += 30;
		if (/freebox/i.test(String(device.manufacturer || ""))) score += 20;
		candidates.push({ deviceId: device.id, score });
	}

	return candidates
		.sort((a, b) => b.score - a.score || a.deviceId.localeCompare(b.deviceId))
		.map((candidate) => candidate.deviceId);
}

/* ---------------------------------------------------------------------- */
/*  Main card                                                             */
/* ---------------------------------------------------------------------- */
class FreeboxCard extends HTMLElement {
	static FIELD_DEFAULTS = {
		name: "",
		language: "auto",
		layout: "standard",
		section_order: ["internet", "system", "hardware", "telephony", "devices", "debug"],
		show_internet: true,
		show_system: true,
		show_hardware: true,
		show_storage_raid: true,
		show_network_ports: true,
		show_wifi_repeaters: true,
		show_fans: true,
		show_temperatures: true,
		show_telephony: true,
		show_devices: true,
		show_connected_tile: true,
		show_disconnected_tile: true,
		show_disabled_tile: true,
		show_total_tile: true,
		show_connected_devices_list: true,
		show_disconnected_devices_list: true,
		show_debug: false,
		show_header: true,
		show_card_background: true,
		show_wifi_button: true,
		show_reboot_button: true,
		show_admin_console_button: true,
		admin_console_ip: "",
		show_bandwidth_history: true,
		show_network_quality_history: true,
		show_live_metrics: true,
		show_history_maximums: true,
		show_history_statistics: false,
		show_history_zoom: false,
		history_hours: "24",
		hardware_history_hours: "24",
	};

	static getConfigElement() {
		return document.createElement("freebox-card-editor");
	}

	static getStubConfig() {
		return {};
	}

	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this._debugGroupsOpen = { direct: false, children: false, trackers: false, linked: false };
		this._deviceRegistry = [];
		this._entityRegistry = [];
		this._registryLoaded = false;
		this._registryLoading = false;
		this._discoveryRegistrySource = null;
		this._discoveryDeviceId = "";
		this._discoveryResult = null;
		this._bandwidthHistory = { key: "", loadedAt: 0, loading: false, series: {} };
		this._networkQualityHistory = { key: "", loadedAt: 0, loading: false, series: {} };
		this._hardwareHistory = { key: "", loadedAt: 0, loading: false, series: {} };
		this._portHistory = { key: "", loadedAt: 0, loading: false, series: {} };
		this._portPulseTimer = null;
		this._lastRenderSignature = "";
		this._lastStructureSignature = "";
		this._lastWanState = undefined;
		this._rendered = false;
		this._collapsedSections = {};
		this._collapsedSectionsStorageKey = "";
		this._collapsedSectionsLoaded = false;
		this._collapsedSectionsLoading = false;
		this._unsubscribeCollapsedSections = null;
		this._activeSection = "";
		this._activeSectionStorageKey = "";
		this._activeSectionLoaded = false;
		this._activeSectionLoading = false;
		this._unsubscribeActiveSection = null;
		this._lastLocalePreferences = "";
		this._sharedHistoryTicks = null;
		this._sharedHistoryWindow = null;
		this._visibleHistoryWindow = null;
		this._historyPanState = null;
		this._historyRefreshTimer = null;
		this._historySlotTimer = null;
		this._historySlotRetryTimer = null;
		this._historyLastSlot = Math.floor((Date.now() - 15000) / 300000) * 300000 + 15000;
		this._historyRenderTimer = null;
		this._historyVisibilityHandler = () => this._checkHistoryRefresh();
		this._upnpMatch = null;
	}

	setConfig(config) {
		const source = config && typeof config === "object" ? config : {};
		const safeConfig = {};
		const stringFields = ["name", "device_id", "layout", "latency_entity", "packet_loss_entity", "download_bandwidth", "upload_bandwidth", "history_hours", "hardware_history_hours", "admin_console_ip"];
		const booleanFields = ["show_internet", "show_system", "show_hardware", "show_storage_raid", "show_network_ports", "show_wifi_repeaters", "show_fans", "show_temperatures", "show_telephony", "show_devices", "show_connected_tile", "show_disconnected_tile", "show_disabled_tile", "show_total_tile", "show_connected_devices_list", "show_disconnected_devices_list", "show_debug", "show_header", "show_card_background", "show_wifi_button", "show_reboot_button", "show_admin_console_button", "show_bandwidth_history", "show_network_quality_history", "show_live_metrics", "show_history_maximums", "show_history_statistics", "show_history_zoom"];
		for (const key of stringFields)
			if (typeof source[key] === "string") safeConfig[key] = source[key].slice(0, 512);
		for (const key of booleanFields)
			if (typeof source[key] === "boolean") safeConfig[key] = source[key];
		if (source.language === "auto" || TRANSLATIONS[source.language]) safeConfig.language = source.language;
		if (["standard", "single", "compact"].includes(source.layout)) safeConfig.layout = source.layout;
		const allowedSections = new Set(FreeboxCard.FIELD_DEFAULTS.section_order);
		if (Array.isArray(source.section_order))
			safeConfig.section_order = [...new Set(source.section_order.filter((key) => allowedSections.has(key)))];
		const previousHistoryHours = this._config?.history_hours;
		const previousZoomEnabled = this._config?.show_history_zoom;
		const previousDeviceId = this._config?.device_id || "";
		this._config = { ...FreeboxCard.FIELD_DEFAULTS, ...safeConfig };
		if (previousHistoryHours !== this._config.history_hours || previousZoomEnabled !== this._config.show_history_zoom) this._visibleHistoryWindow = null;
		if (previousDeviceId !== (this._config.device_id || "")) this._resetDeviceScopedData();
		this._lastRenderSignature = "";
		this._render();
	}

	set hass(hass) {
		this._hass = hass;
		this._loadRegistries();
		this._ensureCollapsedSectionsStorage();
		this._ensureActiveSectionStorage();
		const localePreferences = JSON.stringify({
			language: hass.locale?.language || hass.language || "",
			timeFormat: hass.locale?.time_format || "",
			dateFormat: hass.locale?.date_format || "",
		});
		const localeChanged = localePreferences !== this._lastLocalePreferences;
		this._lastLocalePreferences = localePreferences;
		const structureSignature = this._getStructureSignature(hass);
		const valueSignature = this._getRenderSignature(hass);
		const wanEntityId = this._resolveEntities().wanStatus;
		const wanState = wanEntityId ? `${wanEntityId}:${hass.states?.[wanEntityId]?.state ?? ""}` : "";
		const wanChanged = this._lastWanState !== wanState;
		this._lastWanState = wanState;
		if (!this._rendered || localeChanged || wanChanged || structureSignature !== this._lastStructureSignature) {
			this._lastStructureSignature = structureSignature;
			this._lastRenderSignature = valueSignature;
			this._render();
			this._rendered = true;
			return;
		}
		if (valueSignature === this._lastRenderSignature) return;
		this._lastRenderSignature = valueSignature;
		if (this._trackerDisplaySignature() !== this._lastTrackerDisplaySignature) {
			this._render();
			return;
		}
		this._updateLiveDom();
	}

	_getStructureSignature(hass = this._hass) {
		if (!hass || !this._config) return "";
		const resolved = this._resolveEntities();
		const trackers = this._getScopedNetworkTrackers().map((entity) => [entity.entity_id, entity.disabled_by || null, entity.device_id || null]);
		return JSON.stringify({
			deviceId: this._getSelectedDeviceId(),
			capacities: ["download", "upload"].map((direction) => getFreeboxCapacity(hass, this._getSelectedDeviceId(), direction)?.value ?? null),
			layout: this._config.layout,
			config: this._config,
			darkMode: Boolean(hass.themes?.darkMode),
			entities: { ...resolved, hardwareTemperatures: resolved.hardwareTemperatures, hardwareFans: resolved.hardwareFans, hardwareStorage: resolved.hardwareStorage, hardwareRaid: resolved.hardwareRaid, networkPorts: this._getNetworkPorts().map((port) => [port.id, port.link, port.speed, port.rx, port.tx]) },
			trackers,
			repeaters: this._getWifiRepeaters().map((repeater) => repeater.entityId).sort(),
		});
	}

	_trackerDisplaySignature() {
		if (!this._hass || !this._config || this._config.show_devices === false) return "";
		return JSON.stringify(this._getTrackerData());
	}

	_getRenderSignature(hass = this._hass) {
		if (!hass || !this._config) return "";
		const resolved = this._resolveEntities();
		const entityIds = new Set();
		const add = (value) => { if (Array.isArray(value)) value.forEach(add); else if (this._isValidEntityId(value)) entityIds.add(value); };
		for (const [key, value] of Object.entries(resolved)) {
			if (this._config.layout === "compact" && key === "packetLoss") continue;
			add(value);
		}
		if (this._config.show_devices !== false) this._getScopedNetworkTrackers().forEach((entity) => add(entity.entity_id));
		this._getWifiRepeaters().forEach((repeater) => add(repeater.entityId));
		if (this._config.show_hardware !== false && this._config.show_network_ports !== false) this._getNetworkPorts().forEach((port) => { add(port.link); add(port.speed); add(port.rx); add(port.tx); });
		for (const direction of ["download", "upload"]) {
			const capacity = getFreeboxCapacity(hass, this._getSelectedDeviceId(), direction);
			if (capacity) entityIds.add(capacity.entityId);
		}
		const states = [...entityIds].sort().map((entityId) => {
			const state = hass.states?.[entityId];
			return state ? [entityId, state.state, state.last_changed, state.last_updated, state.attributes?.unit_of_measurement || "", state.attributes?.ip || "", state.attributes?.mac || ""] : [entityId, null];
		});
		return JSON.stringify({ deviceId: this._getSelectedDeviceId(), language: resolveLanguage(hass, this._config.language || "auto"), timeFormat: hass.locale?.time_format || "", dateFormat: hass.locale?.date_format || "", darkMode: Boolean(hass.themes?.darkMode), states });
	}

	connectedCallback() {
		document.addEventListener("visibilitychange", this._historyVisibilityHandler);
		this._startHistoryRefresh();
		this._schedulePortPulse();
		if (this._hass && this._config) this._checkHistoryRefresh();
	}

	_startHistoryRefresh() {
		if (this._historyRefreshTimer) return;
		// Keep the existing one-minute check for hardware history and recovery.
		this._historyRefreshTimer = setInterval(() => this._checkHistoryRefresh(), 60000);
		this._scheduleNextHistorySlot();
	}

	_scheduleNextHistorySlot() {
		clearTimeout(this._historySlotTimer);
		if (!this.isConnected) return;
		const now = Date.now();
		const next = (Math.floor((now - 15000) / 300000) + 1) * 300000 + 15000;
		this._historySlotTimer = setTimeout(() => {
			this._historySlotTimer = null;
			this._checkHistoryRefresh();
			this._scheduleNextHistorySlot();
		}, Math.max(1, next - now + 100));
	}

	_stopHistoryRefresh() {
		clearInterval(this._historyRefreshTimer);
		clearTimeout(this._historySlotTimer);
		clearTimeout(this._historySlotRetryTimer);
		this._historyRefreshTimer = null;
		this._historySlotTimer = null;
		this._historySlotRetryTimer = null;
	}

	_checkHistoryRefresh() {
		if (!this.isConnected || document.hidden || !this._hass || !this._config) {
			return;
		}
		const now = Date.now();
		const expired = (cache) => !cache.loading && (!cache.loadedAt || now - cache.loadedAt >= 300000);
		const slot = Math.floor((now - 15000) / 300000) * 300000 + 15000;
		const slotDue = slot > this._historyLastSlot;
		const e = this._resolveEntities();
		const hasInternet = this._config.layout !== "compact" && this._config.show_internet !== false;
		if (slotDue) {
			const bandwidthEnabled = hasInternet && this._config.show_bandwidth_history !== false && (e.download || e.upload);
			const qualityEnabled = hasInternet && this._config.show_network_quality_history !== false && (e.latency || e.packetLoss);
			if ((bandwidthEnabled && this._bandwidthHistory.loading) || (qualityEnabled && this._networkQualityHistory.loading)) {
				if (!this._historySlotRetryTimer) {
					this._historySlotRetryTimer = setTimeout(() => {
						this._historySlotRetryTimer = null;
						this._checkHistoryRefresh();
					}, 5000);
				}
			} else {
				this._historyLastSlot = slot;
				// A slot bypasses the age-based cache, but not the in-flight request guard.
				if (bandwidthEnabled && this._bandwidthHistory.loadedAt < slot) this._loadBandwidthHistory(e.download, e.upload, true);
				if (qualityEnabled && this._networkQualityHistory.loadedAt < slot) this._loadNetworkQualityHistory(e.latency, e.packetLoss, true);
			}
		}
		const tiles = this.shadowRoot?.querySelectorAll("[data-hardware-history-entity]");
		if (this.shadowRoot?.querySelector(".network-port-tile .port-mini-graph")) this._loadPortHistory();
		if (tiles?.length && expired(this._hardwareHistory)) {
			const entries = Object.fromEntries([...tiles].map((tile) => [tile.dataset.hardwareHistoryEntity, tile.dataset.hardwareHistoryType]));
			this._loadHardwareHistory(entries);
		}
	}

	_refreshHistoryWindow() {
		if (this._config.layout === "compact" || !this._sharedHistoryWindow) return;
		const hours = this._sharedHistoryWindow.hours;
		const end = Date.now();
		this._sharedHistoryWindow = { hours, end, start: end - hours * 3600000 };
		this._sharedHistoryTicks = null;
		// Keep a manually selected zoom/pan window, clamped by _getVisibleHistoryWindow().
	}

	disconnectedCallback() {
		this._stopHistoryRefresh();
		clearTimeout(this._portPulseTimer);
		this._portPulseTimer = null;
		clearTimeout(this._historyRenderTimer);
		this._historyRenderTimer = null;
		document.removeEventListener("visibilitychange", this._historyVisibilityHandler);
		if (typeof this._unsubscribeCollapsedSections === "function") this._unsubscribeCollapsedSections();
		this._unsubscribeCollapsedSections = null;
		if (typeof this._unsubscribeActiveSection === "function") this._unsubscribeActiveSection();
		this._unsubscribeActiveSection = null;
		this._historyAxisObserver?.disconnect();
		this._networkAxisObserver?.disconnect();
	}

	_getCardPositionIdentity() {
		let viewPath = "unknown-view";
		try {
			const pathname = window.location?.pathname || "";
			const parts = pathname.split("/").filter(Boolean);
			viewPath = parts.slice(0, 2).join("/") || pathname || "unknown-view";
		} catch (_error) {}

		let indexPath = [];
		let node = this;
		while (node) {
			const root = node.getRootNode?.();
			const parent = node.parentElement || (root instanceof ShadowRoot ? root.host?.parentElement : null);
			if (!parent) break;
			const siblings = [...parent.children].filter((child) => {
				const tag = String(child.tagName || "").toLowerCase();
				return tag.includes("card") || tag.includes("hui-") || child === node;
			});
			const index = siblings.indexOf(node);
			if (index >= 0) indexPath.unshift(index);
			node = parent;
			const tag = String(node.tagName || "").toLowerCase();
			if (tag === "hui-view" || tag === "hui-panel-view" || tag === "hui-masonry-view" || tag === "hui-sections-view") break;
		}
		return `${viewPath}:${indexPath.length ? indexPath.join(".") : "0"}`;
	}

	_getCollapsedSectionsStorageKey() {
		const deviceId = this._getSelectedDeviceId() || "auto";
		if (!this._stableCollapsedSectionsIdentity)
			this._stableCollapsedSectionsIdentity = this._getCardPositionIdentity();
		return `freebox-card:collapsed-sections:${deviceId}:${this._stableCollapsedSectionsIdentity}`;
	}

	_normalizeCollapsedSections(value) {
		const source = value && typeof value === "object" ? value : {};
		const allowed = new Set([
			"internet", "system", "hardware", "telephony", "devices", "debug",
			"tracker_connected_open", "tracker_away_open",
			"hardware_network_ports", "hardware_wifi_repeaters", "hardware_storage_raid", "hardware_fans", "hardware_temperatures",
		]);
		return Object.fromEntries(Object.entries(source).filter(([key, collapsed]) => allowed.has(key) && typeof collapsed === "boolean"));
	}

	async _ensureCollapsedSectionsStorage() {
		if (!this._hass?.connection || !this._config || this._collapsedSectionsLoading) return;
		const key = this._getCollapsedSectionsStorageKey();
		if (key === this._collapsedSectionsStorageKey && this._collapsedSectionsLoaded) return;
		this._collapsedSectionsLoading = true;
		if (typeof this._unsubscribeCollapsedSections === "function") this._unsubscribeCollapsedSections();
		this._unsubscribeCollapsedSections = null;
		this._collapsedSectionsStorageKey = key;
		try {
			const response = await this._hass.connection.sendMessagePromise({ type: "frontend/get_user_data", key });
			this._collapsedSections = this._normalizeCollapsedSections(response?.value ?? response);
			this._collapsedSectionsLoaded = true;
			this._applyCollapsedSections();
			this._unsubscribeCollapsedSections = await this._hass.connection.subscribeMessage((message) => {
				const next = this._normalizeCollapsedSections(message?.value ?? message);
				if (JSON.stringify(next) === JSON.stringify(this._collapsedSections)) return;
				this._collapsedSections = next;
				this._applyCollapsedSections();
			}, { type: "frontend/subscribe_user_data", key });
		} catch (error) {
			console.warn("[freebox-card] Unable to load collapsible section preferences", error);
			this._collapsedSectionsLoaded = true;
		} finally {
			this._collapsedSectionsLoading = false;
		}
	}
	async _saveCollapsedSections() {
		if (!this._hass?.connection || !this._collapsedSectionsStorageKey) return;
		try {
			await this._hass.connection.sendMessagePromise({ type: "frontend/set_user_data", key: this._collapsedSectionsStorageKey, value: this._collapsedSections });
		} catch (error) {
			console.warn("[freebox-card] Unable to save collapsible section preferences", error);
		}
	}

	_getActiveSectionStorageKey() {
		const deviceId = this._getSelectedDeviceId() || "auto";
		if (!this._stableCollapsedSectionsIdentity)
			this._stableCollapsedSectionsIdentity = this._getCardPositionIdentity();
		return `freebox-card:active-section:${deviceId}:${this._stableCollapsedSectionsIdentity}`;
	}

	_normalizeActiveSection(value) {
		const allowed = new Set(["internet", "system", "hardware", "telephony", "devices", "debug"]);
		const section = typeof value === "string" ? value : value?.section;
		return allowed.has(section) ? section : "";
	}

	async _ensureActiveSectionStorage() {
		if (!this._hass?.connection || !this._config || this._config.layout !== "single" || this._activeSectionLoading) return;
		const key = this._getActiveSectionStorageKey();
		if (key === this._activeSectionStorageKey && this._activeSectionLoaded) return;
		this._activeSectionLoading = true;
		if (typeof this._unsubscribeActiveSection === "function") this._unsubscribeActiveSection();
		this._unsubscribeActiveSection = null;
		this._activeSectionStorageKey = key;
		try {
			const response = await this._hass.connection.sendMessagePromise({ type: "frontend/get_user_data", key });
			this._activeSection = this._normalizeActiveSection(response?.value ?? response);
			this._activeSectionLoaded = true;
			if (!this._applySingleSection(this._activeSection)) this._render();
			this._unsubscribeActiveSection = await this._hass.connection.subscribeMessage((message) => {
				const next = this._normalizeActiveSection(message?.value ?? message);
				if (!next || next === this._activeSection) return;
				if (!this._applySingleSection(next)) return;
			}, { type: "frontend/subscribe_user_data", key });
		} catch (error) {
			console.warn("[freebox-card] Unable to load active section preference", error);
			this._activeSectionLoaded = true;
		} finally {
			this._activeSectionLoading = false;
		}
	}

	async _saveActiveSection() {
		if (!this._hass?.connection || !this._activeSectionStorageKey || !this._activeSection) return;
		try {
			await this._hass.connection.sendMessagePromise({ type: "frontend/set_user_data", key: this._activeSectionStorageKey, value: this._activeSection });
		} catch (error) {
			console.warn("[freebox-card] Unable to save active section preference", error);
		}
	}

	_applySingleSection(sectionKey) {
		if (this._config?.layout !== "single" || !sectionKey) return false;
		const content = this.shadowRoot?.querySelector(".single-section-content");
		if (!content) return false;
		const sections = [...content.querySelectorAll("section.panel[data-section-key]")];
		if (!sections.some((section) => section.dataset.sectionKey === sectionKey)) return false;
		for (const section of sections) {
			const active = section.dataset.sectionKey === sectionKey;
			section.hidden = !active;
			section.classList.toggle("single-section-active", active);
		}
		this.shadowRoot.querySelectorAll("[data-section-navigation]").forEach((button) => {
			const active = button.dataset.sectionNavigation === sectionKey;
			button.classList.toggle("active", active);
			button.setAttribute("aria-pressed", String(active));
			button.setAttribute("aria-selected", String(active));
			button.tabIndex = active ? 0 : -1;
		});
		this._activeSection = sectionKey;
		this._activateSectionVisuals(sectionKey);
		return true;
	}

	_activateSectionVisuals(sectionKey) {
		if (sectionKey === "internet") {
			this._initializeBandwidthHistoryTooltip();
			this._initializeBandwidthHistoryAxis();
			this._initializeNetworkQualityChart();
			this._initializeHistoryZoom();
		}
		if (sectionKey === "hardware") this._refreshHardwareSparklines();
	}

	_initializeSectionNavigation() {
		const navigation = this.shadowRoot.querySelector(".section-navigation");
		if (!navigation) return;
		navigation.querySelectorAll("[data-section-navigation]").forEach((button) => {
			button.addEventListener("click", () => {
				const section = this._normalizeActiveSection(button.dataset.sectionNavigation);
				if (!section || section === this._activeSection) return;
				if (!this._applySingleSection(section)) return;
				this._saveActiveSection();
			});
		});
	}

	_initializeCollapsibleSections(root = this.shadowRoot) {
		root.querySelectorAll("section.panel[data-section-key]").forEach((section) => {
			const key = section.dataset.sectionKey;
			const title = section.querySelector(":scope > .section-title");
			if (!title || !key) return;
			let body = section.querySelector(":scope > .section-collapse-body");
			if (!body) {
				body = document.createElement("div");
				body.className = "section-collapse-body";
				while (title.nextSibling) body.appendChild(title.nextSibling);
				section.appendChild(body);
			}
			let chevron = title.querySelector(":scope > .section-collapse-chevron");
			if (!chevron) {
				chevron = document.createElement("ha-icon");
				chevron.className = "section-collapse-chevron";
				title.appendChild(chevron);
			}
			const applyState = () => {
				const collapsed = this._collapsedSections[key] === true;
				section.classList.toggle("section-collapsed", collapsed);
				title.setAttribute("aria-expanded", String(!collapsed));
				title.setAttribute("aria-label", this._t(collapsed ? "expand_section" : "collapse_section"));
				chevron.setAttribute("icon", `mdi:chevron-${collapsed ? "right" : "up"}`);
			};
			applyState();
			title.setAttribute("role", "button");
			title.setAttribute("tabindex", "0");
			if (title.dataset.collapseBound === "true") return;
			title.dataset.collapseBound = "true";
			const toggle = () => {
				this._collapsedSections = { ...this._collapsedSections, [key]: !(this._collapsedSections[key] === true) };
				applyState();
				this._saveCollapsedSections();
			};
			title.addEventListener("click", (event) => {
				if (event.target.closest("button, a, [data-action], [data-more-info]")) return;
				toggle();
			});
			title.addEventListener("keydown", (event) => {
				if (event.key !== "Enter" && event.key !== " ") return;
				if (event.target.closest("button, a, [data-action], [data-more-info]")) return;
				event.preventDefault();
				toggle();
			});
		});
	}

	getCardSize() {
		return 5;
	}

	_getLanguage() {
		return resolveLanguage(this._hass, this._config?.language || "auto");
	}

	_t(key) {
		return translate(this._getLanguage(), `card.${key}`);
	}

	_getLocaleTag() {
		return this._hass?.locale?.language || this._hass?.language || this._getLanguage();
	}

	_getHour12Preference() {
		const value = String(this._hass?.locale?.time_format || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
		if (["12", "12_hour", "12_hours", "am_pm"].includes(value)) return true;
		if (["24", "24_hour", "24_hours"].includes(value)) return false;
		return undefined;
	}

	_getHaDateOrder() {
		const raw = String(this._hass?.locale?.date_format || "").trim();
		const compact = raw.toUpperCase().replace(/[^A-Z]/g, "");
		// Home Assistant DateFormat values are DMY, MDY, YMD, language, or system.
		if (["DMY", "DDMMYYYY", "DAYMONTHYEAR", "DAYMONTHYEARLONG"].includes(compact)) return "DMY";
		if (["MDY", "MMDDYYYY", "MONTHDAYYEAR", "MONTHDAYYEARLONG"].includes(compact)) return "MDY";
		if (["YMD", "YYYYMMDD", "YEARMONTHDAY", "YEARMONTHDAYLONG"].includes(compact)) return "YMD";
		return "LOCALE";
	}

	_getDateSeparator(value = new Date()) {
		const literal = new Intl.DateTimeFormat(this._getLocaleTag(), {
			year: "numeric", month: "2-digit", day: "2-digit",
		}).formatToParts(value).find((part) => part.type === "literal")?.value;
		return literal || "/";
	}

	_getDateParts(value) {
		const parts = new Intl.DateTimeFormat(this._getLocaleTag(), {
			year: "numeric", month: "2-digit", day: "2-digit",
		}).formatToParts(value);
		return Object.fromEntries(parts.filter((part) => part.type !== "literal").map((part) => [part.type, part.value]));
	}

	_formatGraphTime(value, context = "axis") {
		const hour12 = this._getHour12Preference();
		const options = { hour: "2-digit", minute: "2-digit", ...(hour12 === undefined ? {} : { hour12 }) };
		let formatted = new Intl.DateTimeFormat(this._getLocaleTag(), options).format(value);

		formatted = context === "axis"
			? formatted.replace(/(AM|PM)/gi, (period) => period.toLowerCase())
			: formatted.replace(/(am|pm)/gi, (period) => period.toUpperCase());
		return formatted;
	}

	_formatGraphDate(value) {
		const order = this._getHaDateOrder();
		if (order === "LOCALE") {
			return new Intl.DateTimeFormat(this._getLocaleTag(), {
				year: "numeric", month: "2-digit", day: "2-digit",
			}).format(value);
		}
		const { day, month, year } = this._getDateParts(value);
		const separator = this._getDateSeparator(value);
		if (order === "DMY") return [day, month, year].join(separator);
		if (order === "MDY") return [month, day, year].join(separator);
		return [year, month, day].join(separator);
	}

	_formatGraphAxisTick(value) {
		if (value.getHours() === 0 && value.getMinutes() === 0) {
			return new Intl.DateTimeFormat(this._getLocaleTag(), { day: "2-digit", month: "short" }).format(value);
		}
		return this._formatGraphTime(value, "axis");
	}

	_formatGraphDateTime(value) {
		return `${this._formatGraphDate(value)} · ${this._formatGraphTime(value, "popup")}`;
	}

	_getSelectedDeviceId() {
		if (this._config?.device_id)
			return this._config.device_id;

		return getFreeboxDeviceIds(this._hass)[0] || "";
	}

	_resetDeviceScopedData() {
		this._discoveryRegistrySource = null;
		this._discoveryDeviceId = "";
		this._discoveryResult = null;
		this._upnpMatch = null;
		this._bandwidthHistory = { key: "", loadedAt: 0, loading: false, series: {} };
		this._networkQualityHistory = { key: "", loadedAt: 0, loading: false, series: {} };
		this._hardwareHistory = { key: "", loadedAt: 0, loading: false, series: {} };
		this._sharedHistoryTicks = null;
		this._sharedHistoryWindow = null;
		this._visibleHistoryWindow = null;
	}

	_normalizeHardwareIdentifier(value) {
		return String(value || "").replace(/[^a-fA-F0-9]/g, "").toUpperCase();
	}

	_getDeviceRegistry() {
		return this._deviceRegistry.length ? this._deviceRegistry : Object.values(this._hass?.devices || {});
	}

	_getMatchingUpnpDeviceId() {
		const selectedDeviceId = this._getSelectedDeviceId();
		if (!selectedDeviceId) return "";
		if (this._upnpMatch?.selectedDeviceId === selectedDeviceId) return this._upnpMatch.deviceId;
		const devices = this._getDeviceRegistry();
		const selectedDevice = devices.find((device) => device.id === selectedDeviceId);
		if (!selectedDevice) { this._upnpMatch = { selectedDeviceId, deviceId: "" }; return ""; }
		const selectedIds = new Set((selectedDevice.identifiers || []).map((identifier) => this._normalizeHardwareIdentifier(identifier?.[1])).filter((value) => value.length >= 12));
		let deviceId = "";
		if (selectedIds.size) {
			const candidates = devices.filter((device) => device.id !== selectedDeviceId).filter((device) => {
				const identifiers = device.identifiers || [];
				const isUpnp = identifiers.some((identifier) => String(identifier?.[0] || "").toLowerCase().startsWith("upnp"));
				return isUpnp && identifiers.some((identifier) => selectedIds.has(this._normalizeHardwareIdentifier(identifier?.[1])));
			});
			deviceId = candidates.sort((a, b) => String(a.id).localeCompare(String(b.id)))[0]?.id || "";
		}
		this._upnpMatch = { selectedDeviceId, deviceId };
		return deviceId;
	}

	_getMatchedUpnpUptimeEntity() {
		const deviceId = this._getMatchingUpnpDeviceId();
		if (!deviceId) return "";
		const registry = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {});
		const candidates = registry.filter((entry) => entry?.device_id === deviceId && !entry.disabled_by && entry.entity_id?.startsWith("sensor.")).filter((entry) => {
			const state = this._hass?.states?.[entry.entity_id];
			if (!state) return false;
			const deviceClass = String(state.attributes?.device_class || "").toLowerCase();
			const unit = String(state.attributes?.unit_of_measurement || "").trim().toLowerCase();
			const text = [entry.entity_id, entry.translation_key, entry.name, entry.original_name, state.attributes?.friendly_name].filter(Boolean).join(" ").toLowerCase();
			return (deviceClass === "duration" && unit === "s") || /uptime|temps_de_fonctionnement|temps de fonctionnement/.test(text);
		});
		return candidates.sort((a, b) => a.entity_id.localeCompare(b.entity_id))[0]?.entity_id || "";
	}

	_getMainDeviceEntityIds() {
		const selectedDeviceId = this._getSelectedDeviceId();
		if (!selectedDeviceId) return [];
		const registry = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {});
		return registry
			.filter((entity) => entity?.device_id === selectedDeviceId && entity.entity_id)
			.map((entity) => entity.entity_id)
			.filter((entityId) => this._hass?.states?.[entityId]);
	}

	_getDeviceEntities() {
		if (!this._hass)
			return [];

		const configured = [];
		const selectedDeviceId = this._getSelectedDeviceId();
		const registry = this._hass.entities || {};
		const discovered = selectedDeviceId
			? Object.values(registry)
				.filter((entity) => entity.device_id === selectedDeviceId)
				.map((entity) => entity.entity_id)
			: [];

		return [...new Set([...configured, ...discovered])]
			.filter((entityId) => this._hass.states[entityId]);
	}

	async _loadRegistries() {
		if (!this._hass?.connection || this._registryLoaded || this._registryLoading)
			return;

		this._registryLoading = true;
		try {
			const [devices, entities] = await Promise.all([
				this._hass.connection.sendMessagePromise({ type: "config/device_registry/list" }),
				this._hass.connection.sendMessagePromise({ type: "config/entity_registry/list" }),
			]);
			this._deviceRegistry = Array.isArray(devices) ? devices : [];
			this._entityRegistry = Array.isArray(entities) ? entities : [];
			this._discoveryRegistrySource = null;
			this._discoveryResult = null;
			this._upnpMatch = null;
			this._registryLoaded = true;
		} catch (error) {
			console.warn("[freebox-card] Unable to load Home Assistant registries", error);
		} finally {
			this._registryLoading = false;
			this._lastStructureSignature = "";
			this._render();
			this._rendered = true;
		}
	}

	_getFreeboxConfigEntryIds() {
		const selectedDeviceId = this._getSelectedDeviceId();
		const devices = this._deviceRegistry.length
			? this._deviceRegistry
			: Object.values(this._hass?.devices || {});
		const selectedDevice = devices.find((device) => device.id === selectedDeviceId);
		const configEntryIds = new Set(selectedDevice?.config_entries || []);
		if (selectedDeviceId) return configEntryIds;

		if (!configEntryIds.size) {
			for (const entity of this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {})) {
				if (entity.platform !== "freebox" || !entity.device_id)
					continue;
				const device = devices.find((candidate) => candidate.id === entity.device_id);
				for (const configEntryId of device?.config_entries || [])
					configEntryIds.add(configEntryId);
			}
		}
		return configEntryIds;
	}

	_getIntegrationDeviceIds() {
		const configEntryIds = this._getFreeboxConfigEntryIds();
		const devices = this._deviceRegistry.length
			? this._deviceRegistry
			: Object.values(this._hass?.devices || {});
		return new Set(devices
			.filter((device) => (device.config_entries || []).some((configEntryId) => configEntryIds.has(configEntryId)))
			.map((device) => device.id));
	}

	_getIntegrationEntities() {
		if (!this._hass)
			return [];

		const integrationDeviceIds = this._getIntegrationDeviceIds();
		const merged = new Map();
		const addEntity = (entity) => {
			if (!entity?.entity_id)
				return;
			merged.set(entity.entity_id, { ...(merged.get(entity.entity_id) || {}), ...entity });
		};

		if (!integrationDeviceIds.size) return [];
		const belongs = (entity) => integrationDeviceIds.has(entity.device_id);

		for (const entity of this._entityRegistry)
			if (belongs(entity))
				addEntity(entity);

		for (const entity of Object.values(this._hass.entities || {}))
			if (belongs(entity))
				addEntity(entity);


		return [...merged.values()].sort((a, b) => a.entity_id.localeCompare(b.entity_id));
	}


	_getDiscoveryCandidates(rule) {
		const selectedDeviceId = this._getSelectedDeviceId();
		if (!selectedDeviceId) return [];

		let deviceIds;
		switch (rule.deviceScope || "main") {
			case "main":
				deviceIds = new Set([selectedDeviceId]);
				break;
			case "integration":
				deviceIds = this._getIntegrationDeviceIds();
				break;
			case "linkedUpnp":
				deviceIds = new Set([this._getMatchingUpnpDeviceId()].filter(Boolean));
				break;
			default:
				return [];
		}

		const registry = this._entityRegistry.length
			? this._entityRegistry
			: Object.values(this._hass?.entities || {});
		return registry.filter((entry) => entry?.entity_id && deviceIds.has(entry.device_id) && (rule.includeDisabled || !entry.disabled_by));
	}

	_getNetworkPortIdentity(entry) {
		const original = String(entry.original_name || entry.name || "").trim();
		const entity = String(entry.entity_id || "");
		const text = original || entity.replace(/^[^.]+\./, "").replace(/_/g, " ");
		const ethernet = text.match(/\bethernet[\s_-]*(\d+)\b/i);
		if (ethernet) return { id: `ethernet_${Number(ethernet[1])}`, label: `Ethernet ${Number(ethernet[1])}`, order: Number(ethernet[1]) };
		if (/\bsfp[\s_-]*lan\b/i.test(text)) return { id: "sfp_lan", label: "SFP LAN", order: 1000 };
		if (/\bfreeplug\b/i.test(text) || /freeplug/i.test(entity)) return { id: "freeplug", label: "Freeplug", order: 2000 };
		// Other port families need a confirmed link entity before display.
		return null;
	}

	_getNetworkPorts() {
		const grouped = new Map();
		const types = {
			port_link: "link",
			port_link_speed: "speed",
			port_rx_rate: "rx",
			port_tx_rate: "tx",
		};
		const registry = this._getDiscoveryCandidates(FREEBOX_DISCOVERY_RULES.networkPorts);
		for (const entry of registry) {
			if (entry.platform !== "freebox") continue;
			const key = entry.translation_key || this._hass?.entities?.[entry.entity_id]?.translation_key;
			const type = types[key];
			if (!type || (type === "link" ? !entry.entity_id.startsWith("binary_sensor.") : !entry.entity_id.startsWith("sensor."))) continue;
			const identity = this._getNetworkPortIdentity(entry);
			if (!identity) continue;
			if (!grouped.has(identity.id)) grouped.set(identity.id, { ...identity, link: null, speed: null, rx: null, tx: null });
			const port = grouped.get(identity.id);
			if (!port[type] || entry.entity_id.localeCompare(port[type]) < 0) port[type] = entry.entity_id;
		}
		return [...grouped.values()].filter((port) => port.link).sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
	}

	_getNetworkPortState(port) {
		const state = this._hass?.states?.[port.link]?.state;
		const connected = state === "on" ? true : state === "off" ? false : null;
		const speedState = this._hass?.states?.[port.speed];
		const speedBits = speedState && !["unknown", "unavailable"].includes(speedState.state)
			? this._normalizeBandwidthToBits(speedState.state, speedState.attributes?.unit_of_measurement)
			: null;
		const speed = connected === true && Number.isFinite(speedBits) && speedBits > 0
			? speedBits >= 1e9 ? `${new Intl.NumberFormat(this._getLanguage(), { maximumFractionDigits: 2 }).format(speedBits / 1e9)} Gbit/s`
				: `${new Intl.NumberFormat(this._getLanguage(), { maximumFractionDigits: 0 }).format(speedBits / 1e6)} Mbit/s`
			: null;
		return { connected, speed };
	}

	_schedulePortPulse() {
		if (this._portPulseTimer || !this.isConnected) return;
		const pulse = () => {
			this._portPulseTimer = null;
			if (!this.isConnected) return;
			const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
			if (!reducedMotion && !document.hidden && this._config?.show_network_ports !== false) {
				for (const port of this._getNetworkPorts()) {
					const tile = [...(this.shadowRoot?.querySelectorAll(".network-port-tile") || [])]
						.find((element) => element.dataset.portId === port.id);
					if (!tile || this._getNetworkPortState(port).connected !== true) continue;
					const { rx, tx, active } = this._getPortTraffic(port);
					if (!active) continue;
					const intensity = Math.min(1, Math.log10(1 + Math.max(rx || 0, tx || 0)) / 9);
					if (Math.random() > 0.15 + intensity * 0.75) continue;
					const icon = tile.querySelector(".network-port-heading ha-icon");
					if (!icon) continue;
					icon.classList.add("traffic-pulse");
					clearTimeout(icon._pulseEndTimer);
					icon._pulseEndTimer = setTimeout(() => icon.classList.remove("traffic-pulse"), 90 + Math.random() * 190);
				}
			}
			this._portPulseTimer = setTimeout(pulse, 180 + Math.random() * 620);
		};
		this._portPulseTimer = setTimeout(pulse, 180 + Math.random() * 620);
	}

	_getPortTraffic(port) {
		const read = (entityId) => {
			if (!entityId) return null;
			const state = this._hass?.states?.[entityId];
			if (!state || ["unknown", "unavailable"].includes(state.state)) return null;
			const bits = this._normalizeBandwidthToBits(state.state, state.attributes?.unit_of_measurement);
			return Number.isFinite(bits) ? bits : null;
		};
		const rx = read(port.rx);
		const tx = read(port.tx);
		return { rx, tx, active: (rx !== null && rx > 0) || (tx !== null && tx > 0) };
	}

	_portMiniGraph(port) {
		if (this._getNetworkPortState(port).connected !== true) return "";
		const ids = [port.rx, port.tx].filter((id) => id && this._hass?.states?.[id] && !["unknown", "unavailable"].includes(this._hass.states[id].state));
		if (!ids.length) return "";
		const end = Date.now();
		const start = end - 300000;
		const series = ids.map((id) => {
			const points = (this._portHistory.series[id] || []).filter((point) => point.timestamp >= start && point.timestamp <= end);
			const current = this._getPortTraffic(port);
			const value = id === port.rx ? current.rx : current.tx;
			if (Number.isFinite(value)) points.push({ timestamp: end, value });
			return points;
		});
		const all = series.flat();
		const maximum = Math.max(1, ...all.map((point) => point.value));
		const path = (points) => {
			if (!points.length) return "";
			const first = points[0];
			const last = points.at(-1);
			const extended = [
				{ timestamp: start, value: first.value },
				...points,
				{ timestamp: end, value: last.value },
			];
			return extended.map((point, index) => {
			const x = Math.max(0, Math.min(120, (point.timestamp - start) / 300000 * 120));
			const y = 24 - Math.min(1, point.value / maximum) * 22;
			return `${index ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
			}).join(" ");
		};
		const rx = port.rx ? path(series[ids.indexOf(port.rx)] || []) : "";
		const tx = port.tx ? path(series[ids.indexOf(port.tx)] || []) : "";
		const area = (line) => line ? `${line} L120,26 L0,26 Z` : "";
		const traffic = this._getPortTraffic(port);
		const formatRate = (value) => {
			if (!Number.isFinite(value)) return "";
			const unit = value >= 1e9 ? "Gbit/s" : value >= 1e6 ? "Mbit/s" : "kbit/s";
			const divisor = value >= 1e9 ? 1e9 : value >= 1e6 ? 1e6 : 1e3;
			const amount = value / divisor;
			return `${new Intl.NumberFormat(this._getLanguage(), {
				maximumFractionDigits: amount >= 100 ? 0 : amount >= 10 ? 1 : 2,
			}).format(amount)} ${unit}`;
		};
		const rxLabel = Number.isFinite(traffic.rx) ? `<span class="rx" data-port-more-info="${escapeHtml(port.rx)}">↓ ${escapeHtml(formatRate(traffic.rx))}</span>` : "";
		const txLabel = Number.isFinite(traffic.tx) ? `<span class="tx" data-port-more-info="${escapeHtml(port.tx)}">↑ ${escapeHtml(formatRate(traffic.tx))}</span>` : "";
		return `<div class="port-mini-chart"><svg class="port-mini-graph" viewBox="0 0 120 26" preserveAspectRatio="none" aria-hidden="true"><path class="port-rx-area" d="${area(rx)}"></path><path class="port-tx-area" d="${area(tx)}"></path><path class="port-rx-line" d="${rx}"></path><path class="port-tx-line" d="${tx}"></path></svg><div class="port-mini-legend">${rxLabel}${txLabel}</div></div>`;
	}

	async _loadPortHistory() {
		if (!this.isConnected || this._config?.layout === "compact" || this._config?.show_hardware === false || this._config?.show_network_ports === false || !this._hass?.callApi) return;
		const ids = [...new Set(this._getNetworkPorts().flatMap((port) => [port.rx, port.tx]).filter((id) => id && this._hass.states?.[id]))].sort();
		if (!ids.length) return;
		const key = `${this._getSelectedDeviceId()}|${ids.join("|")}`;
		const cache = this._portHistory;
		if (cache.loading || (cache.key === key && Date.now() - cache.loadedAt < 60000)) return;
		const request = { key, loadedAt: cache.loadedAt, loading: true, series: cache.key === key ? cache.series : {} };
		this._portHistory = request;
		try {
			const end = new Date();
			const start = new Date(end.getTime() - 300000);
			const query = new URLSearchParams({ filter_entity_id: ids.join(","), end_time: end.toISOString(), significant_changes_only: "0" });
			const history = await this._hass.callApi("GET", `history/period/${start.toISOString()}?${query.toString()}`);
			if (this._portHistory !== request) return;
			const series = Object.fromEntries(ids.map((id) => [id, this._normalizeHistory(history, id, (value, item) => this._normalizeBandwidthToBits(value, item?.attributes?.unit_of_measurement ?? item?.a?.unit_of_measurement ?? this._hass.states[id]?.attributes?.unit_of_measurement))]));
			this._portHistory = { key, loadedAt: Date.now(), loading: false, series };
			this._refreshPortMiniGraphs();
		} catch (error) {
			if (this._portHistory === request) this._portHistory = { ...request, loading: false, loadedAt: Date.now() - 45000 };
			console.warn("[freebox-card] Unable to load network port history", error);
		}
	}

	_refreshPortMiniGraphs() {
		this.shadowRoot?.querySelectorAll(".network-port-tile").forEach((tile) => {
			const port = this._getNetworkPorts().find((item) => item.id === tile.dataset.portId);
			if (!port) return;
			const markup = this._portMiniGraph(port);
			const existing = tile.querySelector(".port-mini-chart");
			if (!markup) { existing?.remove(); return; }
			const template = document.createElement("template");
			template.innerHTML = markup;
			if (existing) existing.replaceWith(template.content.firstElementChild);
			else tile.appendChild(template.content.firstElementChild);
		});
	}

	_matchesDiscoveryRule(entry, rule) {
		if (rule.domain && !entry.entity_id.startsWith(`${rule.domain}.`)) return false;
		if (rule.platform && entry.platform !== rule.platform) return false;

		const state = this._hass?.states?.[entry.entity_id];
		if (!state && !rule.includeMissingState) return false;

		const key = String(entry.translation_key || this._hass?.entities?.[entry.entity_id]?.translation_key || "").toLowerCase();
		const deviceClass = String(state?.attributes?.device_class || "").toLowerCase();
		const unit = String(state?.attributes?.unit_of_measurement || "").trim().toLowerCase();
		if (rule.excludedKeys?.includes(key)) return false;
		if (rule.translationKey && key !== rule.translationKey) return false;
		if (rule.deviceClass && deviceClass !== rule.deviceClass) return false;
		if (rule.units && !rule.units.includes(String(state?.attributes?.unit_of_measurement || "").trim())) return false;

		if (rule.match === "storage" || rule.match === "raid") {
			const text = [entry.translation_key, entry.entity_id, entry.name, entry.original_name, state?.attributes?.friendly_name]
				.filter(Boolean).join(" ").toLowerCase();
			if (rule.match === "raid") return /raid/.test(text);

			const sizeStorage = state?.attributes?.state_class === "measurement" && deviceClass === "data_size" && /free|available|libre|storage|disk/.test(text);
			const percentStorage = unit === "%" && /free.?space|espace.?libre|storage.?free|disk.?free/.test(text);
			return sizeStorage || percentStorage;
		}

		return true;
	}

	_discoverEntities(ruleName) {
		const rule = FREEBOX_DISCOVERY_RULES[ruleName];
		if (!rule) return [];
		return [...new Set(this._getDiscoveryCandidates(rule)
			.filter((entry) => this._matchesDiscoveryRule(entry, rule))
			.map((entry) => entry.entity_id))].sort();
	}

	_discoverEntity(ruleName) {
		return this._discoverEntities(ruleName)[0];
	}

	_findBandwidthEntity(direction) {
		return this._discoverEntity(direction) || this._findLegacyBandwidthEntity(direction);
	}

	_findWanStatus() {
		return this._discoverEntity("wanStatus") || this._findLegacyWanStatus();
	}

	_findLegacyBandwidthEntity(direction) {
		const deviceId = this._getSelectedDeviceId();
		if (!deviceId) return undefined;
		const registry = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {});
		const expectedKey = direction === "download" ? "rate_down" : "rate_up";
		const directionPattern = direction === "download" ? /download|téléchargement|telechargement|downstream/ : /upload|envoi|upstream/;
		const speedPattern = direction === "download" ? /download_speed|download_rate|vitesse_de_telechargement|rate_down/ : /upload_speed|upload_rate|vitesse_d_envoi|rate_up/;
		const candidates = registry.filter((entry) => entry?.device_id === deviceId && !entry.disabled_by && entry.entity_id?.startsWith("sensor.")).map((entry) => {
			const state = this._hass?.states?.[entry.entity_id];
			if (!state) return null;
			const key = String(entry.translation_key || this._hass?.entities?.[entry.entity_id]?.translation_key || "").toLowerCase();
			const text = [entry.entity_id, entry.name, entry.original_name, state.attributes?.friendly_name].filter(Boolean).join(" ").toLowerCase();
			const unit = String(state.attributes?.unit_of_measurement || "").trim();
			const rateUnit = ["bit/s", "kbit/s", "Mbit/s", "Gbit/s", "B/s", "kB/s", "MB/s", "GB/s", "KiB/s", "MiB/s"].includes(unit);
			if (!rateUnit || (key !== expectedKey && !directionPattern.test(`${key} ${text}`))) return null;
			// Confirmed Freebox capacity keys must never feed live values or Recorder graphs.
			if (["bandwidth_down", "bandwidth_up", "port_link_speed", "port_rx_rate", "port_tx_rate"].includes(key)) return null;
			const explicitCapacity = /(?:^|[_\s-])(?:max|maximum|capacity|limit|capacity_down|capacity_up)(?:$|[_\s-])/.test(`${key} ${text}`);
			if (key !== expectedKey && explicitCapacity) return null;
			const score = key === expectedKey ? 1000 : speedPattern.test(`${key} ${text}`) ? 500 : 100;
			return { entityId: entry.entity_id, score };
		}).filter(Boolean).sort((a, b) => b.score - a.score || a.entityId.localeCompare(b.entityId));
		return candidates[0]?.entityId;
	}

	_discoverFreeboxEntities() {
		const selectedDeviceId = this._getSelectedDeviceId();
		const registry = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {});
		const source = this._entityRegistry.length ? this._entityRegistry : this._hass?.entities;
		if (this._discoveryRegistrySource === source && this._discoveryDeviceId === selectedDeviceId && this._discoveryResult) return this._discoveryResult;
		const integrationDeviceIds = this._getIntegrationDeviceIds();
		const result = { hardwareTemperatures: [], hardwareFans: [], hardwareStorage: [], hardwareRaid: [], trackers: [] };
		const mainCandidates = registry.filter((entry) => entry?.entity_id && entry.device_id === selectedDeviceId);
		const integrationCandidates = registry.filter((entry) => entry?.entity_id && integrationDeviceIds.has(entry.device_id));
		const trackerIds = new Set(this._discoverEntities("trackers"));
		const trackerCandidates = integrationCandidates.filter((entry) => trackerIds.has(entry.entity_id));
		const activeCandidates = mainCandidates.filter((entry) => !entry.disabled_by);
		const assign = (key, entry) => { result[key] ??= entry.entity_id; };
		result.trackers = trackerCandidates;
		for (const entry of activeCandidates) {
			const state = this._hass?.states?.[entry.entity_id];
			if (!state) continue;
			const domain = entry.entity_id.split(".")[0];
			const translationKey = String(entry.translation_key || "").toLowerCase();
			const deviceClass = String(state.attributes?.device_class || "").toLowerCase();
			const unit = String(state.attributes?.unit_of_measurement || "").trim().toLowerCase();
			const text = [translationKey, entry.entity_id, entry.name, entry.original_name, state.attributes?.friendly_name].filter(Boolean).join(" ").toLowerCase();

			if (domain === "sensor" && deviceClass === "duration" && unit === "s") assign("uptime", entry);
			if (domain === "sensor" && state.attributes?.state_class === "measurement" && unit === "calls") assign("missedCalls", entry);
			if (domain === "switch" && /wifi|wi-fi/.test(translationKey || text)) assign("wifi", entry);
			if (domain === "button" && /reboot|restart|redemarrer|redémarrer/.test(translationKey || text)) assign("reboot", entry);
			if (domain === "button" && /mark.*calls?.*read|marquer.*appels?.*lus?/.test(translationKey || text)) assign("missedCallsReset", entry);
		}
		for (const key of ["hardwareTemperatures", "hardwareFans", "hardwareStorage", "hardwareRaid"]) {
			result[key] = this._discoverEntities(key);
		}

		// Prefer confirmed metadata while retaining the original name/unit fallbacks.
		for (const key of ["missedCalls", "missedCallsReset", "wifi", "reboot"]) {
			result[key] = this._discoverEntity(key) || result[key];
		}
		result.download = this._findBandwidthEntity("download");
		result.upload = this._findBandwidthEntity("upload");
		result.uptime ??= this._discoverEntity("uptime") || this._getMatchedUpnpUptimeEntity() || undefined;
		this._discoveryRegistrySource = source;
		this._discoveryDeviceId = selectedDeviceId;
		this._discoveryResult = result;
		return result;
	}

	_find(domain, terms) {
		const entities = this._getDeviceEntities();
		return entities.find((entityId) => {
			const state = this._hass.states[entityId];
			if (!state || !entityId.startsWith(`${domain}.`)) {
				return false;
			}
			const text = `${entityId} ${state.attributes.friendly_name || ""} ${state.attributes.device_class || ""}`.toLowerCase();
			return terms.some((term) => text.includes(term));
		});
	}

	_getSelectedDeviceInfo() {
		const selectedDeviceId = this._getSelectedDeviceId();
		if (!selectedDeviceId) return {};
		const devices = this._deviceRegistry.length
			? this._deviceRegistry
			: Object.values(this._hass?.devices || {});
		const device = devices.find((item) => item.id === selectedDeviceId);
		return { model: device?.model || "", hw_version: device?.hw_version || "" };
	}

	_getFreeboxModel() {
		const { model = "", hw_version = "" } = this._getSelectedDeviceInfo();
		const text = `${model} ${hw_version}`.toLowerCase();

		if (/\bv9\b/i.test(text)) return "Freebox Ultra";
		if (/\bv8\b/i.test(text)) return "Freebox Pop";
		if (/\bv7\b/i.test(text)) return "Freebox Delta";
		if (/\bv6\b/i.test(text)) return "Freebox Revolution";
		if (/mini/i.test(text)) return "Freebox mini 4K";

		return model || "Freebox";
	}

	_getInternetInfo() {
		const entities = this._getDeviceEntities();
		const info = {};
		const aliases = {
			source_type: ["source_type"],
			mac: ["mac"],
			ipv4: ["IPv4"],
			ipv6: ["IPv6"],
			connection_type: ["connection_type"],
			uptime: ["uptime"],
			firmware_version: ["firmware_version"],
			serial: ["serial"],
		};

		for (const entityId of entities) {
			const state = this._hass.states[entityId];
			if (!state)
				continue;

			for (const [key, keys] of Object.entries(aliases)) {
				if (info[key] !== undefined)
					continue;

				for (const attribute of keys) {
					const value = state.attributes?.[attribute];
					if (value !== undefined && value !== null && value !== "") {
						info[key] = value;
						break;
					}
				}
			}
		}

		return info;
	}

	_formatUptime(value) {
		const seconds = Number(value);
		if (!Number.isFinite(seconds) || seconds < 0)
			return "—";

		const days = Math.floor(seconds / 86400);
		const hours = Math.floor((seconds % 86400) / 3600);
		return `${days}d ${hours}h`;
	}

	_formatUptimeStart(value) {
		if (value === undefined || value === null || value === "") return "—";
		const startedAt = Date.parse(String(value));
		if (!Number.isFinite(startedAt) || startedAt > Date.now()) return "—";
		return this._formatUptime((Date.now() - startedAt) / 1000);
	}

	_getUptimeDisplay(e, info) {
		if (e?.uptime) return this._formatUptime(this._hass.states[e.uptime]?.state);
		return info?.uptime !== undefined ? this._formatUptimeStart(info.uptime) : "";
	}

	_findLegacyWanStatus() {
		const selectedDeviceId = this._getSelectedDeviceId();
		if (!selectedDeviceId) return undefined;
		const linkedUpnpDeviceId = this._getMatchingUpnpDeviceId();
		const allowedDeviceIds = new Set([selectedDeviceId, linkedUpnpDeviceId].filter(Boolean));
		const registry = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {});
		const candidates = registry
			.filter((entity) => entity?.entity_id && allowedDeviceIds.has(entity.device_id) && !entity.disabled_by)
			.filter((entity) => entity.entity_id.startsWith("sensor.") || entity.entity_id.startsWith("binary_sensor."))
			.map((entity) => {
				const state = this._hass.states[entity.entity_id];
				if (!state) return null;
				const connectivity = String(state.attributes?.device_class || "").toLowerCase() === "connectivity";
				const connectionState = entity.device_id === selectedDeviceId && entity.entity_id.startsWith("sensor.") && entity.platform === "freebox" && (entity.translation_key === "connection_state" || /(?:^|_)connection_state$/.test(entity.entity_id));
				if (!connectivity && !connectionState) return null;
				// Ethernet/Freeplug/SFP links describe local ports, not the WAN connection.
				if (!connectionState && (entity.translation_key === "port_link" || /(?:ethernet|freeplug|sfp)[_\s-].*link/.test(entity.entity_id))) return null;
				const text = [entity.translation_key, entity.entity_id, entity.name, entity.original_name, state.attributes?.friendly_name, state.attributes?.device_class].filter(Boolean).join(" ").toLowerCase();
				let score = 0;
				if (entity.device_id === selectedDeviceId) score += 200;
				else if (entity.device_id === linkedUpnpDeviceId) score += 100;
				if (connectivity) score += 80;
				if (connectionState) score += 500;
				if (entity.entity_id.startsWith("binary_sensor.")) score += 30;
				if (/wan[_\s-]?status/.test(text)) score += 100;
				if (/état du réseau étendu|etat du reseau etendu|wide area network/.test(text)) score += 90;
				if (/\bwan\b/.test(text)) score += 60;
				if (/connectivity|connection|connexion|connected|online/.test(text)) score += 20;
				return score > 0 ? { entityId: entity.entity_id, score } : null;
			})
			.filter(Boolean)
			.sort((a, b) => b.score - a.score || a.entityId.localeCompare(b.entityId));
		return candidates[0]?.entityId;
	}

	_findMissedCalls() {
		const candidates = this._getMainDeviceEntityIds().filter((entityId) => {
			if (!entityId.startsWith("sensor."))
				return false;
			const attributes = this._hass.states[entityId]?.attributes || {};
			return attributes.state_class === "measurement"
				&& String(attributes.unit_of_measurement || "").trim().toLowerCase() === "calls";
		});

		return candidates.find((id) => /missed|manque/i.test(`${id} ${this._hass.states[id]?.attributes?.friendly_name || ""}`))
			|| candidates[0];
	}

	_findMissedCallsReset() {
		const candidates = this._getMainDeviceEntityIds().filter((id) => id.startsWith("button."));
		const text = (id) => `${id} ${this._hass.states[id]?.attributes?.friendly_name || ""}`.toLowerCase();

		return candidates.find((id) => /mark[_\s-]*calls?[_\s-]*(as[_\s-]*)?read/.test(text(id)))
			|| candidates.find((id) => /marquer[_\s-]*(les[_\s-]*)?appels?[_\s-]*(comme[_\s-]*)?lus?/.test(text(id)));
	}

	_resolveEntities() {
		const discovered = this._discoverFreeboxEntities();
		const mainEntityIds = this._getMainDeviceEntityIds();
		const fallbackUptime = mainEntityIds.find((id) => /uptime|temps_de_fonctionnement/i.test(id));
		return {
			download: discovered.download,
			upload: discovered.upload,
			latency: this._config?.latency_entity && this._hass.states[this._config.latency_entity] ? this._config.latency_entity : undefined,
			packetLoss: this._config?.layout !== "compact" && this._config?.packet_loss_entity && this._hass.states[this._config.packet_loss_entity] ? this._config.packet_loss_entity : undefined,
			uptime: discovered.uptime || fallbackUptime,
			hardwareTemperatures: discovered.hardwareTemperatures.length ? discovered.hardwareTemperatures : mainEntityIds.filter((id) => this._hass.states[id]?.attributes?.device_class === "temperature"),
			hardwareFans: discovered.hardwareFans.length ? discovered.hardwareFans : mainEntityIds.filter((id) => String(this._hass.states[id]?.attributes?.unit_of_measurement || "").toLowerCase() === "rpm"),
			hardwareStorage: discovered.hardwareStorage,
			hardwareRaid: discovered.hardwareRaid,
			missedCalls: discovered.missedCalls || this._findMissedCalls(),
			missedCallsReset: discovered.missedCallsReset || this._findMissedCallsReset(),
			wifi: discovered.wifi || this._find("switch", ["wifi", "wi-fi"]),
			reboot: discovered.reboot || this._find("button", ["reboot", "restart", "redemarrer"]),
			wanStatus: this._findWanStatus(),
		};
	}

	_formatEntity(entityId, fallback = "—") {
		const state = this._hass?.states[entityId];
		if (!state || ["unknown", "unavailable"].includes(state.state)) {
			return fallback;
		}
		const value = Number(state.state);
		const formatted = Number.isFinite(value)
			? new Intl.NumberFormat(this._getLanguage(), { maximumFractionDigits: 0 }).format(value)
			: state.state;
		return `${formatted}${state.attributes.unit_of_measurement ? ` ${state.attributes.unit_of_measurement}` : ""}`;
	}

	_isValidEntityId(entityId) {
		return typeof entityId === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(entityId);
	}

	_safeIcon(icon, fallback = "mdi:devices") {
		return typeof icon === "string" && /^mdi:[a-z0-9-]+$/.test(icon) ? icon : fallback;
	}

	_handleClick(event) {
		const entityId = event.currentTarget?.dataset?.entity;
		const action = event.currentTarget?.dataset?.action;
		if (!this._hass || !this._isValidEntityId(entityId) || !["reset_calls", "wifi", "toggle", "reboot"].includes(action))
			return;

		if (action === "reset_calls") {
			this._hass.callService("button", "press", { entity_id: entityId });
			return;
		}

		if (action === "wifi") {
			const wifiOn = this._hass.states[entityId]?.state === "on";
			const message = wifiOn ? this._t("confirm_wifi_off") : this._t("confirm_wifi_on");
			if (window.confirm(message))
				this._hass.callService("homeassistant", "toggle", { entity_id: entityId });
			return;
		}

		if (action === "toggle") {
			this._hass.callService("homeassistant", "toggle", { entity_id: entityId });
			return;
		}

		if (action === "reboot" && window.confirm(this._t("confirm_reboot_popup")))
			this._hass.callService("button", "press", { entity_id: entityId });
	}

	_parseTrackerTimestamp(value) {
		if (value === undefined || value === null || value === "") return null;
		const numeric = Number(value);
		const timestamp = Number.isFinite(numeric)
			? (numeric < 100000000000 ? numeric * 1000 : numeric)
			: Date.parse(value);
		return Number.isFinite(timestamp) ? timestamp : null;
	}

	_trackerConnectionTimestamp(state, connected) {
		if (!state) return null;
		// While home, last_changed remains fixed until the device leaves home.
		if (connected) return this._parseTrackerTimestamp(state.last_changed);
		// While away, Freebox last_time_reachable is the actual last reachable time.
		return this._parseTrackerTimestamp(state.attributes?.last_time_reachable);
	}

	_formatTrackerConnectionTimestamp(timestamp) {
		if (!Number.isFinite(timestamp)) return "";
		return this._formatGraphDateTime(new Date(timestamp));
	}

	_escapeCsvValue(value) {
		const text = String(value ?? "");
		return /[;"\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
	}

	_exportTrackerCsv(type, items) {
		if (!["connected", "away"].includes(type) || !Array.isArray(items) || !items.length) return;
		const rows = [
			[this._t("csv_device"), this._t("csv_date"), this._t("csv_time"), this._t("csv_mac"), this._t("csv_ip")],
			...items.map((item) => {
				if (!Number.isFinite(item.connectionTimestamp)) return [item.name, "", "", item.mac, item.ip];
				const value = new Date(item.connectionTimestamp);
				return [item.name, this._formatGraphDate(value), this._formatGraphTime(value, "popup"), item.mac, item.ip];
			}),
		];
		const csv = `\uFEFF${rows.map((row) => row.map((value) => this._escapeCsvValue(value)).join(";")).join("\r\n")}\r\n`;
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `freebox-${type === "connected" ? "connected" : "disconnected"}-devices-${new Date().toISOString().replace(/[:.]/g, "-")}.csv`;
		document.body.appendChild(link);
		link.click();
		link.remove();
		setTimeout(() => URL.revokeObjectURL(url), 0);
	}

	_getScopedNetworkTrackers() {
		const trackerIds = new Set(this._discoverEntities("trackers"));
		const devices = this._getDeviceRegistry();
		const deviceById = new Map(devices.map((device) => [device.id, device]));
		const registry = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {});
		return registry
			.filter((entity) => trackerIds.has(entity.entity_id))
			.map((entity) => ({ ...entity, scopedDevice: deviceById.get(entity.device_id) || null }))
			.sort((a, b) => a.entity_id.localeCompare(b.entity_id));
	}

	_getWifiRepeaters() {
		const seen = new Set();
		const normalize = (value) => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[_-]+/g, " ");
		const isRepeater = (value) => /(?:^|\s)(?:repeteur|repeater)(?:\s|$)/.test(normalize(value));
		return this._getScopedNetworkTrackers().flatMap((entity) => {
			if (entity.disabled_by || entity.scopedDevice?.disabled_by || entity.platform !== "freebox") return [];
			if (!isRepeater(entity.original_name) && !isRepeater(entity.scopedDevice?.name) && !isRepeater(entity.entity_id)) return [];
			const key = entity.device_id || entity.entity_id;
			if (seen.has(key)) return [];
			seen.add(key);
			const state = this._hass?.states?.[entity.entity_id];
			const connection = (entity.scopedDevice?.connections || []).find((item) => item?.[0] === "mac");
			return [{
				entityId: entity.entity_id,
				name: state?.attributes?.friendly_name || entity.name || entity.original_name || entity.entity_id,
				status: state?.state === "home" ? "connected" : state?.state === "not_home" ? "disconnected" : "unknown",
				mac: state?.attributes?.mac || connection?.[1] || "",
				lastConnection: state?.attributes?.last_time_reachable || "",
			}];
		});
	}

	_repeaterTile(repeater) {
		const statusKey = repeater.status === "connected" ? "repeater_connected" : repeater.status === "disconnected" ? "repeater_disconnected" : "repeater_unknown";
		const timestamp = this._parseTrackerTimestamp(repeater.lastConnection);
		const date = Number.isFinite(timestamp) ? this._formatGraphDateTime(new Date(timestamp)) : "";
		return `<div class="hardware-tile repeater-tile ${repeater.status}">
			<button type="button" class="repeater-heading" data-more-info="${this._escape(repeater.entityId)}"><svg class="repeater-device" viewBox="0 0 80 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
				<path d="M4 17 H76 V30 C76 40 60 45 40 45 C20 45 4 40 4 30 Z" fill="#BFC1C1"/>
				<ellipse cx="40" cy="17" rx="36" ry="13" fill="#E7E8E8"/>
				<g transform="translate(0 3)">
					<path d="M35 33 Q40 29 45 33 M37.5 36 Q40 34 42.5 36" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
					<circle cx="40" cy="38.5" r="0.9" fill="#FFFFFF"/>
				</g>
			</svg><strong class="repeater-name">${this._escape(repeater.name)}</strong></button>
            <div class="repeater-details">
                <small class="repeater-row repeater-state"><em>Status</em><span class="repeater-status-value">${this._escape(this._t(statusKey))}</span></small>
                ${repeater.mac ? `<small class="repeater-row"><em>MAC</em><button type="button" class="repeater-copy-value" data-copy-value="${this._escape(repeater.mac)}" title="${this._escape(this._t("copy_value"))}" aria-label="${this._escape(this._t("copy_value"))}"><span>${this._escape(repeater.mac)}</span></button></small>` : ""}
                ${date ? `<small class="repeater-row repeater-last-connection"><em>${this._escape(this._t("repeater_last_connection"))}</em><button type="button" class="repeater-copy-value" data-copy-value="${this._escape(date.replace(" · ", " "))}" title="${this._escape(this._t("copy_value"))}" aria-label="${this._escape(this._t("copy_value"))}"><span>${this._escape(date)}</span></button></small>` : ""}
            </div>
        </div>`;
	}

	_getTrackerData() {
		const stats = { total: 0, home: 0, away: 0, disabled: 0 };
		const connectedNames = [];
		const awayNames = [];
		for (const entity of this._getScopedNetworkTrackers()) {
			const state = this._hass.states[entity.entity_id];
			const device = entity.scopedDevice;
			const disabled = Boolean(entity.disabled_by || device?.disabled_by);
			const name = state?.attributes?.friendly_name || entity.name || entity.original_name || entity.entity_id;
			const macConnection = (device?.connections || []).find((connection) => connection?.[0] === "mac");
			const mac = String(state?.attributes?.mac || macConnection?.[1] || "").trim();
			const ip = String(state?.attributes?.ip || "").trim();
			stats.total += 1;
			if (disabled) {
				stats.disabled += 1;
			} else if (state?.state === "home") {
				stats.home += 1;
				connectedNames.push({ name, mac, ip, icon: this._safeIcon(state?.attributes?.icon), connectionTimestamp: this._trackerConnectionTimestamp(state, true) });
			} else {
				stats.away += 1;
				awayNames.push({ name, mac, ip, icon: this._safeIcon(state?.attributes?.icon), connectionTimestamp: this._trackerConnectionTimestamp(state, false) });
			}
		}
		const sortNames = (a, b) => String(a.name).localeCompare(String(b.name), this._getLanguage(), { sensitivity: "base" });
		connectedNames.sort(sortNames);
		awayNames.sort(sortNames);
		return { stats, connectedNames, awayNames };
	}

	_updateLiveDom() {
		if (!this.shadowRoot?.querySelector("ha-card")) return this._render();
		const e = this._resolveEntities();
		// Frequent bandwidth and latency values: patch text and gauges only.
		for (const [type, entityId] of [["download", e.download], ["upload", e.upload], ["latency", e.latency]]) {
			if (!entityId) continue;
			const current = this.shadowRoot.querySelector(`.internet-metric.${type}`);
			const markup = type === "latency" ? this._latencyMetric(entityId) : this._speedMetric(entityId, type);
			if (!current || !markup) continue;
			const template = document.createElement("template"); template.innerHTML = markup.trim(); const fresh = template.content.firstElementChild;
			const value = current.querySelector(".metric-copy strong"), nextValue = fresh?.querySelector(".metric-copy strong");
			const small = current.querySelector(".metric-copy small"), nextSmall = fresh?.querySelector(".metric-copy small");
			const gauge = current.querySelector(".metric-value"), nextGauge = fresh?.querySelector(".metric-value");
			if (value && nextValue) value.textContent = nextValue.textContent;
			if (small && nextSmall) small.textContent = nextSmall.textContent;
			if (gauge && nextGauge) gauge.setAttribute("style", nextGauge.getAttribute("style") || "");
		}

		for (const port of this._getNetworkPorts()) {
			const tile = [...this.shadowRoot.querySelectorAll(".network-port-tile")].find((element) => element.dataset.portId === port.id);
			if (!tile) continue;
			const { connected, speed } = this._getNetworkPortState(port);
			tile.classList.toggle("connected", connected === true);
			tile.classList.toggle("disconnected", connected === false);
			tile.classList.toggle("unknown", connected === null);
			tile.classList.toggle("has-traffic", connected === true && this._getPortTraffic(port).active);
			const status = tile.querySelector(".network-port-status");
			const value = tile.querySelector(".network-port-speed");
			if (status) status.textContent = this._t(connected === true ? "connected" : connected === false ? "disconnected" : "unavailable");
			if (value) value.textContent = `(${speed || (connected === true ? this._t("port_unknown") : "—")})`;
			tile.setAttribute("aria-label", `${port.label}, ${status?.textContent || ""}, ${value?.textContent || ""}`);
			const graph = tile.querySelector(".port-mini-chart");
			const markup = this._portMiniGraph(port);
			if (!markup) {
				graph?.remove();
			} else {
				const template = document.createElement("template");
				template.innerHTML = markup;
				if (graph) graph.replaceWith(template.content.firstElementChild);
				else tile.appendChild(template.content.firstElementChild);
			}
		}
		this.shadowRoot.querySelectorAll("[data-more-info]").forEach((element) => {
			const entityId = element.dataset.moreInfo;
			if (!entityId || !this._hass.states[entityId]) return;
			if (element.matches(".compact-metric")) {
				const strong = element.querySelector("strong");
				const value = element.classList.contains("download") || element.classList.contains("upload") ? this._formatSpeed(entityId) : this._formatEntity(entityId);
				if (strong) strong.textContent = value;
			}
		});
		const root = this.shadowRoot;
		const repeaters = this._getWifiRepeaters();
		for (const repeater of repeaters) {
			const tile = [...root.querySelectorAll(".repeater-tile")].find((node) => node.querySelector(".repeater-heading")?.dataset.moreInfo === repeater.entityId);
			if (!tile) continue;
			const statusKey = repeater.status === "connected" ? "repeater_connected" : repeater.status === "disconnected" ? "repeater_disconnected" : "repeater_unknown";
			const status = tile.querySelector(".repeater-status-value");
			if (status) status.textContent = this._t(statusKey);
			tile.classList.remove("connected", "disconnected", "unknown");
			tile.classList.add(repeater.status);
			const name = tile.querySelector(".repeater-name");
			if (name) name.textContent = repeater.name;
			const mac = tile.querySelector(".repeater-row:not(.repeater-state):not(.repeater-last-connection) .repeater-copy-value");
			if (mac) { mac.dataset.copyValue = repeater.mac || ""; if (!mac.classList.contains("copied")) mac.querySelector("span").textContent = repeater.mac || ""; }
			const timestamp = this._parseTrackerTimestamp(repeater.lastConnection);
			const date = Number.isFinite(timestamp) ? this._formatGraphDateTime(new Date(timestamp)) : "";
			const last = tile.querySelector(".repeater-last-connection .repeater-copy-value");
			if (last) { last.dataset.copyValue = date.replace(" · ", " "); if (!last.classList.contains("copied")) last.querySelector("span").textContent = date; }
		}
		const row = [...root.querySelectorAll(".system-info-panel .detail")].find((node) => node.textContent?.includes(this._t("wifi_repeaters")));
		if (row) {
			const connected = repeaters.filter((repeater) => repeater.status === "connected").length;
			const value = row.querySelector("strong");
			if (value) {
				value.textContent = `${connected}/${repeaters.length}`;
				value.classList.toggle("danger", connected !== repeaters.length);
				row.classList.toggle("danger", connected !== repeaters.length);
				row.querySelector("ha-icon")?.classList.toggle("danger", connected !== repeaters.length);
			}
		}
	}
	async _copyToClipboard(value, element) {
		const text = String(value ?? "");
		if (!text) return;
		try {
			if (navigator.clipboard?.writeText) {
				await navigator.clipboard.writeText(text);
			} else {
				const textarea = document.createElement("textarea");
				textarea.value = text;
				textarea.setAttribute("readonly", "");
				textarea.style.position = "fixed";
				textarea.style.opacity = "0";
				document.body.appendChild(textarea);
				textarea.select();
				document.execCommand("copy");
				textarea.remove();
			}
		} catch (error) {
			console.warn("[freebox-card] Unable to copy System value", error);
			return;
		}
		if (!element) return;
		const valueElement = element.querySelector("span");
		const previousTitle = element.title;
		const previousText = valueElement?.textContent ?? text;
		clearTimeout(element._freeboxCopyFeedbackTimer);
		element.classList.add("copied");
		element.title = this._t("copied");
		element.setAttribute("aria-label", this._t("copied"));
		if (valueElement) valueElement.textContent = `${this._t("copied")} ✓`;
		element._freeboxCopyFeedbackTimer = setTimeout(() => {
			element.classList.remove("copied");
			if (valueElement) valueElement.textContent = previousText;
			element.title = previousTitle;
			element.setAttribute("aria-label", previousTitle);
		}, 1200);
	}

	_navigateToRepeaters() {
		const section = this.shadowRoot?.querySelector('section.panel[data-section-key="hardware"]');
		if (!section) return;
		if (this._config.layout === "single") {
			if (!this._applySingleSection("hardware")) return;
			this._saveActiveSection();
		} else if (this._collapsedSections.hardware === true) {
			this._collapsedSections = { ...this._collapsedSections, hardware: false };
			this._applyCollapsedSections();
			this._saveCollapsedSections();
		}
		if (this._collapsedSections.hardware_wifi_repeaters === true) {
			this._collapsedSections = { ...this._collapsedSections, hardware_wifi_repeaters: false };
			this._applyCollapsedSections();
			this._saveCollapsedSections();
		}
		requestAnimationFrame(() => {
			const grid = section.querySelector(".repeaters-grid");
			grid?.closest(".hardware-group")?.scrollIntoView({ behavior: "smooth", block: "start" });
		});
	}

	_bindInteractiveElements(root = this.shadowRoot) {
		if (!root._portRateClickBound) {
			root._portRateClickBound = true;
			root.addEventListener("click", (event) => {
				const target = event.target.closest?.("[data-port-more-info]");
				if (!target || !root.contains(target)) return;
				const entityId = target.dataset.portMoreInfo;
				if (!this._isValidEntityId(entityId)) return;
				event.stopPropagation();
				this.dispatchEvent(new CustomEvent("hass-more-info", {
					detail: { entityId }, bubbles: true, composed: true,
				}));
			});
		}
		root.querySelectorAll("[data-hardware-group-toggle]").forEach((button) => {
			button.addEventListener("click", () => {
				const key = `hardware_${button.dataset.hardwareGroupToggle}`;
				this._collapsedSections = { ...this._collapsedSections, [key]: this._collapsedSections[key] !== true };
				this._applyCollapsedSections();
				this._saveCollapsedSections();
			});
		});
		root.querySelectorAll("[data-repeaters-navigation]").forEach((element) => {
			const navigate = () => this._navigateToRepeaters();
			element.addEventListener("click", navigate);
			element.addEventListener("keydown", (event) => {
				if (event.key !== "Enter" && event.key !== " ") return;
				event.preventDefault();
				navigate();
			});
		});
		root.querySelectorAll("[data-action]").forEach((element) => element.addEventListener("click", (event) => { event.stopPropagation(); this._handleClick(event); }));
		root.querySelectorAll("[data-more-info]").forEach((element) => element.addEventListener("click", () => {
			const entityId = element.dataset.moreInfo;
			if (this._isValidEntityId(entityId)) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
		}));
		root.querySelectorAll("[data-copy-value]").forEach((element) => element.addEventListener("click", (event) => {
			event.preventDefault();
			event.stopPropagation();
			this._copyToClipboard(element.dataset.copyValue, element);
		}));
	}

	_applyCollapsedSections() {
		this.shadowRoot.querySelectorAll("[data-hardware-group]").forEach((group) => {
			const collapsed = this._collapsedSections[`hardware_${group.dataset.hardwareGroup}`] === true;
			group.classList.toggle("hardware-group-collapsed", collapsed);
			const title = group.querySelector("[data-hardware-group-toggle]");
			if (!title) return;
			title.setAttribute("aria-expanded", String(!collapsed));
			title.setAttribute("aria-label", `${this._t(collapsed ? "expand_section" : "collapse_section")}: ${title.querySelector("span")?.textContent || ""}`);
			title.querySelector(".hardware-group-chevron")?.setAttribute("icon", `mdi:chevron-${collapsed ? "right" : "up"}`);
		});
		this.shadowRoot.querySelectorAll("details[data-tracker-list]").forEach((element) => {
			const key = `tracker_${element.dataset.trackerList}_open`;
			const open = this._collapsedSections[key] === true;
			if (element.open !== open) element.open = open;
		});
		this.shadowRoot.querySelectorAll("section.panel[data-section-key]").forEach((section) => {
			const key = section.dataset.sectionKey;
			const collapsed = this._collapsedSections[key] === true;
			section.classList.toggle("section-collapsed", collapsed);
			const title = section.querySelector(":scope > .section-title");
			if (!title) return;
			title.setAttribute("aria-expanded", String(!collapsed));
			title.setAttribute("aria-label", this._t(collapsed ? "expand_section" : "collapse_section"));
			const chevron = title.querySelector(":scope > .section-collapse-chevron");
			if (chevron) chevron.setAttribute("icon", `mdi:chevron-${collapsed ? "right" : "up"}`);
		});
	}

	_render() {
		if (!this.shadowRoot || !this._config) {
			return;
		}
		this.shadowRoot.querySelectorAll("details[data-tracker-list]").forEach((element) => {
			const key = `tracker_${element.dataset.trackerList}_open`;
			this._collapsedSections = { ...this._collapsedSections, [key]: element.open };
		});
		this._sharedHistoryWindow = null;
		this._sharedHistoryTicks = null;
		const e = this._hass ? this._resolveEntities() : {};
		const internetInfo = this._hass ? this._getInternetInfo() : {};
		const selectedDeviceId = this._hass ? this._getSelectedDeviceId() : "";
		const entities = this._hass ? this._getDeviceEntities() : [];
		const trackerData = this._hass
			? this._getTrackerData()
			: { stats: { total: 0, home: 0, away: 0, disabled: 0 }, connectedNames: [], awayNames: [] };
		const trackerStats = trackerData.stats;
		const defaultSectionOrder = ["internet", "system", "hardware", "telephony", "devices", "debug"];
		const configuredOrder = Array.isArray(this._config.section_order) ? this._config.section_order : [];
		const sectionOrder = [...new Set([...configuredOrder, ...defaultSectionOrder])].filter((key) => defaultSectionOrder.includes(key));
		const sections = {
			internet: () => this._config.show_internet && (e.download || e.upload || e.latency || e.packetLoss) ? this._internetSection(e, internetInfo) : "",
			system: () => this._config.show_system ? this._systemInfoSection(e, internetInfo) : "",
			hardware: () => this._config.show_hardware ? this._hardwareSection(e) : "",
			telephony: () => this._config.show_telephony ? this._telephonySection(e) : "",
			devices: () => this._config.show_devices && trackerStats.total ? this._deviceTrackersSection(trackerStats, trackerData.connectedNames, trackerData.awayNames) : "",
			debug: () => this._config.show_debug ? this._debugSection() : "",
		};
		const sectionIcons = { internet: "mdi:speedometer", system: "mdi:server", hardware: "mdi:memory", telephony: "mdi:phone", devices: "mdi:devices", debug: "mdi:bug-outline" };
		const singleLayout = this._config.layout === "single";
		const compactLayout = this._config.layout === "compact";
		const renderedSections = compactLayout ? {} : Object.fromEntries(sectionOrder.map((key) => [key, sections[key]()]));
		const availableSections = compactLayout ? [] : sectionOrder.filter((key) => renderedSections[key]);
		const activeSection = availableSections.includes(this._activeSection) ? this._activeSection : (availableSections[0] || "");
		if (singleLayout && activeSection && activeSection !== this._activeSection) this._activeSection = activeSection;
		const sectionNavigation = singleLayout && availableSections.length > 1
			? `<nav class="section-navigation" aria-label="Sections" style="--section-count:${availableSections.length}">${availableSections.map((key) => `<button type="button" class="section-navigation-item section-navigation-${key}${key === activeSection ? " active" : ""}" data-section-navigation="${key}" aria-pressed="${key === activeSection}" title="${this._escape(this._t(key === "devices" ? "device_trackers" : key))}"><ha-icon icon="${sectionIcons[key]}"></ha-icon><span>${escapeHtml(this._t(key === "devices" ? "device_trackers" : key))}</span></button>`).join("")}</nav>`
			: "";
		const sectionContent = compactLayout
			? this._compactLayout(e, internetInfo, trackerStats)
			: availableSections.map((key) => renderedSections[key]).join("");
		const compactHeaderActionItems = compactLayout ? [
			this._config.show_admin_console_button !== false ? `<a class="system-action admin-console-action" href="${this._escape(this._getAdminConsoleUrl())}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(this._t("admin_console"))}" aria-label="${escapeHtml(this._t("admin_console"))}"><ha-icon icon="mdi:monitor-dashboard"></ha-icon></a>` : "",
			this._config.show_wifi_button !== false && isEntityAvailable(this._hass, e.wifi) ? `<button type="button" class="system-action wifi ${this._hass.states[e.wifi]?.state === "on" ? "active" : ""}" data-action="wifi" data-entity="${this._escape(e.wifi)}" title="${escapeHtml(this._t("wifi"))}" aria-label="${escapeHtml(this._t("wifi"))}"><ha-icon icon="${this._hass.states[e.wifi]?.state === "on" ? "mdi:wifi" : "mdi:wifi-off"}"></ha-icon></button>` : "",
			this._config.show_reboot_button !== false && isRebootAvailable(this._hass, e.reboot) ? `<button type="button" class="system-action reboot-action" data-action="reboot" data-entity="${this._escape(e.reboot)}" title="${escapeHtml(this._t("reboot"))}" aria-label="${escapeHtml(this._t("reboot"))}"><ha-icon icon="mdi:restart"></ha-icon></button>` : "",
		].filter(Boolean) : [];
		const compactHeaderActions = compactHeaderActionItems.length
			? `<span class="system-actions compact-header-actions">${compactHeaderActionItems.join("")}</span>`
			: "";
		this.shadowRoot.innerHTML = `
			<style>${this._styles()}</style>
			<ha-card class="${[this._config.show_card_background ? "" : "no-card-background", this._hass?.themes?.darkMode ? "dark-theme" : "light-theme"].filter(Boolean).join(" ")}" style="--freebox-accent:var(--primary-color)">
				${this._config.show_header ? `<header><div class="brand-icon"><ha-icon icon="mdi:router-wireless"></ha-icon></div><h2>${this._escape(this._config.name || this._t("name"))}</h2>${compactHeaderActions}</header>` : compactLayout && compactHeaderActions ? `<div class="compact-actions-only">${compactHeaderActions}</div>` : ""}
				${!selectedDeviceId && !entities.length ? `<div class="empty"><ha-icon icon="mdi:router-wireless-settings"></ha-icon>${escapeHtml(this._t("no_device"))}</div>` : ""}
				${selectedDeviceId && !entities.length ? `<div class="empty"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${escapeHtml(this._t("no_entities"))}</div>` : ""}
				${singleLayout && this._config.show_card_background !== false ? sectionNavigation : ""}<div class="content${singleLayout ? " single-section-content" : ""}">${singleLayout && this._config.show_card_background === false && sectionNavigation ? `<div class="single-section-panel-shell">${sectionNavigation}<div class="single-section-panel-content">${sectionContent}</div></div>` : sectionContent}</div>
			</ha-card>`;
		this._lastTrackerDisplaySignature = this._trackerDisplaySignature();
		this._bindInteractiveElements();
		this._applyCollapsedSections();
		this.shadowRoot.querySelectorAll("details[data-debug-group]").forEach((element) => {
			element.addEventListener("toggle", () => {
				this._debugGroupsOpen[element.dataset.debugGroup] = element.open;
			});
		});
		this.shadowRoot.querySelectorAll("[data-debug-export]").forEach((button) => {
			button.addEventListener("click", (event) => {
				event.preventDefault();
				event.stopPropagation();
				this._exportDebugGroup(button.dataset.debugExport);
			});
		});
		this.shadowRoot.querySelectorAll("[data-tracker-export]").forEach((button) => {
			button.addEventListener("click", (event) => {
				event.preventDefault();
				event.stopPropagation();
				const type = button.dataset.trackerExport;
				this._exportTrackerCsv(type, type === "connected" ? trackerData.connectedNames : trackerData.awayNames);
			});
		});

		this.shadowRoot.querySelectorAll("details[data-tracker-list]").forEach((element) => {
			element.addEventListener("toggle", () => {
				const key = `tracker_${element.dataset.trackerList}_open`;
				if (this._collapsedSections[key] === element.open) return;
				this._collapsedSections = { ...this._collapsedSections, [key]: element.open };
				this._saveCollapsedSections();
			});
		});
		this._initializeSectionNavigation();
		if (singleLayout) this._applySingleSection(activeSection);
		if (!singleLayout && !compactLayout) this._initializeCollapsibleSections();
		this._initializeBandwidthHistoryTooltip();
		this._initializeBandwidthHistoryAxis();
		this._initializeNetworkQualityChart();
		this._initializeHistoryZoom();
		this._scheduleDataLoads(e);
	}

	_scheduleDataLoads(e) {
		if (!this._hass) return;
		queueMicrotask(() => {
			if (this._config.layout === "compact") {
				if (this._config.show_live_metrics !== false && (e.download || e.upload)) this._loadBandwidthHistory(e.download, e.upload);
				if (this._config.show_network_quality_history !== false && e.latency) this._loadNetworkQualityHistory(e.latency, undefined);
			} else {
				if (this._config.show_bandwidth_history !== false) this._loadBandwidthHistory(e.download, e.upload);
				if (this._config.show_network_quality_history !== false) this._loadNetworkQualityHistory(e.latency, e.packetLoss);
			}
			if (this.shadowRoot?.querySelector(".network-port-tile .port-mini-graph")) this._loadPortHistory();
			if (this._pendingHardwareHistory && Object.keys(this._pendingHardwareHistory).length) {
				const pending = this._pendingHardwareHistory; this._pendingHardwareHistory = null; this._loadHardwareHistory(pending);
			}
		});
	}

	_renderAdaptiveTimeAxis(axis, start, end, hours, sharedTicks = null) {
		const width = axis?.getBoundingClientRect().width || 0;
		if (!width || !Number.isFinite(start) || !Number.isFinite(end)) return [];
		const range = Math.max(end - start, 1);
		let ticks = Array.isArray(sharedTicks)
			? sharedTicks.filter((timestamp) => timestamp >= start && timestamp <= end)
			: [];
		if (!ticks.length) {
			const targetIntervals = Math.max(2, Math.min(8, Math.floor(width / 52)));
			const rawStepHours = (range / 3600000) / targetIntervals;
			const allowedSteps = [1, 2, 3, 4, 6, 8, 12, 24, 48, 72, 96, 168];
			const stepHours = allowedSteps.find((step) => step >= rawStepHours) || allowedSteps.at(-1);
			const step = stepHours * 3600000;
			const oneHour = 3600000;
			const firstTick = Math.ceil(start / oneHour) * oneHour;
			for (let tick = firstTick; tick <= end; tick += step) ticks.push(tick);
		}
		axis.innerHTML = ticks.map((timestamp) => {
			const ratio = (timestamp - start) / range;
			const label = this._formatGraphAxisTick(new Date(timestamp));
			return `<span data-ratio="${ratio}"><i aria-hidden="true"></i>${this._escape(label)}</span>`;
		}).join("");
		for (const label of axis.querySelectorAll("span[data-ratio]")) {
			const ratio = Math.min(1, Math.max(0, Number(label.dataset.ratio)));
			label.style.left = `${ratio * width}px`;
			label.style.setProperty("--tick-offset", "0px");
		}
		return ticks;
	}

	_initializeBandwidthHistoryAxis() {
		const chart = this.shadowRoot?.querySelector(".history-chart[data-history-start]");
		const axis = chart?.querySelector(".history-x");
		const svg = chart?.querySelector("svg");
		if (!chart || !axis || !svg) return;
		const start = Number(chart.dataset.historyStart);
		const end = Number(chart.dataset.historyEnd);
		const hours = Number(axis.dataset.historyHours) || 24;
		const renderAxis = () => {
			this._sharedHistoryTicks = this._renderAdaptiveTimeAxis(axis, start, end, hours);
			const qualityAxis = this.shadowRoot?.querySelector(".quality-chart .history-x");
			if (qualityAxis) this._renderAdaptiveTimeAxis(qualityAxis, start, end, hours, this._sharedHistoryTicks);
			svg.querySelectorAll(".history-hour-grid").forEach((line) => line.remove());
		};
		renderAxis();
		if (typeof ResizeObserver !== "undefined") {
			this._historyAxisObserver?.disconnect();
			this._historyAxisObserver = new ResizeObserver(renderAxis);
			this._historyAxisObserver.observe(axis);
		}
	}

	_nearestHistoryPoint(series, timestamp, tolerance = 5 * 60 * 1000) {
		if (!Array.isArray(series) || !series.length || !Number.isFinite(timestamp)) return null;
		const point = series.reduce((best, current) =>
			Math.abs(current.timestamp - timestamp) < Math.abs(best.timestamp - timestamp) ? current : best,
			series[0]);
		return Math.abs(point.timestamp - timestamp) <= tolerance ? point : null;
	}

	_historyHoverX(point, start, end, rect, chart) {
		if (!point) return null;
		const ratio = (point.timestamp - start) / Math.max(end - start, 1);
		return rect.left - chart.getBoundingClientRect().left + ratio * rect.width;
	}

	_getHistoryHoverSelection(chart, overlay, tolerance, clientX, series) {
		const start = Number(chart?.dataset.historyStart), end = Number(chart?.dataset.historyEnd), rect = overlay?.getBoundingClientRect();
		if (!rect?.width || !Number.isFinite(start) || !Number.isFinite(end)) return null;
		const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width)), timestamp = start + ratio * (end - start);
		const points = Object.fromEntries(Object.entries(series).map(([key, values]) => [key, this._nearestHistoryPoint(values, timestamp, tolerance)]));
		const reference = Object.values(points).filter(Boolean).sort((a, b) => Math.abs(a.timestamp - timestamp) - Math.abs(b.timestamp - timestamp))[0] || null;
		return { rect, points, reference };
	}

	_placeHistoryTooltip(chart, tooltip, x, rightInset = 0) {
		const width = chart.getBoundingClientRect().width, gap = 14, maxLeft = Math.max(0, width - tooltip.offsetWidth - rightInset);
		tooltip.style.left = `${width - rightInset - x >= tooltip.offsetWidth + gap ? Math.min(x + gap, maxLeft) : Math.max(0, x - tooltip.offsetWidth - gap)}px`;
		tooltip.style.top = "6px";
	}

	_initializeBandwidthHistoryTooltip() {
		const chart = this.shadowRoot?.querySelector(".history-chart[data-history-start]");
		const overlay = chart?.querySelector(".history-hover-overlay");
		const tooltip = chart?.querySelector(".history-tooltip");
		const cursor = chart?.querySelector(".history-cursor");
		const downloadDot = chart?.querySelector(".history-hover-download");
		const uploadDot = chart?.querySelector(".history-hover-upload");
		if (!chart || !overlay || !tooltip || !cursor) return;
		const start = Number(chart.dataset.historyStart);
		const end = Number(chart.dataset.historyEnd);
		const maximum = Number(chart.dataset.historyMaximum);
		const tolerance = Number(chart.dataset.historyTolerance) || 5 * 60 * 1000;
		const download = this._historyHoverData?.download || [];
		const upload = this._historyHoverData?.upload || [];
		const number = new Intl.NumberFormat(this._getLanguage(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
		const formatPopupDateTime = (timestamp) => this._formatGraphDateTime(new Date(timestamp));
		const hide = () => { tooltip.hidden = true; cursor.hidden = true; if (downloadDot) downloadDot.hidden = true; if (uploadDot) uploadDot.hidden = true; };
		overlay.addEventListener("pointermove", (event) => {
			const selection = this._getHistoryHoverSelection(chart, overlay, tolerance, event.clientX, { download, upload });
			if (!selection || !Number.isFinite(maximum)) return;
			const { rect, points: { download: d, upload: u }, reference } = selection;
			if (!reference) return hide();
			const xRatio = (reference.timestamp - start) / Math.max(end - start, 1);
			const x = rect.left - chart.getBoundingClientRect().left + xRatio * rect.width;
			cursor.style.left = `${x}px`; cursor.hidden = false;
			const placeDot = (dot, point) => { if (!dot) return; if (!point) { dot.hidden = true; return; } const pointX = this._historyHoverX(point, start, end, rect, chart); if (!Number.isFinite(pointX)) { dot.hidden = true; return; } dot.hidden = false; dot.style.left = `${pointX}px`; dot.style.top = `${Math.min(1, Math.max(0, 1 - point.value / maximum)) * 135}px`; };
			placeDot(downloadDot, d); placeDot(uploadDot, u);
			tooltip.innerHTML = `<strong>${this._escape(formatPopupDateTime(reference.timestamp))}</strong>${d ? `<span><i class="download"></i>${escapeHtml(this._t("download"))}: <b>${number.format(d.value)} Mbit/s</b></span>` : ""}${u ? `<span><i class="upload"></i>${escapeHtml(this._t("upload"))}: <b>${number.format(u.value)} Mbit/s</b></span>` : ""}`;
			tooltip.hidden = false;
			this._placeHistoryTooltip(chart, tooltip, x, 4);
		});
		overlay.addEventListener("pointerleave", hide);
	}

	_initializeNetworkQualityChart() {
		const chart = this.shadowRoot?.querySelector(".quality-chart[data-history-start]");
		if (!chart) return;
		const axis = chart.querySelector(".history-x");
		const overlay = chart.querySelector(".quality-hover-overlay");
		const tooltip = chart.querySelector(".quality-tooltip");
		const cursor = chart.querySelector(".quality-cursor");
		const latencyDot = chart.querySelector(".quality-hover-latency");
		const lossDot = chart.querySelector(".quality-hover-loss");
		const start = Number(chart.dataset.historyStart), end = Number(chart.dataset.historyEnd);
		const latencyMaximum = Number(chart.dataset.latencyMax), lossMaximum = Number(chart.dataset.lossMax);
		const tolerance = Number(chart.dataset.historyTolerance) || 5 * 60 * 1000;
		const hours = Number(axis?.dataset.historyHours) || 24;
		const renderAxis = () => this._renderAdaptiveTimeAxis(axis, start, end, hours, this._sharedHistoryTicks);
		renderAxis();
		if (typeof ResizeObserver !== "undefined") { this._networkAxisObserver?.disconnect(); this._networkAxisObserver = new ResizeObserver(renderAxis); this._networkAxisObserver.observe(axis); }
		if (!overlay || !tooltip || !cursor) return;
		const latencySeries=this._networkQualityHoverData?.latency||[], lossSeries=this._networkQualityHoverData?.packetLoss||[];
		const number=new Intl.NumberFormat(this._getLanguage(),{minimumFractionDigits:1,maximumFractionDigits:1});
		const formatPopupDateTime=(timestamp)=>this._formatGraphDateTime(new Date(timestamp));
		const hide=()=>{ tooltip.hidden=true; cursor.hidden=true; if(latencyDot)latencyDot.hidden=true; if(lossDot)lossDot.hidden=true; };
		overlay.addEventListener("pointermove",(event)=>{
			const selection=this._getHistoryHoverSelection(chart,overlay,tolerance,event.clientX,{latency:latencySeries,loss:lossSeries});
			if(!selection)return;
			const {rect,points:{latency,loss},reference}=selection;
			if(!reference)return hide();
			const xRatio=(reference.timestamp-start)/Math.max(end-start,1);
			const x=rect.left-chart.getBoundingClientRect().left+xRatio*rect.width;
			cursor.style.left=`${x}px`; cursor.hidden=false;
			const placeDot=(dot,point,maximum)=>{ if(!dot)return; if(!point||!maximum){ dot.hidden=true; return; } const pointX=this._historyHoverX(point,start,end,rect,chart); if(!Number.isFinite(pointX)){ dot.hidden=true; return; } dot.hidden=false; dot.style.left=`${pointX}px`; dot.style.top=`${Math.min(1,Math.max(0,1-point.value/maximum))*135}px`; };
			placeDot(latencyDot,latency,latencyMaximum); placeDot(lossDot,loss,lossMaximum);
			tooltip.innerHTML=`<strong>${this._escape(formatPopupDateTime(reference.timestamp))}</strong>${latency?`<span><i class="latency"></i>${escapeHtml(this._t("latency"))}: <b>${number.format(latency.value)} ms</b></span>`:""}${loss?`<span><i class="loss"></i>${escapeHtml(this._t("packet_loss"))}: <b>${number.format(loss.value)} %</b></span>`:""}`;
			tooltip.hidden=false;
			this._placeHistoryTooltip(chart,tooltip,x,35);
		});
		overlay.addEventListener("pointerleave",hide);
	}

	_normalizeBandwidthToBits(value, unit) {
		const numericValue = Number.parseFloat(value);
		if (!Number.isFinite(numericValue)) return null;
		const factors = {
			"bit/s": 1, "kbit/s": 1_000, "Mbit/s": 1_000_000, "Gbit/s": 1_000_000_000,
			"B/s": 8, "kB/s": 8_000, "MB/s": 8_000_000, "GB/s": 8_000_000_000,
			"KiB/s": 8_192, "MiB/s": 8_388_608,
		};
		const factor = factors[String(unit || "").trim()];
		return factor === undefined ? null : Math.max(0, numericValue * factor);
	}

	_getBandwidthBits(entityId) {
		const state = this._hass?.states?.[entityId];
		return this._normalizeBandwidthToBits(state?.state, state?.attributes?.unit_of_measurement);
	}

	_formatSpeed(entityId) {
		const bitsPerSecond = this._getBandwidthBits(entityId);
		if (!Number.isFinite(bitsPerSecond)) return this._t("unavailable");
		if (bitsPerSecond >= 1_000_000_000)
			return `${(bitsPerSecond / 1_000_000_000).toFixed(2)} Gbit/s`;
		return `${(bitsPerSecond / 1_000_000).toFixed(2)} Mbit/s`;
	}

	_speedMetric(entityId, type) {
		if (!entityId)
			return "";
		const bitsPerSecond = this._getBandwidthBits(entityId);
		const speed = Number.isFinite(bitsPerSecond) ? bitsPerSecond / 1_000_000 : 0;
		const configuredMaximum = Number.parseFloat(
			type === "download" ? this._config?.download_bandwidth : this._config?.upload_bandwidth
		);
		const detectedMaximum = getFreeboxCapacity(this._hass, this._getSelectedDeviceId(), type)?.value;
		const hasConfiguredMaximum = Number.isFinite(configuredMaximum) && configuredMaximum > 0;
		const effectiveMaximum = hasConfiguredMaximum ? configuredMaximum : detectedMaximum;
		const hasMaximum = Number.isFinite(effectiveMaximum) && effectiveMaximum > 0;
		const percent = hasMaximum ? Math.min((speed / effectiveMaximum) * 100, 100) : 0;
		let color = type === "download" ? "#2196f3" : "#4caf50";
		if (hasMaximum && percent >= 80)
			color = "#f44336";
		else if (hasMaximum && percent >= 50)
			color = "#ff9800";
		const subtitle = hasMaximum
			? `${percent.toFixed(2)} % ${this._getLanguage() === "fr" ? "de" : "of"} ${effectiveMaximum >= 1000 ? `${(effectiveMaximum / 1000).toFixed(effectiveMaximum % 1000 === 0 ? 0 : 1)} Gb/s` : `${effectiveMaximum} Mbit/s`}`
			: "";
		return this._internetMetric(entityId, type === "download" ? "mdi:arrow-down" : "mdi:arrow-up", color, this._formatSpeed(entityId), subtitle, type, percent);
	}

	_latencyMetric(entityId) {
		if (!entityId)
			return "";
		const raw = Number.parseFloat(this._hass.states[entityId]?.state);
		const latency = Number.isFinite(raw) ? Math.max(0, raw) : 0;
		const percent = Math.min((latency / 100) * 100, 100);
		let color = "#8B5CF6";
		let quality = this._t("excellent");
		if (latency > 30) {
			color = "#EF4444";
			quality = this._t("poor");
		} else if (latency > 10) {
			color = "#F59E0B";
			quality = this._t("correct");
		}
		const value = Number.isFinite(raw) ? `${raw.toFixed(1)} ms` : this._t("unavailable");
		return this._internetMetric(entityId, "mdi:pulse", color, value, Number.isFinite(raw) ? quality : "", "latency", percent);
	}

	_internetMetric(entityId, icon, color, value, subtitle, type, forcedPercent) {
		const raw = Number.parseFloat(this._hass.states[entityId]?.state);
		const animationDuration = 1800;
		const animationDelay = -((performance.now ? performance.now() : Date.now()) % animationDuration);
		const maximum = type === "download" ? 10000 : type === "upload" ? 900 : 100;
		const percent = forcedPercent ?? Math.min((Number.isFinite(raw) ? Math.max(0, raw) : 0) / maximum * 100, 100);
		const iconColor = type === "latency" ? "#8B5CF6" : color;
		const radius = 16;
		const circumference = 2 * Math.PI * radius;
		const offset = circumference * (1 - percent / 100);
		return `<button type="button" class="internet-metric ${type}" data-more-info="${this._escape(entityId)}">
			<svg viewBox="0 0 40 40" aria-hidden="true">
				<circle cx="20" cy="20" r="${radius}" class="metric-track"></circle>
				<circle cx="20" cy="20" r="${radius}" class="metric-value" style="stroke:${color};stroke-dasharray:${circumference};stroke-dashoffset:${offset}"></circle>
			</svg>
			<span class="metric-icon"><ha-icon icon="${icon}" style="color:${iconColor};--metric-animation-delay:${animationDelay}ms"></ha-icon></span>
			<div class="metric-copy ${subtitle ? "" : "single-value"}"><strong>${this._escape(value)}</strong>${subtitle ? `<small>${this._escape(subtitle)}</small>` : ""}</div>
		</button>`;
	}

	_getHistorySeries(history, entityId) {
		if (Array.isArray(history?.[entityId])) return history[entityId];
		if (Array.isArray(history)) {
			// Some HA frontend responses are grouped arrays rather than an entity-id map.
			const groups = history.filter(Array.isArray);
			const byEntity = groups.find((group) => group.some((item) => item?.entity_id === entityId));
			if (byEntity) return byEntity.filter((item) => !item?.entity_id || item.entity_id === entityId);
			return history.filter((item) => item && !Array.isArray(item) && item.entity_id === entityId);
		}
		return [];
	}

	_normalizeHistory(history, entityId, valueNormalizer = (value) => value) {
		const rawSeries = this._getHistorySeries(history, entityId);
		const parsed = [];
		for (const item of rawSeries) {
			const rawValue = Number.parseFloat(item?.state ?? item?.s);
			const rawTimestamp = item?.last_updated ?? item?.last_changed ?? item?.lu ?? item?.lc;
			let timestamp;
			if (typeof rawTimestamp === "number") timestamp = rawTimestamp < 100000000000 ? rawTimestamp * 1000 : rawTimestamp;
			else timestamp = Date.parse(rawTimestamp);
			const value = valueNormalizer(rawValue, item);
			if (!Number.isFinite(value) || !Number.isFinite(timestamp)) continue;
			parsed.push({ timestamp, value: Math.max(0, value) });
		}
		return parsed.sort((x, y) => x.timestamp - y.timestamp);
	}

	_normalizeBandwidthHistory(history, entityId) {
		const currentUnit = this._hass?.states?.[entityId]?.attributes?.unit_of_measurement;
		return this._normalizeHistory(history, entityId, (rawValue, item) => {
			const historicalUnit = item?.attributes?.unit_of_measurement ?? item?.a?.unit_of_measurement;
			const bitsPerSecond = this._normalizeBandwidthToBits(rawValue, historicalUnit || currentUnit);
			return Number.isFinite(bitsPerSecond) ? bitsPerSecond / 1_000_000 : null;
		});
	}

	async _loadHistorySeries({ entityIds, hours, cacheProperty, normalize, errorLabel, forceRefresh = false }) {
		const validEntityIds = [...new Set(entityIds)].filter((id) => this._isValidEntityId(id));
		if (!this._hass?.callApi || !validEntityIds.length) {
			return false;
		}
		const boundedHours = Math.min(Math.max(Number.parseInt(hours, 10) || 24, 1), 168);
		const key = `${validEntityIds.join("|")}|${boundedHours}`;
		const cache = this[cacheProperty];
		if ((!forceRefresh && cache.key === key && Date.now() - cache.loadedAt < 300000) || cache.loading) {
			return false;
		}
		const request = { ...cache, key, loading: true };
		this[cacheProperty] = request;
		try {
			const end = new Date();
			const start = new Date(end.getTime() - boundedHours * 3600000);
			const query = new URLSearchParams({ filter_entity_id: validEntityIds.join(","), end_time: end.toISOString(), significant_changes_only: "0" });
			const history = await this._hass.callApi("GET", `history/period/${start.toISOString()}?${query.toString()}`);
			const series = Object.fromEntries(validEntityIds.map((id) => [id, normalize(history, id)]));
			if (this[cacheProperty] !== request) {
				return false;
			}
			this[cacheProperty] = { key, loadedAt: Date.now(), loading: false, series };
			return true;
		} catch (error) {
			console.error(`[freebox-card][${errorLabel}] Unable to load history`, { error, entityIds: validEntityIds, hours: boundedHours });
			if (this[cacheProperty] === request) {
				this[cacheProperty] = { ...cache, loading: false, loadedAt: Date.now() - 240000 };
			}
			return false;
		}
	}

	async _loadBandwidthHistory(downloadEntity, uploadEntity, forceRefresh = false) {
		if (!this._config.show_bandwidth_history && this._config.layout !== "compact") return;
		const loaded = await this._loadHistorySeries({ entityIds: [downloadEntity, uploadEntity], hours: this._config.history_hours, cacheProperty: "_bandwidthHistory", normalize: (history, id) => this._normalizeBandwidthHistory(history, id), errorLabel: "bandwidth-history", forceRefresh });
		if (loaded) {
			this._refreshHistoryWindow();
			this._refreshAfterHistoryLoad();
		}
	}

	async _loadNetworkQualityHistory(latencyEntity, packetLossEntity, forceRefresh = false) {
		if (!this._config.show_network_quality_history && this._config.layout !== "compact") return;
		const loaded = await this._loadHistorySeries({ entityIds: [latencyEntity, packetLossEntity], hours: this._config.history_hours, cacheProperty: "_networkQualityHistory", normalize: (history, id) => this._normalizeHistory(history, id), errorLabel: "network-history", forceRefresh });
		if (loaded) {
			this._refreshHistoryWindow();
			this._refreshAfterHistoryLoad();
		}
	}

	_refreshAfterHistoryLoad() {
		if (!this.isConnected) return;
		if (this._config.layout === "compact") {
			this._render();
			return;
		}
		// Coalesce independent bandwidth and quality responses into one DOM update.
		clearTimeout(this._historyRenderTimer);
		this._historyRenderTimer = setTimeout(() => {
			this._historyRenderTimer = null;
			if (!this.isConnected || !this._config || this._config.layout === "compact") return;
			if (this._config.layout === "standard") this._refreshInternetSection();
			else if (this._config.layout === "single") this._refreshInternetSectionInPlace();
		}, 150);
	}

	_syncInternetHistoryContent(target) {
		if (!target) return false;
		const template = document.createElement("template");
		template.innerHTML = this._internetSection(this._resolveEntities(), this._getInternetInfo()).trim();
		const fresh = template.content.querySelector("section.panel");
		if (!fresh) return false;
		for (const selector of [".history-shared-toolbar", ".bandwidth-history", ".network-quality-history"]) {
			const current = target.querySelector(selector);
			const next = fresh.querySelector(selector);
			if (!current && next) {
				target.appendChild(next);
				continue;
			}
			if (current && !next) {
				current.remove();
				continue;
			}
			if (!current || !next) continue;
			if (selector === ".history-shared-toolbar" && current.isEqualNode(next)) continue;
			this._updateHistoryElement(current, next);
		}
		return true;
	}

	_updateHistoryElement(current, next) {
		if (current.isEqualNode(next)) return;

		for (const attribute of [...current.attributes]) {
			if (!next.hasAttribute(attribute.name)) current.removeAttribute(attribute.name);
		}
		for (const attribute of next.attributes) {
			if (current.getAttribute(attribute.name) !== attribute.value) {
				current.setAttribute(attribute.name, attribute.value);
			}
		}

		const existingChildren = [...current.children];
		const incomingChildren = [...next.children];
		const sameStructure = existingChildren.length === incomingChildren.length &&
			existingChildren.every((child, index) =>
				child.tagName === incomingChildren[index].tagName &&
				child.getAttribute("class") === incomingChildren[index].getAttribute("class")
			);

		if (!sameStructure) {
			// A real structure change still needs the existing fallback.
			current.replaceChildren(...incomingChildren);
			return;
		}

		for (let index = 0; index < existingChildren.length; index++) {
			const child = existingChildren[index];
			const updated = incomingChildren[index];

			if (child.matches(".history-hover-overlay, .quality-hover-overlay")) {
				// These listeners capture chart bounds and must be rebound after refresh.
				child.replaceWith(updated);
			} else if (child.matches(".history-cursor, .quality-cursor, .history-tooltip, .quality-tooltip, .history-hover-dot, .quality-hover-dot")) {
				if (!child.hidden) child.hidden = true;
			} else if (child.matches(".history-zoom-controls")) {
				if (!child.isEqualNode(updated)) child.replaceWith(updated);
			} else if (child.localName === "svg") {
				this._patchHistorySvg(child, updated);
			} else if (child.children.length || updated.children.length) {
				this._updateHistoryElement(child, updated);
			} else {
				for (const attribute of [...child.attributes]) {
					if (!updated.hasAttribute(attribute.name)) child.removeAttribute(attribute.name);
				}
				for (const attribute of updated.attributes) {
					if (child.getAttribute(attribute.name) !== attribute.value) {
						child.setAttribute(attribute.name, attribute.value);
					}
				}
				if (child.textContent !== updated.textContent) child.textContent = updated.textContent;
			}
		}
	}

	_patchHistorySvg(current, next) {
		if (current.isEqualNode(next)) return;
		for (const attribute of [...current.attributes]) {
			if (!next.hasAttribute(attribute.name)) current.removeAttribute(attribute.name);
		}
		for (const attribute of next.attributes) {
			if (current.getAttribute(attribute.name) !== attribute.value) current.setAttribute(attribute.name, attribute.value);
		}
		const previous = [...current.childNodes];
		const incoming = [...next.childNodes];
		if (previous.length !== incoming.length || previous.some((node, index) => node.nodeType !== incoming[index].nodeType || node.nodeName !== incoming[index].nodeName)) {
			current.replaceChildren(...incoming);
			return;
		}
		for (let index = 0; index < previous.length; index++) {
			const existing = previous[index];
			const updated = incoming[index];
			if (existing.nodeType === Node.ELEMENT_NODE) this._patchHistorySvg(existing, updated);
			else if (existing.nodeValue !== updated.nodeValue) existing.nodeValue = updated.nodeValue;
		}
	}

	_refreshInternetSectionInPlace() {
		const section = this.shadowRoot.querySelector('section.panel[data-section-key="internet"]');
		if (!this._syncInternetHistoryContent(section) || section.hidden) return;
		this._activateSectionVisuals("internet");
	}

	_refreshInternetSection() {
		const body = this.shadowRoot.querySelector('section.panel[data-section-key="internet"] > .section-collapse-body');
		if (!this._syncInternetHistoryContent(body)) return;
		this._initializeBandwidthHistoryTooltip(); this._initializeBandwidthHistoryAxis(); this._initializeNetworkQualityChart(); this._initializeHistoryZoom();
	}

	_groupStateHistoryPoints(points, start, end, duration = 300000, defaultValue = 0) {
		const source = (points || []).filter((point) => Number.isFinite(point.timestamp) && Number.isFinite(point.value)).sort((a, b) => a.timestamp - b.timestamp);
		let state = source.filter((point) => point.timestamp <= start).at(-1)?.value;
		if (!Number.isFinite(state)) state = defaultValue;
		const changes = source.filter((point) => point.timestamp > start && point.timestamp <= end);
		const buckets = [];
		let changeIndex = 0;
		for (let bucketStart = Math.floor(start / duration) * duration; bucketStart <= end; bucketStart += duration) {
			const visibleStart = Math.max(start, bucketStart), visibleEnd = Math.min(end, bucketStart + duration);
			if (visibleEnd <= visibleStart) continue;
			let cursor = visibleStart, weighted = 0;
			while (changeIndex < changes.length && changes[changeIndex].timestamp <= visibleStart) { state = changes[changeIndex].value; changeIndex += 1; }
			let localIndex = changeIndex;
			while (localIndex < changes.length && changes[localIndex].timestamp < visibleEnd) { const change = changes[localIndex]; weighted += state * Math.max(0, change.timestamp - cursor); cursor = change.timestamp; state = change.value; localIndex += 1; }
			weighted += state * Math.max(0, visibleEnd - cursor); changeIndex = localIndex;
			buckets.push({ timestamp: Math.min(bucketStart + duration / 2, end), value: weighted / (visibleEnd - visibleStart) });
		}
		return buckets;
	}

	_groupHistoryPoints(points, start, end, duration = 300000) {
		const visible = points.filter((point) =>
			point.timestamp >= start && point.timestamp <= end && Number.isFinite(point.value));
		if (!visible.length) return [];

		const buckets = new Map();
		for (const point of visible) {
			const bucketStart = Math.floor(point.timestamp / duration) * duration;
			const bucket = buckets.get(bucketStart) || { sum: 0, count: 0 };
			bucket.sum += point.value;
			bucket.count += 1;
			buckets.set(bucketStart, bucket);
		}
		return [...buckets.entries()]
			.sort(([a], [b]) => a - b)
			.map(([bucketStart, bucket]) => ({
				timestamp: Math.min(bucketStart + duration / 2, end),
				value: bucket.sum / bucket.count,
			}));
	}

	_formatHistoryMaximum(value) {
		const numeric = Number(value);
		if (!Number.isFinite(numeric)) return "";
		return new Intl.NumberFormat(this._getLanguage(), {
			minimumFractionDigits: 0,
			maximumFractionDigits: Number.isInteger(numeric) ? 0 : 1,
		}).format(numeric);
	}

	_historyScale(points) {
		const peak = points.reduce((maximum, point) =>
			Number.isFinite(point.value) ? Math.max(maximum, point.value) : maximum, 0);
		if (peak <= 0) return { maximum: 10, step: 10 };

		const maximum = Math.max(10, Math.ceil((peak / 0.82) / 10) * 10);
		const targetTicks = maximum <= 40 ? maximum / 10 : 4;
		const rawStep = maximum / Math.max(1, targetTicks);
		const step = Math.max(10, Math.ceil(rawStep / 10) * 10);
		return { maximum: Math.ceil(maximum / step) * step, step };
	}

	_historyPath(points, start, end, maximum, width, height) {
		if (!points.length || maximum <= 0) return "";
		return points.map((point, index) => {
			const x = ((point.timestamp - start) / Math.max(end - start, 1)) * width;
			const y = height - Math.min(Math.max(point.value / maximum, 0), 1) * height;
			return `${index ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
		}).join(" ");
	}

	_historyAreaPath(path, points, start, end, width, height) {
		if (!path || !points.length) return "";
		const firstX = ((points[0].timestamp - start) / Math.max(end - start, 1)) * width;
		const lastX = ((points.at(-1).timestamp - start) / Math.max(end - start, 1)) * width;
		return `${path} L${lastX.toFixed(1)},${height} L${firstX.toFixed(1)},${height} Z`;
	}

	_getSharedHistoryWindow() {
		const hours = Math.min(Math.max(Number.parseInt(this._config.history_hours, 10) || 24, 1), 168);
		if (!this._sharedHistoryWindow || this._sharedHistoryWindow.hours !== hours) {
			const end = Date.now();
			this._sharedHistoryWindow = { hours, end, start: end - hours * 3600000 };
			this._visibleHistoryWindow = null;
		}
		return this._sharedHistoryWindow;
	}

	_getVisibleHistoryWindow() {
		const full = this._getSharedHistoryWindow();
		if (this._config.show_history_zoom === false || !this._visibleHistoryWindow) return full;
		const duration = Math.min(full.end - full.start, Math.max(30 * 60 * 1000, this._visibleHistoryWindow.end - this._visibleHistoryWindow.start));
		let start = Math.max(full.start, Math.min(this._visibleHistoryWindow.start, full.end - duration));
		return { hours: duration / 3600000, start, end: start + duration };
	}

	_historyBucketDuration(duration) {
		const hours = duration / 3600000;
		if (hours <= 1) return 60 * 1000;
		if (hours <= 6) return 2 * 60 * 1000;
		if (hours <= 24) return 5 * 60 * 1000;
		if (hours <= 48) return 10 * 60 * 1000;
		if (hours <= 96) return 30 * 60 * 1000;
		return 60 * 60 * 1000;
	}

	_historyAverageLabel(bucketDuration) {
		const minutes = Math.max(1, Math.round(bucketDuration / 60000));
		const value = minutes < 60 ? `${minutes} min` : `${this._formatHistoryMaximum(minutes / 60)} h`;
		return this._t("history_average").replace("{value}", value);
	}

	_historySharedToolbar() {
		if (this._config.show_history_zoom === false) return "";
		const { hours, start, end } = this._getVisibleHistoryWindow();
		const bucketDuration = this._historyBucketDuration(end - start);
		return `<div class="history-shared-toolbar"><div class="history-shared-title"><span>${escapeHtml(this._t("history"))}</span><small>${escapeHtml(this._historyAverageLabel(bucketDuration))} · ${escapeHtml(this._formatHistoryMaximum(hours))} h</small></div>${this._historyZoomControls()}</div>`;
	}

	_historyZoomControls() {
		if (this._config.show_history_zoom === false) return "";
		const full = this._getSharedHistoryWindow(), visible = this._getVisibleHistoryWindow();
		const fullDuration = full.end - full.start;
		const visibleDuration = visible.end - visible.start;
		const epsilon = 1000;
		const zoomInDisabled = visibleDuration <= 30 * 60 * 1000 + epsilon;
		const zoomOutDisabled = visibleDuration >= fullDuration - epsilon;
		const panOlderDisabled = zoomOutDisabled || visible.start <= full.start + epsilon;
		const panNewerDisabled = zoomOutDisabled || visible.end >= full.end - epsilon;
		const resetDisabled = zoomOutDisabled;
		return `<span class="history-zoom-controls"><button type="button" data-history-zoom="in" title="${this._escape(this._t("zoom_in"))}" aria-label="${this._escape(this._t("zoom_in"))}"${zoomInDisabled ? " disabled" : ""}><span class="zoom-symbol" aria-hidden="true">+</span></button><button type="button" data-history-zoom="out" title="${this._escape(this._t("zoom_out"))}" aria-label="${this._escape(this._t("zoom_out"))}"${zoomOutDisabled ? " disabled" : ""}><span class="zoom-symbol" aria-hidden="true">−</span></button><button type="button" data-history-pan="older" title="${this._escape(this._t("pan_older"))}" aria-label="${this._escape(this._t("pan_older"))}"${panOlderDisabled ? " disabled" : ""}><ha-icon icon="mdi:chevron-left"></ha-icon></button><button type="button" data-history-pan="newer" title="${this._escape(this._t("pan_newer"))}" aria-label="${this._escape(this._t("pan_newer"))}"${panNewerDisabled ? " disabled" : ""}><ha-icon icon="mdi:chevron-right"></ha-icon></button><button type="button" data-history-reset title="${this._escape(this._t("reset_zoom"))}" aria-label="${this._escape(this._t("reset_zoom"))}"${resetDisabled ? " disabled" : ""}><ha-icon icon="mdi:restore"></ha-icon></button></span>`;
	}

	_zoomHistory(factor, anchorTimestamp = null) {
		if (this._config.show_history_zoom === false) return;
		const full = this._getSharedHistoryWindow(), visible = this._getVisibleHistoryWindow();
		const currentDuration = visible.end - visible.start;
		const nextDuration = Math.min(full.end - full.start, Math.max(30 * 60 * 1000, currentDuration * factor));
		const anchor = Number.isFinite(anchorTimestamp) ? anchorTimestamp : visible.start + currentDuration / 2;
		const ratio = (anchor - visible.start) / Math.max(currentDuration, 1);
		let start = anchor - nextDuration * ratio;
		start = Math.max(full.start, Math.min(start, full.end - nextDuration));
		this._visibleHistoryWindow = { start, end: start + nextDuration };
		this._refreshInternetSectionForHistoryInteraction();
	}

	_panHistoryStep(direction) {
		if (this._config.show_history_zoom === false) return;
		const visible = this._getVisibleHistoryWindow();
		const duration = visible.end - visible.start;
		this._panHistory((direction === "older" ? -1 : 1) * duration * 0.25);
	}

	_panHistory(deltaMs) {
		if (this._config.show_history_zoom === false) return;
		const full = this._getSharedHistoryWindow(), visible = this._getVisibleHistoryWindow();
		const duration = visible.end - visible.start;
		if (duration >= full.end - full.start) return;
		const start = Math.max(full.start, Math.min(visible.start + deltaMs, full.end - duration));
		this._visibleHistoryWindow = { start, end: start + duration };
		this._refreshInternetSectionForHistoryInteraction();
	}

	_resetHistoryZoom() {
		this._visibleHistoryWindow = null;
		this._refreshInternetSectionForHistoryInteraction();
	}

	_refreshInternetSectionForHistoryInteraction() {
		const scrollX = window.scrollX;
		const scrollY = window.scrollY;
		const anchor = this.shadowRoot?.querySelector('section.panel[data-section-key="internet"]');
		const anchorTop = anchor?.getBoundingClientRect().top;
		if (this._config.layout === "single") this._refreshInternetSectionInPlace();
		else this._refreshInternetSection();
		requestAnimationFrame(() => {
			const refreshed = this.shadowRoot?.querySelector('section.panel[data-section-key="internet"]');
			const refreshedTop = refreshed?.getBoundingClientRect().top;
			const delta = Number.isFinite(anchorTop) && Number.isFinite(refreshedTop) ? refreshedTop - anchorTop : 0;
			window.scrollTo({ left: scrollX, top: scrollY + delta, behavior: "instant" });
		});
	}

	_initializeHistoryZoom() {
		if (this._config.show_history_zoom === false) return;
		this.shadowRoot.querySelectorAll("[data-history-zoom]").forEach((button) => button.addEventListener("click", (event) => { event.preventDefault(); event.stopPropagation(); if (button.disabled) return; this._zoomHistory(button.dataset.historyZoom === "in" ? 0.5 : 2); }));
		this.shadowRoot.querySelectorAll("[data-history-reset]").forEach((button) => button.addEventListener("click", (event) => { event.preventDefault(); event.stopPropagation(); if (button.disabled) return; this._resetHistoryZoom(); }));
		this.shadowRoot.querySelectorAll("[data-history-pan]").forEach((button) => button.addEventListener("click", (event) => { event.preventDefault(); event.stopPropagation(); if (button.disabled) return; this._panHistoryStep(button.dataset.historyPan); }));
		this.shadowRoot.querySelectorAll(".history-hover-overlay,.quality-hover-overlay").forEach((overlay) => {
			const chart = overlay.closest(".history-chart,.quality-chart");
			if (!chart) return;
			const timestampAt = (clientX) => {
				const rect = overlay.getBoundingClientRect();
				const visible = this._getVisibleHistoryWindow();
				const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / Math.max(rect.width, 1)));
				return visible.start + ratio * (visible.end - visible.start);
			};
			overlay.addEventListener("click", (event) => {
				event.preventDefault(); event.stopPropagation();
				if (event.detail > 1 || this._historySuppressClick || window.matchMedia?.("(pointer: coarse)")?.matches) return;
				this._zoomHistory(0.5, timestampAt(event.clientX));
			});
			overlay.addEventListener("wheel", (event) => {
				if (!event.ctrlKey && !event.metaKey) return;
				event.preventDefault();
				this._zoomHistory(event.deltaY < 0 ? 0.8 : 1.25, timestampAt(event.clientX));
			}, { passive: false });
			overlay.addEventListener("dblclick", (event) => {
				event.preventDefault(); event.stopPropagation();
				this._historySuppressClick = true;
				this._resetHistoryZoom();
				setTimeout(() => { this._historySuppressClick = false; }, 0);
			});
			overlay.addEventListener("pointerdown", (event) => {
				if (event.pointerType === "touch") return;
				if (event.button !== 0) return;
				const visible = this._getVisibleHistoryWindow();
				this._historyPanState = { pointerId: event.pointerId, startX: event.clientX, lastX: event.clientX, windowStart: visible.start, windowEnd: visible.end, moved: false };
				overlay.classList.add("is-panning");
				overlay.setPointerCapture?.(event.pointerId);
			});
			overlay.addEventListener("pointermove", (event) => {
				if (event.pointerType === "touch") return;
				const pan = this._historyPanState;
				if (!pan || pan.pointerId !== event.pointerId) return;
				pan.lastX = event.clientX;
				const dx = pan.lastX - pan.startX;
				if (!pan.moved && Math.abs(dx) < 3) return;
				pan.moved = true;
				event.preventDefault();
				if (this._historyPanFrame) return;
				this._historyPanFrame = requestAnimationFrame(() => {
					this._historyPanFrame = 0;
					const active = this._historyPanState;
					if (!active) return;
					const duration = active.windowEnd - active.windowStart;
					const deltaMs = -((active.lastX - active.startX) / Math.max(overlay.clientWidth, 1)) * duration;
					const full = this._getSharedHistoryWindow();
					const start = Math.max(full.start, Math.min(active.windowStart + deltaMs, full.end - duration));
					this._visibleHistoryWindow = { start, end: start + duration };
					chart.style.setProperty("--history-pan-preview", `${active.lastX - active.startX}px`);
				});
			});
			const finishPan = (event) => {
				if (event.pointerType === "touch") return;
				const pan = this._historyPanState;
				if (!pan || pan.pointerId !== event.pointerId) return;
				this._historyPanState = null;
				overlay.classList.remove("is-panning");
				chart.style.removeProperty("--history-pan-preview");
				if (this._historyPanFrame) { cancelAnimationFrame(this._historyPanFrame); this._historyPanFrame = 0; }
				if (pan.moved) { this._refreshInternetSectionForHistoryInteraction(); this._historySuppressClick = true; setTimeout(() => { this._historySuppressClick = false; }, 0); }
			};
			overlay.addEventListener("pointerup", finishPan);
			overlay.addEventListener("pointercancel", finishPan);
			overlay.addEventListener("lostpointercapture", finishPan);
		});
	}

	_formatBandwidthStatisticRate(value) {
		const numeric = Number(value);
		if (!Number.isFinite(numeric)) return "—";
		if (numeric >= 1000) return `${(numeric / 1000).toFixed(numeric >= 10000 ? 1 : 2)} Gbit/s`;
		return `${numeric.toFixed(numeric >= 100 ? 1 : 2)} Mbit/s`;
	}

	_formatBandwidthStatisticTotal(bytes) {
		const numeric = Number(bytes);
		if (!Number.isFinite(numeric) || numeric < 0) return "—";
		const units = [[1e12, "TB"], [1e9, "GB"], [1e6, "MB"], [1e3, "KB"]];
		const [factor, unit] = units.find(([factor]) => numeric >= factor) || [1, "B"];
		const value = numeric / factor;
		return `${value.toFixed(value >= 100 ? 1 : 2)} ${unit}`;
	}

	_bandwidthSeriesStatistics(points, start, end, bucketDuration) {
		const series = (points || []).filter((point) => point.timestamp >= start && point.timestamp <= end && Number.isFinite(point.value)).sort((a, b) => a.timestamp - b.timestamp);
		if (!series.length) return null;
		let weightedValueMs = 0;
		let coveredMs = 0;
		for (const point of series) {
			const intervalStart = Math.max(start, point.timestamp - bucketDuration / 2);
			const intervalEnd = Math.min(end, point.timestamp + bucketDuration / 2);
			const duration = Math.max(0, intervalEnd - intervalStart);
			weightedValueMs += point.value * duration;
			coveredMs += duration;
		}
		const average = coveredMs > 0 ? weightedValueMs / coveredMs : series.reduce((sum, point) => sum + point.value, 0) / series.length;
		const maximum = Math.max(...series.map((point) => point.value));
		const totalBytes = weightedValueMs * 1000000 / 8000;
		return { current: series.at(-1).value, average, maximum, totalBytes };
	}

	_bandwidthStatistics(downloadEntity, uploadEntity, start, end, bucketDuration, groupedDownload = null, groupedUpload = null) {
		if (this._config.show_history_statistics === false) return "";
		const downloadSeries = groupedDownload || this._groupHistoryPoints(this._bandwidthHistory.series[downloadEntity] || [], start, end, bucketDuration);
		const uploadSeries = groupedUpload || this._groupHistoryPoints(this._bandwidthHistory.series[uploadEntity] || [], start, end, bucketDuration);
		const rows = [
			["download", this._t("download"), this._bandwidthSeriesStatistics(downloadSeries, start, end, bucketDuration)],
			["upload", this._t("upload"), this._bandwidthSeriesStatistics(uploadSeries, start, end, bucketDuration)],
		].filter(([, , statistics]) => statistics);
		if (!rows.length) return "";
		return `<div class="bandwidth-statistics-scroll"><div class="bandwidth-statistics">${rows.map(([type, label, statistics]) => `<div class="bandwidth-statistics-row ${type}"><span class="bandwidth-statistics-label"><i></i>${escapeHtml(label)}</span><span><small>${escapeHtml(this._t("bandwidth_current"))}:</small><strong>${this._escape(this._formatBandwidthStatisticRate(statistics.current))}</strong></span><span><small>${escapeHtml(this._t("bandwidth_average"))}:</small><strong>${this._escape(this._formatBandwidthStatisticRate(statistics.average))}</strong></span><span><small>${escapeHtml(this._t("bandwidth_maximum"))}:</small><strong>${this._escape(this._formatBandwidthStatisticRate(statistics.maximum))}</strong></span><span><small>${escapeHtml(this._t("bandwidth_total"))}:</small><strong>${this._escape(this._formatBandwidthStatisticTotal(statistics.totalBytes))}</strong></span></div>`).join("")}</div></div>`;
	}

	_bandwidthHistoryChart(downloadEntity, uploadEntity) {
		if (!this._config.show_bandwidth_history) return "";
		const { hours, start, end } = this._getVisibleHistoryWindow();
		const bucketDuration = this._historyBucketDuration(end - start);
		const download = this._bandwidthHistory.series[downloadEntity] || [];
		const upload = this._bandwidthHistory.series[uploadEntity] || [];
		const points = [...download, ...upload].filter((point) => point.timestamp >= start && point.timestamp <= end);
		if (!points.length) {
			return `<div class="bandwidth-history${this._config.show_live_metrics === false ? " no-live-metrics" : ""}"><div class="history-title"><span>${escapeHtml(this._t("bandwidth_history"))}</span>${this._config.show_history_zoom === false ? `<small>${escapeHtml(this._historyAverageLabel(bucketDuration))} · ${escapeHtml(this._formatHistoryMaximum(hours))} h</small>` : ""}</div><div class="history-empty">${escapeHtml(this._t("no_history"))}</div></div>`;
		}
		const width = 600, height = 150;
		const groupedDownload = this._groupHistoryPoints(download, start, end, bucketDuration);
		const groupedUpload = this._groupHistoryPoints(upload, start, end, bucketDuration);
		const visiblePoints = [...groupedDownload, ...groupedUpload];
		this._historyHoverData = { download: groupedDownload, upload: groupedUpload };
		const downloadMax = groupedDownload.reduce((maximum, point) => Math.max(maximum, point.value), 0);
		const uploadMax = groupedUpload.reduce((maximum, point) => Math.max(maximum, point.value), 0);
		const scale = this._historyScale(visiblePoints);
		const roundedMaximum = scale.maximum;
		const downloadPath = this._historyPath(groupedDownload, start, end, roundedMaximum, width, height);
		const uploadPath = this._historyPath(groupedUpload, start, end, roundedMaximum, width, height);
		const downloadArea = this._historyAreaPath(downloadPath, groupedDownload, start, end, width, height);
		const uploadArea = this._historyAreaPath(uploadPath, groupedUpload, start, end, width, height);
		const maxMarker = (series, maximumValue, cssClass) => {
			if (!series.length || maximumValue <= 0) return "";
			const point = series.reduce((best, item) => item.value > best.value ? item : best, series[0]);
			const x = ((point.timestamp - start) / Math.max(end - start, 1)) * width;
			const y = height - Math.min(Math.max(point.value / roundedMaximum, 0), 1) * height;
			const label = this._formatHistoryMaximum(maximumValue);
			const labelWidth = Math.max(40, label.length * 7.2 + 16);
			const labelX = Math.min(Math.max(x, labelWidth / 2 + 2), width - labelWidth / 2 - 2);
			const labelBottom = y - 10;
			const labelHeight = 19;
			const labelTop = labelBottom - labelHeight;
			return `<g class="history-max-marker ${cssClass}"><line class="history-max-stem" x1="${x.toFixed(1)}" y1="${labelBottom.toFixed(1)}" x2="${x.toFixed(1)}" y2="${(y - 4).toFixed(1)}"></line><rect class="history-max-label-bg" x="${(labelX - labelWidth / 2).toFixed(1)}" y="${labelTop.toFixed(1)}" width="${labelWidth.toFixed(1)}" height="${labelHeight}" rx="4"></rect><text class="history-max-label" x="${labelX.toFixed(1)}" y="${(labelTop + 14).toFixed(1)}" text-anchor="middle">${this._escape(label)}</text><circle class="history-max-point" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.5"></circle></g>`;
		};
		const showMaximums = this._config.show_history_maximums !== false;
		const downloadMaxMarker = showMaximums ? maxMarker(groupedDownload, downloadMax, "download") : "";
		const uploadMaxMarker = showMaximums ? maxMarker(groupedUpload, uploadMax, "upload") : "";

		const labels = "";
		const yTickCount = Math.max(1, Math.round(roundedMaximum / scale.step));
		const yRatios = Array.from({ length: yTickCount + 1 }, (_, index) => index / yTickCount);
		const horizontalGrid = yRatios.map((ratio) => `<line class="history-horizontal-grid" x1="0" y1="${(height * ratio).toFixed(1)}" x2="${width}" y2="${(height * ratio).toFixed(1)}"></line>`).join("");
		const yLabels = [...yRatios].reverse().map((ratio) => {
			const top = (1 - ratio) * 100;
			return `<span style="top:${top}%">${this._escape(new Intl.NumberFormat(this._getLanguage(), { maximumFractionDigits: 0 }).format(roundedMaximum * ratio))}</span>`;
		}).join("");
		return `<div class="bandwidth-history${this._config.show_live_metrics === false ? " no-live-metrics" : ""}"><div class="history-title"><span>${escapeHtml(this._t("bandwidth_history"))}</span>${this._config.show_history_zoom === false ? `<small>${escapeHtml(this._historyAverageLabel(bucketDuration))} · ${escapeHtml(this._formatHistoryMaximum(hours))} h</small>` : ""}</div><div class="history-chart" data-history-start="${start}" data-history-end="${end}" data-history-maximum="${roundedMaximum}" data-history-tolerance="${bucketDuration}"><div class="history-unit">Mbit/s</div><div class="history-y">${yLabels}</div><svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-label="${this._escape(this._t("bandwidth_history"))}"><defs><linearGradient id="freebox-download-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2196f3" stop-opacity=".55"></stop><stop offset="100%" stop-color="#2196f3" stop-opacity=".10"></stop></linearGradient><linearGradient id="freebox-upload-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4caf50" stop-opacity=".50"></stop><stop offset="100%" stop-color="#4caf50" stop-opacity=".09"></stop></linearGradient></defs>${horizontalGrid}${downloadArea ? `<path class="history-area history-download-area" d="${downloadArea}"></path>` : ""}${uploadArea ? `<path class="history-area history-upload-area" d="${uploadArea}"></path>` : ""}${downloadPath ? `<path class="history-line history-download" d="${downloadPath}"></path>` : ""}${uploadPath ? `<path class="history-line history-upload" d="${uploadPath}"></path>` : ""}${downloadMaxMarker}${uploadMaxMarker}</svg><div class="history-hover-overlay" aria-label="Bandwidth history values"></div><div class="history-cursor" hidden></div><span class="history-hover-dot history-hover-download" hidden></span><span class="history-hover-dot history-hover-upload" hidden></span><div class="history-tooltip" hidden></div><div class="history-x" data-history-hours="${hours}">${labels}</div></div>${this._bandwidthStatistics(downloadEntity, uploadEntity, start, end, bucketDuration, groupedDownload, groupedUpload)}</div>`;
	}

	_formatNetworkQualityStatistic(value, unit) {
		const numeric = Number(value);
		if (!Number.isFinite(numeric)) return "—";
		const digits = Math.abs(numeric) >= 100 ? 1 : 2;
		return `${numeric.toFixed(digits)} ${unit}`;
	}

	_networkQualitySeriesStatistics(points, start, end, bucketDuration) {
		const series = (points || []).filter((point) => point.timestamp >= start && point.timestamp <= end && Number.isFinite(point.value)).sort((a, b) => a.timestamp - b.timestamp);
		if (!series.length) return null;
		let weightedValueMs = 0, coveredMs = 0;
		for (const point of series) {
			const intervalStart = Math.max(start, point.timestamp - bucketDuration / 2);
			const intervalEnd = Math.min(end, point.timestamp + bucketDuration / 2);
			const duration = Math.max(0, intervalEnd - intervalStart);
			weightedValueMs += point.value * duration; coveredMs += duration;
		}
		const average = coveredMs > 0 ? weightedValueMs / coveredMs : series.reduce((sum, point) => sum + point.value, 0) / series.length;
		return { current: series.at(-1).value, average, maximum: Math.max(...series.map((point) => point.value)) };
	}

	_networkQualityStatistics(latency, packetLoss, start, end, bucketDuration) {
		if (this._config.show_history_statistics === false) return "";
		const rows = [
			["latency", this._t("latency"), "ms", this._networkQualitySeriesStatistics(latency, start, end, bucketDuration)],
			["loss", this._t("packet_loss"), "%", this._networkQualitySeriesStatistics(packetLoss, start, end, bucketDuration) || (packetLoss ? { current: 0, average: 0, maximum: 0 } : null)],
		].filter(([, , , statistics]) => statistics);
		if (!rows.length) return "";
		return `<div class="bandwidth-statistics-scroll network-quality-statistics-scroll"><div class="bandwidth-statistics network-quality-statistics">${rows.map(([type, label, unit, statistics]) => `<div class="bandwidth-statistics-row ${type}"><span class="bandwidth-statistics-label"><i></i>${escapeHtml(label)}</span><span><small>${escapeHtml(this._t("bandwidth_current"))}:</small><strong>${this._escape(this._formatNetworkQualityStatistic(statistics.current, unit))}</strong></span><span><small>${escapeHtml(this._t("bandwidth_average"))}:</small><strong>${this._escape(this._formatNetworkQualityStatistic(statistics.average, unit))}</strong></span><span><small>${escapeHtml(this._t("bandwidth_maximum"))}:</small><strong>${this._escape(this._formatNetworkQualityStatistic(statistics.maximum, unit))}</strong></span></div>`).join("")}</div></div>`;
	}

	_networkQualityHistoryChart(latencyEntity, packetLossEntity) {
		if (!this._config.show_network_quality_history || (!latencyEntity && !packetLossEntity)) return "";
		const { hours, start, end } = this._getVisibleHistoryWindow();
		const bucketDuration = this._historyBucketDuration(end - start);
		const latency = this._groupHistoryPoints(this._networkQualityHistory.series[latencyEntity] || [], start, end, bucketDuration);
		const packetLoss = packetLossEntity ? this._groupStateHistoryPoints(this._networkQualityHistory.series[packetLossEntity] || [], start, end, bucketDuration, 0) : [];

		const width = 600, height = 135;
		const latencyPeak = Math.max(0, ...latency.map((point) => point.value));
		const latencyTarget = Math.max(5, latencyPeak / .82);
		const latencyStep = latencyTarget <= 20 ? 5 : latencyTarget <= 50 ? 10 : Math.ceil(latencyTarget / 40) * 10;
		const latencyMax = Math.max(latencyStep, Math.ceil(latencyTarget / latencyStep) * latencyStep);
		const lossMax = 100;
		const x = (timestamp) => ((timestamp - start) / Math.max(end - start, 1)) * width;
		const lossY = (value) => height - Math.min(Math.max(value / lossMax, 0), 1) * height;
		const latencyPath = this._historyPath(latency, start, end, latencyMax, width, height);
		const latencyArea = this._historyAreaPath(latencyPath, latency, start, end, width, height);
		const segments = latencyPath ? `<path class="quality-latency-line" d="${latencyPath}"></path>` : "";
		const barWidth = Math.max(2, Math.min(8, width / Math.max(packetLoss.length, 1) * .65));
		const bars = packetLoss.map((point) => { const px = x(point.timestamp); const py = lossY(point.value); return `<rect class="quality-loss-bar" x="${(px - barWidth / 2).toFixed(1)}" y="${py.toFixed(1)}" width="${barWidth.toFixed(1)}" height="${Math.max(0, height - py).toFixed(1)}" rx="1"></rect>`; }).join("");
		const tickCount = 4;
		const ticks = Array.from({ length: tickCount + 1 }, (_, index) => index / tickCount);
		const grid = ticks.map((ratio) => `<line class="history-horizontal-grid" x1="0" y1="${(height * ratio).toFixed(1)}" x2="${width}" y2="${(height * ratio).toFixed(1)}"></line>`).join("");
		const hasLatency = Boolean(latencyEntity);
		const hasPacketLoss = Boolean(packetLossEntity);
		const qualityHistoryTitle = hasLatency && hasPacketLoss
			? this._t("network_quality_history")
			: hasLatency
				? this._t("latency_history")
				: this._t("packet_loss_history");
		const leftLabels = hasLatency ? [...ticks].reverse().map((ratio) => `<span style="top:${(1-ratio)*100}%">${Math.round(latencyMax*ratio)}</span>`).join("") : hasPacketLoss ? [...ticks].reverse().map((ratio) => `<span style="top:${(1-ratio)*100}%">${Math.round(lossMax*ratio)}</span>`).join("") : "";
		const rightLabels = hasLatency && hasPacketLoss ? [...ticks].reverse().map((ratio) => `<span style="top:${(1-ratio)*100}%">${Math.round(lossMax*ratio)}</span>`).join("") : "";
		const marker = (series, maximum, cssClass, scaleMaximum, unit) => {
			if (!series.length || maximum <= 0 || this._config.show_history_maximums === false) return "";
			const point = series.reduce((best, item) => item.value > best.value ? item : best, series[0]);
			const px = x(point.timestamp), py = height - Math.min(Math.max(point.value / scaleMaximum, 0), 1) * height;
			const label = `${this._formatHistoryMaximum(maximum)}${unit}`;
			const labelWidth = Math.max(44, label.length * 7 + 14), labelX = Math.min(Math.max(px, labelWidth/2+2), width-labelWidth/2-2);
			const labelBottom = py - 9, labelHeight = 19, labelTop = labelBottom - labelHeight;
			return `<g class="quality-max-marker ${cssClass}"><line x1="${px.toFixed(1)}" y1="${labelBottom.toFixed(1)}" x2="${px.toFixed(1)}" y2="${(py-3).toFixed(1)}"></line><rect x="${(labelX-labelWidth/2).toFixed(1)}" y="${labelTop.toFixed(1)}" width="${labelWidth.toFixed(1)}" height="${labelHeight}" rx="4"></rect><text x="${labelX.toFixed(1)}" y="${(labelTop+14).toFixed(1)}" text-anchor="middle">${this._escape(label)}</text><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.5"></circle></g>`;
		};
		const latencyMaxMarker = marker(latency, latencyPeak, "latency", latencyMax, "");
		const lossPeak = Math.max(0, ...packetLoss.map((point) => point.value));
		const lossMaxMarker = marker(packetLoss, lossPeak, "loss", lossMax, "%");
		this._networkQualityHoverData = { latency, packetLoss };
		return `<div class="network-quality-history"><div class="history-title"><span>${escapeHtml(qualityHistoryTitle)}</span>${this._config.show_history_zoom === false ? `<small>${escapeHtml(this._historyAverageLabel(bucketDuration))} · ${escapeHtml(this._formatHistoryMaximum(hours))} h</small>` : ""}</div><div class="quality-chart ${hasLatency ? "has-latency" : "no-latency"} ${hasPacketLoss ? "has-packet-loss" : "no-packet-loss"}" data-history-start="${start}" data-history-end="${end}" data-latency-max="${latencyMax}" data-loss-max="${lossMax}" data-history-tolerance="${bucketDuration}">${hasLatency ? `<div class="quality-unit left">${escapeHtml(this._t("latency"))} (ms)</div><div class="quality-y left">${leftLabels}</div>` : hasPacketLoss ? `<div class="quality-unit left packet-loss-only">${escapeHtml(this._t("packet_loss"))} (%)</div><div class="quality-y left packet-loss-only">${leftLabels}</div>` : ""}<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><defs><linearGradient id="freebox-latency-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8B5CF6" stop-opacity=".42"></stop><stop offset="100%" stop-color="#8B5CF6" stop-opacity=".06"></stop></linearGradient></defs>${grid}${latencyArea ? `<path class="quality-latency-area" d="${latencyArea}"></path>` : ""}${bars}${segments}${latencyMaxMarker}${lossMaxMarker}</svg>${hasLatency && hasPacketLoss ? `<div class="quality-y right">${rightLabels}</div><div class="quality-unit right">${escapeHtml(this._t("packet_loss"))} (%)</div>` : ""}<div class="quality-hover-overlay"></div><div class="quality-cursor" hidden></div>${hasLatency ? `<span class="quality-hover-dot quality-hover-latency" hidden></span>` : ""}${hasPacketLoss ? `<span class="quality-hover-dot quality-hover-loss" hidden></span>` : ""}<div class="quality-tooltip" hidden></div><div class="history-x" data-history-hours="${hours}"></div></div>${this._networkQualityStatistics(latency, packetLoss, start, end, bucketDuration)}</div>`;
	}

	_getHardwareHistoryHours() {
		return Math.min(Math.max(Number.parseInt(this._config.hardware_history_hours, 10) || 24, 1), 168);
	}

	_hardwareSparkline(entityId, type, color) {
		const hours = this._getHardwareHistoryHours();
		const end = Date.now(), start = end - hours * 3600000;
		const points = this._groupHistoryPoints(this._hardwareHistory.series[entityId] || [], start, end, 5 * 60 * 1000);
		const raw = Number.parseFloat(this._hass?.states?.[entityId]?.state);
		const storageDisplay = type === "storage" ? getStorageDisplay(this._hass, entityId, this._getLanguage()) : null;
		const current = Number.isFinite(raw) ? (type === "storage" && Number.isFinite(storageDisplay?.usedPercent) ? storageDisplay.usedPercent : raw) : null;
		if (points.length && points[0].timestamp > start) points.unshift({ timestamp: start, value: points[0].value });
		if (Number.isFinite(current)) {
			const last = points.at(-1);
			if (!last || end - last.timestamp > 1000) points.push({ timestamp: end, value: current });
			else { last.timestamp = end; last.value = current; }
		}
		if (points.length === 1) {
			points.unshift({ timestamp: start, value: points[0].value });
			points[1].timestamp = end;
		}
		const empty = `<svg class="hardware-sparkline" viewBox="0 0 120 28" preserveAspectRatio="none" aria-hidden="true"><path class="hardware-sparkline-area" d=""></path><path class="hardware-sparkline-line" d="" style="stroke:${color}"></path></svg>`;
		if (points.length < 2) return empty;
		const width = 120, height = 28;
		const values = points.map((point) => point.value);
		const rawMin = Math.min(...values), rawMax = Math.max(...values);
		const minimumSpan = type === "fan" ? 20 : 2;
		const span = Math.max(rawMax - rawMin, minimumSpan);
		const padding = span * 0.1;
		const scaleMin = rawMin - padding, scaleMax = rawMax + padding;
		const scaleRange = Math.max(scaleMax - scaleMin, 0.000001);
		const coords = (point) => ({ x: ((point.timestamp - start) / Math.max(end - start, 1)) * width, y: height - Math.min(Math.max((point.value - scaleMin) / scaleRange, 0), 1) * (height - 2) - 1 });
		const path = points.map((point, index) => { const c = coords(point); return `${index ? "L" : "M"}${c.x.toFixed(1)},${c.y.toFixed(1)}`; }).join(" ");
		const first = coords(points[0]), last = coords(points.at(-1));
		const area = `${path} L${last.x.toFixed(1)},${height} L${first.x.toFixed(1)},${height} Z`;
		return `<svg class="hardware-sparkline" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true"><path class="hardware-sparkline-area" d="${area}" style="fill:${color}"></path><path class="hardware-sparkline-line" d="${path}" style="stroke:${color}"></path></svg>`;
	}

	async _loadHardwareHistory(entityTypes) {
		const entries = Object.entries(entityTypes).filter(([id]) => this._isValidEntityId(id));
		if (!entries.length) return;
		const loaded = await this._loadHistorySeries({ entityIds: entries.map(([id]) => id), hours: this._getHardwareHistoryHours(), cacheProperty: "_hardwareHistory", normalize: (history, id) => this._normalizeHistory(history, id), errorLabel: "hardware-history" });
		if (loaded) this._refreshHardwareSparklines();
	}

	_refreshHardwareSparklines() {
		this.shadowRoot?.querySelectorAll("[data-hardware-history-entity]").forEach((tile) => {
			const template = document.createElement("template");
			template.innerHTML = this._hardwareSparkline(tile.dataset.hardwareHistoryEntity, tile.dataset.hardwareHistoryType, tile.dataset.hardwareHistoryColor);
			const fresh = template.content.firstElementChild, current = tile.querySelector(".hardware-sparkline");
			if (fresh && current) current.replaceWith(fresh);
		});
	}

	_compactSparkline(series, color) {
		const end = Date.now();
		const hours = Math.min(Math.max(Number.parseInt(this._config.history_hours, 10) || 24, 1), 168);
		const start = end - hours * 60 * 60 * 1000;
		// Keep compact sparklines readable by targeting roughly 12-96 averaged points.
		const bucketMinutes = hours <= 6 ? 5 : hours <= 12 ? 10 : hours <= 24 ? 15 : hours <= 48 ? 30 : hours <= 96 ? 60 : 120;
		const points = this._groupHistoryPoints(series || [], start, end, bucketMinutes * 60 * 1000);
		if (points.length < 2) return "";
		const width = 120, height = 26;
		const maximum = Math.max(1, ...points.map((point) => point.value));
		const coords = (point) => ({ x: ((point.timestamp-start)/Math.max(end-start,1))*width, y: height-Math.min(Math.max(point.value/maximum,0),1)*(height-2)-1 });
		const path = points.map((point,index) => { const c=coords(point); return `${index?"L":"M"}${c.x.toFixed(1)},${c.y.toFixed(1)}`; }).join(" ");
		const first=coords(points[0]), last=coords(points.at(-1));
		const area = `${path} L${last.x.toFixed(1)},${height} L${first.x.toFixed(1)},${height} Z`;
		const line = `<path class="compact-sparkline-line" d="${path}" style="stroke:${color}"></path>`;
		return `<svg class="compact-sparkline" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true"><path class="compact-sparkline-area" d="${area}" style="fill:${color}"></path>${line}</svg>`;
	}

	_compactMetric(entityId, icon, label, value, tone = "", series = []) {
		if (!entityId || !this._hass.states[entityId]) return "";
		const color = tone === "download" ? "#2196f3" : tone === "upload" ? "#4caf50" : "#8B5CF6";
		return `<button type="button" class="compact-metric ${tone}" data-more-info="${this._escape(entityId)}">${this._compactSparkline(series, color)}<ha-icon icon="${escapeHtml(this._safeIcon(icon))}"></ha-icon><span><small>${this._escape(label)}</small><strong>${this._escape(value)}</strong></span></button>`;
	}

	_compactStatus(icon, label, value, entityId = "") {
		if (value === undefined || value === null || value === "" || value === "—") return "";
		const attributes = entityId ? ` role="button" tabindex="0" data-more-info="${this._escape(entityId)}"` : "";
		return `<div class="compact-status-item"${attributes}><div class="compact-status-content"><ha-icon icon="${escapeHtml(this._safeIcon(icon))}"></ha-icon><span>${this._escape(label)}</span><strong>${this._escape(value)}</strong></div></div>`;
	}

	_compactLayout(e, info, trackerStats) {
		const downloadSeries = this._bandwidthHistory.series[e.download] || [];
		const uploadSeries = this._bandwidthHistory.series[e.upload] || [];
		const latencySeries = this._networkQualityHistory.series[e.latency] || [];
		const showBandwidth = this._config.show_live_metrics !== false;
		const showLatency = this._config.show_network_quality_history !== false;
		const network = [
			showBandwidth && e.download ? this._compactMetric(e.download, "mdi:arrow-down", this._t("download"), this._formatSpeed(e.download), "download", downloadSeries) : "",
			showBandwidth && e.upload ? this._compactMetric(e.upload, "mdi:arrow-up", this._t("upload"), this._formatSpeed(e.upload), "upload", uploadSeries) : "",
			showLatency && e.latency ? this._compactMetric(e.latency, "mdi:pulse", this._t("latency"), this._formatEntity(e.latency), "latency", latencySeries) : "",
		].filter(Boolean);
		const uptime = this._getUptimeDisplay(e, info);
		const temperatureEntity = (e.hardwareTemperatures || []).find((id) => {
			const state = this._hass.states[id]?.state;
			return state && !["unknown", "unavailable"].includes(state);
		});
		const wanStatus = getWanStatus(this._hass, e.wanStatus);
		const storageEntity = (e.hardwareStorage || []).find((id) => isEntityAvailable(this._hass, id));
		const usedSpace = storageEntity ? getStorageDisplay(this._hass, storageEntity, this._getLanguage())?.text || "" : "";
		const status = [
			this._config.show_system !== false && wanStatus ? this._compactStatus("mdi:web", this._t("internet_status"), this._t(wanStatus.label), e.wanStatus) : "",
			this._config.show_system !== false ? this._compactStatus("mdi:clock-outline", this._t("uptime"), uptime, e.uptime) : "",
			this._config.show_devices !== false && trackerStats?.total ? this._compactStatus("mdi:devices", this._t("devices"), String(trackerStats.home), "") : "",
			this._config.show_storage_raid !== false && storageEntity && usedSpace ? this._compactStatus("mdi:harddisk", this._t("used_space"), usedSpace, storageEntity) : "",
			this._config.show_telephony !== false && e.missedCalls ? this._compactStatus("mdi:phone-missed", this._t("missed_calls"), this._formatEntity(e.missedCalls), e.missedCalls) : "",
			this._config.show_temperatures !== false && temperatureEntity ? this._compactStatus("mdi:thermometer", "CPU", this._formatEntity(temperatureEntity), temperatureEntity) : "",
		].filter(Boolean);
		if (!network.length && !status.length) return "";
		return `<div class="compact-layout">${network.length ? `<div class="compact-network compact-network-${network.length}">${network.join("")}</div>` : ""}${status.length ? `<div class="compact-status compact-status-${status.length}">${status.join("")}</div>` : ""}</div>`;
	}

	_internetSection(e, info) {
		const latencyMetric = this._latencyMetric(e.latency);
		const metrics = [
			this._speedMetric(e.download, "download"),
			this._speedMetric(e.upload, "upload"),
			latencyMetric,
		].filter(Boolean).join("");
		const metricsClass = latencyMetric ? "internet-metrics" : "internet-metrics no-latency";
		const showLiveMetrics = this._config.show_live_metrics !== false;
		const liveMetrics = showLiveMetrics && metrics
			? `<div class="live-metrics-block"><div class="subsection-title">${escapeHtml(this._t("live_bandwidth"))}</div><div class="${metricsClass}">${metrics}</div></div>`
			: "";
		const historyChart = this._bandwidthHistoryChart(e.download, e.upload);
		const qualityHistoryChart = this._networkQualityHistoryChart(e.latency, e.packetLoss);
		const historyToolbar = historyChart || qualityHistoryChart ? this._historySharedToolbar() : "";
		return `<section class="panel internet-panel" data-section-key="internet">
			<div class="section-title"><ha-icon icon="mdi:speedometer"></ha-icon>${escapeHtml(this._t("internet"))}</div>
			${liveMetrics}
			${historyToolbar}
			${historyChart}
			${qualityHistoryChart}
		</section>`;
	}

	_getAdminConsoleUrl() {
		const configured = String(this._config?.admin_console_ip || "").trim();
		if (!configured) return "http://mafreebox.freebox.fr/";
		const candidate = configured.replace(/^https?:\/\//i, "").split(/[/?#]/, 1)[0].trim();
		const parts = candidate.split(".");
		const validIpv4 = parts.length === 4 && parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) >= 0 && Number(part) <= 255);
		return validIpv4 ? `http://${candidate}/` : "http://mafreebox.freebox.fr/";
	}

	_systemInfoSection(e, info) {
		const wifiAvailable = isEntityAvailable(this._hass, e.wifi);
		const rebootAvailable = isRebootAvailable(this._hass, e.reboot);
		const wanStatus = getWanStatus(this._hass, e.wanStatus);
		const repeaters = this._getWifiRepeaters();
		const connectedRepeaters = repeaters.filter((repeater) => repeater.status === "connected").length;
		const repeaterTone = connectedRepeaters === repeaters.length ? "" : "danger";
		const details = [
			[wanStatus?.icon || "mdi:alert-circle", "internet_status", wanStatus ? this._t(wanStatus.label) : undefined, wanStatus?.tone || "", false],
			["mdi:router-wireless", "freebox_model", this._getFreeboxModel(), "", true],
			["mdi:memory", "hardware_version", this._getSelectedDeviceInfo().hw_version, "", true],
			["mdi:chip", "firmware_version", info.firmware_version, "", true],
			["mdi:barcode", "serial", info.serial, "", true],
			["mdi:wan", "connection_type", info.connection_type, "", true],
			["mdi:source-branch", "source_type", info.source_type, "", true],
			["mdi:identifier", "mac", info.mac, "", true],
			["mdi:ip-network-outline", "ipv4", info.ipv4, "", true],
			["mdi:ip-network", "ipv6", info.ipv6, "", true],
			["mdi:clock-outline", "uptime", this._getUptimeDisplay(e, info) || undefined, "", true],
		].filter(([, , value]) => value !== undefined && value !== null && value !== "");
		if (repeaters.length) details.push(["mdi:wifi-marker", "wifi_repeaters", `${connectedRepeaters}/${repeaters.length}`, repeaterTone, false]);

		if (!details.length)
			return "";

		const systemActions = `<span class="system-actions">
			${this._config.show_admin_console_button !== false ? `<a class="system-action admin-console-action" href="${this._escape(this._getAdminConsoleUrl())}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(this._t("admin_console"))}" aria-label="${escapeHtml(this._t("admin_console"))}"><ha-icon icon="mdi:monitor-dashboard"></ha-icon></a>` : ""}
			${this._config.show_wifi_button !== false && wifiAvailable ? `<button type="button" class="system-action wifi ${this._hass.states[e.wifi]?.state === "on" ? "active" : ""}" data-action="wifi" data-entity="${this._escape(e.wifi)}" title="${escapeHtml(this._t("wifi"))}" aria-label="${escapeHtml(this._t("wifi"))}"><ha-icon icon="${this._hass.states[e.wifi]?.state === "on" ? "mdi:wifi" : "mdi:wifi-off"}"></ha-icon></button>` : ""}
			${this._config.show_reboot_button !== false && rebootAvailable ? `<button type="button" class="system-action reboot-action" data-action="reboot" data-entity="${this._escape(e.reboot)}" title="${escapeHtml(this._t("reboot"))}" aria-label="${escapeHtml(this._t("reboot"))}"><ha-icon icon="mdi:restart"></ha-icon></button>` : ""}
		</span>`;
		return `<section class="panel detail-panel system-info-panel" data-section-key="system">
			<div class="section-title system-title"><span><ha-icon icon="mdi:server"></ha-icon>${escapeHtml(this._t("system"))}</span>${systemActions}</div>
			${details.map(([icon, key, value, tone, copyable]) => key === "wifi_repeaters" && this._config.show_hardware !== false && this._config.show_wifi_repeaters !== false ? this._detail(icon, this._t(key), String(value), tone, copyable).replace('<div class="detail ', '<div role="button" tabindex="0" data-repeaters-navigation="true" class="detail ') : this._detail(icon, this._t(key), String(value), tone, copyable)).join("")}
		</section>`;
	}

	_hardwareSection(e) {
		const sortEntities = (ids) => [...ids].sort((a, b) => {
			const aName = this._hass.states[a]?.attributes?.friendly_name || a;
			const bName = this._hass.states[b]?.attributes?.friendly_name || b;
			return aName.localeCompare(bName, this._getLanguage(), { sensitivity: "base" });
		});
		const temperatures = sortEntities((e.hardwareTemperatures || []).filter((id) => isEntityAvailable(this._hass, id)));
		const fans = sortEntities((e.hardwareFans || []).filter((id) => isEntityAvailable(this._hass, id)));
		const storage = sortEntities((e.hardwareStorage || []).filter((id) => isEntityAvailable(this._hass, id)));
		const raid = sortEntities((e.hardwareRaid || []).filter((id) => isEntityAvailable(this._hass, id)));
		const ports = this._config.show_network_ports !== false ? this._getNetworkPorts() : [];
		const repeaters = this._config.show_wifi_repeaters !== false ? this._getWifiRepeaters() : [];
		if (!temperatures.length && !fans.length && !storage.length && !raid.length && !ports.length && !repeaters.length) return "";
		this._pendingHardwareHistory = Object.fromEntries([...fans.map((id) => [id, "fan"]), ...temperatures.map((id) => [id, "temperature"])]);

		return `<section class="panel detail-panel hardware-panel" data-section-key="hardware">
			<div class="section-title"><ha-icon icon="mdi:memory"></ha-icon>${escapeHtml(this._t("hardware"))}</div>
			${ports.length ? this._hardwareGroup(this._t("network_ports"), "mdi:lan", ports.map((port) => this._networkPortTile(port)).join(""), "network-ports-grid", "network_ports") : ""}
			${repeaters.length ? this._hardwareGroup(this._t("wifi_repeaters"), "mdi:wifi-marker", repeaters.map((repeater) => this._repeaterTile(repeater)).join(""), "repeaters-grid", "wifi_repeaters") : ""}
			${this._config.show_storage_raid !== false && (storage.length || raid.length) ? this._hardwareGroup(this._t("disks"), "mdi:harddisk", [...storage.map((id) => this._hardwareTile(id, "storage")), ...raid.map((id) => this._hardwareTile(id, "raid"))].join(""), "", "storage_raid") : ""}
			${this._config.show_fans !== false && fans.length ? this._hardwareGroup(this._t("fans"), "mdi:fan", fans.map((id) => this._hardwareTile(id, "fan")).join(""), "", "fans") : ""}
			${this._config.show_temperatures !== false && temperatures.length ? this._hardwareGroup(this._t("temperatures"), "mdi:thermometer", temperatures.map((id) => this._hardwareTile(id, "temperature")).join(""), "temperature-grid", "temperatures") : ""}
		</section>`;
	}

	_networkPortTile(port) {
		const { connected, speed } = this._getNetworkPortState(port);
		const tone = connected === true ? "connected" : connected === false ? "disconnected" : "unknown";
		const status = this._t(connected === true ? "connected" : connected === false ? "disconnected" : "unavailable");
		const value = speed || (connected === true ? this._t("port_unknown") : "—");
		const traffic = connected === true && this._getPortTraffic(port).active ? " has-traffic" : "";
		return `<div class="hardware-tile network-port-tile ${tone}${traffic}" data-port-id="${escapeHtml(port.id)}" role="group" aria-label="${escapeHtml(`${port.label}, ${status}, ${value}`)}">
			<div class="network-port-heading"><ha-icon icon="mdi:ethernet"></ha-icon><span class="network-port-copy"><strong>${escapeHtml(port.label)}</strong><small class="network-port-speed">(${escapeHtml(value)})</small></span></div>
			<span class="network-port-status">${escapeHtml(status)}</span>
			${this._portMiniGraph(port)}
		</div>`;
	}

	_hardwareGroup(title, icon, tiles, gridClass = "", groupKey = "") {
		const key = `hardware_${groupKey}`;
		const collapsed = this._collapsedSections[key] === true;
		return `<div class="hardware-group${collapsed ? " hardware-group-collapsed" : ""}" data-hardware-group="${escapeHtml(groupKey)}"><button type="button" class="hardware-group-title" data-hardware-group-toggle="${escapeHtml(groupKey)}" aria-expanded="${!collapsed}" aria-label="${escapeHtml(this._t(collapsed ? "expand_section" : "collapse_section"))}: ${escapeHtml(title)}"><ha-icon icon="${escapeHtml(this._safeIcon(icon))}"></ha-icon><span>${escapeHtml(title)}</span><ha-icon class="hardware-group-chevron" icon="mdi:chevron-${collapsed ? "right" : "up"}"></ha-icon></button><div class="hardware-grid ${escapeHtml(gridClass)}">${tiles}</div></div>`;
	}

	_hardwareTile(entityId, type) {
		const state = this._hass.states[entityId];
		if (!state) return "";
		const friendlyName = state.attributes.friendly_name || entityId;
		const label = friendlyName.replace(/^Freebox\s*/i, "") || friendlyName;
		const raw = Number.parseFloat(state.state);
		const isTemperature = type === "temperature";
		const isFan = type === "fan";
		const isRaid = type === "raid";
		const isStorage = type === "storage";
		const degraded = isRaid && state.state === "on";
		const fanAnimationDuration = 2400;
		const fanAnimationDelay = -((performance.now ? performance.now() : Date.now()) % fanAnimationDuration);
		if (isRaid) {
			const color = degraded ? "#ef4444" : "#4caf50";
			const icon = degraded ? "mdi:alert-circle-outline" : "mdi:shield-check-outline";
			const value = degraded ? this._t("degraded") : this._t("healthy");
			return `<button type="button" class="hardware-tile raid raid-status ${degraded ? "degraded" : "healthy"}" data-more-info="${this._escape(entityId)}" style="--raid-color:${color}"><span class="raid-marker"><ha-icon icon="${icon}"></ha-icon></span><div class="raid-copy"><small>${escapeHtml(this._t("raid"))}</small><strong>${this._escape(value)}</strong></div></button>`;
		}
		const color = isTemperature ? (raw >= 80 ? "#ef4444" : raw >= 60 ? "#f59e0b" : "var(--freebox-accent)") : isFan ? "#42a5f5" : "#8b5cf6";
		const maximum = isTemperature ? 100 : isFan ? Math.max(2500, raw || 0) : 100;
		const storageDisplay = isStorage ? getStorageDisplay(this._hass, entityId, this._getLanguage()) : null;
		const sourcePercent = Number.isFinite(raw) ? Math.min(Math.max(raw / maximum * 100, 0), 100) : 0;
		const percent = isStorage && Number.isFinite(storageDisplay?.usedPercent) ? storageDisplay.usedPercent : sourcePercent;
		const radius = 17;
		const circumference = 2 * Math.PI * radius;
		const offset = circumference * (1 - percent / 100);
		const icon = isTemperature ? "mdi:thermometer" : isFan ? "mdi:fan" : "mdi:harddisk";
		const value = isStorage ? storageDisplay?.text || this._t("unavailable") : this._formatEntity(entityId);
		const description = isStorage ? this._t("used_space") : label;
		if (isStorage) {
			const visual = Number.isFinite(storageDisplay?.usedPercent)
				? `<div class="hardware-gauge"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="${radius}" class="hardware-track"></circle><circle cx="22" cy="22" r="${radius}" class="hardware-value" style="stroke:${color};stroke-dasharray:${circumference};stroke-dashoffset:${offset}"></circle></svg><ha-icon icon="${icon}" style="color:${color}"></ha-icon></div>`
				: `<div class="hardware-gauge storage-size"><ha-icon icon="${icon}" style="color:${color}"></ha-icon></div>`;
			return `<button type="button" class="hardware-tile storage" data-more-info="${this._escape(entityId)}">${visual}<strong>${this._escape(value)}</strong><span title="${this._escape(description)}">${this._escape(description)}</span></button>`;
		}
		const sparkline = this._hardwareSparkline(entityId, type, color);
		return `<button type="button" class="hardware-tile hardware-mini-graph ${type}" data-more-info="${this._escape(entityId)}" data-hardware-history-entity="${this._escape(entityId)}" data-hardware-history-type="${type}" data-hardware-history-color="${this._escape(color)}">${sparkline}<ha-icon class="hardware-mini-icon" icon="${icon}" style="color:${color}"></ha-icon><span class="hardware-mini-copy"><small title="${this._escape(description)}">${this._escape(description)}</small><strong>${this._escape(value)}</strong></span></button>`;
	}

	_telephonySection(e) {
		if (!e.missedCalls)
			return "";

		const raw = Number.parseInt(this._hass.states[e.missedCalls]?.state, 10);
		const known = Number.isFinite(raw);
		const count = known ? Math.max(0, raw) : 0;
		const hasCalls = known && count > 0;
		const value = known ? new Intl.NumberFormat(this._getLanguage()).format(count) : this._t("unavailable");
		const resetLabel = this._escape(this._t("reset_missed_calls"));
		const resetButton = e.missedCallsReset
			? `<button type="button" class="reset-calls" data-action="reset_calls" data-entity="${this._escape(e.missedCallsReset)}" title="${resetLabel}" aria-label="${resetLabel}"${hasCalls ? "" : " disabled"}><ha-icon icon="mdi:phone-check"></ha-icon>${resetLabel}</button>`
			: "";
		return `<section class="panel detail-panel telephony-panel" data-section-key="telephony">
			<div class="section-title"><ha-icon icon="mdi:phone"></ha-icon>${escapeHtml(this._t("telephony"))}</div>
			<div class="telephony-row${resetButton ? "" : " no-reset"}">
				<button type="button" class="call-metric${hasCalls ? " has-calls" : ""}" data-more-info="${this._escape(e.missedCalls)}"><ha-icon icon="mdi:phone-missed"></ha-icon><div><strong>${this._escape(value)}</strong><span>${escapeHtml(this._t("missed_calls"))}</span></div></button>
				${resetButton}
			</div>
		</section>`;
	}

	_deviceTrackersSection(stats, connectedNames, awayNames = []) {
		const metrics = [
			this._config.show_connected_tile !== false ? ["mdi:home", "home_devices", stats.home, "home"] : null,
			this._config.show_disconnected_tile !== false ? ["mdi:map-marker-radius", "away_devices", stats.away, "away"] : null,
			this._config.show_disabled_tile !== false ? ["mdi:cancel", "disabled_devices", stats.disabled, "disabled"] : null,
			this._config.show_total_tile !== false ? ["mdi:devices", "total_devices", stats.total, "total"] : null,
		].filter(Boolean);
		const copyButton = (value, className, label = "") => value
			? `<button type="button" class="${className} tracker-copy" data-copy-value="${this._escape(value)}" title="${this._escape(this._t("copy_value"))}" aria-label="${this._escape(this._t("copy_value"))}"><span>${this._escape(label || value)}</span></button>` : "";
		const renderList = (key, titleKey, names, count, itemClass = "") => names.length
			? `<details class="connected-devices-list ${itemClass}" data-tracker-list="${key}"${this._collapsedSections[`tracker_${key}_open`] === true ? " open" : ""}><summary><span><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${escapeHtml(this._t(titleKey))}<em class="connected-count">${count}</em></span><span class="tracker-summary-actions"><button type="button" class="export-button tracker-export" data-tracker-export="${key}" title="${escapeHtml(this._t("export_csv"))}" aria-label="${escapeHtml(this._t("export_csv"))}"><ha-icon icon="mdi:content-save-outline"></ha-icon></button><span class="tracker-chevron" aria-hidden="true"></span></span></summary><div class="connected-device-names">${names.map((item) => {
				const date = this._formatTrackerConnectionTimestamp(item.connectionTimestamp);
				return `<div class="tracker-device-row"><ha-icon icon="${this._escape(this._safeIcon(item.icon))}"></ha-icon><div class="tracker-device-content"><div class="tracker-device-top">${copyButton(item.name, "device-name device-name-copy")}${date ? `<small class="device-connection-date"><em>${escapeHtml(this._t(key === "connected" ? "connected_since" : "last_connection"))}</em>${copyButton(date.replace(" · ", " "), "tracker-date-copy", date)}</small>` : ""}</div><div class="tracker-device-meta">${copyButton(item.ip, "tracker-ip-copy")}${copyButton(item.mac, "tracker-mac-copy")}</div></div></div>`;
			}).join("")}</div></details>` : "";
		const connectedList = this._config.show_connected_devices_list !== false
			? renderList("connected", "connected_devices_list", connectedNames, `${stats.home} / ${stats.home + stats.away}`)
			: "";
		const awayList = this._config.show_disconnected_devices_list !== false
			? renderList("away", "away_devices_list", awayNames, `${awayNames.length} / ${stats.home + stats.away}`, "away-devices-list")
			: "";
		return `<section class="panel detail-panel trackers-panel" data-section-key="devices">
			<div class="section-title"><ha-icon icon="mdi:devices"></ha-icon>${escapeHtml(this._t("device_trackers"))}</div>
			${metrics.length ? `<div class="tracker-metrics">
				${metrics.map(([icon, key, value, tone]) => `<div class="tracker-metric ${tone}"><ha-icon icon="${icon}"></ha-icon><div><strong>${value}</strong><span>${escapeHtml(this._t(key))}</span></div></div>`).join("")}
			</div>` : ""}
			${connectedList}
			${awayList}
		</section>`;
	}

	_detail(icon, label, value, tone = "", copyable = false) {
		const toneClass = tone === true ? "danger" : tone;
		const iconClass = toneClass === "danger" ? "danger" : "";
		const renderedValue = copyable
			? `<button type="button" class="detail-copy-value ${escapeHtml(toneClass)}" data-copy-value="${this._escape(value)}" title="${escapeHtml(this._t("copy_value"))}" aria-label="${escapeHtml(this._t("copy_value"))}"><span>${this._escape(value)}</span></button>`
			: `<strong class="${escapeHtml(toneClass)}">${this._escape(value)}</strong>`;
		return `<div class="detail ${escapeHtml(toneClass)}"><ha-icon icon="${escapeHtml(this._safeIcon(icon))}" class="${escapeHtml(iconClass)}"></ha-icon><span>${escapeHtml(label)}</span>${renderedValue}</div>`;
	}

	_getDebugScope() {
		const devices = this._getDeviceRegistry();
		const entities = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {});
		const selectedId = this._getSelectedDeviceId();
		const integrationIds = this._getIntegrationDeviceIds();
		const upnpId = this._getMatchingUpnpDeviceId();
		const deviceById = new Map(devices.map((device) => [device.id, device]));
		const classify = (entity) => entity.device_id === selectedId ? "Direct" : entity.device_id === upnpId ? "Linked UPnP" : entity.entity_id?.startsWith("device_tracker.") && integrationIds.has(entity.device_id) ? "Tracker" : integrationIds.has(entity.device_id) ? "Child" : "Outside";
		const scopedTrackersById = new Map(this._getScopedNetworkTrackers().map((entity) => [entity.entity_id, entity]));
		const scoped = entities.filter((entity) => entity?.entity_id && classify(entity) !== "Outside").map((entity) => ({ ...entity, debugScope: scopedTrackersById.has(entity.entity_id) ? "Tracker" : classify(entity), debugDevice: deviceById.get(entity.device_id) })).sort((a,b) => a.entity_id.localeCompare(b.entity_id));
		return {
			selected: deviceById.get(selectedId) || null,
			linked: deviceById.get(upnpId) || null,
			children: [...integrationIds].filter((id) => id !== selectedId).map((id) => deviceById.get(id)).filter(Boolean),
			groups: {
				direct: scoped.filter((entity) => entity.debugScope === "Direct"),
				children: scoped.filter((entity) => entity.debugScope === "Child"),
				trackers: scoped.filter((entity) => entity.debugScope === "Tracker"),
				linked: scoped.filter((entity) => entity.debugScope === "Linked UPnP"),
			},
			entities: scoped,
		};
	}

	_debugAlias(value, prefix = "id") {
		const source = String(value ?? "");
		let hash = 2166136261;
		for (const character of source) { hash ^= character.codePointAt(0); hash = Math.imul(hash, 16777619); }
		return source ? `[${prefix}-${(hash >>> 0).toString(16).padStart(8, "0")}]` : null;
	}

	_getDebugPolicy(key, context = {}) {
		const normalizedKey = String(key || "").toLowerCase();
		if (/token|password|secret|api_key|access_key|private_key|credential|authorization|cookie/.test(normalizedKey)) return "redact";
		if (/mac|ip(v4|v6)?|address|serial|ssid|bssid|uuid|udn|identifier|unique_id|connections/.test(normalizedKey) || /(^|_)host(name)?$/.test(normalizedKey) || /(^|_)(configuration_)?url$/.test(normalizedKey)) return "redact";
		if (/config_entry_id|config_entries|config_entries_subentries|primary_config_entry/.test(normalizedKey)) return "pseudonymize-config";
		if (/area_id/.test(normalizedKey)) return "pseudonymize-area";
		if (/(^|_)device_id$|^id$|via_device_id/.test(normalizedKey)) return "pseudonymize-device";
		if (/entity_id/.test(normalizedKey)) return "pseudonymize-entity";
		if (/name_by_user/.test(normalizedKey)) return "pseudonymize-name";
		if (/friendly_name|^name$/.test(normalizedKey) && context.personalName === true) return "pseudonymize-name";
		return "keep";
	}

	_sanitizeDebugValue(key, value, context = {}) {
		if (value === undefined || value === null) return value;
		const policy = this._getDebugPolicy(key, context);
		if (policy === "redact") return "[REDACTED]";
		if (policy === "pseudonymize-config") {
			if (Array.isArray(value)) return value.map((item) => this._debugAlias(item, "config-entry"));
			if (typeof value === "object") return Object.fromEntries(Object.entries(value).map(([configEntryId, subentries]) => [this._debugAlias(configEntryId, "config-entry"), Array.isArray(subentries) ? subentries.map((subentryId) => subentryId === null ? null : this._debugAlias(subentryId, "subentry")) : []]));
			return this._debugAlias(value, "config-entry");
		}
		if (policy === "pseudonymize-area") return this._debugAlias(value, "area");
		if (policy === "pseudonymize-device") return this._debugAlias(value, "device");
		if (policy === "pseudonymize-entity") {
			const domain = String(value).includes(".") ? String(value).split(".", 1)[0] : "entity";
			return `${domain}.${this._debugAlias(value, "entity").slice(1, -1)}`;
		}
		if (policy === "pseudonymize-name") return this._debugAlias(value, "name");
		if (Array.isArray(value)) return value.map((item) => this._sanitizeDebugValue(key, item, context));
		if (typeof value === "object") return Object.fromEntries(Object.entries(value).map(([childKey, childValue]) => [childKey, this._sanitizeDebugValue(childKey, childValue, context)]));
		return value;
	}

	_isPersonalDebugEntity(entity) {
		return entity?.debugScope === "Tracker" || entity?.entity_id?.startsWith("device_tracker.");
	}
	_debugDeviceData(device, context = {}) {
		if (!device) return null;
		return Object.fromEntries(Object.entries(device)
			.filter(([, value]) => value !== undefined && value !== null && value !== "")
			.map(([key, value]) => [key, this._sanitizeDebugValue(key, value, context)]));
	}

	_debugEntityData(entity) {
		const state = this._hass.states[entity.entity_id];
		const personalName = this._isPersonalDebugEntity(entity);
		const descriptor = [entity.entity_id, entity.translation_key, entity.name, entity.original_name, state?.attributes?.friendly_name, state?.attributes?.device_class].filter(Boolean).join(" ").toLowerCase();
		const sensitiveState = /mac|ip(v4|v6)?|address|serial|ssid|bssid|token|password|secret|identifier|unique|uuid/.test(descriptor) || /(^|[._\s-])host(name)?([._\s-]|$)/.test(descriptor) || /(^|[._\s-])(configuration_)?url([._\s-]|$)/.test(descriptor);
		return {
			entity_id: this._sanitizeDebugValue("entity_id", entity.entity_id),
			scope: entity.debugScope,
			device_id: this._sanitizeDebugValue("device_id", entity.device_id || null),
			platform: entity.platform || null,
			config_entry_id: this._sanitizeDebugValue("config_entry_id", entity.config_entry_id || null),
			disabled_by: entity.disabled_by || null,
			state: sensitiveState ? "[REDACTED]" : state?.state ?? null,
			last_changed: state?.last_changed ?? null,
			last_updated: state?.last_updated ?? null,
			attributes: this._sanitizeDebugValue("attributes", state?.attributes || {}, { personalName }),
		};
	}

	_debugEntityBlock(entity) {
		const data = this._debugEntityData(entity);
		const disabled = Boolean(entity.disabled_by || entity.debugDevice?.disabled_by);
		const rows = {
			scope: data.scope,
			platform: data.platform,
			config_entry_id: data.config_entry_id,
			state: data.state ?? "Unavailable",
			unit: data.attributes?.unit_of_measurement || "",
			device_class: data.attributes?.device_class || "",
			...Object.fromEntries(Object.entries(data.attributes || {}).map(([key, value]) => [`attribute.${key}`, value])),
		};
		return `<div class="debug-entity"><div class="debug-row"><code>${this._escape(data.entity_id)}</code><strong class="${disabled ? "disabled" : ""}">${this._escape(disabled ? "Disabled" : data.state ?? "Unavailable")}</strong></div><div class="debug-attributes">${Object.entries(rows).map(([key, value]) => `<div class="debug-attribute"><code>${this._escape(key)}</code><span>${this._escape(typeof value === "object" ? JSON.stringify(value) : value)}</span></div>`).join("")}</div></div>`;
	}

	_debugDeviceWithEntities(device, entities, relation, match = null) {
		if (!device) return "";
		const safeDevice = this._debugDeviceData(device, { personalName: relation === "Tracker" }) || {};
		const deviceRows = Object.entries(safeDevice).filter(([key]) => !["id", "name", "name_by_user"].includes(key)).sort(([a], [b]) => a.localeCompare(b));
		return `<div class="debug-device-group"><div class="debug-device-group-header"><span><small>${this._escape(relation)}</small><strong>${this._escape(safeDevice.name_by_user || safeDevice.name || safeDevice.id || "[REDACTED]")}</strong></span><code>${this._escape(safeDevice.id || "[REDACTED]")}</code></div>${match ? `<div class="debug-match"><code>match</code><span>${this._escape(match)}</span></div>` : ""}<details class="debug-device-metadata"><summary>Device registry</summary><div class="debug-attributes">${deviceRows.map(([key, value]) => `<div class="debug-attribute"><code>${this._escape(key)}</code><span>${this._escape(typeof value === "object" ? JSON.stringify(value) : value)}</span></div>`).join("")}</div></details><div class="debug-device-entities">${entities.map((entity) => this._debugEntityBlock(entity)).join("")}</div></div>`;
	}

	_debugGroupedDevices(entities, relation, match = null) {
		const byDevice = new Map();
		for (const entity of entities) {
			if (!entity.device_id) continue;
			if (!byDevice.has(entity.device_id)) byDevice.set(entity.device_id, { device: entity.debugDevice, entities: [] });
			byDevice.get(entity.device_id).entities.push(entity);
		}
		return [...byDevice.values()].sort((a, b) => String(a.device?.name_by_user || a.device?.name || a.device?.id).localeCompare(String(b.device?.name_by_user || b.device?.name || b.device?.id), this._getLanguage(), { sensitivity: "base" })).map(({ device, entities: rows }) => this._debugDeviceWithEntities(device, rows, relation, match)).join("");
	}

	_buildDebugExport(group) {
		const scope = this._getDebugScope();
		const deviceGroups = (entities, relation, match = null) => {
			const byDevice = new Map();
			for (const entity of entities) {
				if (!byDevice.has(entity.device_id)) byDevice.set(entity.device_id, { device: entity.debugDevice, entities: [] });
				byDevice.get(entity.device_id).entities.push(this._debugEntityData(entity));
			}
			return [...byDevice.values()].map(({ device, entities: rows }) => ({ relation, match, device: this._debugDeviceData(device, { personalName: relation === "Tracker" }), entities: rows }));
		};
		const payload = {
			card_version: CARD_VERSION,
			generated_at: new Date().toISOString(),
			selected_freebox: { device_id: this._sanitizeDebugValue("device_id", scope.selected?.id || null) },
			summary: { direct_entities: scope.groups.direct.length, child_entities: scope.groups.children.length, network_devices: scope.groups.trackers.length, linked_upnp_entities: scope.groups.linked.length },
		};
		if (group === "direct") payload.direct_entities = scope.groups.direct.map((entity) => this._debugEntityData(entity));
		if (group === "children") payload.child_devices = deviceGroups(scope.groups.children, "Child");
		if (group === "trackers") payload.network_devices = deviceGroups(scope.groups.trackers, "Tracker");
		if (group === "linked") payload.linked_upnp_devices = deviceGroups(scope.groups.linked, "Linked UPnP", "normalized_hardware_identifier");
		return payload;
	}

	_exportDebugGroup(group) {
		if (!["direct", "children", "trackers", "linked"].includes(group)) return;
		const payload = this._buildDebugExport(group);
		const safePayload = this._sanitizeDebugValue("export", payload);
		const blob = new Blob([JSON.stringify(safePayload, null, 2)], { type: "application/json;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `freebox-debug-${group}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
		document.body.appendChild(link);
		link.click();
		link.remove();
		setTimeout(() => URL.revokeObjectURL(url), 0);
	}

	_debugSection() {
		const scope = this._getDebugScope();
		if (!scope.selected && !scope.entities.length) return "";
		const group = (key, title, icon, entities, content) => {
			if (!entities.length) return "";
			const open = this._debugGroupsOpen[key] === true;
			return `<details class="debug-group" data-debug-group="${key}"${open ? " open" : ""}><summary><span><ha-icon icon="${escapeHtml(this._safeIcon(icon))}"></ha-icon>${escapeHtml(title)}<small>${entities.length}</small></span><span class="debug-summary-actions"><button type="button" class="export-button debug-export" data-debug-export="${key}" title="Save as JSON" aria-label="Save ${escapeHtml(title)} as JSON"><ha-icon icon="mdi:content-save-outline"></ha-icon></button><span class="debug-chevron"></span></span></summary><div class="debug-group-content">${content}</div></details>`;
		};
		const freeboxName = this._sanitizeDebugValue("name", scope.selected?.name_by_user || scope.selected?.name || "Freebox");
		const freeboxModel = scope.selected?.model || this._getFreeboxModel() || "";
		const freeboxDeviceId = this._sanitizeDebugValue("device_id", scope.selected?.id || this._getSelectedDeviceId()) || "Unavailable";
		return `<section class="panel debug-panel" data-section-key="debug"><div class="section-title"><ha-icon icon="mdi:bug-outline"></ha-icon>${escapeHtml(this._t("debug"))}</div><div class="debug-scope-summary"><div><small>Freebox</small><strong>${this._escape(freeboxName)}</strong><span>${this._escape(freeboxModel)}</span><code title="${this._escape(freeboxDeviceId)}">${this._escape(freeboxDeviceId)}</code></div><div><small>Entity scope</small><strong>${scope.entities.length}</strong><span>${scope.groups.direct.length} direct · ${scope.groups.children.length} child · ${scope.groups.trackers.length} trackers · ${scope.groups.linked.length} linked</span></div></div><div class="debug-list">${group("direct", "Direct entities", "mdi:link-variant", scope.groups.direct, scope.groups.direct.map((entity) => this._debugEntityBlock(entity)).join(""))}${group("children", "Child devices", "mdi:harddisk", scope.groups.children, this._debugGroupedDevices(scope.groups.children, "Child"))}${group("trackers", "Network devices", "mdi:devices", scope.groups.trackers, this._debugGroupedDevices(scope.groups.trackers, "Tracker"))}${group("linked", "Linked UPnP", "mdi:lan-connect", scope.groups.linked, this._debugGroupedDevices(scope.groups.linked, "Linked UPnP", "normalized_hardware_identifier"))}</div></section>`;
	}

	_escape(value) {
		return escapeHtml(value);
	}

	_styles() {
		return `
			:host { display:block; overflow-anchor:none; font-family:inherit; }
			ha-card { position:relative; overflow-anchor:none; container-type:inline-size; overflow:hidden; padding:20px; color:var(--primary-text-color); background:var(--ha-card-background, var(--card-background-color)); }
			ha-card.light-theme { background:var(--ha-card-background, var(--card-background-color)); }
			/* Light theme uses the same visual hierarchy as dark theme. */
			ha-card.light-theme .panel { background:rgba(128,128,128,.08); }
			ha-card.light-theme .internet-metric,
			ha-card.light-theme .hardware-tile,
			ha-card.light-theme .hardware-tile.raid-status,
			ha-card.light-theme .call-metric,
			ha-card.light-theme .reset-calls,
			ha-card.light-theme .tracker-metric,
			ha-card.light-theme .connected-devices-list,
			ha-card.light-theme .debug-group { background:var(--ha-card-background, var(--card-background-color)); }
			ha-card.no-card-background { padding:0; background:transparent; border:0; box-shadow:none; }
			ha-card.light-theme.no-card-background .panel { background:var(--ha-card-background,var(--card-background-color)); }
			ha-card.light-theme.no-card-background .internet-metric,
			ha-card.light-theme.no-card-background .hardware-tile,
			ha-card.light-theme.no-card-background .hardware-tile.raid-status,
			ha-card.light-theme.no-card-background .call-metric,
			ha-card.light-theme.no-card-background .reset-calls,
			ha-card.light-theme.no-card-background .tracker-metric,
			ha-card.light-theme.no-card-background .connected-devices-list,
			ha-card.light-theme.no-card-background .debug-group { background:rgba(128,128,128,.08); }
			ha-card.dark-theme.no-card-background .panel { background:var(--ha-card-background,var(--card-background-color)); }
			ha-card.dark-theme.no-card-background .internet-metric,
			ha-card.dark-theme.no-card-background .hardware-tile,
			ha-card.dark-theme.no-card-background .hardware-tile.raid-status,
			ha-card.dark-theme.no-card-background .call-metric,
			ha-card.dark-theme.no-card-background .reset-calls,
			ha-card.dark-theme.no-card-background .tracker-metric,
			ha-card.dark-theme.no-card-background .connected-devices-list,
			ha-card.dark-theme.no-card-background .debug-group { background:color-mix(in srgb, var(--secondary-background-color) 72%, transparent); }
			header { display:flex; align-items:center; gap:10px; margin-bottom:20px; }
			.compact-actions-only { display:flex; justify-content:flex-end; min-height:28px; margin-bottom:8px; }
			.compact-actions-only:empty { display:none; margin:0; }
			.compact-actions-only .compact-header-actions { margin-left:0; }
			.brand-icon { display:flex; align-items:center; justify-content:center; width:44px; height:44px; flex:0 0 44px; border:1px solid var(--divider-color); border-radius:14px; color:var(--freebox-accent); background:rgba(128,128,128,.08); }
			.brand-icon ha-icon { --mdc-icon-size:24px; }
			h2 { flex:1; min-width:0; margin:0; overflow:hidden; text-overflow:ellipsis; font-size:1.2em; font-weight:600; line-height:1.2; white-space:nowrap; }
			.system-title { justify-content:space-between; }
			.system-title > span { display:flex; align-items:center; gap:8px; }
			.system-actions { display:flex; align-items:center; gap:6px; margin-left:auto; }
			.system-action.admin-console-action { margin-right:6px; color:var(--freebox-accent); text-decoration:none; }
			.system-action { display:flex; align-items:center; justify-content:center; width:28px; height:28px; padding:0; border:1px solid var(--divider-color); border-radius:9px; color:#8a8a8a; background:rgba(128,128,128,.08); }
			.system-action ha-icon { --mdc-icon-size:17px; }
			.system-action.wifi.active { color:#00b8e6; border-color:#00b8e6; background:rgba(0,184,230,.12); }
			.system-action.wifi:not(.active) { color:#8a8a8a; border-color:var(--divider-color); background:rgba(128,128,128,.08); }
			.system-action.reboot-action { color:var(--freebox-accent); }
			.content { display:grid; grid-template-columns:minmax(0,1fr); min-width:0; gap:12px; } .single-section-content { overflow-anchor:none; } .single-section-content section.panel { contain:layout style; } .single-section-content section[hidden] { display:none !important; }
			.section-navigation { display:flex; gap:2px; min-width:0; overflow-x:auto; scrollbar-width:none; margin:0 0 12px; padding:0 2px 6px; border-bottom:1px solid var(--divider-color); }
			.section-navigation::-webkit-scrollbar { display:none; }
			.section-navigation-item { position:relative; display:flex; flex:1 0 max-content; align-items:center; justify-content:center; gap:5px; min-width:max-content; min-height:34px; padding:5px 5px 8px; overflow:hidden; border:0; border-radius:8px 8px 0 0; color:var(--secondary-text-color); background:transparent; font:inherit; font-size:11px; font-weight:600; white-space:nowrap; }
			.section-navigation-item ha-icon { --mdc-icon-size:16px; flex:0 0 16px; }
			.section-navigation-item span { min-width:0; overflow:visible; text-overflow:clip; white-space:nowrap; }
			.section-navigation-item.active { color:var(--freebox-accent); }
			.section-navigation-item.active::after { content:""; position:absolute; left:6px; right:6px; bottom:-7px; height:2px; border-radius:2px; background:var(--freebox-accent); }
			ha-card.no-card-background .single-section-panel-shell { overflow:hidden; border:1px solid var(--divider-color); border-radius:16px; background:var(--ha-card-background,var(--card-background-color)); }
			ha-card.no-card-background .single-section-panel-shell { padding-top:7px; }
			ha-card.no-card-background .single-section-panel-shell > .section-navigation { margin:0; padding:0 2px 6px; background:var(--ha-card-background,var(--card-background-color)); }
			ha-card.no-card-background .single-section-panel-content > .panel { border:0; border-radius:0; background:transparent; }
			.single-section-content .panel > .section-title { cursor:default; }
			@container (max-width:420px) {
				.section-navigation { display:flex; gap:4px; overflow-x:auto; scroll-snap-type:x proximity; scrollbar-width:none; }
				.section-navigation::-webkit-scrollbar { display:none; }
				.section-navigation-item, .section-navigation-item.active { flex:0 0 auto; flex-basis:auto; justify-content:flex-start; min-width:0; padding-left:9px; padding-right:9px; scroll-snap-align:nearest; }
				.section-navigation-item span, .section-navigation-item.active span { overflow:visible; text-overflow:clip; }
			}
			.compact-layout { display:grid; gap:10px; }
			.compact-network { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
			.compact-network-2 { grid-template-columns:repeat(2,minmax(0,1fr)); }
			.compact-network-1 { grid-template-columns:1fr; }
			.compact-metric { position:relative; display:grid; grid-template-columns:20px minmax(0,1fr); grid-template-rows:11px 17px; align-items:start; column-gap:6px; row-gap:2px; min-width:0; min-height:58px; padding:8px 9px 7px; overflow:hidden; border:1px solid var(--divider-color); border-radius:12px; color:var(--primary-text-color); background:var(--card-background-color); font:inherit; text-align:left; }
			.compact-sparkline { position:absolute; z-index:0; left:0; right:0; bottom:0; width:100%; height:27px; pointer-events:none; }
			.compact-sparkline-area { opacity:.10; stroke:none; }
			.compact-sparkline-line { fill:none; opacity:.72; stroke-width:1; vector-effect:non-scaling-stroke; }
			.compact-metric > ha-icon { position:relative; z-index:1; grid-column:1; grid-row:1 / 3; align-self:start; --mdc-icon-size:18px; width:20px; color:var(--freebox-accent); }
			.compact-metric.download > ha-icon { color:#2196f3; } .compact-metric.upload > ha-icon { color:#4caf50; } .compact-metric.latency > ha-icon { color:#8B5CF6; }
			.compact-metric > span { position:relative; z-index:1; display:contents; }
			.compact-metric small { grid-column:2; grid-row:1; align-self:start; overflow:hidden; color:var(--secondary-text-color); font-size:9px; line-height:1.1; text-overflow:ellipsis; white-space:nowrap; }
			.compact-metric strong { grid-column:2; grid-row:2; align-self:start; margin-top:0; overflow:hidden; color:var(--primary-text-color); font-family:inherit; font-size:14px; font-weight:700; line-height:1.2; text-overflow:ellipsis; white-space:nowrap; }
			.compact-status { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); align-items:center; gap:8px 14px; padding:10px 12px; border:1px solid var(--divider-color); border-radius:12px; background:var(--card-background-color); }
			.compact-status-item { display:flex; align-items:center; min-width:0; width:100%; color:var(--primary-text-color); font-size:11px; white-space:nowrap; }
			.compact-status-content { display:grid; grid-template-columns:15px minmax(0,1fr) auto; align-items:center; column-gap:5px; width:140px; min-width:min(100%,140px); }
			.compact-status-item:nth-child(3n+1) { justify-content:flex-start; }
			.compact-status-item:nth-child(3n+2) { justify-content:center; }
			.compact-status-item:nth-child(3n) { justify-content:flex-end; }
			.compact-status-item[role="button"] { cursor:pointer; }
			.compact-status-item ha-icon { --mdc-icon-size:15px; flex:0 0 15px; color:var(--secondary-text-color); }
			.compact-status-item span { min-width:0; overflow:hidden; color:var(--secondary-text-color); text-overflow:ellipsis; white-space:nowrap; }
			.compact-status-item strong { justify-self:end; margin-left:0; font-weight:600; text-align:right; white-space:nowrap; }
			@container (max-width:479px) {
				.compact-status { grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px 12px; }
				.compact-status-item:nth-child(n) { justify-content:stretch; }
				.compact-status-content { width:100%; min-width:0; }
			}
			@container (max-width:319px) {
				.compact-network { grid-template-columns:repeat(2,minmax(0,1fr)); }
				.compact-network .compact-metric:last-child:nth-child(odd) { grid-column:1 / -1; }
				.compact-status { grid-template-columns:1fr; }
				.compact-status-item:nth-child(n) { justify-content:stretch; }
				.compact-status-content { width:100%; }
			}
			.panel { box-sizing:border-box; min-width:0; max-width:100%; border:1px solid var(--divider-color); border-radius:16px; background:color-mix(in srgb, var(--secondary-background-color) 72%, transparent); }
			.internet-panel, .detail-panel { padding:15px; }
			.section-title { display:flex; align-items:center; gap:8px; margin-bottom:13px; color:var(--secondary-text-color); font-size:12px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; }
			.section-title ha-icon { --mdc-icon-size:18px; color:var(--freebox-accent); }
			.panel > .section-title { cursor:pointer; user-select:none; touch-action:manipulation; -webkit-tap-highlight-color:transparent; }
			.section-collapse-chevron { flex:0 0 auto; margin-left:auto; --mdc-icon-size:20px !important; color:var(--secondary-text-color) !important; }
			.system-title .section-collapse-chevron { margin-left:6px; }
			.section-collapse-body { display:block; }
			.section-collapsed > .section-title { margin-bottom:0; }
			.section-collapsed > .section-collapse-body { display:none; }
			.system-actions { position:relative; z-index:2; }
			.subsection-title { margin-bottom:8px; color:var(--secondary-text-color); font-size:10px; font-weight:700; letter-spacing:.04em; text-transform:uppercase; }
			.internet-metrics { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
			.internet-metrics.no-latency { grid-template-columns:repeat(2,minmax(0,1fr)); }
			.bandwidth-history { box-sizing:border-box; min-height:213px; margin-top:12px; padding-top:12px; border-top:1px solid var(--divider-color); }.history-shared-toolbar + .bandwidth-history{margin-top:8px;padding-top:0;border-top:0}
			.bandwidth-history.no-live-metrics { min-height:189px; margin-top:0; padding-top:0; border-top:0; }.history-shared-toolbar + .bandwidth-history.no-live-metrics{margin-top:8px}
			.history-shared-toolbar{margin-top:12px;padding-top:12px;border-top:1px solid var(--divider-color)}.history-shared-title,.history-title{display:flex;align-items:center;justify-content:space-between;color:var(--secondary-text-color);font-size:10px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}.history-shared-title{margin-bottom:2px}.history-shared-title small,.history-title small{font-size:9px;font-weight:600}.history-title{margin-bottom:8px}.history-zoom-controls{display:flex;align-items:center;justify-content:flex-end;gap:5px;width:100%;margin:2px 0 8px}.history-zoom-controls button{display:flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border:1px solid var(--divider-color);border-radius:7px;color:var(--primary-text-color);background:var(--card-background-color);font:inherit;font-weight:700;line-height:1;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.history-zoom-controls .zoom-symbol{position:relative;display:block;width:14px;height:14px;font-size:0}.history-zoom-controls .zoom-symbol::before,.history-zoom-controls .zoom-symbol::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:2px;border-radius:1px;background:currentColor;transform:translate(-50%,-50%)}.history-zoom-controls [data-history-zoom="in"] .zoom-symbol::after{width:2px;height:12px}.history-zoom-controls [data-history-zoom="out"] .zoom-symbol::after{display:none}.history-zoom-controls button:disabled{opacity:.32;cursor:default;filter:grayscale(1);pointer-events:none}.history-zoom-controls ha-icon{--mdc-icon-size:15px}@media (max-width:520px){.history-zoom-controls{gap:4px;margin:2px 0 7px}.history-zoom-controls button{width:28px;height:28px}}
			.history-chart { position:relative; display:grid; grid-template-columns:30px minmax(0,1fr); grid-template-rows:135px 24px; min-width:0; min-height:159px; margin-top:4px; }
			.history-chart svg { grid-column:2; width:100%; height:135px; overflow:hidden; }
			.history-hover-overlay { position:absolute; z-index:4; left:30px; right:0; top:0; height:135px; cursor:crosshair; touch-action:pan-y; user-select:none; }
			.history-hover-overlay.is-panning,.quality-hover-overlay.is-panning{cursor:grabbing}.history-chart svg,.quality-chart svg{transform:translateX(var(--history-pan-preview,0));will-change:transform}.history-cursor { position:absolute; z-index:3; top:0; height:135px; border-left:1px dashed var(--secondary-text-color); pointer-events:none; opacity:.75; }
			.history-hover-dot { position:absolute; z-index:5; width:7px; height:7px; border:2px solid var(--card-background-color); border-radius:50%; transform:translate(-50%,-50%); pointer-events:none; }
			.history-hover-download { background:#2196f3; }
			.history-hover-upload { background:#4caf50; }
			.history-tooltip { position:absolute; z-index:6; min-width:145px; padding:8px 10px; border:1px solid var(--divider-color); border-radius:7px; color:var(--primary-text-color); background:var(--ha-card-background,var(--card-background-color)); box-shadow:0 3px 12px rgba(0,0,0,.28); font-size:12px; line-height:1.35; pointer-events:none; }
			.history-tooltip strong, .history-tooltip span { display:block; }
			.history-tooltip strong { margin-bottom:5px; }
			.history-tooltip span { margin-top:3px; white-space:nowrap; }
			.history-tooltip i { display:inline-block; width:7px; height:7px; margin-right:5px; border-radius:50%; }
			.history-tooltip i.download { background:#2196f3; }
			.history-tooltip i.upload { background:#4caf50; }
			.history-horizontal-grid { stroke:var(--divider-color); stroke-width:1; stroke-dasharray:3 5; opacity:.8; vector-effect:non-scaling-stroke; }
			ha-card.light-theme .history-x,
			ha-card.light-theme .history-y,
			ha-card.light-theme .history-unit { color:#202124; }
			ha-card.light-theme .history-horizontal-grid { stroke:rgba(32,33,36,.30); opacity:1; }
			ha-card.dark-theme .history-x,
			ha-card.dark-theme .history-y,
			ha-card.dark-theme .history-unit { color:#fff; }
			ha-card.dark-theme .history-horizontal-grid { stroke:rgba(255,255,255,.36); opacity:1; }
			.history-chart .history-line { fill:none; stroke-width:1.15; stroke-linejoin:round; stroke-linecap:round; vector-effect:non-scaling-stroke; }
			.history-chart .history-area { stroke:none; }
			.history-download-area { fill:url(#freebox-download-fill); }
			.history-upload-area { fill:url(#freebox-upload-fill); }
			.history-download { stroke:#2196f3; }
			.history-upload { stroke:#4caf50; }
			.history-max-marker { pointer-events:none; }
			.history-max-marker .history-max-point { stroke:none; }
			.history-max-marker.download .history-max-point { fill:#2196f3; }
			.history-max-marker.upload .history-max-point { fill:#4caf50; }
			.history-max-marker .history-max-stem { stroke-width:1; stroke-dasharray:none; opacity:.9; vector-effect:non-scaling-stroke; }
			.history-max-marker.download .history-max-stem { stroke:#2196f3; }
			.history-max-marker.upload .history-max-stem { stroke:#4caf50; }
			.history-max-marker .history-max-label-bg { stroke:none; opacity:.96; }
			.history-max-marker.download .history-max-label-bg { fill:#2196f3; }
			.history-max-marker.upload .history-max-label-bg { fill:#4caf50; }
			.history-max-marker .history-max-label { fill:#fff; font-size:12px; font-weight:400; dominant-baseline:auto; }
			.history-max-marker.upload .history-max-label { fill:#000; }
			.history-unit { position:absolute; left:-8px; top:0; z-index:1; display:flex; align-items:center; justify-content:center; width:11px; height:135px; color:var(--primary-text-color); font-size:11px; font-weight:400; line-height:1; letter-spacing:1px; writing-mode:vertical-rl; transform:rotate(180deg); white-space:nowrap; }
			.history-y { position:relative; height:135px; overflow:visible; color:var(--primary-text-color); font-size:10px; font-weight:400; text-align:right; font-family: inherit; }
			.history-y span { position:absolute; right:7px; line-height:1; transform:translateY(-50%); white-space:nowrap; }
			.history-x { position:relative; grid-column:2; height:22px; overflow:visible; color:var(--primary-text-color); font-size:12px; font-weight:400; font-family: inherit; }
			.history-x span { position:absolute; top:7px; transform:translateX(-50%); white-space:nowrap; }
			.history-x span i { position:absolute; left:calc(50% + var(--tick-offset, 0px)); top:-7px; width:1px; height:4px; background:currentColor; opacity:.85; transform:translateX(-50%); }
			.history-x span[hidden] { display:none; }
			.history-x-measure { visibility:hidden; left:0 !important; transform:none !important; }
			.bandwidth-statistics-scroll { min-width:0; overflow:visible; }
			.bandwidth-statistics { display:grid; grid-template-columns:max-content minmax(max-content,1fr) minmax(max-content,1fr) minmax(max-content,1fr) max-content; gap:0 6px; align-items:baseline; margin:0; padding-top:4px; overflow:hidden; font-family:"Roboto Mono","SFMono-Regular",Consolas,"Liberation Mono",monospace; font-variant-numeric:tabular-nums; }
			.bandwidth-statistics-row { display:contents; }
			.bandwidth-statistics-label { display:flex; align-items:center; gap:6px; min-width:0; font-size:12px; font-weight:600; white-space:nowrap; }
			.bandwidth-statistics-label i { display:block; width:7px; height:7px; flex:0 0 7px; border-radius:50%; }
			.bandwidth-statistics-row.download .bandwidth-statistics-label i { background:#2196f3; }
			.bandwidth-statistics-row.upload .bandwidth-statistics-label i { background:#4caf50; }
			.bandwidth-statistics-row.latency .bandwidth-statistics-label i { background:#8B5CF6; }
			.bandwidth-statistics-row.loss .bandwidth-statistics-label i { background:#c62828; }
			.network-quality-statistics { grid-template-columns:max-content repeat(3,max-content); justify-content:space-between; }
			.bandwidth-statistics-row > span:not(.bandwidth-statistics-label) { display:flex; align-items:baseline; justify-self:start; gap:4px; min-width:max-content; white-space:nowrap; }
			.bandwidth-statistics-row small { flex:0 0 auto; color:var(--secondary-text-color); font-size:12px; font-weight:500; line-height:1; white-space:nowrap; }
			.bandwidth-statistics-row strong { flex:0 0 auto; min-width:0; font-size:12px; font-weight:600; line-height:1; white-space:nowrap; }
			@container (max-width:520px) { .bandwidth-statistics-scroll { overflow-x:auto; overflow-y:hidden; scrollbar-width:none; -webkit-overflow-scrolling:touch; overscroll-behavior-x:contain; touch-action:pan-x pan-y; } .bandwidth-statistics-scroll::-webkit-scrollbar { display:none; } .bandwidth-statistics { width:max-content; min-width:100%; grid-template-columns:max-content minmax(max-content,1fr) minmax(max-content,1fr) minmax(max-content,1fr) max-content; gap:0 6px; margin-left:0px; padding-right:6px; } .bandwidth-statistics-label { gap:4px; font-size:10px; } .bandwidth-statistics-row > span:not(.bandwidth-statistics-label) { gap:2px; min-width:max-content; } .bandwidth-statistics-row small { font-size:10px; } .bandwidth-statistics-row strong { font-size:10px; } .network-quality-statistics { grid-template-columns:max-content repeat(3,max-content); justify-content:space-between; } }
			@media (max-width:520px) { .history-x { font-size:11px; } .history-chart { grid-template-columns:29px minmax(0,1fr); } .history-hover-overlay { left:29px; } .history-unit { left:-8px; font-size:10px; } .history-y span { right:7px; } .history-max-marker .history-max-label { font-family:inherit; font-size:14px; } .history-max-marker .history-max-label-bg { transform-box:fill-box; transform-origin:center; transform:scale(1.22,1.28); } }
			.history-empty { display:grid; place-items:center; box-sizing:border-box; min-height:173px; margin-top:14px; color:var(--secondary-text-color); font-size:11px; }
			.network-quality-history { margin-top:14px; padding-top:12px; border-top:1px solid var(--divider-color); }.history-shared-toolbar + .network-quality-history{margin-top:8px;padding-top:0;border-top:0}
			.quality-chart { position:relative; display:grid; grid-template-columns:0 30px minmax(0,1fr) 24px 11px; grid-template-rows:135px 24px; min-width:0; min-height:159px; margin-top:4px; }
			.quality-chart.no-latency { grid-template-columns:0 30px minmax(0,1fr) 0 0; }
			.quality-chart.no-packet-loss { grid-template-columns:0 30px minmax(0,1fr) 0 0; }
			.quality-chart svg { grid-column:3; width:100%; height:135px; overflow:hidden; }
			.quality-unit { display:flex; align-items:center; justify-content:center; height:135px; color:var(--primary-text-color); font-family:inherit; font-size:11px; font-weight:400; line-height:1; letter-spacing:1px; writing-mode:vertical-rl; transform:rotate(180deg); white-space:nowrap; }
			.quality-unit.left { position:absolute; left:-8px; top:0; z-index:1; width:11px; grid-column:auto; } .quality-unit.right { position:relative; right:-8px; grid-column:5; transform:none; }
			.quality-y { position:relative; height:135px; overflow:visible; color:var(--primary-text-color); font-family:inherit; font-size:10px; font-weight:400; }
			.quality-y.left { grid-column:2; text-align:right; } .quality-y.right { grid-column:4; text-align:left; }
			.quality-y span { position:absolute; line-height:1; transform:translateY(-50%); white-space:nowrap; } .quality-y.left span { right:7px; } .quality-y.right span { left:5px; }
			.quality-latency-area { fill:url(#freebox-latency-fill); stroke:none; }
			.quality-latency-line { fill:none; stroke:#8B5CF6; stroke-width:1.15; stroke-linecap:round; stroke-linejoin:round; vector-effect:non-scaling-stroke; }
			.quality-loss-bar { fill:#c62828; opacity:.88; }
			.quality-chart .history-x { grid-column:3; }
			.quality-hover-overlay { position:absolute; z-index:4; left:30px; right:35px; top:0; height:135px; cursor:crosshair; touch-action:pan-y; user-select:none; }
			.quality-chart.no-latency .quality-hover-overlay { left:30px; right:0; }
			.quality-chart.no-packet-loss .quality-hover-overlay { right:0; }
			.quality-cursor { position:absolute; z-index:3; top:0; height:135px; border-left:1px dashed var(--secondary-text-color); pointer-events:none; opacity:.75; }
			.quality-hover-dot { position:absolute; z-index:5; width:7px; height:7px; border:2px solid var(--card-background-color); border-radius:50%; transform:translate(-50%,-50%); pointer-events:none; }
			.quality-hover-latency { background:#8B5CF6; } .quality-hover-loss { background:#c62828; }
			.quality-tooltip { position:absolute; z-index:6; top:6px; min-width:150px; padding:8px 10px; border:1px solid var(--divider-color); border-radius:7px; color:var(--primary-text-color); background:var(--ha-card-background,var(--card-background-color)); box-shadow:0 3px 12px rgba(0,0,0,.28); font-size:12px; line-height:1.35; pointer-events:none; }
			.quality-tooltip strong,.quality-tooltip span { display:block; } .quality-tooltip strong { margin-bottom:5px; } .quality-tooltip span { margin-top:3px; white-space:nowrap; }
			.quality-tooltip i { display:inline-block; width:7px; height:7px; margin-right:5px; border-radius:50%; } .quality-tooltip i.latency { background:#8B5CF6; } .quality-tooltip i.loss { background:#c62828; }
			.quality-max-marker { pointer-events:none; } .quality-max-marker line { stroke-width:1; vector-effect:non-scaling-stroke; } .quality-max-marker rect { opacity:.96; } .quality-max-marker text { fill:#fff; font-size:12px; font-weight:400; } .quality-max-marker.latency text { fill:#000; } .quality-max-marker.latency line,.quality-max-marker.latency circle { stroke:#8B5CF6; fill:#8B5CF6; } .quality-max-marker.latency rect { fill:#8B5CF6; } .quality-max-marker.loss line,.quality-max-marker.loss circle { stroke:#c62828; fill:#c62828; } .quality-max-marker.loss rect { fill:#c62828; }
			ha-card.light-theme .quality-y, ha-card.light-theme .quality-unit { color:#202124; } ha-card.dark-theme .quality-y, ha-card.dark-theme .quality-unit { color:#fff; }
			@media (max-width:520px) { .quality-chart { grid-template-columns:0 29px minmax(0,1fr) 23px 10px; } .quality-chart.no-latency { grid-template-columns:0 29px minmax(0,1fr) 0 0; } .quality-chart.no-packet-loss { grid-template-columns:0 29px minmax(0,1fr) 0 0; } .quality-unit { font-size:10px; } .quality-unit.left { left:-8px; width:11px; } .quality-unit.right { right:-8px; } .quality-y { font-size:10px; } .quality-hover-overlay { left:29px; right:33px; } .quality-chart.no-latency .quality-hover-overlay { left:29px; right:0; } .quality-chart.no-packet-loss .quality-hover-overlay { right:0; } .quality-max-marker text { font-family:inherit; font-size:14px; } .quality-max-marker rect { transform-box:fill-box; transform-origin:center; transform:scale(1.22,1.28); } }
			.internet-metric { position:relative; display:grid; grid-template-columns:40px minmax(0,1fr); grid-template-rows:min-content min-content; column-gap:8px; align-items:center; min-width:0; padding:7px 8px; border:1px solid var(--divider-color); border-radius:12px; color:var(--primary-text-color); background:var(--card-background-color); font:inherit; text-align:left; }
			.internet-metric svg { grid-row:1 / 3; width:40px; height:40px; transform:rotate(-90deg); }
			.metric-icon { position:absolute; left:8px; top:calc(50% - 3px); display:flex; align-items:center; justify-content:center; width:40px; height:40px; transform:translateY(-50%); pointer-events:none; }
			.metric-icon ha-icon { display:block; width:16px; height:16px; --mdc-icon-size:16px; will-change:transform,opacity; }
			.metric-track, .metric-value { fill:none; stroke-width:4; }
			.metric-track { stroke:var(--divider-color); }
			.metric-value { stroke-linecap:round; transition:stroke-dashoffset .6s ease,stroke .3s ease; }
			.metric-copy { min-width:0; }
			.metric-copy.single-value { grid-row:1 / 3; align-self:center; }
			.internet-metric.latency .metric-copy { align-self:center; }
			.metric-copy strong, .metric-copy small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
			.metric-copy strong { font-size:13px; font-weight:600; }
			.metric-copy small { margin-top:2px; color:var(--secondary-text-color); font-size:9px; }
			.internet-metric.download .metric-icon ha-icon { animation:downloadFlow 1.8s infinite cubic-bezier(.45,0,.55,1); animation-delay:var(--metric-animation-delay,0ms); }
			.internet-metric.upload .metric-icon ha-icon { animation:uploadFlow 1.8s infinite cubic-bezier(.45,0,.55,1); animation-delay:var(--metric-animation-delay,0ms); }
			.internet-metric.latency .metric-icon ha-icon { animation:latencyPulse 1.8s infinite cubic-bezier(.4,0,.2,1); animation-delay:var(--metric-animation-delay,0ms); }
			@keyframes downloadFlow { 0%,100% { transform:translateY(-1.5px); } 50% { transform:translateY(1.5px); } }
			@keyframes uploadFlow { 0%,100% { transform:translateY(1.5px); } 50% { transform:translateY(-1.5px); } }
			@keyframes latencyPulse { 0%,100% { transform:scale(1); opacity:1; } 50% { transform:scale(1.18); opacity:.72; } }
			@media (prefers-reduced-motion: reduce) { .internet-metric .metric-icon ha-icon { animation:none; } }
			.upload polyline { opacity:.65; }
			.hardware-group + .hardware-group { margin-top:14px; padding-top:12px; border-top:1px solid var(--divider-color); }
			.hardware-group-title { display:flex; align-items:center; gap:6px; margin-bottom:8px; color:var(--secondary-text-color); font-size:10px; font-weight:700; letter-spacing:.05em; text-transform:uppercase; }
			.hardware-group-title ha-icon { --mdc-icon-size:15px; color:var(--freebox-accent); }
			.hardware-group-title[data-hardware-group-toggle] { width:100%; padding:0; border:0; background:transparent; font-family:inherit; text-align:left; cursor:pointer; touch-action:manipulation; }
			.hardware-group-title .hardware-group-chevron { margin-left:auto; --mdc-icon-size:18px; color:var(--secondary-text-color); }
			.hardware-group-collapsed > .hardware-grid { display:none; }
			.hardware-group-collapsed > .hardware-group-title { margin-bottom:0; }
			.hardware-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(105px,1fr)); gap:8px; }
			.hardware-grid:not(.temperature-grid):not(.repeaters-grid):has(.hardware-tile:only-child) { grid-template-columns:max-content; }
			.hardware-grid:not(.temperature-grid):not(.repeaters-grid):has(.hardware-tile:only-child) .hardware-tile { width:max-content; min-width:105px; }
			.hardware-grid.repeaters-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
			.hardware-grid.repeaters-grid:has(.repeater-tile:only-child) { grid-template-columns:minmax(0,1fr); }
			@container (max-width:480px) { .hardware-grid.repeaters-grid { grid-template-columns:minmax(0,1fr); } }
			.hardware-grid.repeaters-grid .repeater-tile { box-sizing:border-box; display:flex; flex-direction:column; align-items:stretch; gap:3px; min-width:0; width:100%; padding:10px 12px; text-align:left; cursor:default; }
			.repeater-heading { display:flex; align-items:center; gap:5px; min-width:0; min-height:40px; margin-bottom:5px; padding:0; border:0; background:transparent; color:inherit; font:inherit; text-align:left; cursor:pointer; }
			.repeater-device { display:block; flex:0 0 60px; width:60px; height:36px; overflow:visible; }
			.repeater-tile .repeater-name { min-width:0; overflow-wrap:anywhere; white-space:normal; color:var(--primary-text-color); font-size:12px; font-weight:600; line-height:1.25; }
			.repeater-details { display:grid; gap:4px; min-width:0; }
			.repeater-tile .repeater-row { display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:2px 7px; min-width:0; color:var(--primary-text-color); font-size:11px; line-height:1.3; }
			.repeater-tile .repeater-row em { color:var(--secondary-text-color); font-style:normal; }
			.repeater-tile .repeater-row span { min-width:0; max-width:100%; overflow-wrap:anywhere; text-align:right; color:var(--primary-text-color); font-weight:700; }
			.repeater-copy-value { display:inline-flex; align-items:center; justify-content:flex-end; min-width:0; max-width:100%; padding:0; border:0; border-radius:4px; background:transparent; color:var(--primary-text-color); font:inherit; font-weight:700; text-align:right; cursor:pointer; }
			.repeater-copy-value:hover { background:rgba(128,128,128,.10); }
			.repeater-copy-value.copied, .repeater-copy-value.copied span { color:#43a047; }
			.repeater-tile.connected .repeater-status-value { color:#43a047; }
			.repeater-tile.disconnected .repeater-status-value { color:#e53935; }
			.repeater-tile.unknown .repeater-status-value { color:var(--secondary-text-color); }
			.hardware-grid.network-ports-grid { grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr)); gap:6px; }
			.hardware-grid.network-ports-grid .network-port-tile { display:flex; flex-direction:column; gap:2px; min-height:0; padding:7px 9px; border-radius:9px; }
			.network-port-heading { display:flex; align-items:center; gap:6px; width:100%; min-width:0; }
			.network-port-heading ha-icon { flex:0 0 16px; --mdc-icon-size:16px; color:var(--secondary-text-color); }
			.network-port-copy { display:flex; flex-direction:row; align-items:baseline; flex-wrap:wrap; column-gap:4px; row-gap:0; flex:1; min-width:0; }
			.hardware-grid .network-port-copy strong { overflow:visible; font-size:11px; white-space:normal; text-overflow:clip; line-height:1.15; }
			.hardware-grid .network-port-copy small { overflow:visible; color:var(--secondary-text-color); font-size:9px; white-space:nowrap; text-overflow:clip; line-height:1.15; }
			.network-port-tile.connected .network-port-heading ha-icon { color:#43a047; }
			.network-port-tile.disconnected .network-port-heading ha-icon { color:var(--secondary-text-color); }
			.network-port-tile.unknown .network-port-heading ha-icon { color:#f59e0b; }
			.network-port-tile .network-port-status { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
			.port-mini-chart { width:calc(100% + 18px); min-width:0; margin:3px -9px 0; }
			.port-mini-graph { display:block; width:100%; height:30px; overflow:hidden; pointer-events:none; }
			.port-mini-graph path { fill:none; stroke-width:1.5; stroke-linecap:round; stroke-linejoin:round; vector-effect:non-scaling-stroke; }
			.port-rx-line { stroke:#42a5f5; }
			.port-tx-line { stroke:#66bb6a; }
			.port-mini-graph .port-rx-area { fill:#42a5f5; opacity:.13; stroke:none; }
			.port-mini-graph .port-tx-area { fill:#66bb6a; opacity:.10; stroke:none; }
			.port-mini-graph .port-rx-line { stroke-width:2; }
			.port-mini-graph .port-tx-line { stroke-width:2; stroke-dasharray:3 2; }
			.port-mini-legend { display:flex; justify-content:space-between; align-items:center; gap:4px; min-width:0; padding:0 8px; font-size:9px; font-weight:600; line-height:1.2; margin-top:8px; font-variant-numeric:tabular-nums; }
			.port-mini-legend span { white-space:nowrap; font-size:inherit; overflow:visible; }
			.port-mini-legend .rx { color:#42a5f5; }
			.port-mini-legend .tx { color:#66bb6a; }
			.port-mini-legend [data-port-more-info] { cursor:pointer; }
			.network-port-tile.connected.has-traffic .network-port-heading ha-icon { color:#43a047; }
			.network-port-heading ha-icon { transition:opacity 80ms linear; }
			.network-port-tile.connected .network-port-heading ha-icon.traffic-pulse { opacity:.18; }
			@media (prefers-reduced-motion:reduce) { .network-port-heading ha-icon { transition:none; } .network-port-tile.connected .network-port-heading ha-icon.traffic-pulse { opacity:1; } }
			.hardware-grid.temperature-grid { grid-template-columns:repeat(3,minmax(0,1fr)); }
			.hardware-grid.temperature-grid:has(.hardware-tile:only-child) { grid-template-columns:max-content; }
			.hardware-grid.temperature-grid:has(.hardware-tile:only-child) .hardware-tile { width:max-content; min-width:105px; }
			.hardware-grid.temperature-grid:has(.hardware-tile:nth-child(2):last-child) { grid-template-columns:repeat(2,minmax(0,1fr)); }
			@media (max-width:520px) { .hardware-grid.temperature-grid:not(:has(.hardware-tile:only-child)) { grid-template-columns:repeat(2,minmax(0,1fr)); } }
			@media (max-width:360px) { .hardware-grid.temperature-grid:not(:has(.hardware-tile:only-child)) { grid-template-columns:1fr; } }
			.hardware-tile { position:relative; display:grid; grid-template-columns:44px minmax(0,1fr); grid-template-rows:auto auto; align-items:center; column-gap:8px; min-width:0; padding:8px; overflow:hidden; border:1px solid var(--divider-color); border-radius:12px; color:var(--primary-text-color); background:var(--card-background-color); font:inherit; text-align:left; }
			.hardware-mini-graph { grid-template-columns:20px minmax(0,1fr); grid-template-rows:11px 18px; align-items:start; column-gap:6px; row-gap:2px; min-height:60px; padding:8px 9px 7px; }
			.hardware-mini-icon { position:relative; z-index:2; grid-column:1; grid-row:1 / 3; width:20px; --mdc-icon-size:18px; }
			.hardware-mini-graph.fan .hardware-mini-icon { animation:hardwareMiniFanSpin 2.4s linear infinite; transform-origin:center; will-change:transform; }
			@keyframes hardwareMiniFanSpin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
			@media (prefers-reduced-motion: reduce) { .hardware-mini-graph.fan .hardware-mini-icon { animation:none; } }
			.hardware-mini-copy { position:relative !important; z-index:2; display:contents; }
			.hardware-mini-copy small { grid-column:2; grid-row:1; align-self:start; overflow:hidden; color:var(--secondary-text-color); font-size:9px; line-height:1.1; text-overflow:ellipsis; white-space:nowrap; }
			.hardware-mini-copy strong { grid-column:2; grid-row:2; align-self:start; overflow:hidden; color:var(--primary-text-color); font-family:inherit; font-size:14px; font-weight:700; line-height:1.2; text-overflow:ellipsis; white-space:nowrap; }
			.hardware-tile.raid-status { display:grid; grid-template-columns:32px minmax(0,1fr); grid-template-rows:auto; align-items:center; gap:8px; min-height:44px; border-color:var(--divider-color); background:var(--card-background-color); }
			.hardware-tile.raid-status .raid-marker { display:flex; align-items:center; justify-content:center; width:32px; height:32px; color:#00bcd4; }
			.hardware-tile.raid-status .raid-marker ha-icon { --mdc-icon-size:21px; color:inherit; }
			.raid-copy { display:grid; min-width:0; gap:1px; }
			.raid-copy small { color:var(--secondary-text-color); font-size:9px; font-weight:600; letter-spacing:.05em; text-transform:uppercase; }
			.raid-copy strong { color:var(--raid-color); font-size:13px; }
			.hardware-sparkline { position:absolute; z-index:0; left:0; right:0; bottom:0; width:100%; height:28px; pointer-events:none; } .hardware-sparkline-area { opacity:.10; stroke:none; } .hardware-sparkline-line { fill:none; opacity:.74; stroke-width:1; stroke-linecap:round; stroke-linejoin:round; vector-effect:non-scaling-stroke; } .hardware-gauge { position:relative; z-index:1; grid-row:1 / 3; width:44px; height:44px; }
			.hardware-gauge svg { width:44px; height:44px; transform:rotate(-90deg); }
			.hardware-gauge ha-icon { position:absolute; left:50%; top:50%; --mdc-icon-size:18px; transform:translate(-50%,-50%); }
			.hardware-track, .hardware-value { fill:none; stroke-width:4; }
			.hardware-track { stroke:var(--divider-color); }
			.hardware-value { stroke-linecap:round; transition:stroke-dashoffset .4s ease,stroke .3s ease; }
			.hardware-tile > strong,.hardware-tile > span { position:relative; z-index:1; } .hardware-tile strong { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; }
			.hardware-tile span { min-width:0; overflow:hidden; color:var(--secondary-text-color); text-overflow:ellipsis; white-space:nowrap; font-size:10px; }
			.secondary-grid { display:grid; grid-template-columns:1fr; gap:12px; }
			.mini { display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:11px; min-height:66px; padding:12px; }
			.mini-icon { display:grid; place-items:center; width:39px; height:39px; border-radius:12px; color:var(--secondary-text-color); background:var(--secondary-background-color); }
			.mini-icon.active { color:var(--freebox-accent); background:color-mix(in srgb, var(--freebox-accent) 13%, transparent); }
			.mini span { display:block; color:var(--secondary-text-color); font-size:12px; }
			.mini strong { display:block; margin-top:2px; font-size:18px; }
			.split { display:grid; gap:3px; text-align:right; color:var(--secondary-text-color); }
			.interactive, button { cursor:pointer; }
			.detail { display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:9px; padding:9px 0; }
			.detail + .detail { border-top:1px solid var(--divider-color); }
			.detail[data-repeaters-navigation] { cursor:pointer; }
			.detail ha-icon { --mdc-icon-size:19px; color:var(--secondary-text-color); }
			.detail ha-icon.danger { color:var(--error-color); }
			.detail strong.success { color:#43a047; }
			.detail strong.danger { color:#e53935; }
			.detail strong.warning { color:#f59e0b; }
			.detail > span { color:var(--secondary-text-color); font-size:13px; }
			.detail strong { font-size:13px; }
			.detail-copy-value { display:flex; align-items:center; justify-content:flex-end; gap:5px; min-width:0; margin:-5px -6px -5px 0; padding:5px 6px; border:0; border-radius:7px; color:var(--primary-text-color); background:transparent; font:inherit; font-size:13px; font-weight:700; text-align:right; }
			.detail-copy-value span { min-width:0; overflow:hidden; color:inherit; font-size:inherit; text-overflow:ellipsis; white-space:nowrap; }
			.detail-copy-value:hover { background:rgba(128,128,128,.10); }
			.detail-copy-value.copied { color:#43a047; }
			.telephony-row { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:stretch; }
			.telephony-row.no-reset { grid-template-columns:minmax(0,1fr); }
			.call-metric { display:grid; grid-template-columns:32px minmax(0,1fr); align-items:center; gap:7px; min-width:0; padding:9px; border:1px solid var(--divider-color); border-radius:12px; color:var(--primary-text-color); background:var(--card-background-color); font:inherit; text-align:left; }
			.call-metric ha-icon { --mdc-icon-size:19px; color:var(--secondary-text-color); }
			.call-metric > div { min-width:0; }
			.call-metric strong, .call-metric span { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
			.call-metric strong { font-size:16px; line-height:1.1; }
			.call-metric span { margin-top:3px; color:var(--secondary-text-color); font-size:9px; }
			.call-metric.has-calls ha-icon, .call-metric.has-calls strong { color:#f59e0b; }
			.reset-calls { display:flex; align-items:center; justify-content:center; gap:6px; padding:0 14px; border:1px solid var(--divider-color); border-radius:12px; color:var(--primary-text-color); background:var(--card-background-color); font:inherit; font-size:12px; font-weight:600; }
			.reset-calls ha-icon { --mdc-icon-size:17px; color:var(--freebox-accent); }
			.reset-calls:disabled { opacity:.45; cursor:default; }
			.tracker-metrics { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px; }
			.tracker-metric { display:grid; grid-template-columns:20px minmax(0,1fr); align-items:center; gap:5px; min-width:0; padding:9px 7px; border:1px solid var(--divider-color); border-radius:12px; background:var(--card-background-color); }
			.tracker-metric ha-icon { --mdc-icon-size:18px; color:var(--secondary-text-color); }
			.tracker-metric > div { min-width:0; text-align:center; }
			.tracker-metric strong, .tracker-metric span { display:block; min-width:0; }
			.tracker-metric strong { font-size:16px; line-height:1.1; }
			.tracker-metric span { display:block; min-width:0; margin-top:3px; overflow:hidden; color:var(--secondary-text-color); font-size:9px; line-height:1.2; text-overflow:ellipsis; white-space:nowrap; }
			.tracker-metric.home ha-icon, .tracker-metric.home strong { color:#43a047; }
			.tracker-metric.away ha-icon, .tracker-metric.away strong { color:#f59e0b; }
			.tracker-metric.disabled ha-icon, .tracker-metric.disabled strong { color:#e53935; }
			.connected-devices-list { margin-top:10px; overflow:hidden; border:1px solid var(--divider-color); border-radius:10px; background:var(--card-background-color); }
			.connected-devices-list summary { display:flex; align-items:center; justify-content:space-between; padding:10px 12px; cursor:pointer; list-style:none; color:var(--primary-text-color); }
			.connected-devices-list summary::-webkit-details-marker { display:none; }
			.connected-devices-list summary > span { display:flex; align-items:center; gap:8px; font-size:12px; font-weight:600; }
			.connected-devices-list summary ha-icon { --mdc-icon-size:17px; color:var(--secondary-text-color); }
			.connected-devices-list summary .connected-count { color:var(--secondary-text-color); font-size:12px; font-style:normal; font-weight:400; }
			.tracker-summary-actions { display:flex; align-items:center; gap:9px; margin-left:auto; }
			.export-button { display:flex; align-items:center; justify-content:center; width:28px; height:28px; padding:0; border:0; border-radius:7px; color:var(--secondary-text-color); background:transparent; cursor:pointer; }
			.export-button:hover { color:var(--freebox-accent); background:var(--secondary-background-color); }
			.connected-devices-list summary .export-button ha-icon,
			.debug-group summary .export-button ha-icon { --mdc-icon-size:17px; color:var(--freebox-accent); }
			.tracker-chevron { width:7px; height:7px; margin-right:2px; border-right:2px solid var(--secondary-text-color); border-bottom:2px solid var(--secondary-text-color); transform:rotate(45deg); transition:transform .2s ease; }
			.connected-devices-list[open] .tracker-chevron { transform:rotate(225deg); }
			.connected-device-names { display:grid; padding:4px 12px 8px; border-top:1px solid var(--divider-color); }
			.tracker-device-row { display:grid; grid-template-columns:14px minmax(0,1fr); gap:6px; min-width:0; padding:7px 0; }
			.tracker-device-row + .tracker-device-row { border-top:1px solid var(--divider-color); }
			.tracker-device-row > ha-icon { margin-top:3px; --mdc-icon-size:14px; color:#43a047; }
			.away-devices-list .tracker-device-row > ha-icon { color:#f59e0b; }
			.tracker-device-content { display:grid; gap:5px; min-width:0; }
			.tracker-device-top { display:flex; align-items:center; justify-content:space-between; gap:8px; min-width:0; }
			.tracker-copy { display:inline-flex; align-items:center; min-width:0; max-width:100%; padding:3px 5px; margin:-3px -5px; border:0; border-radius:6px; background:transparent; color:var(--primary-text-color); font:inherit; text-align:left; cursor:pointer; }
			.tracker-copy span { display:block; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
			.tracker-copy:hover { background:rgba(128,128,128,.10); }
			.tracker-copy.copied { color:#43a047; }
			.device-name-copy { flex:0 1 auto; font-size:12px; font-weight:600; }
			.device-connection-date { display:inline-flex; align-items:center; gap:4px; flex:0 0 auto; color:var(--secondary-text-color); font-size:10px; white-space:nowrap; }
			.device-connection-date em { font-style:normal; opacity:.8; }
			.tracker-date-copy { color:inherit; font-size:inherit; }
			.tracker-device-meta { display:flex; align-items:center; flex-wrap:wrap; gap:4px 15px; min-width:0; font-size:10px; }
			.tracker-ip-copy { color:#64b5f6; }
			.tracker-mac-copy { color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
			@container (max-width:460px) { .tracker-device-content { display:flex; flex-direction:column; } .tracker-device-top { display:contents; } .device-name-copy { order:1; align-self:flex-start; } .tracker-device-meta { order:2; gap:4px 10px; } .device-connection-date { order:3; align-self:flex-start; } }
			@media (max-width:520px) { .tracker-metrics { grid-template-columns:repeat(2,minmax(0,1fr)); } }
			.debug-panel { padding:15px; }
			.debug-list { display:grid; gap:10px; }
			.debug-scope-summary{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:10px}.debug-scope-summary>div{display:grid;gap:3px;min-width:0;padding:9px 10px;border:1px solid var(--divider-color);border-radius:10px;background:var(--card-background-color)}.debug-scope-summary small,.debug-scope-summary span,.debug-scope-summary code{overflow:hidden;color:var(--secondary-text-color);font-size:10px;text-overflow:ellipsis;white-space:nowrap}.debug-scope-line{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:5px}.debug-scope-line span{padding:2px 6px;border-radius:8px;color:var(--freebox-accent);background:color-mix(in srgb,var(--freebox-accent) 12%,transparent);font-size:9px;font-weight:700}.debug-scope-line small{overflow:hidden;color:var(--secondary-text-color);font-size:10px;text-overflow:ellipsis;white-space:nowrap}
			.debug-group { overflow:hidden; border:1px solid var(--divider-color); border-radius:10px; background:var(--card-background-color); }
			.debug-group summary { display:flex; align-items:center; justify-content:space-between; padding:11px 12px; cursor:pointer; color:var(--primary-text-color); list-style:none; user-select:none; }
			.debug-group summary::-webkit-details-marker { display:none; }
			.debug-group summary > span { display:flex; align-items:center; gap:8px; font-size:12px; font-weight:600; }
			.debug-group summary ha-icon { --mdc-icon-size:17px; color:var(--freebox-accent); }
			.debug-group summary small { display:inline-flex; align-items:center; justify-content:center; min-width:20px; height:20px; padding:0 5px; border-radius:10px; color:var(--secondary-text-color); background:var(--secondary-background-color); font-size:10px; }
			.tracker-count { display:inline-flex; align-items:center; justify-content:center; min-width:20px; height:20px; padding:0 6px; border-radius:10px; font-size:10px; font-weight:700; }
			.tracker-count.total { color:var(--secondary-text-color); background:var(--secondary-background-color); }
			.tracker-count.enabled { color:#1b5e20; background:rgba(76,175,80,.20); }
			.tracker-count.disabled { color:#b71c1c; background:rgba(244,67,54,.18); }
			.debug-row strong.disabled { color:var(--error-color,#f44336); }
			.debug-summary-actions { display:flex; align-items:center; gap:10px; margin-left:auto; }
			.debug-chevron { width:7px; height:7px; margin-right:2px; border-right:2px solid var(--secondary-text-color); border-bottom:2px solid var(--secondary-text-color); transform:rotate(45deg); transition:transform .2s ease; }
			.debug-group[open] .debug-chevron { transform:rotate(225deg); }
			.debug-group[open] summary { border-bottom:1px solid var(--divider-color); }
			.debug-group-content { padding:0 12px; }
			.debug-device-group { padding:10px 0; border-top:1px solid var(--divider-color); } .debug-device-group:first-child { border-top:0; } .debug-device-group-header { display:flex; align-items:start; justify-content:space-between; gap:12px; padding:2px 0 8px; } .debug-device-group-header span { display:grid; gap:2px; min-width:0; } .debug-device-group-header small { color:var(--freebox-accent); font-size:9px; font-weight:700; text-transform:uppercase; } .debug-device-group-header strong { overflow:hidden; font-size:12px; text-overflow:ellipsis; white-space:nowrap; } .debug-device-group-header > code { color:var(--secondary-text-color); font-size:10px; overflow-wrap:anywhere; text-align:right; } .debug-device-entities { margin-left:10px; padding-left:10px; border-left:2px solid color-mix(in srgb,var(--freebox-accent) 35%,var(--divider-color)); } .debug-device-metadata { margin-bottom:8px; border:1px solid var(--divider-color); border-radius:8px; } .debug-device-metadata summary { padding:7px 9px; color:var(--secondary-text-color); font-size:10px; } .debug-device-metadata .debug-attributes { margin:0; border-radius:0 0 8px 8px; } .debug-match { display:grid; grid-template-columns:minmax(100px,.8fr) minmax(0,2fr); gap:12px; margin-bottom:8px; padding:6px 9px; border-radius:8px; background:color-mix(in srgb,var(--freebox-accent) 8%,transparent); font-size:10px; } .debug-match code { color:var(--secondary-text-color); } .debug-match span { text-align:right; }
			.debug-device-attrs { padding:10px 0; border-top:1px solid var(--divider-color); }
			.debug-device-attrs:first-child { border-top:0; }
			.debug-device-attrs-title { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:7px; }
			.debug-device-attrs-title code { color:var(--freebox-accent); font-family:monospace; font-size:12px; font-weight:700; }
			.debug-device-attrs-title span { min-width:0; overflow:hidden; color:var(--secondary-text-color); font-size:11px; text-overflow:ellipsis; white-space:nowrap; }
			.debug-entity { padding:10px 0; border-top:1px solid var(--divider-color); }
			.debug-entity:first-child { border-top:0; }
			.debug-row { display:grid; grid-template-columns:minmax(0, 2fr) minmax(110px, 1fr); align-items:start; gap:16px; }
			.debug-row code { min-width:0; color:var(--primary-text-color); font-family:monospace; font-size:12px; font-weight:600; line-height:1.4; overflow-wrap:anywhere; }
			.debug-row strong { min-width:0; font-size:12px; line-height:1.4; overflow-wrap:break-word; text-align:right; }
			.debug-attributes { display:grid; gap:4px; margin-top:8px; padding:8px 10px; border-radius:8px; background:var(--secondary-background-color); }
			.debug-attribute { display:grid; grid-template-columns:minmax(100px, .8fr) minmax(0, 2fr); gap:12px; font-size:11px; line-height:1.4; }
			.debug-attribute code { color:var(--secondary-text-color); font-family:monospace; overflow-wrap:anywhere; }
			.debug-attribute span { min-width:0; overflow-wrap:anywhere; text-align:right; }
			@media (max-width:520px) { .internet-metrics { grid-template-columns:1fr; } }
			@media (max-width:420px) { .debug-scope-summary { grid-template-columns:1fr; } .debug-row, .debug-attribute { grid-template-columns:1fr; gap:3px; } .debug-row strong, .debug-attribute span { text-align:left; } }
			.empty { display:flex; align-items:center; gap:10px; padding:18px; border-radius:14px; color:var(--secondary-text-color); background:var(--secondary-background-color); }
			.empty ha-icon { color:var(--freebox-accent); }
			@container (max-width:420px) { .secondary-grid { grid-template-columns:1fr; } }
			*:focus-visible { outline:2px solid var(--freebox-accent); outline-offset:2px; }
		`;
	}
}

/* ---------------------------------------------------------------------- */
/*  Visual editor                                                         */
/* ---------------------------------------------------------------------- */
class FreeboxCardEditor extends HTMLElement {
	static SECTION_ICONS = {
		general: "mdi:cog-outline",
		layout: "mdi:view-dashboard-edit-outline",
	};

	static _getDeepActiveElement() {
		let active = document.activeElement;
		while (active && active.shadowRoot && active.shadowRoot.activeElement) {
			active = active.shadowRoot.activeElement;
		}
		return active;
	}

	constructor() {
		super();
		this._rendered = false;
		this._autoDetectedDeviceId = "";
		this._pingDefaultsInitialized = false;
		this._detectionDevices = [];
		this._detectionLoading = false;
		this._layoutSectionsOpen = new Set();
		this._compactGroupsOpen = new Set();
		this._draggedSectionKey = "";
	}

	setConfig(config) {
		this._config = { ...config };
		this._pingDefaultsInitialized = ["latency_entity", "packet_loss_entity"].every((key) => Object.prototype.hasOwnProperty.call(this._config, key));
		if (!this._rendered) {
			this._render();
			this._rendered = true;
		}
		this._updateValues();
	}

	set hass(hass) {
		this._hass = hass;
		this._loadDetectionDevices();
		if (!this._rendered && this._config) {
			this._render();
			this._rendered = true;
		}
		this._applyAutoDetectedDevice();
		this._applyAutoDetectedPingEntities();
		this._updateValues();
	}

	connectedCallback() {
		if (!this._rendered && this._config) {
			this._render();
			this._rendered = true;
			this._updateValues();
		}
	}

	_getEditorLanguage() {
		return resolveLanguage(this._hass, this._config?.language || "auto");
	}

	_et(key) {
		return translate(this._getEditorLanguage(), `editor.${key}`);
	}

	_sectionSummary(icon, title) {
		return `<summary><span class="section-title"><ha-icon icon="${escapeHtml(icon)}"></ha-icon>${escapeHtml(title)}</span></summary>`;
	}

	_entitySelector(key, label, filter) {
		return `<div class="field entity-override"><span>${escapeHtml(label)}</span><ha-entity-picker data-config="${escapeHtml(key)}" data-filter="${escapeHtml(filter)}"></ha-entity-picker></div>`;
	}

	_switchRow(key, label, capability = "") {
		const messageKey = capability ? `unsupported_${capability}` : "";
		return `<div class="switch-option"${capability ? ` data-capability-option="${escapeHtml(capability)}"` : ""}><div class="switch-row"><span class="switch-label">${escapeHtml(label)}</span><ha-switch data-config="${escapeHtml(key)}"></ha-switch></div>${messageKey ? `<div class="capability-message" hidden>${escapeHtml(this._et(messageKey))}</div>` : ""}</div>`;
	}

	_getCapabilitySupport() {
		if (!this._hass || !this._config) return { wifi:false, reboot:false, network_ports:false, storage_raid:false, fans:false, temperatures:false, bandwidth:false, latency:false, system_status:false, missed_calls:false };
		const resolver = Object.create(FreeboxCard.prototype);
		resolver._hass = this._hass;
		resolver._config = { ...FreeboxCard.FIELD_DEFAULTS, ...this._config };
		resolver._deviceRegistry = [];
		resolver._entityRegistry = [];
		resolver._discoveryRegistrySource = null;
		resolver._discoveryDeviceId = "";
		resolver._discoveryResult = null;
		resolver._upnpMatch = null;
		const entities = resolver._resolveEntities();
		const available = (id) => isEntityAvailable(this._hass, id);
		return {
			wifi: available(entities.wifi), reboot: isRebootAvailable(this._hass, entities.reboot),
			storage_raid: [...(entities.hardwareStorage||[]), ...(entities.hardwareRaid||[])].some(available),
			network_ports: resolver._getNetworkPorts().length > 0,
			fans: (entities.hardwareFans||[]).some(available), temperatures: (entities.hardwareTemperatures||[]).some(available),
			bandwidth: available(entities.download) || available(entities.upload),
			latency: available(entities.latency), system_status: available(entities.wanStatus) || available(entities.uptime),
			missed_calls: available(entities.missedCalls),
		};
	}

	_updateCapabilityOptions() {
		const support=this._getCapabilitySupport();
		this.querySelectorAll("[data-capability-option]").forEach((option)=>{ const supported=support[option.dataset.capabilityOption]===true; const toggle=option.querySelector("ha-switch"); const message=option.querySelector(".capability-message"); if(toggle){ toggle.disabled=!supported; toggle.setAttribute("aria-disabled",String(!supported)); } option.classList.toggle("unsupported",!supported); if(message) message.hidden=supported; });
	}

	_getSectionDefinitions() {
		return [
			{ key: "internet", label: this._et("internet"), icon: "mdi:speedometer", visibility: "show_internet" },
			{ key: "system", label: this._et("system"), icon: "mdi:server", visibility: "show_system" },
			{ key: "hardware", label: this._et("hardware"), icon: "mdi:memory", visibility: "show_hardware" },
			{ key: "telephony", label: this._et("telephony"), icon: "mdi:phone", visibility: "show_telephony" },
			{ key: "devices", label: this._et("devices"), icon: "mdi:devices", visibility: "show_devices" },
			{ key: "debug", label: this._et("debug"), icon: "mdi:bug-outline", visibility: "show_debug" },
		];
	}

	_renderSectionOrder() {
		const definitions = this._getSectionDefinitions();
		const byKey = new Map(definitions.map((section) => [section.key, section]));
		const configured = Array.isArray(this._config?.section_order) ? this._config.section_order : [];
		const order = [...new Set([...configured, ...definitions.map((section) => section.key)])].filter((key) => byKey.has(key));
		return order.map((key) => {
			const section = byKey.get(key);
			const hasOptions = key === "internet" || key === "system" || key === "hardware" || key === "devices";
			const options = key === "internet"
				? `<div class="section-suboptions">
					<div class="option-group">
						<div class="option-group-title"><ha-icon icon="mdi:gauge"></ha-icon><span>${escapeHtml(this._et("live_metrics"))}</span></div>
						<div class="option-group-content live-options">
							${this._switchRow("show_live_metrics", this._et("show_live_metrics"))}
							<div class="bandwidth-limits"><label>${escapeHtml(this._et("download_bandwidth"))}<input data-config="download_bandwidth" type="number" min="0" step="1" placeholder="10000"><div class="capacity-feedback" data-capacity-feedback="download" aria-live="polite"></div></label><label>${escapeHtml(this._et("upload_bandwidth"))}<input data-config="upload_bandwidth" type="number" min="0" step="1" placeholder="900"><div class="capacity-feedback" data-capacity-feedback="upload" aria-live="polite"></div></label></div>
							<div class="bandwidth-latency">${this._entitySelector("latency_entity", this._et("latency_entity"), "sensor")}${this._entitySelector("packet_loss_entity", this._et("packet_loss_entity"), "sensor")}</div>
						</div>
					</div>
					<div class="option-group">
						<div class="option-group-title"><ha-icon icon="mdi:chart-line"></ha-icon><span>${escapeHtml(this._et("history_settings"))}</span></div>
						<div class="option-group-content history-options">
							<div class="history-primary">${this._switchRow("show_bandwidth_history", this._et("show_bandwidth_history"))}${this._switchRow("show_network_quality_history", this._et("show_network_quality_history"))}<label>${escapeHtml(this._et("history_hours"))}<input data-config="history_hours" type="number" min="1" max="168" step="1" placeholder="24"></label></div>
							<div class="history-secondary">${this._switchRow("show_history_maximums", this._et("show_history_maximums"))}${this._switchRow("show_history_statistics", this._et("show_history_statistics"))}${this._switchRow("show_history_zoom", this._et("show_history_zoom"))}</div>
						</div>
					</div>
				</div>`
				: key === "system"
					? `<div class="section-suboptions">${this._switchRow("show_admin_console_button", this._et("show_admin_console_button"))}<label>${escapeHtml(this._et("admin_console_ip"))}<input data-config="admin_console_ip" type="text" inputmode="decimal" autocomplete="off" placeholder="mafreebox.freebox.fr"></label>${this._switchRow("show_wifi_button", this._et("show_wifi_button"), "wifi")}${this._switchRow("show_reboot_button", this._et("show_reboot_button"), "reboot")}</div>`
				: key === "hardware"
					? `<div class="section-suboptions"><div class="option-group-content">${this._switchRow("show_network_ports", this._et("show_network_ports"), "network_ports")}${this._switchRow("show_wifi_repeaters", this._et("show_wifi_repeaters"))}${this._switchRow("show_storage_raid", this._et("show_storage_raid"), "storage_raid")}${this._switchRow("show_fans", this._et("show_fans"), "fans")}${this._switchRow("show_temperatures", this._et("show_temperatures"), "temperatures")}<label>${escapeHtml(this._et("hardware_history_hours"))}<input data-config="hardware_history_hours" type="number" min="1" max="168" step="1" placeholder="24"></label></div></div>`
					: key === "devices"
						? `<div class="section-suboptions"><div class="option-group-content">${this._switchRow("show_connected_tile", this._et("show_connected_tile"))}${this._switchRow("show_disconnected_tile", this._et("show_disconnected_tile"))}${this._switchRow("show_disabled_tile", this._et("show_disabled_tile"))}${this._switchRow("show_total_tile", this._et("show_total_tile"))}${this._switchRow("show_connected_devices_list", this._et("show_connected_devices_list"))}${this._switchRow("show_disconnected_devices_list", this._et("show_disconnected_devices_list"))}</div></div>`
						: "";
			return `<div class="section-order-item" data-section-key="${escapeHtml(key)}"><div class="section-order-row${hasOptions ? " expandable" : ""}" ${hasOptions ? `data-section-expand="${escapeHtml(key)}" role="button" tabindex="0" aria-expanded="${this._layoutSectionsOpen.has(key)}"` : ""}><span class="drag-handle" draggable="true" title="${escapeHtml(this._et("drag_section"))}" aria-label="${escapeHtml(this._et("drag_section"))}" tabindex="0"><ha-icon icon="mdi:drag"></ha-icon></span><ha-icon class="section-icon" icon="${escapeHtml(section.icon)}"></ha-icon><span class="section-label">${escapeHtml(section.label)}</span><ha-switch data-config="${escapeHtml(section.visibility)}"></ha-switch>${hasOptions ? `<span class="section-expand" aria-hidden="true"><ha-icon icon="mdi:chevron-down"></ha-icon></span>` : `<span class="section-expand-spacer"></span>`}</div>${hasOptions ? `<div class="section-options${this._layoutSectionsOpen.has(key) ? " open" : ""}">${options}</div>` : ""}</div>`;
		}).join("");
	}

	_renderCompactOptions() {
		const group = (key, icon, title, content, extraClass = "") => `<details class="section-order-item compact-option-group ${escapeHtml(extraClass)}" data-compact-group="${escapeHtml(key)}"${this._compactGroupsOpen.has(key) ? " open" : ""}><summary class="compact-option-row"><ha-icon class="section-icon" icon="${escapeHtml(icon)}"></ha-icon><span class="section-label">${escapeHtml(title)}</span><span class="section-expand" aria-hidden="true"><ha-icon icon="mdi:chevron-down"></ha-icon></span></summary><div class="section-options compact-option-content open"><div class="section-suboptions">${content}</div></div></details>`;
		const actions = `${this._switchRow("show_admin_console_button", this._et("show_admin_console_button"))}<label>${escapeHtml(this._et("admin_console_ip"))}<input data-config="admin_console_ip" type="text" inputmode="decimal" autocomplete="off" placeholder="mafreebox.freebox.fr"></label>${this._switchRow("show_wifi_button", this._et("show_wifi_button"), "wifi")}${this._switchRow("show_reboot_button", this._et("show_reboot_button"), "reboot")}`;
		const metrics = `${this._switchRow("show_live_metrics", this._et("compact_bandwidth_metrics"), "bandwidth")}${this._switchRow("show_network_quality_history", this._et("compact_latency_metric"), "latency")}${this._entitySelector("latency_entity", this._et("latency_entity"), "sensor")}<label>${escapeHtml(this._et("history_hours"))}<input data-config="history_hours" type="number" min="1" max="168" step="1" placeholder="24"></label>`;
		const status = `${this._switchRow("show_system", this._et("compact_system_status"), "system_status")}${this._switchRow("show_devices", this._et("compact_devices"))}${this._switchRow("show_storage_raid", this._et("compact_storage"), "storage_raid")}${this._switchRow("show_telephony", this._et("compact_missed_calls"), "missed_calls")}${this._switchRow("show_temperatures", this._et("compact_temperature"), "temperatures")}`;
		return `<div class="compact-editor-options">${group("actions", "mdi:gesture-tap-button", this._et("header_actions"), actions, "compact-header-options")}${group("metrics", "mdi:chart-timeline-variant", this._et("live_metrics"), metrics)}${group("status", "mdi:information-outline", this._et("compact_content"), status)}</div>`;
	}

	_render() {
		const compactLayout = this._config?.layout === "compact";
		this.innerHTML = `
		<style>
			.editor { display: grid; gap: 12px; padding: 8px 0; }
			details.section { overflow: hidden; background: var(--ha-card-background,var(--card-background-color)); border: 1px solid var(--divider-color); border-radius: var(--ha-card-border-radius,12px); }
			summary { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:16px; color:var(--primary-text-color); font-size:16px; font-weight:600; cursor:pointer; list-style:none; user-select:none; }
			summary::-webkit-details-marker { display:none; }
			summary::after { content:""; width:8px; height:8px; border-right:2px solid var(--secondary-text-color); border-bottom:2px solid var(--secondary-text-color); transform:rotate(45deg); transition:transform .2s ease; }
			details[open] summary::after { transform:rotate(225deg); }
			details[open] summary { border-bottom:1px solid var(--divider-color); }
			.section-title { display:flex; align-items:center; gap:10px; }
			.section-title ha-icon { --mdc-icon-size:20px; color:var(--secondary-text-color); }
			.section-content { display:grid; gap:14px; padding:16px; }
			.grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); column-gap:14px; row-gap:18px; }
			.field, label { display:grid; min-width:0; gap:6px; color:var(--secondary-text-color); font-size:12px; }
			.entity-override ha-entity-picker { display:block; width:100%; min-width:0; }
			input { box-sizing:border-box; width:100%; min-height:42px; padding:8px 10px; color:var(--primary-text-color); background:var(--ha-card-background,var(--card-background-color)); border:1px solid var(--divider-color); border-radius:8px; font:inherit; }
			ha-selector { display:block; width:100%; }
			.switch-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); column-gap:24px; }
			.switch-option { display:grid; gap:2px; }
			.switch-row { display:flex; align-items:center; justify-content:space-between; gap:16px; min-height:42px; }
			.switch-option.unsupported .switch-label { color:var(--disabled-text-color,var(--secondary-text-color)); opacity:.65; }
			.capability-message { margin:-4px 48px 6px 0; color:var(--secondary-text-color); font-size:11px; line-height:1.35; }
			.switch-label { color:var(--primary-text-color); font-size:14px; }
			.section-order-list { display:grid; gap:8px; }
			.section-order-item { display:grid; overflow:hidden; border:1px solid var(--divider-color); border-radius:10px; background:var(--ha-card-background,var(--card-background-color)); transition:border-color .16s ease, opacity .16s ease, transform .16s ease; }
			.section-order-item.dragging { opacity:.45; }
			.section-order-item.drag-over { border-color:var(--primary-color); transform:translateY(1px); }
			.section-order-row { display:grid; grid-template-columns:28px 24px minmax(0,1fr) auto 32px; align-items:center; gap:8px; min-height:48px; padding:5px 8px; }
			.drag-handle { display:flex; align-items:center; justify-content:center; width:28px; height:34px; color:var(--secondary-text-color); cursor:grab; touch-action:none; }
			.drag-handle:active { cursor:grabbing; }
			.drag-handle ha-icon, .section-icon { --mdc-icon-size:18px; }
			.section-icon { color:var(--secondary-text-color); }
			.section-label { min-width:0; overflow:hidden; color:var(--primary-text-color); font-size:14px; text-overflow:ellipsis; white-space:nowrap; }
			.section-order-row.expandable { cursor:pointer; }
			.section-order-row.expandable:hover { background:color-mix(in srgb, var(--secondary-background-color) 55%, transparent); }
			.section-expand { display:flex; align-items:center; justify-content:center; width:32px; height:32px; color:var(--secondary-text-color); pointer-events:none; }
			.section-expand ha-icon { --mdc-icon-size:19px; transition:transform .18s ease; }
			.section-order-row[aria-expanded="true"] .section-expand ha-icon { transform:rotate(180deg); }
			.section-expand-spacer { width:32px; }
			.section-options { display:none; border-top:1px solid var(--divider-color); background:var(--secondary-background-color); }
			.section-options.open { display:block; }
			.section-suboptions { display:grid; gap:10px; padding:12px; }
			.option-group { overflow:hidden; border:1px solid var(--divider-color); border-radius:9px; background:var(--ha-card-background,var(--card-background-color)); }
			.option-group-title { display:flex; align-items:center; gap:7px; padding:8px 10px; border-bottom:1px solid var(--divider-color); color:var(--secondary-text-color); font-size:11px; font-weight:700; letter-spacing:.03em; text-transform:uppercase; }
			.option-group-title ha-icon { --mdc-icon-size:16px; color:var(--primary-color); }
			.option-group-content { display:grid; gap:12px; padding:10px; }
			.live-options { gap:10px; }
			.bandwidth-latency { padding-top:10px; border-top:1px solid var(--divider-color); }
			.history-options { display:grid; grid-template-columns:1fr; gap:0; padding:0; }
			.history-primary { display:grid; grid-template-columns:1fr; gap:8px; padding:10px 10px 4px; }
			.history-primary .switch-row { align-self:auto; }
			.history-primary label { width:100%; }
			.history-secondary { padding:4px 10px 6px; }
			.bandwidth-latency, .bandwidth-latency .field { min-width:0; width:100%; }
			.bandwidth-latency ha-entity-picker { display:block; width:100%; min-width:0; }
			.bandwidth-limits { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
			.capacity-feedback { font-size:11px; line-height:1.4; }
			.capacity-auto { color:var(--secondary-text-color); }
			.capacity-warning { display:grid; gap:7px; padding:8px; border:1px solid #a77c37; border-radius:7px; color:var(--primary-text-color); background:color-mix(in srgb,#f59e0b 10%,transparent); }
			.capacity-warning button { justify-self:start; padding:6px 8px; border:1px solid #a77c37; border-radius:6px; color:var(--primary-text-color); background:transparent; font:inherit; cursor:pointer; }
			.capacity-warning button:focus-visible { outline:2px solid var(--primary-color); }
			.section-suboptions .switch-row { min-height:36px; }
			.section-suboptions label { gap:4px; }
			.section-suboptions input { min-height:36px; }
			.layout-options { display:grid; gap:4px; padding-bottom:10px; border-bottom:1px solid var(--divider-color); }
			.compact-editor-options { display:grid; gap:10px; }
			.compact-header-options { margin-top:2px; }
			.compact-option-row { display:grid; grid-template-columns:24px minmax(0,1fr) 32px; align-items:center; gap:8px; min-height:48px; padding:5px 8px; cursor:pointer; list-style:none; }
			.compact-option-row::-webkit-details-marker { display:none; }
			.compact-option-row::marker { display:none; content:""; }
			.compact-option-row::after { content:none !important; display:none !important; width:0 !important; height:0 !important; border:0 !important; }
			.compact-option-group[open] > .compact-option-row::after { content:none !important; transform:none !important; }
			.compact-option-row:hover { background:color-mix(in srgb, var(--secondary-background-color) 55%, transparent); }
			.compact-option-row .section-icon { justify-self:center; }
			.compact-option-row .section-expand { justify-self:end; }
			.compact-option-row .section-expand ha-icon { transition:transform .18s ease; }
			.compact-option-group[open] .compact-option-row .section-expand ha-icon { transform:rotate(180deg); }
			.compact-option-group .compact-option-content { border-top:0; }
			.compact-option-group[open] .compact-option-content { border-top:1px solid var(--divider-color); }
			.compact-option-group:not([open]) .compact-option-content { display:none; }
			.compact-option-group[open] .compact-option-content { display:block; }
			.compact-option-group .section-suboptions { padding:12px; }
			ha-switch { flex-shrink:0; }
			@media (max-width:600px) { .grid, .switch-grid, .bandwidth-limits { grid-template-columns:1fr; } }
		</style>
		<div class="editor">
			<details class="section"${this._config?.device_id ? "" : " open"}>
			${this._sectionSummary(FreeboxCardEditor.SECTION_ICONS.general, this._et("general"))}
			<div class="section-content">
				<div class="field"><span>${escapeHtml(this._et("device_id"))}</span><ha-selector data-config="device_id"></ha-selector></div>
				<label>${escapeHtml(this._et("name"))}<input data-config="name" type="text" placeholder="Freebox"></label>
				<div class="field"><span>${escapeHtml(this._et("language"))}</span><ha-selector data-config="language"></ha-selector></div>
			</div>
			</details>
			<details class="section">
				${this._sectionSummary(FreeboxCardEditor.SECTION_ICONS.layout, this._et("card_layout"))}
				<div class="section-content">
					<div class="field"><span>${escapeHtml(this._et("layout_mode"))}</span><ha-selector data-config="layout"></ha-selector></div><div class="layout-options">${this._switchRow("show_header", this._et("show_header"))}${this._switchRow("show_card_background", this._et("show_card_background"))}</div>
					${compactLayout ? this._renderCompactOptions() : `<div class="section-order-list">${this._renderSectionOrder()}</div>`}
				</div>
			</details>
		</div>`;
		this._initializeSelectors();
		this._initializeEntityPickers();
		this._initializeInputs();
		this._initializeSwitches();
		this._initializeSectionOrder();
		this._initializeCompactGroups();
	}

	_initializeCompactGroups() {
		this.querySelectorAll("details[data-compact-group]").forEach((group) => {
			group.addEventListener("toggle", () => {
				const key = group.dataset.compactGroup;
				if (!key) return;
				if (group.open) this._compactGroupsOpen.add(key);
				else this._compactGroupsOpen.delete(key);
			});
		});
	}

	async _loadDetectionDevices() {
		if (!this._hass?.connection || Object.keys(this._hass.devices || {}).length || this._detectionDevices.length || this._detectionLoading) return;
		this._detectionLoading = true;
		try {
			const devices = await this._hass.connection.sendMessagePromise({ type: "config/device_registry/list" });
			this._detectionDevices = Array.isArray(devices) ? devices : [];
			this._applyAutoDetectedDevice();
		} catch (error) {
			console.warn("[freebox-card] Unable to load devices for automatic detection", error);
		} finally {
			this._detectionLoading = false;
		}
	}

	_applyAutoDetectedPingEntities() {
		if (!this._hass || !this._config || this._pingDefaultsInitialized) return;
		const keys = ["latency_entity", "packet_loss_entity"];
		const missingKeys = keys.filter((key) => !Object.prototype.hasOwnProperty.call(this._config, key));
		if (!missingKeys.length) {
			this._pingDefaultsInitialized = true;
			return;
		}
		const detected = {
			latency_entity: this._findDefaultLatencyEntity(),
			packet_loss_entity: this._findDefaultPacketLossEntity(),
		};
		const updates = Object.fromEntries(missingKeys.map((key) => [key, detected[key]]).filter(([, value]) => value));
		if (!Object.keys(updates).length) return;
		this._pingDefaultsInitialized = true;
		this._config = { ...this._config, ...updates };
		this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: { ...this._config } },
			bubbles: true,
			composed: true,
		}));
	}

	_applyAutoDetectedDevice() {
		if (!this._hass || !this._config || this._config.device_id)
			return;

		const detectionHass = this._detectionDevices.length
			? { ...this._hass, devices: Object.fromEntries(this._detectionDevices.map((device) => [device.id, device])) }
			: this._hass;
		const detectedDeviceId = getFreeboxDeviceIds(detectionHass)[0];
		if (!detectedDeviceId || detectedDeviceId === this._autoDetectedDeviceId)
			return;

		this._autoDetectedDeviceId = detectedDeviceId;
		this._config = { ...this._config, device_id: detectedDeviceId };
		this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: { ...this._config } },
			bubbles: true,
			composed: true,
		}));
	}

	_initializeSelectors() {
		this.querySelectorAll("ha-selector[data-config]").forEach((selector) => {
			const key = selector.dataset.config;
			selector.hass = this._hass;
			if (key === "device_id") {
				selector.selector = { device: { filter: { integration: "freebox" } } };
			} else if (key === "layout") {
				selector.selector = { select: { mode: "dropdown", options: [
					{ value: "standard", label: this._et("layout_standard") },
					{ value: "single", label: this._et("layout_single") },
					{ value: "compact", label: this._et("layout_compact") },
				] } };
			} else if (key === "language") {
				selector.selector = { select: { mode: "dropdown", options: [
					{ value: "auto", label: this._et("auto") },
					...Object.entries(TRANSLATIONS).map(([code, language]) => ({ value: code, label: language.meta?.name || code })),
				] } };
			} else {
				selector.selector = { entity: { filter: { domain: selector.dataset.filter } } };
			}
			selector.addEventListener("value-changed", (event) => this._valueChanged(event));
		});
	}

	_findDefaultPingEntity(type) {
		if (!this._hass || !["latency", "packet_loss"].includes(type)) return "";
		const units = type === "latency" ? new Set(["ms", "millisecond", "milliseconds"]) : new Set(["%"]);
		const pattern = type === "latency" ? /average|moyen|latency|latence/ : /packet[_\s-]?loss|perte[_\s-]?de[_\s-]?paquets?/;
		return Object.values(this._hass.entities || {}).filter((entity) => entity?.platform === "ping" && !entity.disabled_by && entity.entity_id?.startsWith("sensor.")).filter((entity) => {
			const state = this._hass.states[entity.entity_id];
			if (!state || ["unknown", "unavailable"].includes(state.state)) return false;
			const unit = String(state.attributes?.unit_of_measurement || "").trim().toLowerCase();
			const text = [entity.translation_key, entity.entity_id, entity.name, entity.original_name, state.attributes?.friendly_name].filter(Boolean).join(" ").toLowerCase();
			return units.has(unit) && pattern.test(text);
		}).map((entity) => entity.entity_id).sort((a, b) => a.localeCompare(b))[0] || "";
	}

	_findDefaultLatencyEntity() { return this._findDefaultPingEntity("latency"); }

	_findDefaultPacketLossEntity() { return this._findDefaultPingEntity("packet_loss"); }

	_initializeEntityPickers() {
		this.querySelectorAll("ha-entity-picker[data-config]").forEach((picker) => {
			picker.hass = this._hass;
			picker.includeDomains = [picker.dataset.filter];
			picker.required = false;
			picker.hideClearIcon = false;
			picker.addEventListener("value-changed", (event) => this._valueChanged(event));
		});
	}

	_initializeInputs() {
		this.querySelectorAll("input[data-config]").forEach((element) => {
			element.addEventListener("input", (event) => this._valueChanged(event));
		});
	}

	_initializeSwitches() {
		this.querySelectorAll("ha-switch[data-config]").forEach((element) => {
			element.addEventListener("change", (event) => this._valueChanged(event));
		});
	}

	_getEditorOpenSections() {
		return [...this.querySelectorAll("details.section")].map((section, index) => section.open ? index : -1).filter((index) => index >= 0);
	}

	_restoreEditorOpenSections(openSections) {
		this.querySelectorAll("details.section").forEach((section, index) => {
			section.open = openSections.includes(index);
		});
	}

	_initializeSectionOrder() {
		const list = this.querySelector(".section-order-list");
		if (!list) return;

		const toggleSection = (row) => {
			const key = row.dataset.sectionExpand;
			if (!key) return;
			const options = row.closest(".section-order-item")?.querySelector(".section-options");
			const open = !this._layoutSectionsOpen.has(key);
			if (open) this._layoutSectionsOpen.add(key); else this._layoutSectionsOpen.delete(key);
			row.setAttribute("aria-expanded", String(open));
			options?.classList.toggle("open", open);
		};

		this.querySelectorAll("[data-section-expand]").forEach((row) => {
			row.addEventListener("click", (event) => {
				if (event.target.closest("ha-switch, .drag-handle, input, ha-entity-picker")) return;
				toggleSection(row);
			});
			row.addEventListener("keydown", (event) => {
				if ((event.key === "Enter" || event.key === " ") && !event.target.closest("ha-switch, .drag-handle")) {
					event.preventDefault();
					toggleSection(row);
				}
			});
		});

		const items = [...list.querySelectorAll(".section-order-item")];
		items.forEach((item) => {
			const handle = item.querySelector(".drag-handle");
			handle?.addEventListener("dragstart", (event) => {
				this._draggedSectionKey = item.dataset.sectionKey;
				item.classList.add("dragging");
				event.dataTransfer.effectAllowed = "move";
				event.dataTransfer.setData("text/plain", this._draggedSectionKey);
			});
			handle?.addEventListener("dragend", () => {
				this._draggedSectionKey = "";
				items.forEach((candidate) => candidate.classList.remove("dragging", "drag-over"));
			});
			item.addEventListener("dragover", (event) => {
				if (!this._draggedSectionKey) return;
				event.preventDefault();
				if (item.dataset.sectionKey !== this._draggedSectionKey) item.classList.add("drag-over");
				event.dataTransfer.dropEffect = "move";
			});
			item.addEventListener("dragleave", () => item.classList.remove("drag-over"));
			item.addEventListener("drop", (event) => {
				if (!this._draggedSectionKey) return;
				event.preventDefault();
				const sourceKey = this._draggedSectionKey;
				const targetKey = item.dataset.sectionKey;
				if (!sourceKey || sourceKey === targetKey) return;
				const defaults = this._getSectionDefinitions().map((section) => section.key);
				const configured = Array.isArray(this._config?.section_order) ? this._config.section_order : [];
				const order = [...new Set([...configured, ...defaults])].filter((key) => defaults.includes(key));
				const sourceIndex = order.indexOf(sourceKey);
				if (sourceIndex < 0 || !order.includes(targetKey)) return;
				order.splice(sourceIndex, 1);
				const targetIndex = order.indexOf(targetKey);
				const rect = item.getBoundingClientRect();
				const after = event.clientY > rect.top + rect.height / 2;
				order.splice(targetIndex + (after ? 1 : 0), 0, sourceKey);
				const openSections = this._getEditorOpenSections();
				this._config = { ...this._config, section_order: order };
				this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: { ...this._config } }, bubbles: true, composed: true }));
				this._rendered = false;
				this._render();
				this._rendered = true;
				this._restoreEditorOpenSections(openSections);
				this._updateValues();
			});
		});
	}

	_getDetectedCapacity(direction) {
		const selectedId = this._config?.device_id || getFreeboxDeviceIds(this._hass)[0];
		return getFreeboxCapacity(this._hass, selectedId, direction);
	}

	_updateCapacityFeedback() {
		for (const direction of ["download", "upload"]) {
			const key = `${direction}_bandwidth`;
			const input = this.querySelector(`input[data-config="${key}"]`);
			const feedback = this.querySelector(`[data-capacity-feedback="${direction}"]`);
			if (!input || !feedback) continue;
			feedback.replaceChildren();
			input.placeholder = direction === "download" ? "10000" : "900";
			const detected = this._getDetectedCapacity(direction);
			if (!detected) continue;
			const formatted = new Intl.NumberFormat(this._getEditorLanguage(), { maximumFractionDigits: 3 }).format(detected.value);
			const configured = String(this._config?.[key] ?? "").trim();
			if (!configured) {
				input.placeholder = formatted;
				const text = document.createElement("span");
				text.className = "capacity-auto";
				text.textContent = this._et("capacity_detected").replace("{value}", formatted);
				feedback.appendChild(text);
				continue;
			}
			const custom = Number(configured);
			if (!Number.isFinite(custom) || custom <= 0 || Math.abs(custom - detected.value) <= Math.max(0.001, detected.value * 0.000001)) continue;
			const warning = document.createElement("div");
			warning.className = "capacity-warning";
			const text = document.createElement("span");
			text.textContent = `⚠ ${this._et("capacity_warning").replace("{value}", formatted)}`;
			const button = document.createElement("button");
			button.type = "button";
			button.textContent = this._et("capacity_use_detected");
			button.addEventListener("click", () => {
				const config = { ...this._config };
				delete config[key];
				this._config = config;
				input.value = "";
				this._updateCapacityFeedback();
				this.dispatchEvent(new CustomEvent("config-changed", {
					detail: { config: { ...config } }, bubbles: true, composed: true,
				}));
			});
			warning.append(text, button);
			feedback.appendChild(warning);
		}
	}

	_updateValues() {
		if (!this._rendered || !this._config)
			return;
		this.querySelectorAll("[data-config]").forEach((element) => {
			const key = element.dataset.config;
			const value = this._config[key];
			if (element.tagName === "HA-SELECTOR") {
				element.hass = this._hass;
				element.value = value ?? FreeboxCard.FIELD_DEFAULTS[key] ?? "";
				return;
			}
			if (element.tagName === "HA-ENTITY-PICKER") {
				element.hass = this._hass;
				element.required = false;
				element.hideClearIcon = false;
				element.value = value ?? "";
				return;
			}
			if (element.tagName === "HA-SWITCH") {
				element.checked = value ?? FreeboxCard.FIELD_DEFAULTS[key] ?? false;
				return;
			}
			if (FreeboxCardEditor._getDeepActiveElement() !== element)
				element.value = value ?? "";
		});
		this._updateCapabilityOptions();
		this._updateCapacityFeedback();
	}

	_valueChanged(event) {
		if (!this._config)
			return;
		const target = event.currentTarget;
		const key = target?.dataset?.config;
		if (!key || target.disabled)
			return;
		let value;
		if (target.tagName === "HA-SELECTOR" || target.tagName === "HA-ENTITY-PICKER") {
			value = event.detail?.value ?? target.value ?? "";
		} else if (target.tagName === "HA-SWITCH") {
			value = Boolean(target.checked);
		} else {
			value = target.value;
		}
		const config = { ...this._config, [key]: value };
		const defaultValue = FreeboxCard.FIELD_DEFAULTS[key];
		const keepEmptyEntityOverride = ["latency_entity", "packet_loss_entity"].includes(key) && value === "";
		if (!keepEmptyEntityOverride && (value === "" || value === undefined || value === defaultValue)) {
			delete config[key];
		}
		this._config = config;
		if (key === "download_bandwidth" || key === "upload_bandwidth" || key === "device_id") this._updateCapacityFeedback();
		if (key === "language" || key === "layout") {
			const openSections = this._getEditorOpenSections();
			this._rendered = false;
			this._render();
			this._rendered = true;
			this._restoreEditorOpenSections(openSections);
			this._updateValues();
		}
		this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: { ...this._config } },
			bubbles: true,
			composed: true,
		}));
	}
}

/* ---------------------------------------------------------------------- */
/*  Registration                                                          */
/* ---------------------------------------------------------------------- */
if (!customElements.get("freebox-card")) {
	customElements.define("freebox-card", FreeboxCard);
}

if (!customElements.get("freebox-card-editor")) {
	customElements.define("freebox-card-editor", FreeboxCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
	type: "freebox-card",
	name: "Freebox Card",
	description: "Responsive card for the Home Assistant Freebox integration.",
	preview: true,
	documentationURL: "https://github.com/KroFR/freebox-ha-card",
});

console.info(`%c 📡 FREEBOX-CARD %c v${CARD_VERSION} `, "color:white;background:#d71920;font-weight:700", "color:#d71920;background:#f5f5f5");
