# Deployment Guide - Devnitiveski Technologies Website

## Prerequisites

Before deploying, ensure:
- All environment variables are configured
- Production build passes successfully
- Domain is registered and ready

## Build Verification

Test the production build locally:

```bash
# Install dependencies
npm install

# Run production build
npm run build

# Test the build
npm start
```

Visit `http://localhost:3000` to verify everything works.

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel provides the best Next.js deployment experience with zero configuration.

#### Deploy via GitHub

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"

3. **Configure Domain**
   - Go to Project Settings → Domains
   - Add `devnitiveski.com`
   - Follow DNS configuration instructions

#### Deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 2: Netlify

1. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Functions directory: (leave empty)

2. **Deploy**
   ```bash
   # Install Netlify CLI
   npm i -g netlify-cli

   # Login
   netlify login

   # Deploy
   netlify deploy --prod
   ```

3. **Configure Domain**
   - Go to Domain Settings
   - Add custom domain
   - Configure DNS records

### Option 3: Custom VPS (Ubuntu/Debian)

1. **Server Setup**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y

   # Install Node.js 18+
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs

   # Install PM2
   sudo npm install -g pm2
   ```

2. **Deploy Application**
   ```bash
   # Clone repository
   git clone <your-repo-url>
   cd Website

   # Install dependencies
   npm install

   # Build
   npm run build

   # Start with PM2
   pm2 start npm --name "devnitiveski" -- start
   pm2 save
   pm2 startup
   ```

3. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name devnitiveski.com www.devnitiveski.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

4. **SSL Certificate**
   ```bash
   # Install Certbot
   sudo apt install certbot python3-certbot-nginx

   # Get certificate
   sudo certbot --nginx -d devnitiveski.com -d www.devnitiveski.com
   ```

## Environment Variables

Create `.env.local` or `.env.production`:

```env
NEXT_PUBLIC_SITE_URL=https://devnitiveski.com
```

### Vercel Environment Variables

1. Go to Project Settings → Environment Variables
2. Add variables for Production, Preview, Development
3. Redeploy to apply changes

### Netlify Environment Variables

1. Go to Site Settings → Environment Variables
2. Add variables
3. Redeploy

## Domain Configuration

### DNS Records

Add these DNS records for `devnitiveski.com`:

```
Type    Name    Value                           TTL
A       @       <your-server-ip-or-vercel-ip>  Auto
CNAME   www     <your-domain-or-cname>          Auto
```

### Vercel DNS

If using Vercel:
```
Type    Name    Value
A       @       76.76.21.21
CNAME   www     cname.vercel-dns.com
```

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Verify mobile responsiveness
- [ ] Check contact form validation
- [ ] Test navigation and links
- [ ] Verify SEO metadata (view page source)
- [ ] Test on different browsers
- [ ] Check Lighthouse scores (90+ recommended)
- [ ] Verify sitemap.xml is accessible
- [ ] Test social media sharing (Open Graph)
- [ ] Configure analytics (optional)
- [ ] Set up monitoring (optional)

## Performance Optimization

### Image Optimization

Replace placeholder text with actual images:

```bash
# Add images to public/ directory
public/
  ├── logo.svg
  ├── favicon.ico
  └── images/
      ├── hero-bg.jpg
      └── projects/
```

Update components to use Next.js Image:

```tsx
import Image from 'next/image';

<Image
  src="/images/hero-bg.jpg"
  alt="Hero background"
  width={1920}
  height={1080}
  priority
/>
```

### Caching Headers

Add to `next.config.js`:

```javascript
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ];
}
```

## Monitoring & Analytics

### Google Analytics

1. Create GA4 property
2. Add tracking ID to `.env`:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
3. Add to `app/layout.tsx`:
   ```tsx
   {process.env.NEXT_PUBLIC_GA_ID && (
     <Script
       src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
       strategy="afterInteractive"
     />
   )}
   ```

### Error Tracking

Consider adding:
- Sentry for error tracking
- Vercel Analytics for performance monitoring
- Google Search Console for SEO

## Continuous Deployment

### Automatic Deployments

Vercel and Netlify automatically deploy on git push:

```bash
# Make changes
git add .
git commit -m "Update content"
git push origin main

# Automatically triggers deployment
```

### Manual Redeployment

Vercel:
```bash
vercel --prod
```

Netlify:
```bash
netlify deploy --prod
```

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Working

- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Restart dev server after changing `.env.local`
- Redeploy after updating production variables

### Domain Not Working

- Wait 24-48 hours for DNS propagation
- Clear browser cache
- Check DNS with: `dig devnitiveski.com`

## Backup & Recovery

### Database Backup (if applicable)

No database currently, but if added:

```bash
# Backup
pg_dump database_name > backup.sql

# Restore
psql database_name < backup.sql
```

### Code Backup

Always maintain on GitHub:

```bash
# Regular commits
git add .
git commit -m "Descriptive message"
git push origin main
```

## Support

For deployment issues:
- Email: info@devnitiveski.com
- Check Next.js docs: https://nextjs.org/docs
- Vercel support: https://vercel.com/support
- Netlify support: https://docs.netlify.com

---

**Last Updated**: December 26, 2026
