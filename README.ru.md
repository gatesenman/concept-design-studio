# Concept Design Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Настольная рабочая среда для проектирования ПО на концептуальной стадии с помощью ИИ.

Concept Design Studio — настольное приложение Electron для проектирования ПО на концептуальной стадии. Версия **1.5.1** указана в существующем README. В этом репозитории установщиков нет.

## Снимки экрана

![Обзор и концепт-описание системы онтологического моделирования](docs/screenshots/01-main.png)

*Обзор и концепт-описание системы онтологического моделирования*

![Глава персонажей: Чжоу Миньхуа и Ли Чжэньюй](docs/screenshots/02-personas.png)

*Глава персонажей: Чжоу Миньхуа и Ли Чжэньюй*

![Путь пользователя: от бизнес-семантики до публикации онтологии (no-code моделирование предметной области Чжоу Миньхуа)](docs/screenshots/03-user-journey.png)

*Путь пользователя: от бизнес-семантики до публикации онтологии (no-code моделирование предметной области Чжоу Миньхуа)*

## Возможности

- Настольное приложение Electron с React, Vite, TypeScript и диаграммами Mermaid.
- Проекты автоматически сохраняются как JSON в `%APPDATA%\ConceptDesignStudio\data\projects.json` в Windows.
- Сквозные тесты Playwright для приложения Electron.

## Требования

Node.js и npm. Playwright используется для сквозных тестов (в Linux — `xvfb-run -a npm test`).

## Установка

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # сервер разработки Vite
npm test             # Playwright (в Linux: xvfb-run -a npm test)
```

## Технологии

- Electron 33
- React 18
- Vite 5
- TypeScript
- Mermaid 11
- Playwright

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

