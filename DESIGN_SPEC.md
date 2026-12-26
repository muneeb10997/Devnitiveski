# Devnitiveski Technologies - Design Specification

## Brand Identity

### Company Name
**Devnitiveski Technologies**

### Tagline Options
1. **Primary:** "Building Intelligent Solutions. Empowering Businesses."
2. Alternative: "Intelligent Technology. Definitive Results."
3. Alternative: "Your Partner in Digital Transformation"

### Brand Personality
- **Professional** - International standards, enterprise-ready
- **Innovative** - Cutting-edge technology, forward-thinking
- **Trustworthy** - Reliable partner, proven expertise
- **Results-Driven** - Business impact, measurable outcomes
- **Approachable** - Clear communication, client-focused

## Color Palette

### Option 1: Tech Blue (Recommended)
```css
Primary Blue:     #2563EB  /* Modern, trustworthy */
Dark Blue:        #1E40AF  /* Headers, emphasis */
Light Blue:       #3B82F6  /* Hover states */
Accent Purple:    #7C3AED  /* AI/Innovation highlights */
Success Green:    #10B981  /* CTAs, success states */
Gray Scale:
  - Gray 50:      #F9FAFB
  - Gray 100:     #F3F4F6
  - Gray 200:     #E5E7EB
  - Gray 600:     #4B5563
  - Gray 700:     #374151
  - Gray 900:     #111827
```

### Option 2: Tech Gradient (Alternative)
```css
Primary:          #3B82F6  /* Bright blue */
Secondary:        #8B5CF6  /* Purple */
Gradient:         linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)
Accent Orange:    #F59E0B  /* Energy, innovation */
Dark:             #0F172A  /* Deep navy */
```

**Recommendation:** Option 1 for professional, international appeal

## Typography

### Font Stack
```css
Headings:  'Inter', system-ui, -apple-system, sans-serif
Body:      'Inter', system-ui, -apple-system, sans-serif
Code:      'Fira Code', 'Courier New', monospace
```

### Type Scale
```css
Display (H1):     font-size: 3.5rem (56px), font-weight: 800, line-height: 1.1
H2:               font-size: 2.5rem (40px), font-weight: 700, line-height: 1.2
H3:               font-size: 1.875rem (30px), font-weight: 600, line-height: 1.3
H4:               font-size: 1.5rem (24px), font-weight: 600, line-height: 1.4
H5:               font-size: 1.25rem (20px), font-weight: 600, line-height: 1.4
Body Large:       font-size: 1.125rem (18px), font-weight: 400, line-height: 1.6
Body:             font-size: 1rem (16px), font-weight: 400, line-height: 1.6
Body Small:       font-size: 0.875rem (14px), font-weight: 400, line-height: 1.5
Caption:          font-size: 0.75rem (12px), font-weight: 500, line-height: 1.4
```

### Responsive Typography
- Mobile: Reduce display size by 30%, body by 10%
- Tablet: Reduce display size by 15%
- Desktop: Full size

## Spacing System

### Base Unit: 4px (0.25rem)

```css
Space Scale (Tailwind):
  xs:    0.5rem  (8px)   - spacing-2
  sm:    0.75rem (12px)  - spacing-3
  md:    1rem    (16px)  - spacing-4
  lg:    1.5rem  (24px)  - spacing-6
  xl:    2rem    (32px)  - spacing-8
  2xl:   3rem    (48px)  - spacing-12
  3xl:   4rem    (64px)  - spacing-16
  4xl:   6rem    (96px)  - spacing-24

Section Padding:
  Mobile:  py-12 (3rem)
  Tablet:  py-16 (4rem)
  Desktop: py-20 or py-24 (5rem - 6rem)
```

## Component Specifications

### 1. Navigation Bar

**Desktop:**
- Fixed position, transparent with blur on scroll
- Height: 80px
- Logo: Left aligned, height 40px
- Menu: Center or right aligned
- CTA Button: Right side, prominent
- Hover: Smooth underline animation

**Mobile:**
- Height: 64px
- Hamburger menu: Right side
- Slide-in menu from right
- Overlay: Semi-transparent backdrop

**States:**
- Default: Transparent with subtle border
- Scrolled: White background with shadow, blur effect
- Mobile Open: Full overlay menu

### 2. Hero Section

**Layout:**
- Full viewport height (min-h-screen)
- Two columns: Text (60%) + Visual (40%)
- Mobile: Stack vertically, text first

**Content:**
- Headline (H1): Large, bold, attention-grabbing
- Subheadline: 2-3 lines explaining value proposition
- CTA Buttons: Primary + Secondary
- Background: Subtle gradient or geometric pattern

**Visuals:**
- Animated illustration or 3D graphic
- Technology icons floating/animating
- Code snippets in background (subtle)

### 3. Service Cards

**Grid Layout:**
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column
- Gap: 2rem

**Card Design:**
- Background: White with border or subtle shadow
- Padding: 2rem
- Icon: Top, 48x48px, colored
- Title: H3, bold
- Description: 2-3 lines
- Link: "Learn more →" with arrow
- Hover: Lift effect (transform + shadow)

### 4. Process Steps

**Layout:**
- Horizontal timeline on desktop
- Vertical on mobile
- 4-6 steps

**Step Design:**
- Number badge: Large, circular, colored
- Title: H4, bold
- Description: 2-3 lines
- Connecting line: Dotted or solid
- Icon: Optional, 32x32px

### 5. Technology Stack

**Grid:**
- Logo cards, 6-8 columns on desktop
- 4 columns tablet, 3 mobile
- Equal height cards

**Card:**
- Logo: Grayscale on default, color on hover
- Size: 80x80px center aligned
- Padding: 1.5rem
- Border: Subtle
- Hover: Scale up, add shadow

### 6. Call-to-Action Sections

**Style 1: Banner**
- Full width
- Background: Gradient or colored
- Centered text
- Large button
- Padding: 4-6rem vertical

**Style 2: Card**
- Max width container
- White/colored card with shadow
- Icon or illustration
- Headline + description
- Button row

### 7. Footer

**Layout:**
- 4 columns on desktop
- 2 columns tablet
- 1 column mobile

**Sections:**
1. Company info + logo
2. Quick links
3. Services list
4. Contact info

**Bottom Bar:**
- Copyright
- Privacy links
- Social icons

**Style:**
- Dark background (Gray 900)
- Light text (Gray 300)
- Subtle borders
- Social icons: Hover color change

### 8. Contact Form

**Layout:**
- Two columns on desktop
- Single column mobile
- Max width: 600px

**Fields:**
- Input height: 48px
- Border radius: 8px
- Border: 2px solid Gray 300
- Focus: Primary color border
- Error: Red border + message
- Padding: 0.75rem

**Button:**
- Full width on mobile
- Primary color background
- Height: 48px
- Bold text
- Loading state: Spinner

### 9. Buttons

**Primary Button:**
```css
background: Primary Blue (#2563EB)
color: White
padding: 0.75rem 2rem
border-radius: 8px
font-weight: 600
transition: all 200ms
hover: background darker, transform scale(1.02)
```

**Secondary Button:**
```css
background: Transparent
color: Primary Blue
border: 2px solid Primary Blue
padding: 0.75rem 2rem
hover: background Primary Blue, color White
```

**Icon Button:**
```css
circle or square
size: 40px
icon: 20px
hover: background change
```

## Page-Specific Designs

### Home Page

**Section Order:**
1. Hero - Full height, compelling headline
2. Services Grid - 6 service cards
3. Why Choose Us - 4 value propositions
4. Process - 5 steps timeline
5. Industries - 8 industry cards
6. Portfolio - 3 featured projects
7. Technology Stack - Logo grid
8. CTA - Contact banner
9. Footer

### Services Overview Page

**Layout:**
1. Page hero - Title + description
2. Service grid - 5 main services
3. Additional capabilities
4. Process overview
5. CTA

**Service Card (Enhanced):**
- Larger than homepage
- Icon + number
- Title + long description
- Key features list
- "Learn more" button

### Service Detail Page

**Structure:**
1. Hero - Service name + tagline
2. Overview - What it is
3. Benefits - Why choose this
4. Features - What's included (grid)
5. Use cases - Real examples
6. Technologies - Tools we use
7. Process - How we deliver
8. CTA - Start a project

### Industries Page

**Layout:**
1. Hero
2. Industry grid - 8-12 industries
3. Each with icon, name, description
4. Use case examples
5. CTA

### Portfolio Page

**Layout:**
1. Hero
2. Filter tabs (All, AI, Web, Mobile, etc.)
3. Project grid
4. Each project: Image, title, tech stack, brief
5. Modal or detail page on click

### Contact Page

**Layout:**
1. Hero - Short
2. Two columns:
   - Left: Contact form
   - Right: Contact info, map, social
3. Office location
4. Additional contact methods

## Animation & Interaction

### Micro-interactions
- Button hover: Scale 1.02, shadow increase
- Card hover: Lift (translateY -4px), shadow
- Link hover: Color change, underline slide
- Icon hover: Slight rotation or bounce
- Form focus: Border color, subtle glow

### Page Transitions
- Fade in on scroll: Sections
- Slide in: Side content
- Scale in: Cards
- Stagger: Grid items (delay each)

### Loading States
- Skeleton screens for content
- Spinner for form submission
- Progress bar for multi-step

**Performance:**
- Use CSS transforms (not position)
- RequestAnimationFrame for JS animations
- Intersection Observer for scroll animations
- Debounce scroll events

## Responsive Breakpoints

```css
Mobile:      < 640px   (sm)
Tablet:      640-1024px (sm-lg)
Desktop:     1024-1280px (lg-xl)
Large:       > 1280px (xl+)

Container Max Widths:
  sm:  640px
  md:  768px
  lg:  1024px
  xl:  1280px
  2xl: 1536px
```

## Accessibility Guidelines

### Color Contrast
- Text on background: 4.5:1 minimum
- Large text: 3:1 minimum
- UI components: 3:1 minimum

### Interactive Elements
- Focus indicators: 2px outline, primary color
- Touch targets: Minimum 44x44px
- Keyboard navigation: Full support
- Skip to content link

### Semantic HTML
- Proper heading hierarchy
- Landmark regions (nav, main, footer)
- Lists for navigation
- Buttons for actions, links for navigation

### ARIA
- Labels for form inputs
- Live regions for form feedback
- Hidden text for icon-only buttons
- Role attributes where needed

## Image Guidelines

### Formats
- Logo: SVG
- Icons: SVG or icon font
- Illustrations: SVG preferred
- Photos: WebP with JPEG fallback
- Optimize all images

### Sizes
- Hero images: 1920x1080px
- Service cards: 400x300px
- Portfolio: 800x600px
- Thumbnails: 300x200px
- Team photos: 400x400px

### Optimization
- Lazy loading
- Responsive images (srcset)
- Next.js Image component
- Compression (80% quality)

## Dark Mode (Future)

**Color Adjustments:**
```css
Background: Gray 900
Text: Gray 100
Cards: Gray 800
Borders: Gray 700
Primary: Lighter blue (#60A5FA)
```

## Browser-Specific Considerations

### Safari
- Webkit prefixes for animations
- Touch action properties
- Backdrop blur support check

### Firefox
- Scrollbar styling
- Grid gap support

### Edge/Chrome
- Full modern features support

## Performance Checklist

- [ ] Image optimization
- [ ] Code splitting
- [ ] Lazy loading
- [ ] Minimize bundle size
- [ ] Critical CSS inline
- [ ] Font preloading
- [ ] Remove unused CSS
- [ ] Compress assets
- [ ] Enable caching
- [ ] CDN for static assets

## Quality Assurance

### Visual Testing
- Design matches specification
- Responsive across devices
- Cross-browser consistency
- Animation smoothness
- Loading states work

### Functional Testing
- Navigation works
- Forms validate correctly
- Links go to right pages
- Mobile menu functions
- Accessibility tools pass

### Performance Testing
- Lighthouse score 90+
- Fast load times
- Smooth scrolling
- No layout shift

---

**Version:** 1.0  
**Last Updated:** December 26, 2026  
**Status:** Ready for Development
