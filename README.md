# 🇿🇦 Roteiro África do Sul

Guia de viagem offline para **Cape Town, Stellenbosch e Franschhoek** — 12 dias (30/08 – 10/09).

## O que é

PWA (Progressive Web App) com roteiro dia a dia, checklist, restaurantes, vinícolas, pratos típicos e bebidas. Funciona 100% offline depois do primeiro acesso.

## Como usar

### No iPhone (atalho na home)

1. Abra `https://<seu-usuario>.github.io/roteiro-africa-do-sul/` no **Safari**
2. Toque no botão de compartilhar (⬆️)
3. Toque em **"Adicionar à Tela de Início"**
4. Pronto — abre como app, funciona sem internet

### No computador

Basta acessar a URL. Também pode instalar como app pelo Chrome (ícone na barra de endereço).

## Funcionalidades

- Roteiro dia a dia com timeline e checkboxes
- Barra de progresso por atividades concluídas
- Guia de restaurantes, vinícolas, pratos e bebidas
- Mapa das linhas do Wine Tram
- Checklist pré-viagem
- Dados persistem no navegador (localStorage)
- Funciona offline (Service Worker + cache)

## Stack

Zero dependências de build. Apenas:

- `index.html` — app inteiro (HTML + CSS + JS + fontes embedadas)
- `manifest.json` — metadata da PWA
- `sw.js` — service worker para cache offline
- `icon-180.png` / `icon-512.png` — ícones do app

## Deploy

Ative o **GitHub Pages** nas configurações do repositório:

1. Settings → Pages
2. Source: **Deploy from a branch**
3. Branch: **main** / root
4. Salve e aguarde ~1 minuto

O site estará disponível em `https://<seu-usuario>.github.io/<nome-do-repo>/`.
