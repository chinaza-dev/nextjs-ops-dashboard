# Ops Dashboard (Next.js)

An operations dashboard for on-call engineers: a KPI row (active incidents, active SEV1s, resolved count, mean time to resolve) and a searchable, filterable incident table.

Built with the Next.js App Router, React and Tailwind CSS, with the data logic kept in plain TypeScript so it can be unit-tested without a browser.

## Features

- Server-rendered KPI cards; SEV1 card turns red when there is customer impact
- Client-side search (ID, title, service) plus severity and status filters
- Incidents sorted by severity, then most recent
- Accessibility: labelled form controls, table caption and column scopes, `aria-live` result count, visible focus rings, colour never the only signal
- Pure, tested functions in `lib/incidents.ts` (Vitest)

## Tech stack

Next.js 14 · React 18 · TypeScript · Tailwind CSS · Vitest · GitHub Actions

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # unit tests
npm run build    # production build + type check
```

## Project layout

| Path | Purpose |
|---|---|
| `app/page.tsx` | Dashboard page (server component) |
| `components/IncidentTable.tsx` | Filterable table (client component) |
| `components/KpiCard.tsx` | Metric card |
| `lib/incidents.ts` | Types, sample data, filtering and KPI calculations |
| `lib/incidents.test.ts` | Unit tests |

## Next steps

Swap `sampleIncidents` for a fetch from an incident API (e.g. a NestJS or Spring Boot service) and add polling or server-sent events for live updates.
