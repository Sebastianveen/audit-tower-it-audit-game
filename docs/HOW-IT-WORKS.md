# How Audit Tower works

Plain HTML, CSS and JavaScript. No framework, no build step, no server. What you see in the folder is what runs.

## The way of a player

```mermaid
flowchart LR
  A[Floor, beginner level] --> B[Rooms: ideas, a picture, a lock]
  B --> C[Fight with the Risk]
  C -->|won| D[Star 1, the lights go on]
  C -->|lost| B
  D --> E[Next floor, or exam level: star 2]
  E --> F[Boss of the domain]
  F --> G[Next domain]
  E --> H[Every question right: star 3]
  D -.after 1, 3, 7, 16, 35 days.-> I[The Risk creeps back in: a short review]
  G --> J[The roof: mock exams]
```

## The files

| Where | What it does |
| --- | --- |
| `index.html`, `style.css` | The page and its look |
| `js/data.js` | Loads the texts from `data/`. They come in through script tags, so the game also runs from a folder |
| `js/keep.js` | A copy of the progress as a file, the Home Screen button, play without internet |
| `js/store.js` | The saved progress `S`, the rules, which question comes next, when something comes back |
| `js/art-*.js` | Draws people, monsters and rooms on a canvas |
| `js/world.js` | The tower, the rooms, the camera, light and movement |
| `js/ui.js` | Cards, sheets, icons, small moving pictures |
| `js/game.js` | Walking a floor, fights, bosses, rewards |
| `js/arcade.js` | The three small games |
| `js/pages.js` | Missions, exam, notes, settings, about |
| `js/sound.js` | Makes all sounds. There are no sound files |
| `data/*.js` | All texts and questions |
| `sw.js` | Keeps the game on the device for play without internet |

## How the game chooses questions

New questions come first, then the ones you missed last time, then the oldest. A question that you got wrong, or guessed, comes back the next day. Each time you get it right, the gap grows: 1, 3, 7, 16, 35 days.

"I'm sure" and wrong is a **blind spot**. Those come back before all others, because in an exam you would not look at them twice.

## Where progress is kept

In `localStorage` of the browser, under the key `audittower.v1`. `G.copy()` turns it into text for a file, and `G.paste()` reads such a file and joins it with what is there. A file from outside is cleaned first, so it cannot bring code into the page.

## The AI buttons

There is no AI in the game. "Ask an AI" writes a complete question as text, and you paste it into any assistant you like.

## Put your own copy online

1. Make a fork.
2. Open **Settings**, then **Pages**.
3. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute or two it is at `https://your-name.github.io/audit-tower-it-audit-game/`.
