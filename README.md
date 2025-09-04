# Nitish Singh - LinkTree App

A modern, animated personal link sharing application built with Next.js 15, React 19, and Tailwind CSS 4. This project serves as a centralized hub for sharing professional and social links with beautiful animations and glassmorphism design.

## 🚀 Features

- **Modern Design**: Glassmorphism UI with gradient backgrounds and animated elements
- **Responsive Layout**: Mobile-first design that works perfectly on all devices
- **Animated Components**: Smooth animations using CSS keyframes and Tailwind utilities
- **Performance Optimized**: Built with Next.js 15 and Turbopack for fast development
- **SEO Friendly**: Comprehensive metadata and Open Graph tags
- **Interactive Elements**: Hover effects, floating particles, and gradient animations

## 📋 Project Structure

```
linktree/
├── public/                     # Static assets
│   ├── favicon.ico            # Browser favicon
│   ├── file.svg               # File icon
│   ├── globe.svg              # Globe icon  
│   ├── next.svg               # Next.js logo
│   ├── vercel.svg             # Vercel logo
│   └── window.svg             # Window icon
├── src/                       # Source code
│   └── app/                   # Next.js App Router
│       ├── favicon.ico        # App favicon
│       ├── globals.css        # Global styles & animations
│       ├── icon.svg           # App icon
│       ├── layout.tsx         # Root layout component
│       └── page.tsx           # Main page component
├── .claude/                   # Claude Code settings
│   └── settings.local.json    # Local settings
├── .next/                     # Next.js build output
├── node_modules/              # Dependencies
├── next-env.d.ts             # Next.js TypeScript declarations
├── next.config.ts            # Next.js configuration
├── package.json              # Project dependencies & scripts
├── package-lock.json         # Lock file
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

## 🧩 Components & Modules

### Core Components

#### 1. **RootLayout** (`src/app/layout.tsx`)
- **Purpose**: Application root layout wrapper
- **Dependencies**: 
  - `next/font/google` - Geist and Geist Mono fonts
  - `./globals.css` - Global styles
- **Features**:
  - Font optimization with variable font loading
  - SEO metadata configuration
  - Open Graph and Twitter card setup
  - App icons and favicon configuration

#### 2. **HomePage** (`src/app/page.tsx`)
- **Purpose**: Main landing page component
- **Dependencies**:
  - `lucide-react` - Icon library (Github, Linkedin, Mail, Code, User, Brain, Zap, ArrowRight, Sparkles, Star)
  - `next/image` - Optimized image component
- **Features**:
  - Profile section with animated avatar
  - Social links grid
  - Main links showcase
  - Interactive hover effects
  - Gradient animations

### Styling System

#### 3. **Global Styles** (`src/app/globals.css`)
- **Purpose**: Comprehensive styling system
- **Framework**: Tailwind CSS 4 with custom animations
- **Features**:
  - Custom CSS variables and theme configuration
  - Multiple animation keyframes:
    - `spin` - Rotation animations
    - `float-slow`, `float-reverse`, `float-diagonal` - Floating effects
    - `bounce-slow`, `pulse-slow` - Pulsing animations  
    - `fade-in-up`, `slide-up` - Entrance animations
    - `subtle-glow`, `card-hover` - Interactive effects
    - `gradient-shift`, `glow-pulse` - Advanced visual effects
  - Card design systems:
    - `.clean-card` - Standard card styling
    - `.profile-card` - Enhanced profile card
    - `.link-card` - Interactive link cards
    - `.social-card` - Social media cards
    - `.modern-card` - Glass morphism cards
  - Utility classes for animations and effects

### Configuration Files

#### 4. **Next.js Config** (`next.config.ts`)
- **Purpose**: Next.js application configuration
- **Features**:
  - Turbopack integration for fast development
  - Remote image pattern configuration for GitHub avatars
  - Performance optimizations

#### 5. **TypeScript Config** (`tsconfig.json`)
- **Purpose**: TypeScript compiler configuration
- **Features**:
  - Strict type checking enabled
  - Path aliases (`@/*` -> `./src/*`)
  - Next.js plugin integration
  - Modern ES2017 target

## 📦 Dependencies

### Production Dependencies
- **next**: `15.5.2` - React framework with App Router
- **react**: `19.1.0` - UI library
- **react-dom**: `19.1.0` - DOM renderer
- **lucide-react**: `^0.542.0` - Icon library

### Development Dependencies  
- **typescript**: `^5` - Type safety
- **tailwindcss**: `^4` - Utility-first CSS framework
- **@tailwindcss/postcss**: `^4` - PostCSS integration
- **eslint**: `^9` - Code linting
- **eslint-config-next**: `15.5.2` - Next.js ESLint config
- **@types/node**: `^20` - Node.js type definitions
- **@types/react**: `^19` - React type definitions
- **@types/react-dom**: `^19` - React DOM type definitions

## 🛠 Available Scripts

```bash
# Development server with Turbopack
npm run dev

# Production build with Turbopack  
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd linktree
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### Adding New Links
Edit `src/app/page.tsx` and modify the `links` array:

```tsx
const links = [
  {
    title: "Your Title",
    description: "Your description", 
    url: "https://your-url.com",
    icon: <YourIcon className="w-6 h-6" />,
    gradient: "from-color-500 to-color-500",
    category: "your-category"
  }
]
```

### Modifying Animations
Update animation keyframes in `src/app/globals.css`:

```css
@keyframes your-animation {
  from { /* start state */ }
  to { /* end state */ }
}
```

### Updating Profile Information
Modify metadata in `src/app/layout.tsx` and profile section in `src/app/page.tsx`.

## 🔧 Technical Architecture

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS 4 with custom animations
- **Icons**: Lucide React for consistent iconography  
- **Images**: Next.js Image component with GitHub integration
- **Fonts**: Google Fonts (Geist Sans & Geist Mono)
- **Build Tool**: Turbopack for fast development and builds
- **TypeScript**: Full type safety with strict configuration

## 📱 Responsive Design

The application is built mobile-first and includes:
- Fluid typography and spacing
- Responsive grid layouts
- Touch-friendly interactive elements
- Optimized animations for different screen sizes
- Progressive enhancement for larger displays

## ⚡ Performance Features

- **Turbopack**: Lightning-fast development builds
- **Image Optimization**: Next.js Image component with lazy loading
- **Font Optimization**: Variable fonts with preload hints
- **CSS Optimization**: Tailwind CSS purging for minimal bundle size
- **Tree Shaking**: Automatic unused code elimination

## 🌐 SEO & Social

- Complete meta tags configuration
- Open Graph protocol support
- Twitter Cards integration
- Structured data for better search visibility
- Custom favicon and app icons

## 🎯 Future Enhancements

- [ ] Dark/Light theme toggle
- [ ] Analytics integration
- [ ] CMS integration for dynamic content
- [ ] Progressive Web App features
- [ ] Advanced animations with Framer Motion
- [ ] Contact form integration

## 📄 License

This project is private and belongs to Nitish Singh.

---

Made with 💙 by [Nitish Singh](https://github.com/thenitishmind)
