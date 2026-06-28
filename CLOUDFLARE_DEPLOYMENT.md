# Cloudflare Pages Deployment Guide

## Build Settings

- Framework preset: `Next.js`
- Build command: `npm run build`
- Output directory: `.next`
- Environment: Node.js latest LTS

## Deploy From Git

1. Push the Averon Build website project to GitHub, GitLab, or Bitbucket.
2. In Cloudflare, go to **Workers & Pages**.
3. Choose **Create application**.
4. Select **Pages**.
5. Connect your Git provider and choose the Averon Build repository.
6. Set the framework preset to **Next.js**.
7. Confirm:
   - Build command: `npm run build`
   - Output directory: `.next`
   - Node.js version: latest LTS
8. Click **Save and Deploy**.

## Connect Your Custom Domain

1. Open the deployed Pages project in Cloudflare.
2. Go to **Custom domains**.
3. Click **Set up a custom domain**.
4. Enter your domain, for example `averonbuild.ca` or `www.averonbuild.ca`.
5. Follow Cloudflare's prompt to add or confirm the required DNS record.
6. Wait for Cloudflare to validate the domain and issue SSL.

## Check DNS

1. In Cloudflare, open **Websites** and select your domain.
2. Go to **DNS**.
3. Confirm your Pages custom domain record exists and is proxied through Cloudflare.
4. If using both root and `www`, confirm both hostnames are connected to the Pages project.
5. After DNS updates, test:
   - `https://yourdomain.com`
   - `https://www.yourdomain.com`
6. In the Pages project, check **Deployments** for build status and **Custom domains** for SSL status.

## Recommended After Launch

- Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.
- Confirm `https://yourdomain.com/robots.txt` is reachable.
- Check mobile layout, form behavior, phone links, and email links.
- Add real project photography as the portfolio grows.
