# Stepping Up Mediation Centre website

React + Vite single-page site. Fully responsive, no backend needed.

## Run locally
```bash
npm install
npm run dev
```

## Deploy on Render (Static Site)
1. Push this folder to a GitHub/GitLab repo.
2. In Render: **New > Static Site**, pick the repo.
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`
5. Click **Create Static Site**.

(Or use **New > Blueprint**; `render.yaml` already holds these settings.)

## Where to edit
- Words and lists: `src/data.js` (phone, email, offices, services, FAQs, etc.)
- Layout and sections: `src/App.jsx`
- Colours and fonts: top of `src/styles.css`
