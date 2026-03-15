# Immersive Portfolio - React Application

A modern, production-ready React portfolio application built with scalable architecture and best practices.

## 🚀 Tech Stack

- **React 18+** - Modern React with hooks and functional components
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Framer Motion** - Professional animations
- **Context API** - Global state management

## 📦 Installation

### Prerequisites

- Node.js 16+ installed on your system
- npm or yarn package manager

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required dependencies:
- react & react-dom (^18.3.1)
- react-router-dom (^6.22.0)
- framer-motion (^11.0.5)
- tailwindcss (^3.4.1)
- vite (^5.1.4)

### Step 2: Start Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### Step 3: Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Step 4: Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx           # Navigation with mobile menu
│   │   └── Footer.jsx           # Footer component
│   ├── sections/
│   │   ├── Hero.jsx             # Hero section with animations
│   │   ├── Metrics.jsx          # Performance metrics
│   │   ├── Portfolio.jsx        # Project showcase
│   │   ├── Process.jsx          # Work process steps
│   │   └── CTA.jsx              # Call-to-action section
│   └── ui/
│       ├── Button.jsx           # Reusable button component
│       └── Card.jsx             # Reusable card component
├── context/
│   └── AppContext.jsx           # Global state management
├── data/
│   └── content.js               # All site content and data
├── hooks/
│   └── useScrollAnimation.js    # Custom scroll animation hook
├── pages/
│   ├── Home.jsx                 # Home page
│   ├── About.jsx                # About page
│   ├── Services.jsx             # Services page
│   └── Contact.jsx              # Contact page
├── routes/
│   └── AppRoutes.jsx            # Routing configuration
├── App.jsx                      # Main app component
├── main.jsx                     # Entry point
└── index.css                    # Global styles
```

## 🎨 Design Features

### Responsive Design
- Mobile-first approach
- Breakpoints: 375px, 768px, 1024px, 1440px+
- Fully responsive navigation with animated mobile menu

### Animations
- Framer Motion for smooth animations
- Scroll-triggered reveals
- Page transitions
- Stagger animations for lists
- Hover effects and micro-interactions

### State Management
- Context API for global state
- No prop drilling
- Clean separation of concerns
- Efficient re-rendering

### Code Quality
- Functional components only
- Semantic HTML
- Clean naming conventions
- Tailwind utility classes only
- Accessible structure

## 🛠️ Configuration Files

### Vite Config (`vite.config.js`)
- React plugin configured
- Development server on port 3000
- Auto-opens browser on start

### Tailwind Config (`tailwind.config.js`)
- Custom color palette (primary, dark)
- Custom fonts (Inter, Space Grotesk)
- Custom animations
- Extended theme utilities

### PostCSS Config (`postcss.config.js`)
- Tailwind CSS processing
- Autoprefixer for browser compatibility

## 🔗 Routing

All routes are configured in `src/routes/AppRoutes.jsx`:

- `/` - Home page
- `/about` - About page
- `/services` - Services page
- `/contact` - Contact page

Navigation uses `NavLink` for active state styling and smooth transitions.

## 📝 Content Management

All content is centralized in `src/data/content.js`. To update content:

1. Open `src/data/content.js`
2. Modify the relevant section
3. Changes will automatically reflect across the application

No need to edit individual components for content updates.

## 🎯 Context Usage

The AppContext provides:
- `content` - All site content from content.js
- `isMobileMenuOpen` - Mobile menu state
- `toggleMobileMenu()` - Toggle mobile menu
- `closeMobileMenu()` - Close mobile menu

Usage:
```jsx
import { useApp } from '../context/AppContext';

const MyComponent = () => {
  const { content, isMobileMenuOpen } = useApp();
  // Use context values
};
```

## 🎨 Styling Guidelines

### Colors
- Primary: Blue shades (primary-500, primary-600, etc.)
- Dark: Dark gray/blue shades (dark-900, dark-950, etc.)
- Text: white, gray-100, gray-400

### Spacing
- Consistent use of Tailwind spacing scale
- Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`

### Typography
- Headings: `font-display` (Space Grotesk)
- Body: `font-sans` (Inter)
- Responsive text sizes

## 🔧 Customization

### Change Colors
Edit `tailwind.config.js` in the `theme.extend.colors` section.

### Update Content
Edit `src/data/content.js` to change any text, links, or data.

### Add New Pages
1. Create component in `src/pages/`
2. Add route in `src/routes/AppRoutes.jsx`
3. Add navigation link in `src/data/content.js`

### Modify Animations
Edit animation variants in individual components or add global animations in `tailwind.config.js`.

## 📱 Mobile Menu

The mobile menu features:
- Smooth slide-in animation
- Hamburger icon with animated transformation
- Click outside to close
- Automatic close on navigation

## 🚀 Performance

- Vite for fast HMR (Hot Module Replacement)
- Code splitting with React Router
- Optimized animations with Framer Motion
- Lazy loading where applicable
- Production build optimizations

## 🐛 Troubleshooting

### Port already in use
Change the port in `vite.config.js`:
```js
server: {
  port: 3001, // Change to any available port
}
```

### Styles not applying
1. Ensure Tailwind is properly configured
2. Check that `index.css` is imported in `main.jsx`
3. Verify PostCSS is processing correctly

### Routing issues
- Ensure `BrowserRouter` wraps the entire app
- Check that all routes are defined in `AppRoutes.jsx`

## 📄 License

This project is open source and available for use.

## 🤝 Contributing

This is a template project. Feel free to customize and extend as needed.

## 📧 Support

For issues or questions, refer to the official documentation:
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router](https://reactrouter.com/)
