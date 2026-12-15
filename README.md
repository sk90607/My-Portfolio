# Shubham Kumar – Portfolio

A responsive personal portfolio built with React (hooks), Vite, plain CSS and JavaScript.
The only dependencies are `react`, `react-dom` and Vite (with its React plugin).

## Run locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).
To test the production build: `npm run build` then `npm run preview`.

## Edit your content

All personal content lives in `src/data/`. You never need to touch component code.

| File | What it controls |
| --- | --- |
| `profile.js` | Name, title, intro, About text, highlight numbers, email, phone, links, photo, resume link |
| `skills.js` | Skill groups and items |
| `experience.js` | Jobs and achievements |
| `projects.js` | Projects (copy a block to add one) |
| `education.js` | Education entries |
| `navigation.js` | Navbar links (ids must match section ids) |

Search for `[ADD` to find every placeholder you still need to fill in.
A link written as `[ADD ...]` is shown as plain text until you replace it with a real URL.

**Resume PDF:** save your PDF as `public/ShubhamKumar_Resume.pdf`. The "Download Resume" button points to it.
**Photo:** replace `src/assets/profile.png` with a higher-quality photo (the current one was cropped from your screenshot).
**Colours and fonts:** change them in `src/styles/variables.css`.

## Project structure

```
portfolio/
├── public/        favicon and resume PDF
├── src/
│   ├── assets/    images
│   ├── components/  one component per file
│   ├── data/      your content
│   ├── hooks/     useScrollSpy (active nav link), useReveal (fade-in on scroll)
│   ├── styles/    variables.css, global.css, one CSS file per component
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

## Deploy for free

First run `npm run build`. This creates a `dist/` folder.

**Netlify (easiest):** go to app.netlify.com/drop and drag the `dist` folder in.
Or connect your GitHub repo with build command `npm run build` and publish directory `dist`.

**Vercel:** push the project to GitHub, import it at vercel.com/new. It detects Vite automatically.

**GitHub Pages:**
1. Push the project to a GitHub repo.
2. Run `npm install --save-dev gh-pages`, add `"deploy": "gh-pages -d dist"` to `scripts` in `package.json`.
3. Run `npm run build && npm run deploy`.
4. In the repo, go to Settings → Pages and choose the `gh-pages` branch.

The Vite `base` is already set to `"./"`, so the site works from a sub-path.
