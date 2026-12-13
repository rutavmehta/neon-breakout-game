# Neon Breakout

Neon Breakout is a modern 2D browser-based brick-breaker game built with Phaser 4.
It features a cinematic cyberpunk arcade menu, persistent audio options,
score and lives tracking, a responsive gameplay HUD, pause controls, and
game-over and victory screens. Gameplay includes five progressively challenging
levels and collectible power-ups.

## Technology stack

- JavaScript with ES Modules
- Phaser 4
- Vite
- HTML5 and CSS3
- npm

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

Install dependencies:

```sh
npm install
```

Start the local development server:

```sh
npm run dev
```

Build the project for production:

```sh
npm run build
```

Preview a production build locally:

```sh
npm run preview
```

## Project structure

- `public/assets/` — static images, sounds, and fonts
- `src/game/` — game configuration, scenes, objects, systems, and utilities
- `src/ui/` — UI components and UI-specific styles
- `src/styles/` — application-level styles
- `src/main.js` — JavaScript and Phaser entry point
