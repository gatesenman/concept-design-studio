# Concept Design Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Un banc de travail bureau pour la conception logicielle en phase de concept assistée par l'IA.

Concept Design Studio est une application bureau Electron pour la conception logicielle en phase de concept. La version **1.5.1** est indiquée dans le README existant. Ce dépôt ne contient pas d'installeurs.

## Captures d'écran

![Vue d’ensemble et brief de conception du système de modélisation d’ontologie](docs/screenshots/01-main.png)

*Vue d’ensemble et brief de conception du système de modélisation d’ontologie*

![Chapitre personas : Zhou Minhua et Li Zhenyu](docs/screenshots/02-personas.png)

*Chapitre personas : Zhou Minhua et Li Zhenyu*

![Parcours utilisateur : de la sémantique métier à la publication de l’ontologie (modélisation sans code de Zhou Minhua)](docs/screenshots/03-user-journey.png)

*Parcours utilisateur : de la sémantique métier à la publication de l’ontologie (modélisation sans code de Zhou Minhua)*

## Fonctionnalités

- Application bureau Electron avec React, Vite, TypeScript et des diagrammes Mermaid.
- Les projets s'enregistrent automatiquement en JSON dans `%APPDATA%\ConceptDesignStudio\data\projects.json` sous Windows.
- Tests de bout en bout Playwright pour l'application Electron.

## Prérequis

Node.js et npm. Playwright est utilisé pour les tests de bout en bout (sous Linux, `xvfb-run -a npm test`).

## Installation

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # serveur de développement Vite
npm test             # Playwright (sous Linux : xvfb-run -a npm test)
```

## Pile technique

- Electron 33
- React 18
- Vite 5
- TypeScript
- Mermaid 11
- Playwright

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/concept-design-studio/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/concept-design-studio/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

