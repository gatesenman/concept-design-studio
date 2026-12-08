# Concept Design Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI 지원 소프트웨어 구상 단계 설계를 위한 데스크톱 작업대.

Concept Design Studio는 구상 단계 소프트웨어 설계를 위한 Electron 데스크톱 앱입니다. 버전 **1.5.1**은 기존 README에 명시되어 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

## 스크린샷

![개요 대시보드와 온톨로지 모델링 시스템 개념 설계서](docs/screenshots/01-main.png)

*개요 대시보드와 온톨로지 모델링 시스템 개념 설계서*

![사용자 페르소나: 저우민화와 리전위](docs/screenshots/02-personas.png)

*사용자 페르소나: 저우민화와 리전위*

![사용자 여정: 비즈니스 시맨틱에서 온톨로지 게시까지(저우민화의 노코드 도메인 온톨로지 모델링)](docs/screenshots/03-user-journey.png)

*사용자 여정: 비즈니스 시맨틱에서 온톨로지 게시까지(저우민화의 노코드 도메인 온톨로지 모델링)*

## 기능

- Electron 데스크톱 앱. React, Vite, TypeScript, Mermaid 다이어그램을 사용합니다.
- 프로젝트는 Windows에서 `%APPDATA%\ConceptDesignStudio\data\projects.json`에 JSON으로 자동 저장됩니다.
- Electron 앱을 위한 Playwright 종단 간 테스트.

## 요구 사항

Node.js와 npm. 종단 간 테스트에는 Playwright를 씁니다(Linux에서는 `xvfb-run -a npm test`).

## 설치

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # Vite 개발 서버
npm test             # Playwright(Linux에서는: xvfb-run -a npm test)
```

## 기술 스택

- Electron 33
- React 18
- Vite 5
- TypeScript
- Mermaid 11
- Playwright

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

