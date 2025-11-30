# Design Guidelines: Hassan Nagy - Full Stack Developer Portfolio

## Design Approach
**Reference-Based Approach**: Modern developer portfolio aesthetic inspired by:
- Linear (clean typography, subtle animations)
- Vercel (dark theme sophistication, gradient accents)
- GitHub (developer-friendly, content-focused)

## Visual Identity

### Color Palette
- **Base**: Dark professional theme as primary (charcoal/near-black backgrounds)
- **Accents**: Dual gradient system using teal and purple for visual interest
- **Light Mode**: Optional toggle with high-contrast professional palette
- **Developer Aesthetic**: Terminal-inspired dark backgrounds with modern gradient highlights

### Typography
- **Headlines**: Large, bold sans-serif for "Hassan Nagy — Full Stack Developer"
- **Body**: Clean, highly readable sans-serif (16-18px base)
- **Code Elements**: Monospace font for technical details
- **Hierarchy**: Clear distinction between section headers (2xl-4xl), subheads (xl-2xl), and body text

### Layout System
**Spacing**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-16 to py-24
- Card spacing: p-6 to p-8
- Grid gaps: gap-6 to gap-8

## Core Sections

### 1. Hero Section
- Full viewport height with centered content
- Large headline with animated role text cycling: "MEARN · Next.js · NestJS · API · Performance"
- Two prominent CTAs: "Hire Me" (primary) and "Download CV" (secondary)
- Social icons for GitHub and LinkedIn
- **Background**: Code-pattern visual or developer illustration (abstract, not photograph)
- Subtle entrance animation on load

### 2. About Section
- Two-column desktop layout (biography left, quick facts right)
- Quick facts grid: Location, Availability, Military Status
- Soft skill badges displayed as rounded pills: Teamwork, Client Handling, Time Management
- Professional photo or avatar placeholder
- Collapse to single column on mobile

### 3. Skills Section
- Grouped card layout with 8 categories:
  - Core Concepts, Backend & Frameworks, Frontend, Languages, Databases, Tools, Additional, Interpersonal
- Each group: icon + skill name in organized grid (3-4 columns desktop, 2 mobile)
- Collapsible groups on mobile for space efficiency
- Icons from established library (Heroicons or Font Awesome)

### 4. Projects/Case Studies
- Grid layout: 2 columns desktop, 1 column mobile
- **Project Cards**: 
  - Rounded cards with soft shadow/glass effect
  - Thumbnail placeholder area
  - Title, tech stack tags, brief description
  - Hover effect: subtle lift with increased shadow
  - Filter buttons: Backend / Frontend / Landing / Ongoing
- **Individual Case Study Pages**:
  - Hero section with project title and overview
  - Tech stack displayed as icon badges
  - Key highlights (2-4 bullet points with icons)
  - **Analytics Dashboard Block**: Chart visualization showing CPC, CPM, ROAS, CTR metrics using bar/line charts
  - Screenshot gallery (3-4 placeholder images in grid)
  - CTA buttons: "Live Demo" and "View Source"

### 5. Services Section
- Grid of service cards (2x3 or 3x2 layout)
- Each card: large icon, service title, one-line benefit statement
- Services: Full-Stack Development, API & Integration, Landing Pages, Automation (n8n), AI Integrations
- Consistent card styling with rest of site

### 6. Contact Section
- Two-column layout: contact form left, contact details right
- Form fields: Name, Email, Message (large textarea)
- Alternative contact methods: Email link, Phone, WhatsApp
- Static location indicator for Cairo, Egypt
- Form submit button prominent with gradient accent

### 7. Header/Navigation
- Sticky header with logo/name and navigation links
- Dark/light theme toggle icon
- Language switcher (EN/AR) with flag icons
- Mobile: hamburger menu with slide-in drawer
- Smooth scroll to sections

### 8. Footer
- Multi-column layout: About snippet, Quick Links, Social Links
- Copyright and additional contact info
- Minimal, professional styling

## Component Specifications

### Cards
- Rounded corners (radius: 12-16px)
- Soft shadow or subtle glass/frosted effect
- Padding: 24-32px
- Hover: slight elevation increase

### Buttons
- Primary: Gradient background (teal-to-purple), white text, rounded-lg
- Secondary: Outlined with accent color, transparent background
- Hover: Scale 1.05 + enhanced shadow
- Icons positioned left or right of text where appropriate

### Charts (Analytics)
- Bar or line charts for campaign metrics
- Color-coded data series matching accent palette
- Clean grid lines, readable axis labels
- Responsive: full width on mobile, contained on desktop

### Badges/Tags
- Small rounded pills for tech stack and skills
- Semi-transparent backgrounds with border
- Compact padding (px-3 py-1)

## Animations & Interactions
**Framer Motion Implementation:**
- Section entrance: Fade in + slide up (y: 20-40px)
- Stagger children in grids (0.1s delay between items)
- Button hover: Scale 1.05 + shadow enhancement
- Project cards: Lift on hover (translateY: -8px)
- Smooth theme toggle transition (0.3s)
- Scroll-triggered reveals for sections
- **Minimal, tasteful**: Avoid excessive motion

## Responsive Behavior
- **Mobile-first**: Single column layouts, larger touch targets
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- Sticky CTA footer on mobile for "Hire Me" quick access
- Collapsible skill groups and navigation on small screens
- Charts stack vertically on mobile, horizontal on desktop

## Developer-Themed Visuals
- Terminal-style code snippets in about/hero sections (decorative)
- Stat cards with monospace numbers for metrics
- Subtle grid or dot patterns in backgrounds
- Command-line aesthetic touches (subtle, not overwhelming)

## Accessibility & Performance
- High contrast ratios (4.5:1 minimum for text)
- Semantic HTML5 structure
- Aria labels on interactive elements
- Keyboard navigation support
- Optimized image loading (lazy load, proper sizing)
- Minimal animation for users with motion preferences

## i18n & RTL Support
- Layout mirrors completely for Arabic (RTL)
- Text alignment switches appropriately
- Navigation order reverses in RTL
- Maintain visual hierarchy in both directions

## Images
**Large Hero Image**: No - use code pattern background or abstract developer illustration instead
**Other Images**:
- Professional headshot/avatar in About section (circular crop)
- Project thumbnails/screenshots (16:9 ratio) in case study cards
- Dashboard mockups in case study detail pages
- All images: placeholder-ready, optimized for web