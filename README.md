# VelvetOS

A modern, minimalistic web-based operating system inspired by Windows 11, built with pure HTML, CSS, and JavaScript.

![VelvetOS](https://img.shields.io/badge/VelvetOS-v1.0.0-00e5ff?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-00e5ff?style=for-the-badge)

## ✨ Features

### 🎨 Modern Design
- **Elegant Dark Theme** - Sophisticated dark interface with cyan accents
- **Glass Morphism** - Beautiful blur effects and transparency
- **Smooth Animations** - Fluid transitions and micro-interactions
- **Responsive Layout** - Works on desktop and tablet devices

### 🚀 Included Applications

#### Productivity
- **🌐 Browser** - Full-featured web browser with navigation, address bar, and history
- **📝 Notes** - Simple note-taking app with local storage
- **📅 Calendar** - Monthly calendar view
- **📁 File Explorer** - Navigate through a virtual file system

#### Utilities
- **🔢 Calculator** - Scientific calculator with all basic operations
- **🕐 Clock** - Real-time digital clock with date display
- **⌨️ Terminal** - Command-line interface with basic commands

#### Media
- **🎵 Music** - Music player with playback controls
- **🖼️ Photos** - Photo gallery viewer
- **🎨 Paint** - Simple drawing application

#### System
- **⚙️ Settings** - Customize appearance and system preferences
- **📊 Task Manager** - View running processes and resource usage

### ⌨️ Keyboard Shortcuts

- **Windows Key** or **Ctrl+Esc** - Open Start Menu
- **Alt+F4** - Close active window
- **Windows+E** - Open File Explorer
- **Windows+R** - Open Terminal

### 🎯 Key Features

- **Window Management** - Drag, resize, minimize, maximize, and close windows
- **Taskbar** - Quick access to running applications
- **Start Menu** - Organized app launcher with search
- **System Tray** - Time, date, and system status indicators
- **Desktop Icons** - Quick access shortcuts
- **Persistent Storage** - Notes are saved automatically

## 🚀 Quick Start

### Option 1: GitHub Pages (Recommended)

1. Fork this repository
2. Go to **Settings** → **Pages**
3. Under **Source**, select **main** branch
4. Click **Save**
5. Your site will be published at `https://yourusername.github.io/velvetos/`

### Option 2: Local Development

1. Clone the repository:
```bash
git clone https://github.com/yourusername/velvetos.git
cd velvetos
```

2. Open `index.html` in your browser:
```bash
# On macOS
open index.html

# On Windows
start index.html

# On Linux
xdg-open index.html
```

Or use a local server (recommended):
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (npx)
npx serve
```

Then visit `http://localhost:8000`

## 📁 Project Structure

```
velvetos/
├── index.html          # Main HTML file
├── styles.css          # All styling and themes
├── apps.js            # Application definitions
├── window-manager.js  # Window management system
├── main.js           # Core OS functionality
└── README.md         # Documentation
```

## 🎨 Customization

### Changing the Theme

Edit the CSS variables in `styles.css`:

```css
:root {
    --bg-primary: #0d0d12;
    --bg-secondary: #16161d;
    --accent: #00e5ff;          /* Change this for different accent color */
    --text-primary: #e8e8f2;
    /* ... */
}
```

### Adding New Apps

1. Add your app definition in `apps.js`:

```javascript
myapp: {
    name: 'My App',
    icon: '🎯',
    pinned: true,
    category: 'utilities',
    render: (windowContent) => {
        windowContent.innerHTML = `
            <div>Your app content here</div>
        `;
    }
}
```

2. The app will automatically appear in the Start Menu!

### Modifying Window Behavior

Window management logic is in `window-manager.js`. You can customize:
- Default window sizes
- Opening positions
- Animation durations
- Z-index management

## 🌐 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📱 Mobile Support

VelvetOS is optimized for desktop use but includes responsive design for tablets. Mobile phone support is limited due to the nature of desktop OS interactions.

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Structure and semantics
- **CSS3** - Styling, animations, and glassmorphism effects
- **Vanilla JavaScript** - No frameworks, pure JS for all functionality

### Key JavaScript Features
- ES6+ syntax
- Event delegation
- Local Storage API
- Canvas API (Paint app)
- Custom window management system

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Ideas for Contributions
- Add new applications
- Improve existing apps
- Add themes (light mode, etc.)
- Enhance mobile responsiveness
- Add more keyboard shortcuts
- Improve accessibility

## 🐛 Known Issues

- Browser app iframe may have CORS limitations with some websites
- Paint app canvas doesn't persist after window close
- Some websites may not load in the browser due to X-Frame-Options

## 📝 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2024 VelvetOS

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

- Inspired by Windows 11 design language
- Font: Sora (Google Fonts)
- Monospace Font: JetBrains Mono

## 📧 Contact

For questions, suggestions, or feedback, please open an issue on GitHub.

---

**Made with ❤️ using pure HTML, CSS, and JavaScript**

**No frameworks. No dependencies. Just clean, modern code.**
