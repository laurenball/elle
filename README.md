# elle

A password-protected portfolio. Astro, hosted on GitHub Pages.

## Setup

```sh
npm install
echo 'PORTFOLIO_PASSWORD=your-password' > .env
npm run dev      # http://localhost:4321 (unlocked preview)
```

## How the password works

- **Page:** the built page is encrypted; visitors type the password to read it.
- **Source:** the portfolio text (`src/data/profile.ts`) never goes into git. A
  pre-commit hook encrypts it into `src/data/profile.sealed.json`, which is what
  the repository holds. `npm run dev` and `npm run build` decrypt it if needed.
- Edit `src/data/profile.ts`, commit, push. That's all.
- Restore the text from git: `npm run unseal` (keeps a `.bak` of local edits).

## Deploy

Push to `main`. GitHub Actions builds and publishes. Needs the repository
secret `PORTFOLIO_PASSWORD`, the same password as in `.env`.

## License

Code: MIT (see `LICENSE`). Written content: CC BY 4.0 (see `LICENSE-CONTENT`).
