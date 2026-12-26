# Quick Reference Card - Devnitiveski Technologies Website

## 🚀 Essential Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development (http://localhost:3000)
npm run build        # Build for production
npm start            # Start production server
vercel --prod        # Deploy to Vercel
```

## 📝 Key Files

| File | Purpose |
|------|---------|
| `config/site.ts` | **⚠️ EDIT THIS FIRST** - All company data |
| `QUICKSTART.md` | **START HERE** - 5-minute setup |
| `README.md` | Complete documentation |
| `DEPLOYMENT.md` | Deploy to Vercel/Netlify/VPS |
| `HANDOFF.md` | Complete handoff guide |

## 🎨 Customization Quick Links

### Change Company Name
→ `config/site.ts` line 2-4

### Change Colors
→ `tailwind.config.ts` line 10-15

### Add Logo
→ `public/logo.svg` + edit `components/layout/Header.tsx`

### Update Contact Info
→ `config/site.ts` line 8-12

### Add New Page
→ Create `app/newpage/page.tsx` + update navigation in `config/site.ts`

## 📊 Pages Built

✅ Home (/)  
✅ About (/about)  
✅ Services (/services)  
✅ Service Details (/services/[slug])  
✅ Industries (/industries)  
✅ Portfolio (/portfolio)  
✅ Contact (/contact)  

## 🌐 Deployment Steps

1. Push to GitHub
2. Import on Vercel
3. Click Deploy
4. Add domain
5. Done! ✅

## 📞 Support

**Documentation**: Check `QUICKSTART.md` and `README.md`  
**Deployment Help**: See `DEPLOYMENT.md`  
**Contact**: info@devnitiveski.com

## ✅ Pre-Launch Checklist

- [ ] Update `config/site.ts`
- [ ] Add logo
- [ ] Test locally: `npm run dev`
- [ ] Build: `npm run build`
- [ ] Deploy to Vercel
- [ ] Add domain
- [ ] Go live! 🎉

---

**Domain**: devnitiveski.com (register at Namecheap/GoDaddy)  
**Hosting**: Vercel (FREE)  
**Cost**: ~$10-15/year (domain only)  

**Status**: ✅ READY FOR PRODUCTION
