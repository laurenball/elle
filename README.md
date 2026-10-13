# elle

Personal portfolio site. Astro + Tailwind, hosted on Codeberg Pages.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploy

Push to `main`. The Forgejo Actions workflow in `.forgejo/workflows/deploy.yml`
builds the site and publishes `dist/` to Codeberg Pages at the bare domain.
`www` is published too and redirected to the bare domain by `public/_redirects`.

## License

Code: MIT (see `LICENSE`). Written content: CC BY 4.0 (see `LICENSE-CONTENT`).
