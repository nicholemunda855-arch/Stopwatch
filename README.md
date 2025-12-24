# Stopwatch Timer

A modern, feature-rich stopwatch application with lap time tracking and performance analysis. Built with pure HTML, CSS, and JavaScript.

![Stopwatch Timer](https://img.shields.io/badge/Status-Complete-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 📋 Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Technical Details](#technical-details)
- [Browser Compatibility](#browser-compatibility)
- [Theme Support](#theme-support)

## ✨ Features

### Core Functionality
- **Precise Timing**: 10ms accuracy stopwatch
- **Start/Stop Control**: Full control over timer with disabled state management
- **Reset Function**: Clear timer and all lap data
- **Status Indicators**: Real-time status display (Ready, Running, Paused, Reset)

### Lap Time Tracking
- **Lap Recording**: Record lap times while the stopwatch is running
- **Split Time Calculation**: Automatic calculation of time difference between consecutive laps
- **Lap Display**: Scrollable list showing all recorded laps with total and split times
- **Lap Formatting**: Clean MM:SS:MS format for easy reading

### Performance Analysis
- **Fastest Lap Detection**: Automatically identifies and highlights the fastest lap (green accent)
- **Slowest Lap Detection**: Automatically identifies and highlights the slowest lap (red accent)
- **Real-time Updates**: Highlights update dynamically as new laps are recorded
- **Visual Indicators**: Color-coded borders and backgrounds for quick identification

### User Interface
- **Dark/Light Mode**: Toggle between dark and light themes
- **Theme Persistence**: User preference saved in localStorage
- **Modern Design**: Clean, minimal interface with glassmorphism effects
- **Responsive Layout**: Fully responsive design for desktop and mobile devices
- **Smooth Animations**: Elegant transitions and hover effects
- **Glowing Timer**: Animated circular timer with golden glow effect

### Accessibility
- **Semantic HTML**: Proper use of HTML5 semantic elements
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Friendly**: ARIA labels and proper structure

## 🖼️ Screenshots

### Dark Mode
- Elegant dark theme with glowing circular timer
- High contrast for excellent readability
- Professional appearance

### Light Mode
- Soft, modern light theme
- Card-style lap items with subtle shadows
- Clean, minimal design

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies or installations required

### Installation
1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! No build process or dependencies needed.

```bash
# Simply open the file
open index.html
# or
start index.html  # Windows
```

## 📖 Usage

### Basic Operations

1. **Start the Timer**
   - Click the "Start" button to begin timing
   - The timer will increment every 10ms
   - Status changes to "Running"

2. **Stop the Timer**
   - Click the "Stop" button to pause timing
   - Status changes to "Paused"
   - Timer can be resumed by clicking "Start" again

3. **Record a Lap**
   - While the timer is running, click "Lap"
   - Current time is recorded with split time calculation
   - Lap appears in the scrollable list below

4. **Reset Everything**
   - Click "Reset" to clear the timer and all lap data
   - Timer returns to 00:00:00
   - All lap records are cleared

### Lap Time Features

- **Lap 1**: Split time equals the lap time itself
- **Subsequent Laps**: Split time shows the difference from the previous lap
- **Fastest Lap**: Highlighted with green accent and border
- **Slowest Lap**: Highlighted with red accent and border

### Theme Toggle

- Click the moon/sun icon in the top-right corner
- Theme preference is automatically saved
- Smooth transition between themes

## 📁 Project Structure

```
Stopwatch/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and themes
├── script.js           # Stopwatch logic and functionality
└── README.md           # Project documentation
```

### File Descriptions

- **index.html**: Semantic HTML structure with title, timer, buttons, and lap list
- **style.css**: Complete styling including dark/light themes, animations, and responsive design
- **script.js**: Core functionality including timer logic, lap tracking, and performance analysis

## 🔧 Technical Details

### Timer Accuracy
- **Interval**: 10ms (100 updates per second)
- **Precision**: Milliseconds displayed as centiseconds (00-99)
- **Format**: MM:SS:MS (Minutes:Seconds:Milliseconds)

### Time Calculation
- All lap times stored in milliseconds for precise calculations
- Split times calculated as: `currentLapTime - previousLapTime`
- First lap split time equals lap time

### Performance Analysis Algorithm
- Compares all lap split times in milliseconds
- Identifies minimum (fastest) and maximum (slowest) values
- Updates highlights dynamically on each new lap

### State Management
- Prevents multiple interval instances
- Button states managed based on timer status
- Disabled buttons when not applicable

### Local Storage
- Theme preference saved as `stopwatchTheme`
- Persists across browser sessions
- Default: Dark mode

## 🌐 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome  | 90+     | ✅ Fully Supported |
| Firefox | 88+     | ✅ Fully Supported |
| Safari  | 14+     | ✅ Fully Supported |
| Edge    | 90+     | ✅ Fully Supported |

## 🎨 Theme Support

### Dark Mode (Default)
- Background: Deep blue-gray (#222242)
- Timer Circle: Dark blue (#151538) with golden glow
- Text: White with high contrast
- Accents: Golden yellow (#f6b400)

### Light Mode
- Background: Soft off-white gradient (#f6f7fb)
- Timer Circle: White with glassmorphism effect
- Text: Dark gray/navy for readability
- Accents: Soft golden tones
- Cards: White with subtle shadows

## 📱 Responsive Design

### Desktop
- Full-width layout with centered content
- Maximum width: 500px
- Comfortable spacing and sizing

### Tablet (≤600px)
- Adjusted font sizes
- Optimized button spacing
- Vertical button stacking

### Mobile (≤480px)
- Compact layout
- Smaller timer circle
- Optimized touch targets
- Reduced spacing

## 🎯 Key Features Breakdown

### 1. Timer Functionality
- ✅ 10ms precision timing
- ✅ Start/Stop/Reset controls
- ✅ Status text updates
- ✅ Button state management

### 2. Lap Tracking
- ✅ Record multiple laps
- ✅ Split time calculation
- ✅ Scrollable lap list
- ✅ Clear formatting

### 3. Performance Analysis
- ✅ Fastest lap detection
- ✅ Slowest lap detection
- ✅ Visual highlighting
- ✅ Real-time updates

### 4. UI/UX
- ✅ Dark/Light themes
- ✅ Theme persistence
- ✅ Smooth animations
- ✅ Responsive design
- ✅ Modern aesthetics

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with:
  - Flexbox layout
  - CSS Variables
  - Animations & Transitions
  - Media Queries
  - Custom Scrollbars
- **JavaScript (ES6+)**: 
  - Vanilla JavaScript
  - DOM Manipulation
  - LocalStorage API
  - setInterval/clearInterval

## 📝 Code Quality

- **No Dependencies**: Pure vanilla JavaScript
- **No Frameworks**: Built from scratch
- **Clean Code**: Readable and maintainable
- **Semantic HTML**: Proper element usage
- **Organized CSS**: Logical structure with variables
- **Beginner-Friendly**: Suitable for academic projects

## 🎓 Academic Project Notes

This project demonstrates:
- DOM manipulation and event handling
- State management without frameworks
- CSS animations and transitions
- Responsive web design principles
- LocalStorage API usage
- Time calculation algorithms
- Performance optimization techniques

## 📄 License

This project is created for educational purposes. Feel free to use and modify as needed.

## 👤 Author

Created as part of ELEC3 Final Project - Stopwatch Application

---

**Enjoy timing your activities with precision! ⏱️**

