# NEXO GLOBAL - Technical Services Consultancy Website

A modern, animated website built with React, Vite, Tailwind CSS, and Framer Motion featuring stunning animations and a professional design for technical services consultancy.

## 🎨 Design Features

- **Custom Color Palette**: Deep blues, teals, and aqua gradients
- **Smooth Animations**: Powered by Framer Motion
- **Responsive Design**: Mobile-first approach
- **Glass Morphism Effects**: Modern UI with backdrop blur
- **Interactive Elements**: Hover effects and micro-interactions

## 🚀 Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **Lucide React** - Beautiful & consistent icon toolkit

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🎯 Features

### Hero Section
- Animated globe with rotation effects
- Gradient text with glow animations
- Floating background elements
- Call-to-action buttons with hover effects

### Services Section
- Interactive service cards with 3D hover effects
- Staggered animations on scroll
- Statistics counter section
- Feature lists with animated bullets

### About Section
- Mission and vision cards
- Core values with animated icons
- Team member profiles
- Call-to-action section

### Contact Section
- Interactive contact form with validation
- Animated form inputs
- Contact information cards
- Business hours display

### Navigation
- Sticky navigation with glass effect
- Mobile-responsive hamburger menu
- Smooth scroll to sections
- Animation on scroll

## 🎨 Color Palette

The website uses a carefully crafted color palette:

- **Deep Blue** (#00344C) - Primary dark background
- **Midnight Blue** (#004A6A) - Secondary backgrounds
- **Teal Blue** (#007A8A) - Accent elements
- **Aqua Light** (#4CD0C3) - Primary highlights
- **Soft Cyan** (#7CE7DA) - Text highlights and glows

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🔧 Customization

### Adding New Sections
1. Create a new component in `src/components/`
2. Import and add to `App.jsx`
3. Update navigation links in `Navigation.jsx`

### Modifying Animations
- All animations use Framer Motion
- Variants are defined for consistent timing
- Hover effects can be customized in individual components

### Color Customization
- Update `tailwind.config.js` for new colors
- Modify CSS custom properties in `src/index.css`

## 📂 Project Structure

```
nexo-global/
├── public/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🌟 Performance Optimizations

- Lazy loading for images
- Optimized animations with `will-change`
- Minimal bundle size with tree-shaking
- Efficient re-renders with React.memo where needed

## 📄 License

This project is created for NEXO GLOBAL technical services consultancy.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Built with ❤️ for NEXO GLOBAL**
