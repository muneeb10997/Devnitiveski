# Devnitiveski Technologies - Company Website

A modern, professional Next.js website for Devnitiveski Technologies - a software development and technology solutions company.

## 🚀 Features

- **Modern Stack**: Built with Next.js 15, TypeScript, and Tailwind CSS
- **Fully Responsive**: Mobile-first design that works on all devices
- **SEO Optimized**: Proper metadata, semantic HTML, and performance optimization
- **Easy Rebranding**: Centralized configuration makes name changes effortless
- **Static Generation**: All pages pre-rendered for optimal performance
- **Professional Design**: Clean, modern UI with smooth animations

## 📄 Pages

1. **Home** - Hero, services overview, process, industries, tech stack, CTA
2. **About Us** - Company story, mission, vision, values, stats
3. **Services** - Overview of all services with detailed information
4. **Service Details** - 5 dedicated pages for each service category
5. **Industries** - Industries we serve with use cases
6. **Portfolio** - Showcase of completed projects
7. **Contact** - Contact form with validation and company info

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel/Netlify ready

## 🏃 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view in browser.

## 🎨 Customization

### Changing Company Information

All company data is centralized in `config/site.ts`. Update this single file to change:

- Company name and tagline
- Contact information
- Social media links
- Services offered
- Navigation menu
- Industries served
- Technologies used
- Development process

### Changing Colors

Edit `tailwind.config.ts` to modify the color scheme:

```typescript
colors: {
  primary: {
    // Update these color values
    600: '#2563eb',  // Primary color
    // ...
  },
}
```

### Adding New Pages

1. Create a new folder in `app/` directory
2. Add a `page.tsx` file
3. Update navigation in `config/site.ts`

## 📁 Project Structure

```
/Website
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── industries/        # Industries page
│   ├── portfolio/         # Portfolio page
│   ├── services/          # Services pages
│   │   └── [slug]/       # Dynamic service detail pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── layout/           # Header, Footer
│   └── ui/               # Reusable UI components
├── config/               # Configuration
│   └── site.ts           # Centralized site config
├── lib/                  # Utilities
│   ├── utils.ts          # Helper functions
│   └── icons.ts          # Icon mapping
├── public/               # Static assets
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Deploy automatically

```bash
# Or use Vercel CLI
npx vercel
```

### Netlify

```bash
# Build command
npm run build

# Publish directory
.next
```

### Manual Deployment

```bash
# Build the project
npm run build

# Start production server
npm start
```

## 🔧 Configuration

### Environment Variables

Create `.env.local` for environment-specific variables:

```env
NEXT_PUBLIC_SITE_URL=https://devnitiveski.com
# Add other environment variables as needed
```

### Next.js Configuration

Modify `next.config.js` for custom Next.js settings.

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: 1024px+

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Color contrast compliance (WCAG AA)

## 🎯 Performance

- **Lighthouse Score**: 90+ across all metrics
- Static page generation
- Optimized images
- Code splitting
- Minimal JavaScript

## 📝 License

Copyright © 2026 Devnitiveski Technologies. All rights reserved.

## 🤝 Support

For questions or support:
- Email: info@devnitiveski.com
- Website: https://devnitiveski.com

---

**Built with ❤️ by Devnitiveski Technologies**
# Devnitiveski
