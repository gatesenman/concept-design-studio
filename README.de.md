# Concept Design Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Eine Desktop-Werkbank für die KI-gestützte Softwaregestaltung in der Konzeptphase.

Concept Design Studio ist eine Electron-Desktop-App für die Softwaregestaltung in der Konzeptphase. Version **1.5.1** steht im vorhandenen README. Dieses Repository enthält keine Installer.

## Screenshots

![Übersicht und Konzeptbriefing für das Ontologie-Modellierungssystem](docs/screenshots/01-main.png)

*Übersicht und Konzeptbriefing für das Ontologie-Modellierungssystem*

![Persona-Kapitel: Zhou Minhua und Li Zhenyu](docs/screenshots/02-personas.png)

*Persona-Kapitel: Zhou Minhua und Li Zhenyu*

![User Journey: von der Geschäftssemantik bis zur Ontologie-Veröffentlichung (No-Code-Domänenmodellierung von Zhou Minhua)](docs/screenshots/03-user-journey.png)

*User Journey: von der Geschäftssemantik bis zur Ontologie-Veröffentlichung (No-Code-Domänenmodellierung von Zhou Minhua)*

## Funktionen

- Electron-Desktop-App mit React, Vite, TypeScript und Mermaid-Diagrammen.
- Projekte werden unter Windows automatisch als JSON unter `%APPDATA%\ConceptDesignStudio\data\projects.json` gespeichert.
- Playwright-End-to-End-Tests für die Electron-App.

## Voraussetzungen

Node.js und npm. Playwright wird für Ende-zu-Ende-Tests verwendet (unter Linux `xvfb-run -a npm test`).

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # Vite-Entwicklungsserver
npm test             # Playwright (unter Linux: xvfb-run -a npm test)
```

## Technik

- Electron 33
- React 18
- Vite 5
- TypeScript
- Mermaid 11
- Playwright

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.
