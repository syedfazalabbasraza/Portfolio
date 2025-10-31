# Fazal Abbas Portfolio

A modern, animated portfolio website built with pure HTML, CSS, and JavaScript showcasing my work as a Web Developer, Graphic Designer, Editor, Social Media Manager, and Software Engineering student.

## Features

- ✨ Modern design with coding/editor vibes
- 🌓 Light and Dark theme toggle with persistent storage
- 🎨 Smooth CSS animations and transitions
- 📱 Fully responsive design for all devices
- ⚡ Pure HTML, CSS, and JavaScript (no frameworks)
- 🎯 Multiple sections: Hero, About, Skills, Projects, Contact
- 💫 Scroll animations and interactive elements
- 🎭 Animated code background in hero section
- 📊 Animated skill progress bars

## Tech Stack

- **HTML5** - Structure and semantics
- **CSS3** - Styling with custom properties, animations, and responsive design
- **Vanilla JavaScript** - All interactions and animations
- **Font Awesome** - Icon library (via CDN)
- **Google Fonts** - Fira Code and Inter fonts

## Getting Started

### No Installation Required!

This is a static website - no build tools or dependencies needed.

1. Simply open `index.html` in your web browser, or
2. Use a local server (recommended):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. Open your browser to `http://localhost:8000`

### File Structure

```
Fazal Portfolio/
├── index.html          # Main HTML file
├── styles/
│   ├── main.css        # Main styles and variables
│   └── components.css  # Component-specific styles
├── js/
│   └── main.js         # All JavaScript functionality
└── README.md
```

## Sections

- **Hero**: Introduction with animated code background and smooth scroll indicator
- **About**: Personal information, roles, and contact details
- **Skills**: Technical and creative skills with animated progress bars
- **Projects**: Featured projects across different categories with hover effects
- **Contact**: Contact form and information cards
- **Footer**: Social links and quick navigation

## Key Features Explained

### Theme Toggle
- Click the floating button (bottom right) to switch between light and dark themes
- Theme preference is saved in localStorage
- Smooth transitions between themes

### Animations
- Fade-in animations on scroll using Intersection Observer
- Animated skill progress bars
- Smooth hover effects on all interactive elements
- Typing effect on hero name
- Parallax scrolling effect

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile navigation
- Flexible grid layouts that adapt to screen size
- Touch-friendly interactive elements

## Contact

- **Email**: syedfazalabbasraza@gmail.com
- **Phone**: +92 332 411 3119
- **Location**: Gujrat, Pakistan
- **University**: University of Gujrat (UOG)

## Customization

All colors and styling can be customized in `styles/main.css` using CSS custom properties:
- Modify `:root` for light theme colors
- Modify `[data-theme="dark"]` for dark theme colors
- Adjust animations timing in animation keyframes

## Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## License

This project is open source and available under the MIT License.
