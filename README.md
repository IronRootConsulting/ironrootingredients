# IronRoot Ingredients

Static marketing site for IronRoot Ingredients.

## Local build

```sh
npm ci
npm run build
```

The production build is written to `dist/` and is intended for static hosting.

For a project-pages preview under a repository path:

```sh
npm run build:preview
```

## Quote form

The quote form posts JSON to the endpoint in `VITE_QUOTE_ENDPOINT` and uses the public Cloudflare Turnstile site key in `VITE_TURNSTILE_SITE_KEY`. If either value is missing, the form shows the business email instead of submitting.

Copy `.env.example` and set those two public values before a production build. Do not add secret keys to client environment variables.
