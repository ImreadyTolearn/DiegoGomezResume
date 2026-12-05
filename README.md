# Diego Gomez — resume website

A single-page resume site built with plain HTML, CSS and JavaScript. No build step, no dependencies.

The design is a blueprint drawing sheet: the name is "plotted" onto a grid when the page loads, with a dimension line, leader-line callouts, a title block, and a CAD-style crosshair that follows the mouse. Everything below the header is kept quiet and easy to scan.

## Structure

```
index.html          All page content
css/styles.css      Styles (colors and fonts are variables at the top)
js/main.js          Crosshair effect and footer year
assets/favicon.svg  Browser tab icon
```

## Run it locally

Open `index.html` in a browser. That's it.

## Edit content

Everything you'd want to change lives in `index.html`, section by section: About, Experience, Awards, Certifications, Skills, Education, Contact.

To change the look, edit the variables at the top of `css/styles.css`:

| Variable      | Used for                         |
| ------------- | -------------------------------- |
| `--blueprint` | Header, footer, accents          |
| `--paper`     | Page background                  |
| `--ink`       | Body text                        |
| `--signal`    | Yellow highlights on the blueprint |

The font is [Archivo](https://fonts.google.com/specimen/Archivo), loaded from Google Fonts. Its width axis is what makes the name wide (`font-variation-settings: "wdth" 125`).

## Publish with GitHub Pages

1. Push this repository to GitHub.
2. In the repository, go to **Settings > Pages**.
3. Under **Source**, pick **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. The site goes live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## Accessibility

- Animations only run when the visitor hasn't asked for reduced motion.
- The crosshair only appears for mouse and pen, never on touch screens.
- All links and buttons have a visible keyboard focus ring.
