# Quick Start Guide - Devnitiveski Technologies

## 🚀 Get Running in 5 Minutes

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 3: Customize Company Information

Edit `config/site.ts`:

```typescript
export const siteConfig = {
  name: "Devnitiveski Technologies",  // Change this
  shortName: "Devnitiveski",          // Change this
  tagline: "Your tagline here",       // Change this
  
  contact: {
    email: "your@email.com",          // Update
    phone: "+92 XXX XXXXXXX",         // Update
    address: "Your address",          // Update
  },
  
  // Update social links
  social: {
    linkedin: "https://linkedin.com/company/yourcompany",
    github: "https://github.com/yourcompany",
    twitter: "https://twitter.com/yourcompany",
  },
};
```

### Step 4: Add Your Logo

1. Create logo file (SVG recommended)
2. Place in `public/` directory
3. Update `components/layout/Header.tsx`:

```tsx
<Link href="/" className="flex items-center space-x-2">
  <Image src="/logo.svg" alt="Logo" width={40} height={40} />
  <div className="text-2xl font-bold">
    {siteConfig.shortName}
  </div>
</Link>
```

### Step 5: Build for Production

```bash
npm run build
npm start
```

## 📝 Common Tasks

### Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    600: '#YOUR_COLOR',  // Main brand color
  },
}
```

### Add a New Service

Edit `config/site.ts` → `services` array:

```typescript
{
  id: "new-service",
  name: "New Service",
  tagline: "Your tagline",
  description: "Service description",
  icon: "code",  // See lib/icons.ts for options
  features: ["Feature 1", "Feature 2"],
  benefits: ["Benefit 1", "Benefit 2"]
}
```

### Add a New Page

1. Create folder: `app/newpage/`
2. Create file: `app/newpage/page.tsx`
3. Add to navigation in `config/site.ts`

## 🎨 Customization Tips

### Fonts

Using Inter by default. To change:

```typescript
// app/layout.tsx
import { Your_Font } from "next/font/google";

const yourFont = Your_Font({ subsets: ["latin"] });
```

### Images

Add images to `public/images/` directory:

```tsx
<Image 
  src="/images/your-image.jpg" 
  alt="Description"
  width={800}
  height={600}
/>
```

## 🐛 Troubleshooting

**Build errors?**
```bash
rm -rf .next node_modules
npm install
npm run build
```

**Port 3000 in use?**
```bash
npm run dev -- -p 3001
```

**TypeScript errors?**
```bash
npm run build
# Fix errors shown in output
```

## 📚 Learn More

- [Full README](README.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Next.js Documentation](https://nextjs.org/docs)

## ✅ Pre-Launch Checklist

- [ ] Update company info in `config/site.ts`
- [ ] Add your logo
- [ ] Update contact email and phone
- [ ] Test contact form
- [ ] Review all page content
- [ ] Add real portfolio projects
- [ ] Test on mobile devices
- [ ] Run production build
- [ ] Deploy to hosting

---

**Need help?** Contact info@devnitiveski.com
