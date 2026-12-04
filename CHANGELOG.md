# Versions

Each version can still be opened at its own link. If an update breaks something, open the previous version's link and carry on.

When a new version goes live, the game shows a **New version available · Tap to update** banner on the home screen (it checks when opened, when brought back to the front, and every few minutes). Version and **Check for update** are at the bottom of the home screen.

| Version | Date | What changed | Open it |
|---|---|---|---|
| **1.1** (current) | 4 Dec 2026 | **Landscape mode:** turn the phone sideways for a bigger pitch, with the scoreboard and buttons beside it. **Updates:** "New version available" banner, version number and Check for update on the home screen. **Offline:** the installed app opens with no signal (vs computer works offline) | [v1.1](https://bezoon5.github.io/Paper-Penalties/versions/v1.1/) |
| 1.0 | 18 Nov 2026 | First release: hand-drawn paper pitch, puppet goalie, house rules and Pro rules, play the computer or two phones, Reds v Blues kits and shirt numbers, crowd and sound effects | [v1.0](https://bezoon5.github.io/Paper-Penalties/versions/v1.0/) |

## Releasing a new version

1. Change `APP_VERSION` and `APP_DATE` near the bottom of `index.html`.
2. Put the same number in `version.json` and in `CACHE` in `sw.js`.
3. Copy `index.html` to `versions/vX.Y/index.html` and change `href="manifest.webmanifest"` and `href="icons/` to start with `../../`.
4. Add a row to the table above.
