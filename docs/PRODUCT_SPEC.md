# Tic Tac Toe — Product & UX Spec (v1.0)

## 1. Product vision
A clean, fast, ad-free Tic Tac Toe that feels premium on a phone and on a desktop browser.
One codebase (a single offline HTML file) runs as the **website** (GitHub Pages) and inside the **Android app** (Expo WebView shell, sideloaded APK).

**Who it's for**
| Persona | Need | What we give them |
|---|---|---|
| Casual solo player | Kill 2 minutes | One tap to play vs Computer, instant restart |
| Two friends, one phone | Pass-and-play | 2 Players mode, editable names, running score |
| Kids / beginners | Win sometimes | Easy mode, friendly copy, celebration on win |
| "Can I beat it?" player | A challenge | Hard mode = perfect minimax (unbeatable); a draw is the best result |

**Success criteria**
- Home → first move in ≤ 2 taps.
- Works fully offline; loads in < 1 s (single ~40 KB file, no network calls).
- Usable with touch, mouse and keyboard; readable in light and dark.

## 2. Scope
**In v1.0**
- Modes: **vs Computer** (Easy / Medium / Hard) and **2 Players** (same device).
- Choose your mark (X or O) vs Computer. X and O alternate who starts each round, so no one keeps the first-move advantage.
- Scoreboard per mode (vs Easy, vs Medium, vs Hard, 2 Players) saved on the device; record shown on Home.
- Undo (vs Computer it takes back your move *and* the computer's reply). Available while a round is in progress.
- Win line animation, winning-cell highlight, confetti on a win, sound effects, haptics.
- Settings: Sound, Vibration, Theme (Auto / Dark / Light), Reset scores, How to play.
- Responsive: phone portrait, phone landscape (side-by-side layout), tablet, desktop.
- Android: hardware Back = close sheet → leave game → exit app; full-screen immersive.

**Out of scope (later ideas)**
Online multiplayer, larger boards (4×4, Ultimate Tic Tac Toe), achievements, themes/skins store, accounts.

## 3. Computer opponent
| Level | Behaviour | Feel |
|---|---|---|
| Easy | Random cell; takes an immediate win only 30% of the time, never blocks on purpose | Beatable by kids |
| Medium | Always wins if it can, always blocks your win; otherwise plays the perfect move 50% of the time, a random move otherwise | Fair fight |
| Hard | Full minimax with depth scoring (wins fastest, loses slowest), random choice between equally perfect moves for variety | Unbeatable |

The computer "thinks" for 0.4–0.7 s (animated dots) so moves don't feel robotic. Your taps are ignored during its turn.

## 4. Information architecture
```
Home ──Play──► Game ──(round ends)──► Result card ──Play again──► Game (next round)
  │              │                         └──Change mode──► Home
  └─Settings◄────┘ (bottom sheet, from either screen)
```

## 5. Screens

### 5.1 Home
- Logo (mini board with X and O) + title "Tic Tac Toe" + tagline "Three in a row wins."
- Card: **Mode** segmented control [vs Computer | 2 Players]
  - vs Computer → **Difficulty** [Easy | Medium | Hard] (Hard shows "Unbeatable" hint) and **You play** [X | O]
  - 2 Players → two name fields (X name, O name), max 12 characters
  - Record line under the options, e.g. "Your record on Hard: 0 W · 2 L · 7 D"
- Primary button **Play** (full width, brand gradient). Secondary: **Settings**.
- Selections are remembered between visits.

### 5.2 Game
Top to bottom:
1. **Top bar**: Home (back arrow) · mode chip ("vs Computer · Hard" / "2 Players") · Settings (gear).
2. **Scoreboard**: left player chip · Draws · right player chip. Each chip = mark badge + name + score. The chip of the player whose turn it is gets a coloured ring.
3. **Status pill** (screen-reader live region): "Your turn", "Computer is thinking…", "Alex's turn".
4. **Board**: 3×3 rounded tiles with 10 px gaps, as large as the screen allows (max 420 px).
   - Desktop hover shows a faint preview of the current mark.
   - Marks are drawn as strokes (X: two strokes, O: a circle) in ~0.3 s.
   - On win: a line sweeps through the three cells, they glow in the winner's colour, the rest dim.
5. **Actions**: Undo · New round.

### 5.3 Result card (overlays the game, appears ~0.9 s after the winning line)
| Outcome | Title | Subtitle |
|---|---|---|
| You win | You win! | "You beat the computer on Medium." + who starts next |
| Computer wins | Computer wins | "Shake it off. <Name> starts next round." |
| 2P win | Alex wins! | "<Name> starts next round." |
| Draw | It's a draw | On Hard: "A draw is the best anyone can do on Hard." |
Buttons: **Play again** (primary) · **Change mode**.

### 5.4 Settings (bottom sheet)
Sound (switch) · Vibration (switch) · Theme [Auto | Dark | Light] · How to play (3 short rules) · **Reset all scores** (tap twice to confirm) · version.

## 6. Visual design system
| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | #0F1222 | #F4F5FB | Page |
| `--surface` | #1C2140 | #FFFFFF | Cards, tiles |
| `--surface2` | #262C55 | #ECEEF8 | Buttons, selected segment |
| `--line` | #2E3561 | #DADDF0 | Borders |
| `--text` / `--muted` | #EEF0FF / #9AA1C9 | #1A1D33 / #646B92 | Text |
| `--x` | #FF5D73 (rose) | #E8364F | X player |
| `--o` | #3DD6D0 (aqua) | #0FA89B | O player |
| `--accent` | #7C6CFF (violet) | #5B4BEF | Focus, primary gradient middle |

- **Brand gradient** rose → violet → aqua (X meets O) on the Play button and the logo.
- Background: two soft radial glows (rose top-left, aqua bottom-right).
- Type: system UI font stack; weights 600/800; score numbers 22 px, titles 28–34 px.
- Shape: radius 18 px tiles, 16 px cards, 14 px buttons. Touch targets ≥ 44 px.
- Motion: 150–350 ms ease-out. Everything decorative is turned off under `prefers-reduced-motion`.
- Colour is never the only signal: marks have distinct shapes, and status text names the player.

## 7. Sound & haptics
| Event | Sound | Haptic |
|---|---|---|
| X placed / O placed | short triangle blip, 660 Hz / 440 Hz | 12 ms |
| Win (you / 2P) | rising arpeggio C-E-G-C | pattern 30-60-30 |
| Loss | falling three notes | 60 ms |
| Draw | two soft equal notes | 25 ms |
Generated with WebAudio (no audio files). Android haptics go through the native Vibration API via the WebView bridge.

## 8. Accessibility & input
- Every cell is a button with a label ("Row 2, column 3, empty" / "…, X").
- Keyboard: Tab / arrow keys move between cells, Enter / Space plays, digits **1–9** play cells in reading order, **U** undo, **N** new round, **Esc** back.
- Visible focus ring (violet). Status pill is an `aria-live` region.
- Contrast: text ≥ 4.5:1 on both themes.

## 9. Data
`localStorage["ttt_v1"]`: mode, difficulty, chosen mark, player names, sound, vibration, theme, scores per mode `{a, b, D}` (a = you / X player, b = computer / O player). There is no network access and no tracking.

## 10. Platforms & delivery
- **Web**: `web/index.html` → `web/build.mjs` → `web/dist/index.html` (GitHub Pages).
- **Android**: the same HTML embedded in an Expo 53 WebView app (`com.subbu.tictactoe`), immersive full screen, portrait and landscape. A signed release APK is built by GitHub Actions on every push to `main`.

## 11. Acceptance checklist
- [ ] Hard never loses (tested over all possible games).
- [ ] Undo vs Computer returns to your turn with your last move removed.
- [ ] Starter alternates X → O → X between rounds.
- [ ] Scores survive reload and are separate per mode.
- [ ] Back button on Android: sheet → home → exit.
- [ ] Layout fits a 360×640 phone portrait and an 800×360 landscape without scrolling.
