# Technology Stack

## Core Framework
- **React 19.1.0** - Main UI framework
- **Vite 7.0.0** - Build tool and development server
- **React Router DOM 7.6.3** - Client-side routing

## UI Libraries & Styling
- **Material-UI (@mui/material)** - Component library
- **Emotion** - CSS-in-JS styling (@emotion/react, @emotion/styled)
- **Framer Motion** - Advanced animations
- **AOS (Animate On Scroll)** - Scroll-based animations
- **Swiper** - Touch slider components

## Development Tools
- **ESLint** - Code linting with React-specific rules
- **Vite Plugin React** - Fast refresh and JSX support

## Common Commands

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint checks
```

### Project Setup
```bash
npm install          # Install dependencies
```

## Build Configuration
- Uses ES modules (`"type": "module"`)
- Vite handles bundling and optimization
- ESLint configured for React hooks and refresh patterns
- Supports JSX files with `.jsx` extension