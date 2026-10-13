# Personal Site — Claude Code Context

## What this is
My professional identity and portfolio site. Audience is editors,
potential employers, and collaborators. This is a credential —
it should convey taste, intelligence, and clear professional
positioning at a glance. Essentially a resume with a URL.

## Tech stack
- Astro (static site generator)
- Tailwind CSS
- Codeberg Pages, deployed by Forgejo Actions (.forgejo/workflows/deploy.yml) on push to main
- Codeberg: codeberg.org/laurenball/elleball

## Site architecture
src/
  components/
    SiteHeader.astro
    SiteFooter.astro
    WorkItem.astro
  layouts/
    BaseLayout.astro
  pages/
    index.astro       ← homepage: hero, short bio, selected work
    about.astro       ← full bio, credentials
    writing.astro     ← links to pieces on The Vernacular
    projects.astro    ← other projects
    contact.astro     ← contact info
  data/
    writing.json      ← published pieces with external URLs

## Writing data shape
{
  "title": "Article Title",
  "publication": "The Vernacular",
  "url": "https://thevernacular.org/articles/slug",
  "date": "2026-04-24",
  "excerpt": "One sentence description."
}

## Design principles
- Restrained and professional — a credential, not a showpiece
- Clear hierarchy: who I am → what I do → work → contact
- Strong typographic presence without being decorative
- Looks trustworthy to a senior editor or hiring manager
- Should look good printed (PDF resume use case)
- Mobile-first, fast, clean

## Tone
- First person, confident, specific
- Actual sentences that sound like a person wrote them
- No buzzwords or vague descriptors
- All bio and personal content is placeholder — Elle will write it herself

## Key external links
- Publication: https://thevernacular.org
- Author profile: https://thevernacular.org/authors/elle

## Deployment
git add . → git commit -m "message" → git push → Forgejo Actions builds and publishes
- Canonical domain is the bare domain (no www); www redirects via public/_redirects
- Domain appears in astro.config.mjs, .forgejo/workflows/deploy.yml, public/_redirects