# Hussam Clips

Portfolio site for clipping: podcasts, streams and interviews cut into vertical clips for Instagram Reels and pay-per-view clipping campaigns.

Live on GitHub Pages from the `main` branch. No build step.

## Editing the content

Everything you'd normally change is in **`content.js`**:

- `name`, the caption headline and the intro
- `contact`: Instagram handle, email, Whop link, Discord username (empty ones are hidden)
- `clips`: your Reels, newest first. Put 9:16 thumbnails in the `clips/` folder and point `thumb` at them
- `proof`: one line with your real numbers, once you have them
- `niches`, `steps`, `turnaround` and the rules line

Commit the change to `main` and GitHub Pages republishes in about a minute.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure |
| `styles.css` | Look and layout |
| `content.js` | All editable content |
| `app.js` | Renders content, caption animation, section timeline |
| `fonts/archivo.woff2` | Archivo variable font (SIL Open Font License) |

To preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
