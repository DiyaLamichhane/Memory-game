# Memory Card Game

A beginner-friendly memory card game built with HTML, CSS, and JavaScript.

## Features

- **Interactive Gameplay**: Flip cards to find matching pairs
- **Visual Appeal**: Colorful design with emoji symbols
- **Score System**: Points based on time and moves
- **Local Leaderboard**: Save and view top scores using localStorage
- **Responsive Design**: Works on desktop and mobile devices
- **Game Statistics**: Track moves, time, and score

## How to Play

1. Click on cards to flip them and reveal the symbols
2. Try to find matching pairs by remembering card positions
3. Match all pairs to complete the game
4. Your score is calculated based on time taken and number of moves
5. Enter your name to save your score to the local leaderboard

## Setup Instructions

### Requirements
- Modern web browser with JavaScript enabled
- No server required - runs entirely in the browser!

### Installation

1. **Download the files** to any folder on your computer
2. **Open `index.html`** in your web browser
3. **Start playing!** - No additional setup needed

### Running the Game

Simply double-click `index.html` or drag it into your browser. The game will work immediately without any server setup.

## File Structure

```
memory-card-game/
├── index.html          # Main game page
├── style.css           # Game styling
├── script.js           # Game logic and localStorage handling
└── README.md           # This file
```

## Game Mechanics

### Scoring System
- Base score: 1000 points
- Time penalty: -2 points per second
- Move penalty: -10 points per move
- Match bonus: +100 points per pair

### Card Symbols
The game uses 8 different emoji symbols:
- 🐶 Dog
- 🐱 Cat  
- 🐭 Mouse
- 🐹 Hamster
- 🐰 Rabbit
- 🦊 Fox
- 🐻 Bear
- 🐼 Panda

### Data Storage
Scores are saved locally in your browser using localStorage. This means:
- Scores persist between browser sessions
- Scores are specific to each browser/device
- No internet connection required
- Data stays private on your device

## Customization

### Adding More Cards
To increase difficulty, modify the `symbols` array in `script.js`:

```javascript
this.symbols = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐸', '🐵'];
```

### Changing Grid Size
Modify the CSS grid in `style.css`:

```css
.game-board {
    grid-template-columns: repeat(5, 1fr); /* Change 4 to desired columns */
}
```

### Adjusting Scoring
Modify the scoring formula in the `updateScore()` method in `script.js`.

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Troubleshooting

### Scores Not Saving
1. Ensure JavaScript is enabled in your browser
2. Check that localStorage is not disabled
3. Try clearing browser cache and reload the page

### Game Not Loading
1. Ensure all files are in the same directory
2. Check that JavaScript is enabled in your browser
3. Open browser developer tools (F12) to check for errors

### Clearing Saved Scores
To reset the leaderboard, open browser developer tools (F12) and run:
```javascript
localStorage.removeItem('memoryGameScores');
```

## License

This project is open source and available under the MIT License.