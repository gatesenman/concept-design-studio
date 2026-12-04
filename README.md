# Concept Design Studio

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

A desktop workbench for AI-assisted software concept-phase design.

Concept Design Studio is an Electron desktop app for concept-phase software design. Version **1.5.1** is stated in the existing README. This repository does not include installers.

## Screenshots

![Overview and concept-design brief for the ontology modeling system](docs/screenshots/01-main.png)

*Overview and concept-design brief for the ontology modeling system*

![Persona chapter: Zhou Minhua and Li Zhenyu](docs/screenshots/02-personas.png)

*Persona chapter: Zhou Minhua and Li Zhenyu*

![User journey: from a business semantic release to the ontology modeling draft of Zhou Minhua](docs/screenshots/03-user-journey.png)

*User journey: from a business semantic release to the ontology modeling draft of Zhou Minhua*

## Features

- Electron desktop app with React, Vite, TypeScript, and Mermaid diagrams.
- Projects auto-save as JSON at `%APPDATA%\ConceptDesignStudio\data\projects.json` on Windows.
- Playwright end-to-end tests for the Electron app.

## Requirements

Node.js and npm. Playwright is used for end-to-end tests (on Linux, `xvfb-run -a npm test`).

## Installation

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # Vite dev server
npm test             # Playwright (on Linux: xvfb-run -a npm test)
```

## Tech stack

- Electron 33
- React 18
- Vite 5
- TypeScript
- Mermaid 11
- Playwright

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/concept-design-studio/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.
