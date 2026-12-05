# AILSA — Curated Womenswear

Standalone static storefront preview. No clinical code, routes, database bindings or provider credentials are present in this deployable tree. Do not merge this branch into main without a migration plan.

## Local preview
Run python3 -m http.server 8080 --directory public and open localhost:8080.

## Features
Responsive storefront, eight clearly labelled sample items, category filters, search, price sorting, size selection and persistent local bag with quantity/removal/subtotal. Illustrations are original placeholders; no orders, customer data or payment are accepted.

## Deploy
Create a separate Cloudflare Worker named ailsa-storefront and deploy this branch using npx wrangler deploy after authentication. Do not reuse the clinical Worker. No custom domain or clinical bindings are configured. Before connecting ailsa.co.nz, securely relocate or retire the clinical application and verify its access controls; only then switch the custom domain and shop Access policy. No DNS or Cloudflare settings are changed by this commit.

## Launch gates
Confirmed SKUs, stock, supplier images and measurements; separate commerce DB; protected admin; server-validated cart and inventory; hosted checkout and authenticated idempotent payment webhooks; fulfilment, shipping and returns policies; production testing. Remove noindex only after readiness review.
