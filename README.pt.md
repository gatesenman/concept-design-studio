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
