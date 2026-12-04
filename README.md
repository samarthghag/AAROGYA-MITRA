# Aarogya Mitra

Aarogya Mitra is a bilingual wellness journal for tracking goals, energy, sleep, and product experiences. The main dashboard shows your seven-day progress alongside recent journal entries and the products you are tracking.

## Run locally

Use Node.js 20.19 or newer.

```sh
npm ci
npm run dev
```

Open [the dashboard](http://localhost:3000/wellness). Copy `.env.example` to the private `.env.local` file and set `MONGODB_URI` for persistent Atlas storage. `MONGODB_DB` defaults to `aarogya_mitra`. Without Atlas, a local installation can write to a private `data.json` file. Vercel deployments require Atlas for writable storage.

## Dashboard and data

- The dashboard includes an editable weekly check-in target, a seven-day energy chart, product status and observations, and the five most recent journal entries.
- On the first visit, the app adds a fictional starter goal, dated check-ins, and product records to the same dashboard. It labels these records as starter data and preserves existing goals, check-ins, and products. The starter records can be edited or removed.
- In Atlas mode, guest goals, journal entries, product records, and feedback are saved in the `wellness` collection. The three generated product images are stored in the shared `product_art` collection and served through the product image endpoint. The bundled WebP files provide the initial artwork.
- Guest access is tied to the browser. Use **Privacy** to download or delete the saved records. Clearing the journal prevents automatic starter records from reappearing in that browser session.
- The generated images depict fictional, unbranded products. They illustrate the shampoo, moisturiser, and beard-conditioner starter records.

## AI and deployment

Set `OPENROUTER_API_KEY` and `OPENROUTER_MODEL` in private server settings. With `nvidia/nemotron-3.5-super-vl:free`, the dashboard can request a general writing question using a fixed prompt. It sends no journal or product data. Personal summaries require a model eligible for the app’s private routing.

See [Vercel setup and storage](VERCEL-SETUP.md) for deployment settings. Use `npm test` and `npm run build` to verify the app. Keep credentials, local data files, and identifiable customer research outside Git.

