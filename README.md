# papertrail

A responsive documentation and blog workspace built with React and Vite. Browse a small starter library, search and filter by topic, read article details, and create, edit, or delete your own articles.

## Run locally

```sh
npm install
npm run dev
```

## Available commands

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run preview` — preview the production build
- `npm run lint` — run Oxlint

## Features

- Overview with a featured article and recently added reading
- Article library with live search and topic filters
- Article detail pages with readable section headings
- Create and edit article forms with required-field validation
- Delete confirmation before removing an article
- Browser localStorage persistence
- Responsive layout for desktop, tablet, and mobile
- Hash-based navigation, including direct links and browser back/forward

Articles are stored in the current browser under the `papertrail-articles` localStorage key. This demo does not use a server or shared database.

## Project structure

```text
src/
├── assets/
├── components/
│   ├── ArticleEditor.jsx
│   ├── BlogCard.jsx
│   ├── EmptyState.jsx
│   ├── Footer.jsx
│   ├── Icon.jsx
│   └── Navbar.jsx
├── data/
│   └── articles.js
├── pages/
│   ├── About.jsx
│   ├── AddBlog.jsx
│   ├── BlogDetails.jsx
│   ├── Blogs.jsx
│   ├── EditBlog.jsx
│   └── Home.jsx
├── utils/
│   └── date.js
├── App.jsx
├── App.css
└── main.jsx
```
