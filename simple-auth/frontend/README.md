# Raghul N S - Portfolio

A modern, responsive developer portfolio built with React, Vite, and Tailwind CSS. Features smooth animations, PWA functionality, and excellent accessibility.

## ✨ Features

### 🎨 Design & UI
- **Modern Design**: Clean, professional layout with glassmorphism effects
- **Responsive**: Fully responsive design that works on all devices
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Gradient Backgrounds**: Beautiful gradient backgrounds throughout the site

### 🚀 Performance & Optimization
- **Lazy Loading**: Components loaded on demand for better performance
- **Intersection Observer**: Efficient scroll-based animations
- **Service Worker**: PWA support with offline caching
- **Optimized Images**: Lazy loading and proper sizing
- **Code Splitting**: Automatic code splitting with Vite

### 🔍 SEO & Accessibility
- **SEO Optimized**: Meta tags, Open Graph, Twitter cards, sitemap
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Semantic HTML**: Proper HTML structure for screen readers
- **Focus Management**: Clear focus states and keyboard navigation

### 📱 PWA Features
- **Installable**: Can be installed as a native app
- **Offline Support**: Works offline with cached resources
- **App Manifest**: Proper app metadata and icons
- **Service Worker**: Background sync and caching

### 🎯 User Experience
- **Smooth Scrolling**: Smooth navigation between sections
- **Active Section Highlighting**: Visual feedback for current section
- **Loading Screen**: Elegant loading animation
- **Form Validation**: Real-time form validation with error handling
- **Social Links**: Direct links to professional profiles

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Deployment**: Vercel (recommended)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 📁 Project Structure

```
src/
├── components/
│   └── ScrollProgress.jsx    # Scroll progress indicator
├── assets/
│   └── NS.jpg               # Profile image
├── App.jsx                  # Main application component
├── App.css                  # Global styles
├── main.jsx                 # Application entry point
└── index.css                # Base styles

public/
├── manifest.json            # PWA manifest
├── sw.js                    # Service worker
├── robots.txt               # SEO robots file
├── sitemap.xml              # SEO sitemap
└── favicon files            # App icons
```

## 🎨 Customization

### Colors & Theme
The portfolio uses a blue-based color scheme. You can customize colors in:
- `tailwind.config.js` - Primary color palette
- `src/App.jsx` - Component-specific colors

### Content
Update the following sections in `src/App.jsx`:
- **Hero Section**: Name, title, description, profile image
- **Experience**: Project details and descriptions
- **Skills**: Skill categories and items
- **Contact**: Contact information and social links

### Styling
- Modify `src/App.css` for custom styles
- Update `tailwind.config.js` for theme customization
- Adjust animations in component files

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## 📱 PWA Configuration

The portfolio is configured as a Progressive Web App with:
- Service worker for offline functionality
- App manifest for installation
- Proper icons and metadata
- Background sync capabilities

## 🔧 Performance Tips

1. **Image Optimization**: Use WebP format and proper sizing
2. **Code Splitting**: Leverage Vite's automatic code splitting
3. **Caching**: Service worker provides intelligent caching
4. **Lazy Loading**: Components load only when needed

## 🌐 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Deploy automatically on push to main branch
3. Custom domain configuration available

### Other Platforms
The built files in `dist/` can be deployed to any static hosting service:
- Netlify
- GitHub Pages
- AWS S3
- Firebase Hosting

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

- **Email**: raghulpravee799@gmail.com
- **LinkedIn**: [Raghul N S](https://www.linkedin.com/in/raghul-n-s-2044b128b/)
- **GitHub**: [Raghul799](https://github.com/Raghul799)

---

Built with ❤️ using React, Vite, and Tailwind CSS
