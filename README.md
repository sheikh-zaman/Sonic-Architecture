# Sonic Architecture - Landing Page

An acoustic-optimized landing page for a service that designs physical spaces based on sound wave patterns for perfect acoustics. This project features interactive 3D acoustic modeling tools and sound propagation simulators.

## 🎯 Project Overview

Sonic Architecture is a single-page landing page that showcases a unique architectural service specializing in acoustic-optimized building design. The page features:

- **Interactive 3D Acoustic Modeling Demo**: Real-time visualization of sound waves propagating through architectural spaces
- **Sound Propagation Simulator**: Adjustable parameters for frequency, material absorption, and source positioning
- **Modern, Scientifically Beautiful Design**: Clean interface with wave animations and acoustic visualizations
- **Responsive Layout**: Fully responsive design that works on all devices

The landing page demonstrates how sound waves interact with architectural structures, providing visitors with an engaging and educational experience about acoustic engineering in architecture.

## ✨ Features

### Interactive Visualizations
- **3D Acoustic Modeling Tool**: Real-time visualization of sound wave propagation through building structures
- **Sound Propagation Simulator**: Interactive canvas-based simulator with adjustable parameters:
  - Sound source position control
  - Frequency adjustment (100-2000 Hz)
  - Material absorption settings (0-100%)
  - Real-time wavefront visualization
  - Acoustic intensity heat mapping

### Design Elements
- **Animated Sound Wave Logo**: SVG logo with animated wave patterns
- **Wave Background Effects**: Dynamic wave animations throughout the page
- **Feature Cards**: Three main features with animated icons:
  - Predictive Acoustic Modeling
  - Material Resonance Analysis
  - Natural Sound Amplification
- **Smooth Animations**: CSS animations and transitions for a polished user experience

### User Experience
- **Responsive Navigation**: Sticky header with smooth scrolling
- **Mobile-Friendly**: Fully responsive design optimized for all screen sizes
- **Interactive Controls**: Play/pause and reset controls for demos
- **Visual Feedback**: Hover effects and transitions on interactive elements

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Custom styling with animations and responsive design
- **Bootstrap 5.3.2**: Responsive grid system and components
- **JavaScript (ES6+)**: 
  - Canvas API for 2D graphics rendering
  - RequestAnimationFrame for smooth animations
  - Object-oriented programming for modular code structure
- **SVG**: Scalable vector graphics for logo and favicon

### External Dependencies
- Bootstrap 5.3.2 (CDN)
- No additional npm packages required

## 📁 Project Structure

```
Sonic Architecture/
│
├── index.html          # Main HTML file with page structure
├── styles.css          # Custom CSS with color palette and animations
├── script.js           # JavaScript for acoustic modeling and simulator
├── favicon.svg         # Sound wave building favicon
└── README.md           # Project documentation
```

### File Descriptions

- **index.html**: Contains the complete page structure including:
  - Top bar with tagline
  - Header with animated logo and navigation
  - Hero section with title and acoustic demo
  - Features section with three feature cards
  - Sound propagation simulator section
  - Footer with copyright and RiverTheme link

- **styles.css**: Custom stylesheet featuring:
  - Color palette variables (Sound wave blue, Architectural white, Resonance gold, Absorption green)
  - Responsive design breakpoints
  - CSS animations and transitions
  - Wave animations and pulse effects
  - Interactive hover states

- **script.js**: JavaScript functionality including:
  - `AcousticModel` class: 3D acoustic modeling visualization
  - `SoundPropagationSimulator` class: Interactive sound propagation simulator
  - Canvas rendering and animation loops
  - Event handlers for interactive controls

- **favicon.svg**: SVG favicon with sound wave and building design

## 🚀 Setup Instructions

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required (static files)

### Installation Steps

1. **Clone or Download** the project files to your local machine

2. **Open the Project**
   - Simply open `index.html` in your web browser
   - Or use a local development server for better performance:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (if you have http-server installed)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Access the Page**
   - If opened directly: `file:///path/to/index.html`
   - If using a server: `http://localhost:8000`

### No Build Process Required
This is a static website with no build process, dependencies, or compilation steps needed. All files can be used directly.

## 💡 Intended Use

This landing page is designed for:

- **Demo Purposes**: Showcase acoustic architecture services and technology
- **Educational Use**: Demonstrate sound wave propagation and acoustic modeling concepts
- **Portfolio Display**: Present interactive web development skills
- **Client Presentations**: Visual demonstration of acoustic engineering capabilities
- **Personal Projects**: Learning and experimentation with canvas animations and interactive visualizations

### Use Cases
- Architectural firms showcasing acoustic design services
- Educational institutions teaching acoustic engineering
- Technology demonstrations for sound-related services
- Portfolio projects demonstrating interactive web development

## 📄 License

**License for RiverTheme**

RiverTheme makes this project available for demo, instructional, and personal use. You can ask for or buy a license from [RiverTheme.com](https://RiverTheme.com) if you want a pro website, sophisticated features, or expert setup and assistance. A Pro license is needed for production deployments, customizations, and commercial use.

---

**Developed by [RiverTheme](https://rivertheme.com/)**

© 2025 Sonic Architecture. All rights reserved.