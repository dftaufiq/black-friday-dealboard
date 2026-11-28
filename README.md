# StealBoard

StealBoard is a static Black Friday deal finder. It lists 98 real
deals across 6 stores (Amazon, Best Buy, Walmart, Target, Costco and
Samsung), every one read from a named deals source on 28 Nov 2026
with its sale price, usual price, discount, verdict and check time
shown on its card.

Shoppers can search by text, filter by category, store and minimum
discount, sort by dollars saved, percent off or lowest price, and
open a product page that compares the same product across every
store that sells it.

## Run it

```
node serve.ts
```

then open http://localhost:8080. The site is plain files under
`app/` — no build step and no network loads; store links are the
only way out.

## Hand in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored library in `vendor/`.
