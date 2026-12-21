# Car Bhaiya — India Car Website

**Live website: [carbhaiya.in](https://carbhaiya.in)** — India car news, prices, electric car guides and practical buying advice. Ask Bhaiya before you buy a car.

Free tools for car buyers in India:
- [Car Loan EMI Calculator](https://carbhaiya.in/tools/emi-calculator/)
- [Petrol vs Electric Car Calculator](https://carbhaiya.in/tools/petrol-vs-ev-calculator/)
- [On-Road Price Calculator](https://carbhaiya.in/tools/on-road-price-calculator/)

Fast, serverless-style static website for Indian car buyers.

## Stack
- **Astro** — static HTML, no database, no PHP server
- **Decap CMS** — WordPress-like admin panel at `/admin/`
- **GitHub** — free code + content storage and version history
- **Cloudflare Pages** — free hosting on a global CDN

## Local run
```bash
npm install
npm run dev
```

## Launch checklist
1. Choose the final brand name and buy the domain (the only expected cost).
2. Create a free GitHub account and a repository named `carbhaiya`.
3. Push this project to GitHub.
4. Create a free Cloudflare account → Workers & Pages → Create → Pages → connect the GitHub repo.
5. Build command: `npm run build` · Output directory: `dist`
6. Connect the custom domain in Cloudflare Pages.
7. Replace the site URL in `astro.config.mjs`, `public/robots.txt`, and `public/admin/config.yml`.
8. Replace `YOUR_GITHUB_USERNAME/carbhaiya` in `public/admin/config.yml`.
9. Set up GitHub OAuth for Decap CMS login (one-time), then use `yourdomain.com/admin/`.
10. Replace `hello@example.com` on the contact page.
11. Add the site to Google Search Console, submit `/sitemap-index.xml`, and check indexing.
12. Add Google Analytics and AdSense only after the site has useful original content.

## Editorial rules
- Never invent a launch date, price, mileage, or range. Mark expected figures as expected.
- Do not copy text or photos from other websites. Use official/licensed images or original graphics.
- Do not present an AI image as a real car photo.
- Update old posts when prices or launch information changes.
- One useful post a day is better than several thin rewrites.
