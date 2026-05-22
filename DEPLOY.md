# Deploy the demo (free — Netlify)

This project is set up for **Netlify’s free tier**: static hosting, HTTPS, and a public URL.

## One-time setup

### 1. Put the project on GitHub

From the project folder:

```powershell
git init
git add .
git commit -m "Add Netlify deploy config for UAB loan calculator demo"
```

Create a new empty repo on GitHub, then:

```powershell
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### 2. Connect Netlify

1. Sign in at [https://app.netlify.com](https://app.netlify.com) (free account).
2. **Add new site** → **Import an existing project** → **GitHub**.
3. Select your repository.
4. Netlify should read **`netlify.toml`** automatically:
   - **Build command:** `pnpm install && pnpm run build:static`
   - **Publish directory:** `dist/public`
5. Click **Deploy site**.

After the build finishes (about 1–2 minutes), Netlify gives you a URL like:

`https://random-name-123.netlify.app`

You can rename it under **Site configuration → Domain management → Options → Edit site name**.

## Test locally before deploying

```powershell
pnpm install
pnpm run build:static
pnpm preview
```

Open `http://localhost:4173` and check `/` and `/emi-calculator`.

## Optional: run with Node instead of Netlify

For a full production server (same as `pnpm start`):

```powershell
pnpm build
pnpm start
```

Uses port `3000` (or `PORT` if set). Useful on Render/Railway; Netlify uses the static build only.

## Notes

- **Logo:** If `uab-logo.png` is missing, the header shows the text “uab bank” (fallback in `Home.tsx`).
- **Analytics:** Removed from `index.html` for a clean demo build. Add Umami or similar later via env if needed.
- **Free tier limits:** Netlify free includes bandwidth and build minutes suitable for demos; see [Netlify pricing](https://www.netlify.com/pricing/).
