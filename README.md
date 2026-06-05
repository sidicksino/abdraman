# Abdoul-Rahman "Alex Mercer" | Cybernetic Full-Stack Engineer

> **Project Status:** *v2.0 - Production Release*

This repository contains the source code for my developer portfolio, "Alex Mercer". Designed as a high-performance, immersive developer experience, this portfolio blends a futuristic cybernetic aesthetic with clean, professional engineering. It features a custom-coded Command Line Interface (CLI) emulator and interactive Retro Coding Sandboxes.

---

## 🚀 Project Overview

### ⚡ Core Technologies
- **Framework:** React 18 (Vite Build Tool)
- **Styling:** Custom CSS with CSS Variables & Scroll-Driven Animations
- **Icons:** Lucide React
- **3D Assets:** [React-Three-Fiber](https://github.com/pmndrs/react-three-fiber) & [Drei](https://github.com/pmndrs/drei)
- **Fonts:** [Outfit](https://fonts.google.com/specimen/Outfit), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)

### ✨ Key Features
- **Immersive Cybernetic Design:** Dynamic background grids, ambient light blobs, and spotlight mouse following.
- **Interactive CLI Emulator:** A fully functional terminal interface for demonstrating coding concepts and quick navigation.
- **Retro Gaming & Code Sandbox:** Playable 2D games (Pong, Tetris) and nostalgic browser windows directly in the portfolio.
- **Advanced Animations:** Scroll-driven animations using Intersection Observer and CSS variables.
- **3D Portfolio Model:** A rotating, illuminated 3D representation of my professional profile (Gradio App).

---

## 📦 Getting Started

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v14 or higher) and [npm](https://www.npmjs.com/) installed.

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd abdraman
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development
Start the development server:
```bash
npm run dev
```

### Production Build
Build the application for production:
```bash
npm run build
```

---

## 📂 Project Structure

```
abdraman/
├── public/               # Static assets
│   └── 3d/               # 3D models (Gradio app export)
├── src/
│   ├── components/       # Reusable React components
│   │   ├── common/       # Global components (Nav, Footer, Buttons)
│   │   ├── home/         # Hero, About, Projects, 3D Canvas, Contact
│   │   └── terminal/     # CLI Emulator components (Screen, Keyboard, Parser)
│   ├── pages/            # Page components
│   ├── layouts/          # App layouts (MainLayout, TerminalLayout)
│   ├── hooks/            # Custom hooks (useTyping, useInteractiveTerminal)
│   ├── data/             # Mock data for projects and terminal history
│   └── assets/           # Images, sounds, and static files
├── index.html            # Main entry point
└── vite.config.js        # Vite configuration
```

---

## 🎨 Design System

The portfolio uses a futuristic "Cybernetic" theme with deep navy backgrounds, vibrant neon accents, and glassmorphism effects.

### Color Palette
- **Backgrounds:** `--bg-primary: #030712` (Deep Navy), `--bg-secondary: #080c16` (Dark Blue)
- **Accents:**
  - `--color-cyan: #06b6d4` (Tech Cyan)
  - `--color-purple: #d946ef` (Cyber Purple)
  - `--color-emerald: #10b981` (Success Green)
- **Effects:**
  - `--glow-shadow: 0 0 20px rgba(6, 182, 212, 0.15)`
  - Glassmorphism: `backdrop-filter: blur(12px)`

### Typography
- **Headings:** [Outfit](https://fonts.google.com/specimen/Outfit) (Sans-serif, futuristic)
- **Code/Terminal:** [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (Monospace, developer-focused)

---

## 🔧 Features Deep Dive

### The CLI Emulator
Located at `src/components/terminal/`:
- Parses user input with regular expressions.
- Supports commands: `help`, `about`, `projects`, `contact`, `clear`, `theme`.
- Features command history and real-time command suggestion.
- Emulates a "Cyber-Security Terminal" interface.

### 3D Portfolio
- Built with React-Three-Fiber and Drei.
- Uses `Suspense` for lazy loading the 3D model.
- Features ambient lighting and rotation controls.
- **Live Demo:** The Gradio app is hosted and accessible via the portfolio.

### Interactive Components
- **Scroll-Driven Animations:** Sections animate into view as the user scrolls.
- **Mouse Spotlight:** A radial gradient follows the mouse cursor, creating depth.
- **Retro Games:** Embedded iframes for classic games like Pong and Tetris.

---

## 📝 Development Roadmap

### Current Version (v2.0)
- [x] Complete migration to React/Vite
- [x] Immersive UI Redesign
- [x] 3D Portfolio Integration
- [x] Terminal Emulator v2.0
- [x] Mobile Responsiveness

### Future Enhancements (v3.0)
- [ ] Add blog/articles section
- [ ] Integrate GitHub API for live project fetching
- [ ] Implement dark/light mode toggle
- [ ] Add WebGL-based interactive particles

---

## 🤝 Contributing

Contributions are welcome! This is a personal portfolio, but if you have suggestions for improving the code quality, design, or features, feel free to open an issue or submit a pull request.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
