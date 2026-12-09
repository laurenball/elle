# Portfolio — Claude Code Context

## What this is
A single-page, password-protected portfolio for Lauren Ball, built for an
application to become an OpenWorks Partner (OpenAI's program of local partners
who give small businesses free, hands-on AI help; partners give 4 days a month
plus 1 monthly workshop, in person; Atlanta is a pilot city).

The previous personal site (writing, projects, gut-restoration page) is archived
on the git branch `archive/site-v0` (tag `archive-site-v0`).

## Structure
- `src/data/profile.ts` — ALL copy lives here. Gitignored: only the encrypted
  `src/data/profile.sealed.json` is committed (the GitHub repo is public). Strings containing "TODO" render
  from that point on as a highlighted marker on the page.
- `src/pages/index.astro` — the page: gate + sections. Several sections quote the
  OpenWorks partner-form questions verbatim and answer them.
- `src/components/T.astro` — renders copy and highlights TODOs.
- `src/styles/global.css` — all styling (paper / ink / clay / pine palette,
  Instrument Serif + Instrument Sans). Includes print styles.
- `scripts/seal.mjs` / `scripts/unseal.mjs` / `scripts/crypto.mjs` — encrypt the
  profile for git and decrypt it for dev/build. `.githooks/pre-commit` seals
  automatically and blocks committing the readable profile.ts.
- `integrations/vault.mjs` — after build, encrypts everything between
  `<x-vault-start>` and `<x-vault-end>` (AES-256-GCM, PBKDF2 600k).

## Password
- Real encryption, not a JS overlay: the published HTML holds only ciphertext.
- Local: `PORTFOLIO_PASSWORD=...` in `.env` (gitignored; see `.env.example`).
- CI: repository secret `PORTFOLIO_PASSWORD` on GitHub. Build fails without it.
- One password does both jobs: it seals the source in git and locks the page.
- Shareable unlock link: `https://elleball.com/#key=<password>` (fragment is never
  sent to the server and is removed from the address bar on load).
- `npm run dev` shows the page unlocked; the gate only exists in built output.

## Tone
- First person, confident, specific. No buzzwords.
- Lauren writes her own bio and case-study copy; drafts are marked TODO.
- Do not invent roles, dates, results or testimonials.

## Deployment
Push to `main` → GitHub Actions (.github/workflows/deploy.yml) builds and
publishes to GitHub Pages at elleball.com (custom domain in public/CNAME;
GitHub redirects www to the apex once both DNS records exist).
Codeberg (old host) is kept only as history; the Codeberg remote is still `origin`
until the GitHub repo is added.
