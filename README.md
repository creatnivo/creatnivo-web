# creatnivo-web

Single-page website for **CreatNivo**, a creative technology studio. Built with React, TypeScript, Vite and Tailwind CSS.

```bash
npm install
npm run dev        # local dev server
npm run build      # production build in dist/
npm run typecheck
npm run lint
```

- **Copy**: [src/content.ts](src/content.ts), sourced from [docs/website-content.md](docs/website-content.md).
- **Design notes**: [docs/brand-guidelines.md](docs/brand-guidelines.md).
- **Deployment**: see [docs/deployment.md](docs/deployment.md). Push to `dev` to run checks; merge `dev` into `master` to deploy to production.
- **Enquiry form**: posts to [public/api/contact.php](public/api/contact.php), which emails the team (PHP `mail()`, cPanel hosting). Vite cannot run PHP; to test the form locally, run `php -S 127.0.0.1:8099 -t public` and start Vite with `PHP_DEV_SERVER=http://127.0.0.1:8099 npm run dev`.
- **Optional CAPTCHA**: set `VITE_TURNSTILE_SITE_KEY` at build time and `TURNSTILE_SECRET` on the server.
