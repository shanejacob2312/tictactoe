# Tic-Tac-Toe Game

A modern, responsive, and feature-rich Tic-Tac-Toe game built with HTML, CSS, and JavaScript. This project demonstrates advanced front-end development skills with a focus on user experience, accessibility, and modern web technologies.

## 🎮 Features

### Core Gameplay
- **Classic 3x3 Tic-Tac-Toe gameplay** with two players (X and O)
- **Turn-based gameplay** with clear visual indicators
- **Win detection** for rows, columns, and diagonals
- **Tie game detection** when the board is full
- **Game reset functionality** to start new rounds

### User Interface
- **Modern, responsive design** that works on desktop and mobile devices
- **Beautiful animations** and visual feedback for player interactions
- **Real-time game status** showing current player's turn
- **Player indicators** with active state highlighting
- **Winning cell highlighting** with pulsing animation
- **Modal dialogs** for game results with smooth animations

### Advanced Features
- **Game statistics tracking** (X wins, O wins, ties)
- **Persistent statistics** using localStorage
- **Accessibility features** including keyboard navigation and focus management
- **Mobile optimization** with touch support and haptic feedback
- **Responsive design** that adapts to different screen sizes
- **Easter egg** (Konami code: ↑↑↓↓←→←→BA)

### Technical Features
- **Object-oriented JavaScript** with ES6+ classes
- **Event-driven architecture** with comprehensive event handling
- **Error handling** and graceful degradation
- **Performance optimized** with efficient DOM manipulation
- **Cross-browser compatibility** with modern web standards

## 🚀 How to Play

1. **Open the game** by opening `index.html` in a web browser
2. **Player X goes first** (indicated by the active player highlight)
3. **Click on any empty cell** to place your symbol
4. **Take turns** with Player O until someone wins or the game ties
5. **Win by getting three in a row** (horizontally, vertically, or diagonally)
6. **Start a new game** by clicking the "New Game" button
7. **View your statistics** at the bottom of the game board

## 📱 Responsive Design

The game is fully responsive and optimized for:
- **Desktop computers** (1200px+)
- **Tablets** (768px - 1199px)
- **Mobile phones** (320px - 767px)

The layout automatically adjusts to provide the best experience on any device.

## 🎨 Design Features

### Visual Design
- **Gradient backgrounds** with modern color schemes
- **Card-based layout** with subtle shadows and rounded corners
- **Smooth animations** for all interactive elements
- **Consistent typography** using Google Fonts (Poppins)
- **Color-coded players** (Red for X, Blue for O)

### Animations
- **Pop-in animation** when placing symbols
- **Hover effects** on interactive elements
- **Winning cell pulse** animation
- **Modal slide-in** and fade effects
- **Button hover** and active states

## 🔧 Technical Implementation

### HTML Structure
- **Semantic HTML5** with proper heading hierarchy
- **Accessible markup** with ARIA labels and roles
- **Grid-based layout** for the game board
- **Modal structure** for game results

### CSS Features
- **CSS Grid** for responsive game board layout
- **Flexbox** for player indicators and statistics
- **CSS Custom Properties** for consistent theming
- **Media queries** for responsive breakpoints
- **CSS animations** and transitions
- **Backdrop filters** for modern visual effects

### JavaScript Architecture
- **ES6+ Class-based** implementation
- **Event-driven programming** with comprehensive event handling
- **State management** for game logic and statistics
- **Local storage** for persistent data
- **Error handling** and graceful degradation
- **Modular design** with clear separation of concerns

## 🎯 Game Logic

### Win Detection
The game checks for wins in 8 possible combinations:
- **3 horizontal rows** (0-1-2, 3-4-5, 6-7-8)
- **3 vertical columns** (0-3-6, 1-4-7, 2-5-8)
- **2 diagonals** (0-4-8, 2-4-6)

### Game State Management
- **Board state** tracked as an array of 9 elements
- **Current player** alternates between X and O
- **Game status** (active/inactive) prevents moves after game end
- **Statistics persistence** across browser sessions

## 🔍 Accessibility Features

- **Keyboard navigation** support (Enter, Space, Escape)
- **Focus management** for modal dialogs
- **Screen reader** friendly markup
- **High contrast** color schemes
- **Touch-friendly** interface for mobile devices
- **Haptic feedback** on supported devices

## 📊 Browser Support

The game is compatible with all modern browsers:
- **Chrome** 60+
- **Firefox** 55+
- **Safari** 12+
- **Edge** 79+

## 🛠️ Development

### File Structure
```
tictactoe/
├── index.html      # Main HTML structure
├── styles.css      # CSS styling and animations
├── script.js       # JavaScript game logic
└── README.md       # Project documentation
```

### Key Functions

#### Game Logic
- `makeMove(index)` - Places a move on the board
- `checkWin()` - Detects winning combinations
- `checkTie()` - Checks for tie game
- `switchPlayer()` - Alternates between players

#### UI Management
- `updateDisplay()` - Updates all UI elements
- `showWinnerModal()` - Displays win dialog
- `showTieModal()` - Displays tie dialog
- `resetGame()` - Resets game state

#### Data Persistence
- `saveStats()` - Saves statistics to localStorage
- `loadStats()` - Loads statistics from localStorage

## 🎉 Easter Eggs

Try entering the **Konami Code** (↑↑↓↓←→←→BA) to activate a special rainbow animation on the title!

## 📝 Future Enhancements

Potential features for future versions:
- **AI opponent** with different difficulty levels
- **Sound effects** and background music
- **Custom themes** and color schemes
- **Multiplayer support** over the network
- **Game history** and replay functionality
- **Achievement system** for milestones

## 🤝 Contributing

This project is open for educational purposes. Feel free to:
- **Fork the repository**
- **Submit issues** for bugs or feature requests
- **Create pull requests** for improvements
- **Share feedback** and suggestions

## 📄 License

This project is created for educational purposes and is free to use and modify.

---

**Enjoy playing Tic-Tac-Toe! 🎮**

*Built with ❤️ using HTML, CSS, and JavaScript*
