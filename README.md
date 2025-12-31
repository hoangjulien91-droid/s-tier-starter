# S-Tier God Mode Universe Starter

A production-ready Next.js 15 starter template with all Silicon Valley-grade best practices.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Quality check (run before every commit)
npm run quality
```

## ✨ What's Included

### Core Stack
- **Next.js 15** with App Router & React 19
- **React Compiler** - Automatic memoization
- **Tailwind CSS v4** - Modern syntax with OKLCH colors
- **TypeScript** - Strict mode with `noUncheckedIndexedAccess`

### Performance
- **LazyMotion** - 50% smaller Framer Motion bundle
- **CSS Animations** - GPU-accelerated scroll effects
- **View Transitions** - Native-like page navigation
- **Image Optimization** - AVIF/WebP with blur placeholders

### Design System "Ghost-Glass"
- OKLCH color palette for premium depth
- Glassmorphism utilities (`.glass`, `.glass-hover`)
- Unified typography via `SectionHeader`
- Centralized design tokens

### Security
- CSP, HSTS preload, X-Frame-Options
- All security headers pre-configured
- Zod for input validation

### DX
- ESLint strict (0 warnings policy)
- Prettier with Tailwind plugin
- Bundle analyzer
- Haptic feedback hook

## 📁 Project Structure

```
src/
├── app/                      # Routes (Server Components)
│   ├── layout.tsx            # Root layout with providers
│   ├── globals.css           # OKLCH tokens + animations
│   └── page.tsx              # Example homepage
├── components/
│   ├── ui/                   # Button, SectionHeader
│   ├── layout/               # ScrollObserver
│   └── providers/            # MotionProvider, ThemeProvider
├── hooks/                    # useHaptics
└── lib/
    ├── design-tokens.ts      # Centralized tokens
    └── utils.ts              # cn() helper
```

## 📋 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Production build |
| `npm run quality` | Lint + Type-check + Format check |
| `npm run build:analyze` | Analyze bundle size |

## 🎯 S-Tier Rules

1. **CSS > JS** - Use CSS for scroll animations, JS only for interactions
2. **No `transition-all`** - Use specific transitions (`transition-colors`, etc.)
3. **No raw headings** - Always use `SectionHeader` component
4. **No `any` type** - Strict TypeScript everywhere
5. **LazyMotion** - Import `m` not `motion` from framer-motion
6. **Haptic feedback** - Use `useHaptics` for mobile interactions

## 📦 Dependencies

All S-Tier essentials pre-installed:
- `next-view-transitions` - Zero-flicker navigation
- `next-themes` - Dark mode support
- `framer-motion` - Interactions only (with LazyMotion)
- `lucide-react` - Beautiful icons
- `class-variance-authority` - Component variants
- `zod` - Runtime validation

---

Built with 💎 S-Tier God Mode Universe standards.
