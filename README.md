# Personal Project Hub

A minimal, responsive personal project directory built with Vite, React, and Tailwind CSS, configured entirely through a single JSON file (`public/hub-config.json`) and ready for GitHub Pages.

## Managing Projects & Links

All profile details, project cards, and social links live in **`public/hub-config.json`**.

### 1. Update Your Profile

```json
"profile": {
  "name": "YOUR NAME OR ALIAS",
  "tagline": "One sharp sentence describing what you build or create.",
  "sectionTitle": "Selected Projects",
  "copyright": "Your Name"
}
```

### 2. Add, Remove, or Reorder Projects

Each item in the `"projects"` array renders one clickable 16:9 card:

```json
{
  "id": "unique-project-slug",
  "title": "Project Title",
  "description": "Short 8–12 word one-line summary of the project.",
  "url": "https://your-project-url.com",
  "thumbnail": "./thumbnails/my-project.jpg"
}
```

- **Add a project**: Paste a new JSON object into `"projects"` (remember a comma after the previous item, and no trailing comma after the last item).
- **Remove a project**: Delete its JSON object from `"projects"`.
- **Reorder projects**: Move the JSON object up or down in the `"projects"` array.
- **Thumbnails**: Place 16:9 images (`.jpg`, `.png`, `.webp`, or `.svg`, recommended `1280×720`) inside `public/thumbnails/` and reference them with a relative path like `"./thumbnails/your-image.jpg"`.

### 3. Update Social & Quick Links

Edit the `"socials"` array to manage the footer pills:

```json
{
  "label": "GitHub",
  "url": "https://github.com/your-username",
  "icon": "github"
}
```

Supported `"icon"` values: `linktree`, `github`, `instagram`, `twitter`, `x`, `youtube`, `linkedin`, `mail`, `globe`, `link`.

---

## Deploying to GitHub Pages

This project uses `base: './'` in `vite.config.ts` and loads `./hub-config.json` via relative paths, so it works at both root custom domains (`https://yourdomain.com/`) and repository subpaths (`https://username.github.io/repo-name/`).

### Option A: Automatic Deployment via GitHub Actions (Included)

1. Push this repository to GitHub (default branch `main`).
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` (including edits to `public/hub-config.json` right in the GitHub web editor) will automatically build and deploy your updated site via `.github/workflows/deploy.yml`.

### Option B: Manual Build

```bash
npm install
npm run build
```

Upload the contents of the generated `dist/` folder to your `gh-pages` branch or static host.
