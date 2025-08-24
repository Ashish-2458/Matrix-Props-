# Project Structure

## Root Directory
```
├── public/           # Static assets (vite.svg)
├── src/             # Source code
├── .kiro/           # Kiro configuration and steering
├── .vscode/         # VS Code settings
├── node_modules/    # Dependencies
├── package.json     # Project configuration
├── vite.config.js   # Vite build configuration
├── eslint.config.js # ESLint configuration
└── index.html       # Entry HTML file
```

## Source Structure (`src/`)
```
src/
├── components/      # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── ProductGrid.jsx
├── pages/          # Route-based page components
│   ├── Home.jsx
│   ├── Rings.jsx
│   ├── Bangles.jsx
│   ├── NeckProps.jsx
│   ├── Earrings.jsx
│   ├── Bracelets.jsx
│   ├── Chains.jsx
│   ├── Pendants.jsx
│   ├── OtherProps.jsx
│   └── ContactUs.jsx
├── assets/         # Images, icons, and static resources
├── styles/         # Global styles and themes
├── App.jsx         # Main application component with routing
├── main.jsx        # React application entry point
├── App.css         # Application-wide styles
└── index.css       # Global CSS reset and base styles
```

## Architecture Patterns

### Component Organization
- **Components**: Reusable UI elements (Navbar, Footer, ProductGrid)
- **Pages**: Route-specific components representing full pages
- **Assets**: Static resources organized by type

### Routing Structure
- Root path (`/`) → Home page
- Category paths (`/rings`, `/bangles`, etc.) → Product category pages
- Utility paths (`/contact`) → Functional pages

### File Naming Conventions
- Use PascalCase for component files (e.g., `Navbar.jsx`, `ContactUs.jsx`)
- Use kebab-case for route paths (e.g., `/neck-props`, `/other-props`)
- CSS files use lowercase with hyphens matching their component