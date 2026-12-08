# Concept Design Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Uma bancada de ambiente de trabalho para a conceção de software na fase de conceito assistida por IA.

O Concept Design Studio é uma aplicação de ambiente de trabalho Electron para a conceção de software na fase de conceito. A versão **1.5.1** é indicada no README existente. Este repositório não inclui instaladores.

## Capturas de ecrã

![Visão geral e brief de design conceptual do sistema de modelação de ontologias](docs/screenshots/01-main.png)

*Visão geral e brief de design conceptual do sistema de modelação de ontologias*

![Capítulo de personas: Zhou Minhua e Li Zhenyu](docs/screenshots/02-personas.png)

*Capítulo de personas: Zhou Minhua e Li Zhenyu*

![Jornada do utilizador: da semântica de negócio à publicação da ontologia (modelação sem código de Zhou Minhua)](docs/screenshots/03-user-journey.png)

*Jornada do utilizador: da semântica de negócio à publicação da ontologia (modelação sem código de Zhou Minhua)*

## Funcionalidades

- Aplicação de ambiente de trabalho Electron com React, Vite, TypeScript e diagramas Mermaid.
- Os projetos são guardados automaticamente como JSON em `%APPDATA%\ConceptDesignStudio\data\projects.json` no Windows.
- Testes de ponta a ponta com Playwright para a aplicação Electron.

## Requisitos

Node.js e npm. O Playwright é usado para testes de ponta a ponta (no Linux, `xvfb-run -a npm test`).

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # servidor de desenvolvimento Vite
npm test             # Playwright (no Linux: xvfb-run -a npm test)
```

## Stack tecnológica

- Electron 33
- React 18
- Vite 5
- TypeScript
- Mermaid 11
- Playwright

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

