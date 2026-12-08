# Concept Design Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI 支援のソフトウェア構想段階設計向けデスクトップ作業台。

Concept Design Studio は構想段階のソフトウェア設計向け Electron デスクトップアプリです。版 **1.5.1** は既存 README に記載されています。本リポジトリにインストーラーは含まれません。

## スクリーンショット

![概要ダッシュボードと本体モデリングシステムのコンセプト設計書](docs/screenshots/01-main.png)

*概要ダッシュボードと本体モデリングシステムのコンセプト設計書*

![ユーザーペルソナ：周敏華と李振宇](docs/screenshots/02-personas.png)

*ユーザーペルソナ：周敏華と李振宇*

![ユーザージャーニー：業務セマンティクスからオントロジー公開まで（周敏華のノーコード領域オントロジーモデリング）](docs/screenshots/03-user-journey.png)

*ユーザージャーニー：業務セマンティクスからオントロジー公開まで（周敏華のノーコード領域オントロジーモデリング）*

## 機能

- Electron デスクトップアプリ。React、Vite、TypeScript、Mermaid 図を使います。
- プロジェクトは Windows では `%APPDATA%\ConceptDesignStudio\data\projects.json` に JSON として自動保存されます。
- Electron アプリ向け Playwright エンドツーエンドテスト。

## 動作環境

Node.js と npm。エンドツーエンド試験には Playwright を使います（Linux では `xvfb-run -a npm test`）。

## インストール

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # Vite 開発サーバ
npm test             # Playwright（Linux では: xvfb-run -a npm test）
```

## 技術スタック

- Electron 33
- React 18
- Vite 5
- TypeScript
- Mermaid 11
- Playwright

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

