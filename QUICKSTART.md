# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open http://localhost:3000 in your browser

### 3. Start Coding!
- Edit `src/data/content.js` to change content
- Modify components in `src/components/`
- Add new pages in `src/pages/`

## 📋 Available Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🎨 Customization Quick Guide

### Change Colors
File: `tailwind.config.js`
```js
colors: {
  primary: { ... }, // Edit these values
  dark: { ... }
}
```

### Update Content
File: `src/data/content.js`
- All text content is here
- No need to edit individual components

### Add New Page
1. Create file in `src/pages/NewPage.jsx`
2. Add route in `src/routes/AppRoutes.jsx`
3. Add navigation link in `src/data/content.js`

## 🔧 Tech Stack

- React 18+ (UI Library)
- Vite (Build Tool)
- Tailwind CSS (Styling)
- React Router (Routing)
- Framer Motion (Animations)
- Context API (State Management)

## 📱 Responsive Breakpoints

- Mobile: 0-640px (sm)
- Tablet: 640-1024px (md, lg)
- Desktop: 1024px+ (xl, 2xl)

## 🎯 Key Features

✅ Mobile-first responsive design
✅ Animated mobile navigation
✅ Smooth page transitions
✅ Context-based state management
✅ Clean folder structure
✅ Production-ready code
✅ SEO-friendly structure

## 📖 Documentation

See README.md for detailed documentation.

## 🐛 Common Issues

**Port in use?**
Change port in `vite.config.js` (default: 3000)

**Styles not working?**
1. Run `npm install` again
2. Clear cache: `rm -rf node_modules package-lock.json`
3. Reinstall: `npm install`

**Build errors?**
Ensure Node.js version is 16 or higher: `node -v`

## 📁 Key Files

- `src/App.jsx` - Main app component
- `src/data/content.js` - All content
- `src/context/AppContext.jsx` - Global state
- `tailwind.config.js` - Design tokens
- `vite.config.js` - Build configuration

## 🎓 Learning Resources

- React: https://react.dev/
- Tailwind: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/
- React Router: https://reactrouter.com/

Happy coding! 🎉
