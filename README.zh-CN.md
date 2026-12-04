# ConceptDesignStudio 概念设计工作台

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

面向软件概念阶段设计的桌面工作台，可借助 AI 辅助。

ConceptDesignStudio 是用于软件概念阶段设计的 Electron 桌面应用。现有说明中的版本为 **1.5.1**。本仓库不包含安装包。

## 界面截图

![概览仪表盘与「本体建模系统」概念设计说明书](docs/screenshots/01-main.png)

*概览仪表盘与「本体建模系统」概念设计说明书*

![用户画像：周敏华与李振宇](docs/screenshots/02-personas.png)

*用户画像：周敏华与李振宇*

![用户旅程：从业务语义到发布本体——周敏华的零代码领域本体建模之旅](docs/screenshots/03-user-journey.png)

*用户旅程：从业务语义到发布本体——周敏华的零代码领域本体建模之旅*

## 功能特性

- Electron 桌面应用，使用 React、Vite、TypeScript 和 Mermaid 图。
- 在 Windows 上，项目会自动保存为 JSON，路径为 `%APPDATA%\ConceptDesignStudio\data\projects.json`。
- 为 Electron 应用提供 Playwright 端到端测试。

## 运行环境

需要 Node.js 与 npm。端到端测试使用 Playwright（在 Linux 上为 `xvfb-run -a npm test`）。

## 安装

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # Vite 开发服务器
npm test             # Playwright（Linux：xvfb-run -a npm test）
```

## 技术栈

- Electron 33
- React 18
- Vite 5
- TypeScript
- Mermaid 11
- Playwright

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/concept-design-studio/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。
