# Risk Label Explainer

Static Next.js site that turns L2BEAT risk labels into readable summaries.
It pulls data from the public L2BEAT scaling summary endpoint and renders:

- A project list with quick risk chips
- A project detail page with full risk descriptions
- A label index and label detail pages

## Data source

- https://l2beat.com/api/scaling/summary?tab=rollups

## Run locally

```bash
npm install
npm run dev
```

## Notes

- Pages are statically generated with hourly revalidation.
- Risk labels and descriptions are sourced from L2BEAT.
