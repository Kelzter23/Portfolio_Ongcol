# Personal Portfolio

A fast, responsive portfolio built with Vite and plain JavaScript (no UI framework). A Vercel serverless function sends contact form messages by email through Resend.

## 1. Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

The contact form calls `/api/contact`, which Vite does not run. To test the form locally, use the Vercel CLI instead:

```bash
npm i -g vercel
cp .env.example .env.local   # then fill in the values
vercel dev
```

## 2. Add your content

1. Edit `src/data.js`. Replace every `[bracketed]` placeholder. Remove items you don't need.
2. Replace `public/profile-placeholder.svg` with your photo (update `photo` in `data.js`; use a ~960×1120 JPG/WebP).
3. Add project screenshots to `public/` and point each project's `image` to them. Set `github` and `demo` URLs, or leave `''` to hide the link.
4. Update the `<title>`, description, and Open Graph tags in `index.html`.
5. Change colors and fonts in the `:root` block of `src/styles.css`.

## 3. Set up the contact form

1. Create a free account at [resend.com](https://resend.com) and create an API key.
2. Set these variables (never commit them):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key |
| `CONTACT_TO_EMAIL` | Where messages are delivered |
| `CONTACT_FROM_EMAIL` | Optional sender. Defaults to Resend's test sender; verify your own domain for production |

Until Resend is configured, the form shows a clear "not configured" error instead of failing silently.

## 4. Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## 5. Deploy on Vercel

1. In Vercel, choose **Add New > Project** and import the GitHub repository.
2. Vercel detects Vite automatically (`npm run build`, output `dist`).
3. Under **Environment Variables**, add the three variables above.
4. Click **Deploy**. Every push to `main` redeploys automatically.

## Project structure

```
api/contact.js   Serverless contact endpoint
public/          Favicon and images served as-is
src/data.js      All site content
src/main.js      Rendering, navigation, form validation
src/styles.css   Design tokens and styles
index.html       Page shell and SEO metadata
```

## Pre-launch checklist

- [ ] No `[bracketed]` placeholders left (search the project for `[`)
- [ ] Email, GitHub, and LinkedIn links are yours
- [ ] Contact form tested after deploy
- [ ] `npm run build` succeeds
