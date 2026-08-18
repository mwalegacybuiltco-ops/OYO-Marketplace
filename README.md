# OYO PWA Marketplace

Standalone source code for the OYO PWA marketplace. This repository is not tied to ChatGPT hosting.

## Included

- Installable PWA manifest and offline service worker
- Gold, purple, black, and white responsive storefront
- Free and paid PWA listings
- Admin form for app links, descriptions, prices, sign-in instructions, and installation instructions
- Publish, hide, edit, and delete controls
- PayPal purchase-link field support in the marketplace interface

## Run locally

Requirements: Node.js 22 or newer and pnpm.

```bash
pnpm install
pnpm run dev
```

Create a production build:

```bash
pnpm run build
```

## Upload to GitHub

1. Create an empty GitHub repository.
2. Upload all files from this folder, or use Git from a local checkout.
3. Connect the repository to Cloudflare Workers or another Node/edge-compatible hosting provider.
4. Run `pnpm run build` as the build command.

## Important production notes

The current Admin catalog is stored in browser storage. For a multi-user production marketplace, replace browser storage with a database and protect Admin with authentication.

Secure paid-download unlocking also requires a server-side PayPal Orders integration. A public PayPal link alone cannot safely prove payment or protect a private download URL. Keep PayPal secrets in hosting environment variables, never in this repository.
