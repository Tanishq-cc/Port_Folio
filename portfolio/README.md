# Personal portfolio

A lightweight, responsive portfolio built with separate HTML, CSS, and JavaScript files. The bio reflects Tanishq's stated background in C++, Python, JavaScript, and machine learning, plus current web-development learning. Unknown personal details remain clear placeholders rather than invented claims.

## Personalize the site

- Edit the text and project/experience placeholders in `public/index.html`.
- Add your email address in the contact section and update `portfolioEmail` in `public/script.js`.
- Replace the social profile placeholders in `public/index.html` with your own profile links.
- Adjust the color tokens and responsive styles in `public/styles.css`.
- Replace the abstract project artwork with your own images when you have them.

The contact form uses `mailto:` and opens the visitor's email app; it does not send messages through a server. Update `portfolioEmail` in `public/script.js` before using it.

## Run locally

From this directory, install the existing dependencies and start the local development server:

```sh
npm install
npm start
```

Open the address printed by the command (usually `http://localhost:3000`). To create and check the production build:

```sh
npm run build
```

## Publish free with GitHub Pages

This repository keeps the site inside the `portfolio/` folder. A GitHub Actions workflow at `.github/workflows/deploy-portfolio.yml` builds that folder and publishes its `build/` output.

1. Push the project to the `main` branch on GitHub.
2. In the repository, open **Settings → Pages** and set the build/deployment source to **GitHub Actions**.
3. Open the **Actions** tab and wait for **Deploy portfolio to GitHub Pages** to finish.
4. Visit the Pages URL shown in the workflow deployment (typically `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`).

The workflow runs again when you push portfolio changes to `main`. The relative asset paths are configured to work on a GitHub Pages project URL.
