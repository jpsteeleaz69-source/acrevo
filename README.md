Acrevo — Static site

What I changed
- Added a simple Site Editor in `admin.html` that saves homepage content to `localStorage`.
- `index.html` now loads hero headline, subtitle, feature pills, and email placeholder from `localStorage` if present.

How to view locally
1. From the project root, run a static server (Python 3):

```bash
python3 -m http.server 8000
```

2. Open http://localhost:8000 in your browser.

Notes
- Open `admin.html` in another tab to edit and save homepage content; then reload `index.html` to see updates.
- This version includes a local backend API and a JSON file store for homepage content.
- Run the Node server to use the API-backed editor: `npm install && npm start`.

Static deploy (Vercel)
- Create a Git repository and push this folder to GitHub.
- Install the Vercel CLI or connect your GitHub repo in the Vercel dashboard and deploy the `Acervo` project.
- This repo includes a minimal `vercel.json` to serve static HTML and JSON files.

Analytics (GA4)
- A GA4 snippet was added to `index.html`. Replace `G-XXXXXXX` with your measurement ID.

Property listings
- Added `data/properties.json` with sample properties.
- Property listing page: `properties/index.html` (search & filters).
- Property detail page: `properties/property.html?id=1`.

To test locally
```bash
python3 -m http.server 8000
# open http://localhost:8000/properties/index.html
```
