# The Sathers

A static site hosted on Cloudflare Pages. Every push to `main` goes live automatically.

## What's here

| Path | What it is |
| --- | --- |
| `public/` | The website. Everything in here is served as-is. |
| `public/availability/` | Tech team availability form. No sign-in needed. |
| `public/availability/results/` | Everyone's answers. Locked with the admin key. |
| `public/team.js` | The team roster and each person's current roles. Edit it to add or remove people. |
| `functions/api/` | Small server functions that save and read form answers in Cloudflare KV. |

## Cloudflare setup (once)

1. **Workers & Pages → Create → Pages → Connect to Git.** Pick this repository.
   - Production branch: `main`
   - Framework preset: None
   - Build command: *(leave empty)*
   - Build output directory: `public`
2. **Storage & Databases → KV → Create** a namespace called `tech-availability`.
3. In the Pages project, go to **Settings → Bindings → Add → KV namespace**.
   - Variable name: `AVAILABILITY`
   - Namespace: `tech-availability`
4. In **Settings → Variables and Secrets → Add**, choose type **Secret**.
   - Name: `ADMIN_KEY`
   - Value: a password of your choice. You'll type it on the results page.
5. **Deployments → Retry deployment** (or push any change) so the binding and secret take effect.
6. **Custom domains → Set up a custom domain** and enter your domain.

## Notes

- People are identified by the name they pick. Submitting again replaces that name's earlier answers.
- To test locally: `npx wrangler pages dev public --kv AVAILABILITY --binding ADMIN_KEY=test`
