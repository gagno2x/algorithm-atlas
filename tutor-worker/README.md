# Algorithm Atlas tutor (Cloudflare Worker)

The site is static (GitHub Pages), so it cannot hold an API key. This Worker holds it and forwards tutor questions to the Claude API.

Safety by design:

- The key is a Worker secret; it never reaches the browser or the repository.
- The model is called with **no tools**: it can only return text, so it has no way to read, change or delete the site or its code.
- Input is validated and capped (12 turns, 4000 characters per field), CORS allows only the site's origin (and `localhost` for development), and each IP is limited to 8 questions per minute.

## Deploy

```bash
cd tutor-worker
npm install
npx wrangler login
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler deploy
```

Wrangler prints the Worker URL. Build the site with it:

```bash
VITE_TUTOR_URL=https://atlas-tutor.<your-subdomain>.workers.dev npm run build
```

Without `VITE_TUTOR_URL` the tutor panel says plainly that it is not connected and sends nothing anywhere.

## API

`POST /` with JSON `{ lang: "en"|"ru"|"ka", context: { topic, summary?, exercise?, code?, step? }, messages: [{ role, content }] }`
→ `200 { text }`, or `{ error }` with 400 / 403 / 429 / 502.
