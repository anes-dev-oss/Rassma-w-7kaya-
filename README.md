# Taleb Mohammad Saddek — React version

A React + Vite conversion of the supplied single-file website. The Arabic/English content, artwork, portrait, responsive layout, gallery filters, selected-painting story panel, language switch, theme-aware colors, WhatsApp links, and TikTok link are retained.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite.

## Build for hosting

Run `npm run build`. Upload the generated `dist/` folder to a static host such as Netlify, Vercel, or Cloudflare Pages.

## Before publishing

- Replace `https://wa.me/213000000000` in `src/App.jsx` with the artist's real WhatsApp number in international format (digits only after `wa.me/`).
- Replace the generic TikTok destination in `TIKTOK_URL` with the artist's profile URL.
- The source website itself labels names, sizes, and prices as examples; verify these details before making the site public.
- The original placeholder biography and painting-story text are preserved as supplied.

All embedded images were extracted from the original HTML without recompression.
