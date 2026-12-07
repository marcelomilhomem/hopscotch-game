# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Squid Game–themed hopscotch browser game (Ironhack project). Vanilla JS with ES modules and a single `<canvas>`; no build step, no package.json, no tests, no linter.

## Goal and working style

The purpose of this project is **learning**. Keep solutions at simple-to-medium complexity: prefer plain, readable code the owner can fully understand over clever or heavily abstracted designs. Explain changes as you make them, work one file at a time, and ask for confirmation before implementing a refactor or feature.

## Running

Serve the repo root over HTTP (ES modules don't load from `file://`). The VS Code Live Server extension is configured for port 5502 in `.vscode/settings.json`.

## Architecture

`index.html` holds all screens (start, rules, win, loss) as sibling `<section>`s toggled via the `hidden` class, plus the 500×700 `#game-canvas`. [js/index.js](js/index.js) wires the buttons and creates/destroys `Game` instances; it passes image paths in as `imageSources`.

`js/` is loosely MVC:
- `controllers/Game.js` — owns the canvas/context, the state machine (`IDLE/PLAYING/WON/LOST/STOPPED`), and the `requestAnimationFrame` loop. Time is tracked as `elapsedMs` accumulated from frame deltas (each clamped to `MAX_FRAME_MS`, so a background tab doesn't burn the clock); the 60s limit is `TIME_LIMIT_MS`. On each move it calls `bridge.step`, moves the character to the result, and applies the outcome (lose a life, game over, win). It handles win/loss by toggling the DOM screens directly.
- `controllers/InputHandler.js` — arrow-key listener that calls `game.handleMove(direction)`; `constants/Directions.js` defines the directions.
- `models/` — `Bridge` (the 10×2 glass grid, one breakable glass per row, the movement rules, and drawing the glasses) and `Character` (position, size, lives, `moveTo`). `bridge.step(x, y, direction)` returns `{ outcome, x, y }`, where outcome is `blocked`, `moved`, `fell` or `won`; it doesn't touch the character.
- `views/` — `CharacterRenderer` (player + lives hearts) and `HudRenderer` (timer) draw onto the shared `ctx`.

Notes:
- `InputHandler` and `CharacterRenderer` receive the `Game` instance and reach into it (`game.handleMove`, `game.ctx`) rather than using events.
- The grid uses absolute pixel coordinates, defined as constants at the top of `models/Bridge.js`. The renderers' positions (hearts, timer) are hard-coded separately in `views/`.
- Always call `Game.destroy()` before replacing a game (cancels the animation frame and removes key listeners); `startGame()` in `index.js` does this.
- Assets live in `docs/assets/imgs/`.
