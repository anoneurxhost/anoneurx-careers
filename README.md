# Anoneurx Careers

The site at **careers.anoneurx.com**. Pages: `/`, `/internships`, `/hackathon`, `/opportunities/...`, `/collaboration`, `/join-dev-team`, ...

## Run

```bash
npm install
npm run dev        # http://localhost:5184
npm run typecheck
npm run build      # needs a browser once: npx playwright install chromium
```

## Addresses and links

Code always uses Anoneurx app paths, for example `<Link to="/careers">` or `<Link to="/privacy">`.
`src/lib/site.ts` turns them into real addresses, on this site or another one, and
`src/lib/SiteRouter.tsx` plugs that into React Router. Keep `site.ts` in step with the website and
the other `anoneurx-*` site repos. Only `CURRENT_SITE` differs.

To add a page: add the route in `src/App.tsx`, its title in `src/components/RouteSEO.tsx`, and its
address in `public/sitemap.xml`. The build renders every sitemap address to static HTML.

## Forms

Application forms post to the API (`/applications`). When it can't be reached, they open the visitor's
email app with the answers filled in. The collaboration, partnership and investment forms always use email.
The pages behind `RequireAuth` need sign-in, which needs the API.

## Deploy

Every push to `main` publishes to GitHub Pages. DNS: `CNAME` record `careers` -> `anoneurxhost.github.io`.
