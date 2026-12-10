# Tic Tac Toe (website + Android)

A clean, offline Tic Tac Toe: play the computer (Easy / Medium / unbeatable Hard) or a friend on the same device.
Scores are saved per mode, X and O take turns starting, and you get undo, sound, vibration and light/dark themes.

The full product and UX design is in [docs/PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md).

## Layout
| Path | What it is |
|---|---|
| `web/index.html` | **The whole game**: one self-contained HTML file with no dependencies |
| `web/build.mjs` | Copies it to `web/dist/index.html` (website) and `app/gameHtml.js` (Android) |
| `web/serve.mjs` | Local test server: `node web/serve.mjs` → http://localhost:5180 |
| `app/` | Expo 53 WebView shell (`com.subbu.tictactoe`), full-screen, native back button and vibration |
| `.github/workflows/build.yml` | Builds the signed APK and deploys the website to GitHub Pages |

## Play it locally
Double-click `web/index.html`, or run:
```
node web/serve.mjs
```

## Getting the APK
1. Open **GitHub Desktop** → *File → Add local repository…* → choose this `TicTacToe` folder.
2. Click **Publish repository** (untick "Keep this code private" if you want the website on GitHub Pages with a free account).
3. On github.com open the repo → **Actions**. The *Build Tic Tac Toe* run starts automatically and takes about 8–10 minutes.
4. Open the finished run → **Artifacts** → download **TicTacToe-apk** → unzip → copy `TicTacToe.apk` to your phone and install it (allow "Install unknown apps").

Every push to `main` builds a new APK. To ship an update, raise `version` and `versionCode` in `app/app.json` first.

## Website (GitHub Pages)
One time only: repo **Settings → Pages → Source = GitHub Actions**, then re-run the workflow.
The game is then live at `https://<your-user>.github.io/TicTacToe/`.

## Signing
`app/keystore/release.keystore` (PKCS12, alias `tictactoe`, password `ticTacToe2026`, written inline in the workflow) signs every release.
Keep it: Android only installs updates signed with the same key.
