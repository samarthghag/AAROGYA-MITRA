# Aarogya Mitra web app

The Next.js app uses React, Tailwind CSS, and Lucide icons. The project also contains an earlier Node prototype. Its browser data stays with that prototype.

## Run locally

Use Node.js 20.19 or newer.

```sh
npm ci
npm run dev
```

Open [the local app](http://localhost:3000). The interactive landing page can be explored without saving data. The journal saves changes to `data.json` on the server as soon as a form is submitted. Run one process per data file. The app creates the file on the first successful save. Treat it as private and keep it outside public file directories and Git. To open the existing prototype at the same time, use a separate port.

## Deploy on Vercel

Import this repository as a Next.js project. Set these environment variables for the appropriate Preview or Production environment.

| Variable | Use |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection string for a database user with read/write access to this app’s database. Required for saving on Vercel. |
| `MONGODB_DB` | Database name. Defaults to `aarogya_mitra`. Use separate databases for preview and production. |
| `OPENROUTER_API_KEY` | Server-side OpenRouter key. Leave empty until ready to enable AI. |
| `OPENROUTER_MODEL` | OpenRouter model slug. Private reflections require an eligible zero-retention route. The NVIDIA Nemotron 3.5 Super VL free route provides only general writing prompts. |

Vercel's filesystem cannot persist a local JSON file between requests. When MongoDB is missing on Vercel, the landing page works and the journal displays a storage status. With MongoDB configured, the server uses Atlas directly. Back up or remove local records before switching storage. The two stores do not synchronize.

Use `.env.example` as a reference when entering secrets in Vercel or writing a private `.env.local` file. Set `COOKIE_SECURE=true` when self-hosting behind HTTPS outside Vercel. Configure Atlas network access for your deployment and set a budget on the OpenRouter key.

## Data and AI

A guest session uses an HTTP-only browser cookie. There is no account, cross-device access, or automatic migration from the earlier prototype. Export or delete session records from the Privacy screen before clearing the browser cookie. For a tester rollout, use a protected preview until account access and a data retention policy are in place.

Check-ins cover date, energy, optional sleep hours, and optional observations. Product records cover category, start date, observations, and perceived duration. The optional feedback form asks for explicit permission. It accepts no dedicated contact fields. Review feedback within the private storage, where it is stored as part of guest records. Keep data files, environment files, and identifiable research out of public Git.

The main dashboard shows a rolling seven-day goal target, energy trends, recent journal entries, and product status with images. On the first visit, the app saves labeled fictional starter records in the guest's journal without replacing existing entries. When Atlas is configured, the journal and product artwork are stored in the `wellness` and `product_art` collections. The NVIDIA Nemotron 3.5 Super VL free model receives only a fixed request for a general writing question. Its requests contain no journal data.

With a model that supports private routing, a visitor can opt in to send up to seven ordered energy scores plus an average of available sleep hours from their own check-ins. The request excludes starter entries, names, goals, calendar dates, product details, and notes. The app uses OpenRouter routing flags for zero data retention and no data collection. AI requests are limited to two per guest and thirty total each UTC day. The AI panel label is “Powered by”.

## Build checks

Run `npm run build` for the production build and `npm test` for storage and data-handling checks.

