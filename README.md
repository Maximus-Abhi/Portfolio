# Eren: portfolio (static site, no build step)

A scroll-driven portfolio in the style of an ink-wash scene. Plain HTML, CSS and JavaScript.
No framework, no bundler, no dependencies. Fonts come from Google Fonts.

## Folder architecture

```
portfolio/
├── index.html              Page markup: header, hero, Work, Skills, Profile, Contact, footer, Terms, Privacy
├── README.md               This file
├── css/
│   └── styles.css          All styles. Colour and spacing tokens are at the top (:root)
├── js/
│   ├── assets.js           Image manifest: key -> file path (swap an image by changing one path)
│   ├── projects.js         Project content for the Work section (text, tags, links, screenshots)
│   └── main.js             Behaviour: loader, hero parallax, Work timelines, Process, Profile, Contact
└── assets/
    └── img/
        ├── scene/          Hero layers (far, mid, near-left, near-right, maple branch) and the seated figure
        ├── trunks/         The three ink branches used by the Work section
        ├── nature/         Blossoms (bud, half, open), clusters, petals, maple leaves, moss
        ├── birds/          Bird poses and the claw overlay
        ├── mockups/        Scenery layers behind and in front of each laptop
        ├── water/          Ripple rings and the brush-wash band
        ├── tags/           The four hanging paper tags
        ├── art/            Profile tree, lake, blossom twigs
        └── screens/        Real project screenshots (DocsTrail: dt-1..4, EleFit: ef-1..4)
```

Load order in `index.html`: `assets.js`, then `projects.js`, then `main.js`.

## Run it

Any static server works. From this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly also works in most browsers.

## What to edit

| I want to...                         | Edit                                                                 |
| ------------------------------------ | -------------------------------------------------------------------- |
| Change project text, tags or links   | `js/projects.js` (`u` is the live link; empty means "private repo")  |
| Add laptop screenshots to a project  | Put files in `assets/img/screens/`, add keys in `js/assets.js`, list them in `sh:[...]` |
| Replace any illustration             | Overwrite the file, or change its path in `js/assets.js`             |
| Change colours, type, spacing        | `:root` block at the top of `css/styles.css`                         |
| Change hero, About, Contact copy     | `index.html`                                                         |
| Change Terms or Privacy text         | `index.html` (ids `terms` and `privacy`)                             |
| Add your email to the footer         | `index.html`, in the `.ft__id` block                                 |

Adding a fourth project: add an object to `P` in `projects.js`, then add its entries
(`T`, `O`, `P[i].bird`, `P[i].mo`) next to `build()` in `main.js`. Twig-tip coordinates are percentages of the trunk image.

## How the motion works (main.js)

- **Loader:** greeting cycle, then a curved curtain lift. Waits for hero art and fonts (4.5 s cap).
- **Hero:** layers move at different speeds with scroll. The name sits behind the mountains. Tags sway on a timer.
- **Work:** each project is 200% of the screen tall with a pinned (sticky) stage. When it reaches
  its trigger point (70% down the screen for the first, 50% for the others) a ~3 s timeline plays:
  trunk wipe, blossoms bud to open, card frame lines, paper fill, laptop, text. Scrolling back up rewinds at 2x.
  Timings come from the reference site's code (`rate 7`, melt ease `.3,.2,.35,1`).
- **Process:** a petal falls with scroll, lands in the pond, ripples light the three steps.
- **Profile:** tree fades in as ink then colour, the figure breathes and opens his eyes once.
- **Contact:** lake, swaying twig, drifting water lines.
- Everything respects `prefers-reduced-motion`. There are no hover effects by design.

## Before you publish

1. **Replace the illustrations.** The ink-wash art in `scene/`, `trunks/`, `nature/`, `birds/`,
   `mockups/`, `water/`, `tags/` and `art/` was taken from d-a-d.gr for study. It belongs to its
   author. Use your own, licensed or commissioned art before this goes public.
2. **Replace the placeholder content:** BuyZone has no screenshots (it shows a text panel) and the footer has no email.
3. **Privacy page:** it says the site sets no cookies and runs no analytics, and that fonts load from Google.
   Keep that true: if you add analytics or self-host fonts, update the text.
4. **Test on a real phone.** Layouts were checked in a rendered browser at several sizes only.

## Deploy

It is a static folder. Drag it into Netlify, or push to a repo and import it in Vercel or GitHub Pages.
No build command, publish directory is the folder root.
