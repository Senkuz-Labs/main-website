# Senkuz Labs website

Static site built with [Astro](https://astro.build) and served by nginx. Only Docker is needed.

```sh
docker compose up --build -d web   # production build: http://localhost:8080
docker compose up dev              # hot reload while editing: http://localhost:4321
docker compose --profile dev down  # stop everything
```

## Filling in placeholders

Edit [src/data/site.ts](src/data/site.ts): email, phone, address, social links and team.
Page wording shared between pages is in [src/data/content.ts](src/data/content.ts).

## Before going live

- Connect the contact form. It currently only validates and sends nothing
  ([src/components/ContactForm.astro](src/components/ContactForm.astro)).
- Add a privacy notice once the form collects real details.
- Choose a domain and hosting, and serve it over HTTPS.
- Complete the trademark and domain check for the name.

## Content rules

No invented clients, testimonials, metrics or certifications. The internal company documents in
this folder are not part of the site and are excluded from the Docker image (see `.dockerignore`,
an allow-list). Keep them out of any public repository.

To rebuild the logo files after `icon.png` changes:

```sh
docker run --rm -v "${PWD}:/app" -v /app/node_modules -w /app node:22-alpine sh -c "npm ci && node scripts/make-logos.mjs"
```
