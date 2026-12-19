# Personal Portfolio

Personal portfolio website of **Saeed Muthanna Hatem Saeed**, master's student in _IT Innovations in Business_ (09.04.03 Applied Informatics) at Ural Federal University.

The site introduces me, describes my education and skills, presents my projects and lets visitors send a message through a contact form.

## Pages

| Route       | Page     | Content                                                     |
| ----------- | -------- | ----------------------------------------------------------- |
| `/`         | Home     | Introduction, areas of focus and selected projects          |
| `/about`    | About Me | Background, education, skills and experience                |
| `/projects` | Projects | Project cards with description, technologies and links      |
| `/contact`  | Contact  | Contact details and a validated form (name, email, message) |

## Tech stack

- React 19 with TypeScript
- React Router for client-side routing
- Vite for development and building
- Plain CSS with custom properties, Flexbox and Grid
- ESLint with strict type-checked rules
- GitHub Actions and GitHub Pages for deployment

## Project structure

```
src/
├── components/     Reusable UI components
│   ├── Button/
│   ├── ContactForm/
│   ├── Footer/
│   ├── Layout/
│   ├── Navbar/
│   ├── PageHeader/
│   ├── ProjectCard/
│   ├── ScrollToTop/
│   ├── SkillGroupCard/
│   └── Timeline/
├── pages/          One folder per route
│   ├── HomePage/
│   ├── AboutPage/
│   ├── ProjectsPage/
│   ├── ContactPage/
│   └── NotFoundPage/
├── data/           Site content (profile and projects)
├── styles/         Global styles and design tokens
├── App.tsx         Route definitions
└── main.tsx        Entry point
```

Each component keeps its styles in a CSS file next to it. All text content lives in `src/data`, so the pages and components stay free of hardcoded personal information.

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/msaid21982/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Scripts

| Command             | Description                                   |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the development server                  |
| `npm run build`     | Type-check and build for production to `dist` |
| `npm run preview`   | Preview the production build locally          |
| `npm run lint`      | Run ESLint                                    |
| `npm run typecheck` | Run the TypeScript compiler                   |

## Deployment

The site is deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml`. It runs on every push to `main`:

1. Installs dependencies, lints and builds the app.
2. Sets the correct base path for the repository automatically.
3. Copies `index.html` to `404.html` so that routes like `/about` also work when opened directly or after a page refresh.
4. Publishes the `dist` folder to GitHub Pages.

To enable it, open **Settings → Pages** in the repository and set **Source** to **GitHub Actions**.

## Contact form

The form is built with React state and validates every field on the client (required fields, email format, minimum message length). There is no backend, so submitted messages are not sent anywhere; the form shows a confirmation instead.
