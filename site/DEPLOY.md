# Deploying hermitelabs.com and cut.hermitelabs.com

Both sites are one Next.js app (this `site/` folder), built to static files in
`out/` and served by one Cloudflare Worker, `hermitelabs` (`wrangler.jsonc`).
`worker.ts` routes by host:

| Host | Serves |
|---|---|
| `www.hermitelabs.com` | the Hermite Labs hub (`app/page.tsx`), legal pages; `/cut/*` and `/flow/*` 301 to their subdomains |
| `cut.hermitelabs.com` | HermiteCut (`app/(resolve)/cut`) at `/`, its changelog at `/changelog`, the shared legal pages |
| `hermitelabs.com`, `www.cut.hermitelabs.com` | redirect to the two above |
| anything else (workers.dev, localhost) | everything as-is, including `/cut` for testing |

Cloudflare builds and deploys every push to the default branch: Workers & Pages →
`hermitelabs` → Settings → Build, with root directory `site`.

## Build variables (Workers & Pages → `hermitelabs` → Settings → Build → Variables)

The pages are built ahead of time, so these are read at build time: redeploy after
changing one.

| Name | Needed | What it does |
|---|---|---|
| `NEXT_PUBLIC_POLAR_CHECKOUT_URL` | when you start selling | The Polar checkout link. Empty = Buy buttons become "Tell me when it's on sale" and open the contact form. |
| `NEXT_PUBLIC_CUT_PRICE_GBP` | optional | The UK price label (default `£30`). See the table below. |

You can also set the checkout link in `lib/config.ts` (`POLAR_CHECKOUT_URL`).
Redeploy after changing either.

## Company details for the legal pages

Fill `COMPANY` in `lib/config.ts` (company number, registered address, contact
email). Each line appears on the Terms, Privacy, Refunds and EULA pages only
once it is set.

## Keeping the template list and changelog current

- `data/cut-templates.json`: exported from HermiteCut's
  `build/HermiteCut-manifest.json` (`python tools/fusegen/build_pack.py`).
- `data/cut-sounds.json` and `public/cut/sfx/`: samples from HermiteCut's
  `build/sfx` (`python tools/sfxgen/sfxgen.py`).
- `data/hermitecut-changelog.md`: a copy of HermiteCut's `CHANGELOG.md`. Copy it
  across after each release: it also feeds the app's update check.

Check locally with `npm ci && npm run preview`, then
`curl -H "Host: cut.hermitelabs.com" localhost:8787/` to test the host routing.


## Prices and checkout (studio design, Nov 2026)

| Variable | Default | What it does |
|---|---|---|
| `NEXT_PUBLIC_POLAR_CHECKOUT_URL` | empty | The Polar checkout link. While empty, prices show and Buy buttons become "Tell me when it's on sale". Once set, Buy buttons, the price card, "one-time licence" copy and the Polar footer note all switch on. |
| `NEXT_PUBLIC_POLAR_PORTAL_URL` | empty | The Polar customer portal, where buyers find their licence key and downloads ("Already bought?" links). |
| `NEXT_PUBLIC_POLAR_CHECKOUT_URL_USD` | empty | Optional separate link for US buyers; the main link is used if empty. |
| `NEXT_PUBLIC_CUT_PRICE_GBP` | `£30` | Price for the UK and elsewhere. |
| `NEXT_PUBLIC_CUT_PRICE_USD` | `$50` | Price for the US. Visitors can switch region; it is guessed from their time zone. |

Redeploy after changing them. `hermitelabs.com/cut` and `hermitelabs.com/flow` 301 to
`cut.hermitelabs.com` and `flow.hermitelabs.com` (worker.ts).
