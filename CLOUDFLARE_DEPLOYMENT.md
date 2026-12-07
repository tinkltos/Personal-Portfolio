# Cloudflare Pages Deployment Guide

This guide walks through deploying the portfolio to Cloudflare Pages with GitHub integration.

## Prerequisites

- GitHub account
- Cloudflare account
- Repository pushed to GitHub

## Step 1: Push to GitHub

```bash
cd personal_portfolio
git init
git add .
git commit -m "Initial commit: Personal portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/personal_portfolio.git
git push -u origin main
```

## Step 2: Create Cloudflare Pages Project

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **Workers & Pages** → **Pages**
3. Click **Create a project** → **Connect to Git**
4. Select **GitHub** and authorize Cloudflare
5. Choose your repository (`personal_portfolio`)
6. Click **Begin setup**

## Step 3: Configure Build Settings

| Setting | Value |
|---------|-------|
| **Project name** | `taras-portfolio` (or your preferred name) |
| **Production branch** | `main` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** | (leave empty) |
| **Environment variables** | None required |

### Advanced Settings (Optional)

- **Node.js version**: 20 (or specify in `.nvmrc` / `package.json` engines field)
- **Package manager**: npm (default)

Click **Save and Deploy**.

## Step 4: Verify Deployment

1. Wait for the build to complete (usually 1-2 minutes)
2. Cloudflare will provide a `*.pages.dev` URL (e.g., `https://taras-portfolio.pages.dev`)
3. Visit the URL and verify:
   - Home page loads with Hero section
   - Navigation works (smooth scroll to sections)
   - Project modals open/close
   - CV downloads from `/cv.pdf`
   - Contact form submits
   - Mobile menu works
   - All images load

## Step 5: Custom Domain (Optional)

1. In Cloudflare Pages project → **Custom domains**
2. Click **Set up a custom domain**
3. Enter your domain (e.g., `taras.dev` or `portfolio.yourdomain.com`)
4. Follow DNS configuration instructions:
   - For root domain (`taras.dev`): Add CNAME record pointing to `taras-portfolio.pages.dev` (with Cloudflare proxy enabled)
   - For subdomain (`portfolio.yourdomain.com`): Add CNAME record
5. Wait for SSL certificate provisioning (usually < 5 minutes)

## Step 6: Enable SPA Routing in Cloudflare Pages Dashboard

Instead of using a `_redirects` file (which causes an infinite redirect loop on Cloudflare Pages due to HTML extension stripping), enable the built-in SPA routing:

1. In Cloudflare Pages project → **Settings** → **Build & deployments**
2. Scroll to **Single Page Application (SPA) routing**
3. Toggle **Enable** to ON
4. Save and redeploy

This automatically serves `index.html` for all routes that don't match static assets, without redirect loops.

> **Note:** Do NOT create a `public/_redirects` file with `/* /index.html 200` — this triggers Cloudflare error 100324 (infinite loop detected).

## Step 7: Security Headers (Optional)

Create `public/_headers` for security headers:

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
```

## Troubleshooting

### Build Fails

**Error: `tsc` fails**
- Check TypeScript errors locally: `npm run build`
- Ensure all types are correct

**Error: `vite build` fails**
- Check for missing imports or syntax errors
- Verify all assets in `public/` are referenced correctly

**Error: CV generation fails**
- Run locally: `npm run generate:cv`
- Check `scripts/generate-cv.mjs` for pdf-lib API issues

### 404 on Refresh

- Ensure **Single Page Application (SPA) routing** is enabled in Pages project settings (Settings → Build & deployments)
- Do NOT add a `_redirects` file — it causes infinite loop error 100324
- Cloudflare Pages serves index.html automatically for SPAs when the setting is enabled

### CV Not Downloading

- Verify `public/cv.pdf` exists after build
- Check `dist/cv.pdf` in build output
- Ensure `cv.pdf` is in `public/` (copied to `dist/` by Vite)

### Custom Domain Not Working

- Verify DNS records in Cloudflare DNS settings
- Ensure Cloudflare proxy (orange cloud) is enabled
- Wait for SSL certificate (check **SSL/TLS** → **Edge Certificates**)
- Clear browser cache

## Environment Variables

No environment variables required for this static site.

If you add a backend API later, add variables in **Pages project** → **Settings** → **Environment variables**.

## CI/CD

Cloudflare Pages automatically builds and deploys on every push to `main`. For preview deployments on PRs:

1. **Settings** → **Build & deployments** → **Preview deployments**
2. Enable **Deploy preview on pull requests**

## Monitoring

- **Analytics**: Enable in **Pages project** → **Analytics**
- **Logs**: View build logs in **Deployments** tab
- **Speed**: Check Core Web Vitals in Cloudflare Web Analytics

## Rollback

1. Go to **Deployments** tab
2. Click **...** on a previous successful deployment
3. Select **Promote to production**

## Cost

Cloudflare Pages free tier includes:
- Unlimited projects
- Unlimited bandwidth
- 500 builds/month
- Custom domains
- SSL certificates

Perfect for personal portfolios.

## Support

- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Cloudflare Community](https://community.cloudflare.com/)
- [Discord](https://discord.cloudflare.com/)