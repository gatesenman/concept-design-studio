# Concept Design Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Un banco de trabajo de escritorio para el diseño de software en fase de concepto con ayuda de IA.

Concept Design Studio es una aplicación de escritorio Electron para el diseño de software en fase de concepto. La versión **1.5.1** se indica en el README existente. Este repositorio no incluye instaladores.

## Capturas de pantalla

![Resumen y brief de diseño conceptual del sistema de modelado de ontologías](docs/screenshots/01-main.png)

*Resumen y brief de diseño conceptual del sistema de modelado de ontologías*

![Capítulo de personas: Zhou Minhua y Li Zhenyu](docs/screenshots/02-personas.png)

*Capítulo de personas: Zhou Minhua y Li Zhenyu*

![Recorrido del usuario: de la semántica de negocio a publicar la ontología (modelado sin código de Zhou Minhua)](docs/screenshots/03-user-journey.png)

*Recorrido del usuario: de la semántica de negocio a publicar la ontología (modelado sin código de Zhou Minhua)*

## Funciones

- Aplicación de escritorio Electron con React, Vite, TypeScript y diagramas Mermaid.
- Los proyectos se guardan automáticamente como JSON en `%APPDATA%\ConceptDesignStudio\data\projects.json` en Windows.
- Pruebas de extremo a extremo con Playwright para la app Electron.

## Requisitos

Node.js y npm. Playwright se usa para las pruebas de extremo a extremo (en Linux, `xvfb-run -a npm test`).

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # servidor de desarrollo Vite
npm test             # Playwright (en Linux: xvfb-run -a npm test)
```

## Stack tecnológico

- Electron 33
- React 18
- Vite 5
- TypeScript
- Mermaid 11
- Playwright

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

