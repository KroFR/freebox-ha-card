# 🛠️ Troubleshooting

[← Back to README](../../README.md) · [Installation](./installation.md) · [Fonctionnalités](./features.md) · [Configuration](./configuration.md) · [Dépannage](./troubleshooting.md)

- Vérifiez que l’intégration Freebox officielle est chargée et que ses entités sont disponibles.
- Si la détection automatique échoue, sélectionnez la Freebox manuellement dans le configurateur.
- Vérifiez que le tracker principal est nommé `device_tracker.freebox` ou commence par `device_tracker.freebox_`.
- Activez la section **Debug** pour examiner les entités de l’intégration, les attributs `device_attr` de la Freebox sélectionnée et les suivis d’appareils.
- Utilisez l’icône de sauvegarde dans **Debug > Configuration** ou **Debug > Device trackers** pour exporter les données de diagnostic.
- Utilisez l’icône de sauvegarde dans les groupes de la section **Debug** pour exporter les données de diagnostic au format JSON.
- Utilisez l’icône de sauvegarde dans les listes **Appareils connectés** et **Appareils déconnectés** pour exporter les données au format CSV.
