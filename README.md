# tablecli.github.io

The website of [tablecli](https://github.com/tablecli/tablecli), a terminal
UI for databases: one page, served by GitHub Pages from this repository's
root.

Plain HTML, CSS and one small script. There is no build step: open
`index.html` in a browser to see a change.

| File | What |
|---|---|
| `index.html` | The page |
| `style.css` | Its look: the app's panes, top bar and status line |
| `site.js` | Copy buttons, the tabs, and the keys (`1` to `4`, `0`, `g`) |
| `assets/*.mp4`, `assets/*.jpg` | The recordings and their still frames, made from the tapes in the main repository's `docs/demo/` |
| `tools/record.py` | Turns one of those tapes into the site's recording: how to re-record is at its top |
| `assets/db/` | The databases' marks, from [Simple Icons](https://simpleicons.org) (CC0), in the page's grey; `folder.svg` and `odbc.svg` are ours. Each mark belongs to its owner and is shown to say that tablecli works with that database |
| `assets/og.png` | The image shown when the page is shared |
| `assets/fonts/` | Commit Mono, under the SIL Open Font License (`OFL.txt`) |

The page makes no request to any other site: fonts and recordings are
served from here, and there are no analytics.

The page and its code are under the same licences as tablecli: MIT or
Apache-2.0, at your option. The typeface keeps its own licence.
