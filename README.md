# ORBITA – Reise ins All

Interaktive WebXR-Reise für Meta Quest 3 und Desktop mit Saturn, Neptun und einer Spiralgalaxie. Die Modelle sind künstlerische Darstellungen.

## Start

Die fertige Datei `docs/index.html` enthält alle Ressourcen. Am Computer direkt öffnen oder mit `python3 -m http.server 3000 --directory docs` unter http://localhost:3000 testen. Ziehen dreht das Modell, die Pfeiltasten wechseln die Station.

Für VR den Ordner `docs` über HTTPS bereitstellen. Im Quest-Browser **VR starten** wählen und den Zugriff erlauben. Der rechte Trigger führt weiter, der linke zurück. Die Steuerung wurde noch nicht auf der Quest 3 getestet.

## Entwicklung

Mit Node.js 22 und npm im Projektordner ausführen

```sh
npm ci
npm run build
```

`app.js` enthält die Szenen und die Steuerung. `head` enthält HTML und CSS bis zum öffnenden Script-Tag. `build.mjs` bündelt den Code mit Three.js und schreibt die fertige Datei samt Lizenz nach `docs/index.html`.
