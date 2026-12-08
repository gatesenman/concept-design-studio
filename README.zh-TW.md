# ConceptDesignStudio 概念設計工作檯

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

面向軟體概念階段設計的桌面工作檯，可藉助 AI 輔助。

ConceptDesignStudio 是用於軟體概念階段設計的 Electron 桌面應用。現有說明中的版本爲 **1.5.1**。本倉庫不包含安裝包。

## 介面截圖

![概覽儀錶盤與「本體建模系統」概念設計說明書](docs/screenshots/01-main.png)

*概覽儀錶盤與「本體建模系統」概念設計說明書*

![使用者畫像：周敏華與李振宇](docs/screenshots/02-personas.png)

*使用者畫像：周敏華與李振宇*

![使用者旅程：從業務語義到發布本體——周敏華的零程式碼領域本體建模之旅](docs/screenshots/03-user-journey.png)

*使用者旅程：從業務語義到發布本體——周敏華的零程式碼領域本體建模之旅*

## 功能特色

- Electron 桌面應用，使用 React、Vite、TypeScript 和 Mermaid 圖。
- 在 Windows 上，項目會自動保存爲 JSON，路徑爲 `%APPDATA%\ConceptDesignStudio\data\projects.json`。
- 爲 Electron 應用提供 Playwright 端到端測試。

## 執行環境

需要 Node.js 與 npm。端到端測試使用 Playwright（在 Linux 上爲 `xvfb-run -a npm test`）。

## 安裝

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # Vite 開發伺服器
npm test             # Playwright（Linux：xvfb-run -a npm test）
```

## 技術棧

- Electron 33
- React 18
- Vite 5
- TypeScript
- Mermaid 11
- Playwright

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/concept-design-studio/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

