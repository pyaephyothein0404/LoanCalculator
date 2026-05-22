# Active context

**Current focus** (one short paragraph):

Free demo deploy via **Netlify** (`netlify.toml`, `pnpm run build:static` → `dist/public`). User still needs GitHub + Netlify connect (see `DEPLOY.md`).

**In progress**:

- [ ] User pushes repo and connects Netlify

**Decisions (recent)**:

- Static Netlify deploy (not Node server) — calculator is client-only; avoids Render cold starts on free tier.
- Removed broken `%VITE_ANALYTICS_*%` script from `client/index.html`.

**Open questions**:

- Add `client/public/assets/uab-logo.png` if a branded logo is required on deploy.

_Update when the task or branch focus changes._
