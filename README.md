# ConceptDesignStudio

**1.5.1** · 软件概念设计工作台：用 AI 辅助完成概念阶段的设计推演，桌面端运行。

## 功能特性

- Electron 桌面应用，使用 React + Vite + TypeScript，并用 Mermaid 呈现设计图。
- 项目数据以 JSON 自动保存在本机 `%APPDATA%\ConceptDesignStudio\data\projects.json`。
- 可用 Playwright 对 Electron 做端到端测试。

## 下载

本仓库目前没有已发布的 GitHub Release 安装包。请从源码运行。GitHub 自动生成的 Source code zip/tar 不算安装包。

## 界面截图

仓库里目前还没有已提交的真实产品界面截图（图标、logo 或品牌图不算）。请不要把下列预留路径当成已经存在的图片去引用（避免破链）。待在真实运行窗口中截取后放入：

- `docs/screenshots/01-workbench.png`
- `docs/screenshots/02-main-or-result.png`

截图说明必须写明操作系统、软件版本、是否示例/演示数据，以及是否在 Windows 安装后截取。

## 技术栈

- Electron 33
- React 18 + Vite 5 + TypeScript
- Mermaid 11
- Playwright

## 从源码运行

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # Vite 开发
npm test             # Playwright（Linux 可用 xvfb-run -a npm test）
```
## 文档


## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 许可证

`package.json` 声明为 MIT。仓库根目录未附带 LICENSE 文件。

---

## English

# Concept Design Studio

**1.5.1** · A software concept-design workbench: desktop app for AI-assisted concept-phase design.

## Features

- Electron desktop app with React, Vite, TypeScript, and Mermaid diagrams.
- Projects auto-save as JSON at `%APPDATA%\ConceptDesignStudio\data\projects.json` on Windows.
- Playwright end-to-end tests for the Electron app.

## Downloads

This repository has no published GitHub Release installer. Run it from source. The automatic Source code zip/tar from GitHub is not an installer.

## Screenshots

No real product-window screenshot has been committed yet (icons, logos, and brand art do not count). Do not add markdown image links to the reserved paths below until the files exist (that would be a broken link). After a live capture, place:

- `docs/screenshots/01-workbench.png`
- `docs/screenshots/02-main-or-result.png`

Captions must state the OS, version, whether the data is sample/demo, and whether the shot was taken after a Windows install.

## Tech stack

- Electron 33
- React 18 + Vite 5 + TypeScript
- Mermaid 11
- Playwright

## Getting started

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm run build
npm start            # Electron
npm run dev          # Vite dev server
npm test             # Playwright (on Linux: xvfb-run -a npm test)
```
## Documentation


## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report vulnerabilities privately via [SECURITY.md](SECURITY.md). This project follows [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

`package.json` declares MIT. There is no LICENSE file at the repository root.
