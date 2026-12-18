<p align="center">
  <img src="./public/brand-mark.svg" width="62" height="62" alt="">
</p>

<h1 align="center">Watch Store · خانهٔ ساعت</h1>

<p align="center">
  A Persian, right-to-left watch store built with Next.js, TypeScript and PostgreSQL.<br>
  Explore 226 watches, compare three side by side and preview twelve on a sample wrist.
</p>

<p align="center">
  <a href="https://watch-store-nu-ten.vercel.app/"><strong>Visit the store</strong></a> &nbsp; · &nbsp;
  <a href="https://watch-store-nu-ten.vercel.app/collections/all">All watches</a> &nbsp; · &nbsp;
  <a href="https://watch-store-nu-ten.vercel.app/try-on">Wrist preview</a> &nbsp; · &nbsp;
  <a href="https://github.com/XLIYA/watch-store/releases/latest">Release notes</a> &nbsp; · &nbsp;
  <a href="./README.fa.md" lang="fa">راهنمای فارسی</a>
</p>

[![Dark storefront with a green-bezel watch, Persian typography and a gold theme switch](./docs/screenshots/storefront.jpg)](https://watch-store-nu-ten.vercel.app/)

## A quick tour

| [Preview a watch on the wrist](https://watch-store-nu-ten.vercel.app/try-on) | [Explore the Junghans Max Bill](https://watch-store-nu-ten.vercel.app/product/75) |
| :--- | :--- |
| [![Light theme with a sample wrist and twelve watch choices](./docs/screenshots/try-on.jpg)](https://watch-store-nu-ten.vercel.app/try-on) | [![Dark product page with a yellow dial and Persian product details](./docs/screenshots/product.jpg)](https://watch-store-nu-ten.vercel.app/product/75) |
| Switch models to see how the dial and strap look on the same wrist. The preview uses a fixed photo and needs no camera. | Zoom in on the dial, pick a color and add it to the cart. Change the theme and refresh to see what the browser remembers. |

1. **Find a shortlist.** Open the [watch finder](https://watch-store-nu-ten.vercel.app/finder) and narrow the six collections and 22 groups by price. Save favorites with the heart icon.
2. **Compare the details.** Select the scales icon on up to three cards, then [show only the differences](https://watch-store-nu-ten.vercel.app/compare).
3. **Try checkout locally.** Place a pin on the map, pick a delivery slot and follow a simulated payment through to the order result. The server checks availability, prices and slot capacity before accepting the order.

> [!NOTE]
> This is a portfolio demo. Prices in tomans and inventory are illustrative. Payments are simulated. Use fictional contact and delivery details when testing.

## How it works

| Area | Implementation |
| --- | --- |
| [Storefront](./src/app/%28store%29) | Next.js App Router and React 19 render the Persian interface. Tailwind CSS and shadcn/ui share the same light and dark palette. |
| [Catalog](./server/catalog.js) | A server render reads products, categories and groups together. Public catalog reads avoid the order write lock. |
| [Shopping and admin](./src/app/admin) | Redux Toolkit manages the cart. TanStack Query backs admin views for products, stock by color, fulfillment and dashboard charts. |
| [Orders](./server/orders.js) | Order lines retain the purchased name, color and price. The API checks stock and [delivery capacity](./server/delivery-capacity.js) and handles repeated submissions. |
| [Storage](./server/cloud-handler.js) | The local API uses Express and JSON Server. The Vercel deployment persists store data, sessions and uploads in PostgreSQL. |

## Run locally

Use Node.js 22 or later and npm. From a new checkout, install both sets of dependencies and copy the example files. The copy step works in PowerShell and Bash. It stops if a destination already exists.

```sh
git clone https://github.com/XLIYA/watch-store.git
cd watch-store
npm ci
npm ci --prefix server
node -e "const fs = require('node:fs')
fs.copyFileSync('.env.example', '.env.local', fs.constants.COPYFILE_EXCL)
fs.copyFileSync('server/.env.example', 'server/.env', fs.constants.COPYFILE_EXCL)"
```

Start the API with `npm run backend`. In a second terminal, run `npm run dev` and open [localhost:3000](http://localhost:3000). The API listens on port 3002. Local writes change `server/db.json` and `server/uploads`, so review your working tree after testing.

<details>
<summary><strong>Local admin, checks and production build</strong></summary>

For a private local admin, set `LOCAL_ADMIN_USERNAME`, `LOCAL_ADMIN_SALT` and `LOCAL_ADMIN_HASH` in `server/.env`. Use a random hex salt and the hex encoding of a 64-byte scrypt result with that salt string. Restart the backend and open [admin login](http://localhost:3000/admin/login). See [authentication](./server/auth.js) for the exact check.

Local sessions use new keys at startup unless you set two independent random values for `AUTH_JWT_SECRET` and `AUTH_REFRESH_SECRET`. Keep credentials out of Git.

```sh
npm run lint
npm run build
npx tsc --noEmit
npm run start
```

Keep the API running. Stop the development frontend before starting the production build on the same port.

</details>

<details>
<summary><strong>Vercel and PostgreSQL</strong></summary>

Connect the repository to Vercel and provide a PostgreSQL connection in `DATABASE_URL`. Set `NEXT_PUBLIC_API_BASE_URL` and `STORE_ORIGIN` to the HTTPS storefront origin without a trailing slash. Supply separate, private `AUTH_JWT_SECRET` and `AUTH_REFRESH_SECRET` values.

For the first deployment, set `CLOUD_ADMIN_USERNAME` and `CLOUD_ADMIN_PASSWORD`. The [build command](./vercel.json) runs the [initializer](./server/init-cloud.js) before Next.js. It hashes the password and seeds an empty store once. Remove the bootstrap password after initialization. Later builds preserve existing store data, so changes to the seed require a separate import.

A Vercel preview without `NEXT_PUBLIC_API_BASE_URL` uses the public sample catalog. Use an isolated database and separate credentials to test sign-in and order writes in a preview.

</details>

## Catalog and photography

The [seed catalog](./server/db.json) contains 226 products. The [source list](./server/catalog-sources.json) records product and image links for 208 models, including the 200 additions in v0.7.0. The [wrist configuration](./src/config/try-on.json) maps twelve images to product IDs and placement settings. Photos and trademarks belong to their respective owners. Check reuse rights before republishing assets.
