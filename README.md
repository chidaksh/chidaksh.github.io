# chidaksh.github.io

Source for [chidaksh.github.io](https://chidaksh.github.io), the personal site of Chidaksh Ravuru: AI safety, interpretability and evaluation research.

Built with Vite, React and Tailwind CSS.
Pushing to `master` builds and deploys the site to GitHub Pages through `.github/workflows/deploy.yml`.

```bash
npm ci
npm run dev    # local development server
npm run build  # production build in dist/
```

Page content lives in `src/App.jsx`; static files (CV, poster, images) live in `public/`.
