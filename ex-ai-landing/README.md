# Ex AI Landing Page

A premium SaaS landing page for Ex AI - an AI-powered email management platform built with React, Tailwind CSS, and GSAP animations.

## 🚀 Features

- **Modern React Architecture**: Built with functional components and hooks
- **Tailwind CSS Styling**: Utility-first CSS framework for rapid development
- **GSAP Animations**: Smooth scroll-triggered animations and transitions
- **Glass Morphism Design**: Semi-transparent cards with backdrop blur effects
- **Gradient Accents**: Beautiful blue, purple, cyan, and pink gradients
- **Fully Responsive**: Mobile-first design that works on all devices
- **Interactive Components**: 
  - Sticky navigation with scroll effects
  - Expandable FAQ accordion
  - Smooth scrolling between sections
  - Hover effects and transitions

## 📁 Project Structure

```
ex-ai-landing/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx       # Sticky navigation header
│   │   ├── Hero.jsx            # Hero section with CTA
│   │   ├── Features.jsx        # Feature cards grid
│   │   ├── HowItWorks.jsx      # Step-by-step process
│   │   ├── Testimonials.jsx    # User testimonials
│   │   ├── FAQ.jsx             # Expandable FAQ section
│   │   ├── FinalCTA.jsx        # Final call-to-action
│   │   └── Footer.jsx          # Footer with links
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # Custom styles
│   ├── index.css               # Tailwind directives
│   └── main.jsx                # Entry point
├── public/
│   └── index.html              # HTML template
├── package.json                # Dependencies
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── vite.config.js              # Vite configuration
```

## 🎨 Design System

### Colors
- **Background**: `#0a0e27` (dark navy)
- **Accent Blue**: `#3b82f6`
- **Accent Purple**: `#a855f7`
- **Accent Cyan**: `#06b6d4`
- **Accent Pink**: `#ec4899`

### Effects
- Glass morphism with `backdrop-filter: blur(12px)`
- Gradient backgrounds and text
- Glow effects on hover
- Smooth transitions and animations

## 🛠️ Installation

```bash
# Navigate to the project directory
cd ex-ai-landing

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Dependencies

- **React 18.2.0**: UI library
- **React DOM 18.2.0**: React renderer
- **GSAP 3.12.5**: Animation library with ScrollTrigger
- **Lucide React 0.344.0**: Icon library
- **Tailwind CSS 3.4.1**: CSS framework
- **Vite 5.1.4**: Build tool

## 🎯 Sections

1. **Navigation**: Sticky header with logo, menu links, and CTA buttons
2. **Hero**: Main headline with gradient text and animated background
3. **Features**: 6 feature cards with icons and descriptions
4. **How It Works**: 3-step process with visual elements
5. **Testimonials**: 4 customer testimonials with ratings
6. **FAQ**: 7 expandable questions and answers
7. **Final CTA**: Conversion-focused section with trust badges
8. **Footer**: Company links, newsletter signup, and social media

## 🎬 Animations

- Fade-in on scroll for all sections
- Staggered animations for cards and lists
- Rotating gradient blob in hero section
- Smooth scroll navigation
- Hover effects on interactive elements

## 🔧 Customization

### Tailwind Config
The `tailwind.config.js` file contains custom colors, gradients, and utilities. Modify this file to change the design system.

### Components
Each component is a separate file in `src/components/`. Modify individual components to update content or styling.

### Animations
GSAP animations are defined within each component using `useEffect` hooks. Adjust timing, easing, and triggers as needed.

## 📱 Responsive Design

The landing page is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is part of the pdf-gen repository.

## 🤝 Contributing

This landing page was created as part of a task to demonstrate React, Tailwind CSS, and GSAP capabilities.
