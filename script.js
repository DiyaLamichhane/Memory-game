class MemoryGame {
    constructor() {
        this.cards = [];
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
        this.score = 0;
        this.timer = 0;
        this.gameStarted = false;
        this.gameInterval = null;
        
        // Card symbols (emojis for beginner-friendly visual appeal)
        this.symbols = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
        
        this.initializeGame();
        this.bindEvents();
        this.loadScores();
    }

    initializeGame() {
        this.createCards();
        this.renderCards();
        this.resetStats();
    }

    createCards() {
        this.cards = [];
        // Create pairs of cards
        for (let i = 0; i < this.symbols.length; i++) {
            this.cards.push({
                id: i * 2,
                symbol: this.symbols[i],
                isFlipped: false,
                isMatched: false
            });
            this.cards.push({
                id: i * 2 + 1,
                symbol: this.symbols[i],
                isFlipped: false,
                isMatched: false
            });
        }
        // Shuffle cards
        this.shuffleCards();
    }

    shuffleCards() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
    }

    renderCards() {
        const gameBoard = document.getElementById('game-board');
        gameBoard.innerHTML = '';
        
        this.cards.forEach((card, index) => {
            const cardElement = document.createElement('div');
            cardElement.className = 'card';
            cardElement.dataset.index = index;
            
            cardElement.innerHTML = `
                <div class="card-front">?</div>
                <div class="card-back">${card.symbol}</div>
            `;
            
            cardElement.addEventListener('click', () => this.flipCard(index));
            gameBoard.appendChild(cardElement);
        });
    }

    flipCard(index) {
        const card = this.cards[index];
        const cardElement = document.querySelector(`[data-index="${index}"]`);
        
        // Prevent flipping if game conditions aren't met
        if (!this.gameStarted) {
            this.startTimer();
            this.gameStarted = true;
        }
        
        if (card.isFlipped || card.isMatched || this.flippedCards.length >= 2) {
            return;
        }

        // Flip the card
        card.isFlipped = true;
        cardElement.classList.add('flipped');
        this.flippedCards.push(index);

        // Check for match when two cards are flipped
        if (this.flippedCards.length === 2) {
            this.moves++;
            this.updateMoves();
            setTimeout(() => this.checkMatch(), 1000);
        }
    }

    checkMatch() {
        const [firstIndex, secondIndex] = this.flippedCards;
        const firstCard = this.cards[firstIndex];
        const secondCard = this.cards[secondIndex];
        
        if (firstCard.symbol === secondCard.symbol) {
            // Match found
            firstCard.isMatched = true;
            secondCard.isMatched = true;
            
            const firstElement = document.querySelector(`[data-index="${firstIndex}"]`);
            const secondElement = document.querySelector(`[data-index="${secondIndex}"]`);
            
            firstElement.classList.add('matched');
            secondElement.classList.add('matched');
            
            this.matchedPairs++;
            this.updateScore();
            
            // Check if game is complete
            if (this.matchedPairs === this.symbols.length) {
                this.endGame();
            }
        } else {
            // No match - flip cards back
            firstCard.isFlipped = false;
            secondCard.isFlipped = false;
            
            const firstElement = document.querySelector(`[data-index="${firstIndex}"]`);
            const secondElement = document.querySelector(`[data-index="${secondIndex}"]`);
            
            firstElement.classList.remove('flipped');
            secondElement.classList.remove('flipped');
        }
        
        this.flippedCards = [];
    }

    startTimer() {
        this.gameInterval = setInterval(() => {
            this.timer++;
            this.updateTimer();
        }, 1000);
    }

    updateTimer() {
        const minutes = Math.floor(this.timer / 60);
        const seconds = this.timer % 60;
        document.getElementById('timer').textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    updateMoves() {
        document.getElementById('moves').textContent = this.moves;
    }

    updateScore() {
        // Score calculation: base points minus time penalty and move penalty
        this.score = Math.max(0, 1000 - (this.timer * 2) - (this.moves * 10) + (this.matchedPairs * 100));
        document.getElementById('score').textContent = this.score;
    }

    resetStats() {
        this.moves = 0;
        this.timer = 0;
        this.score = 0;
        this.matchedPairs = 0;
        this.gameStarted = false;
        this.flippedCards = [];
        
        if (this.gameInterval) {
            clearInterval(this.gameInterval);
        }
        
        this.updateMoves();
        this.updateTimer();
        this.updateScore();
    }

    endGame() {
        clearInterval(this.gameInterval);
        
        // Update final stats
        document.getElementById('final-moves').textContent = this.moves;
        document.getElementById('final-time').textContent = document.getElementById('timer').textContent;
        document.getElementById('final-score').textContent = this.score;
        
        // Show game over screen
        document.getElementById('game-over').classList.remove('hidden');
    }

    newGame() {
        document.getElementById('game-over').classList.add('hidden');
        this.resetStats();
        this.createCards();
        this.renderCards();
    }

    async submitScore() {
        const playerName = document.getElementById('player-name').value.trim();
        
        if (!playerName) {
            alert('Please enter your name!');
            return;
        }

        try {
            // Get existing scores from localStorage
            const existingScores = JSON.parse(localStorage.getItem('memoryGameScores') || '[]');
            
            // Create new score object
            const newScore = {
                name: playerName,
                score: this.score,
                moves: this.moves,
                time: this.timer,
                date: new Date().toISOString()
            };
            
            // Add new score
            existingScores.push(newScore);
            
            // Sort by score (highest first)
            existingScores.sort((a, b) => b.score - a.score);
            
            // Keep only top 10 scores
            const topScores = existingScores.slice(0, 10);
            
            // Save to localStorage
            localStorage.setItem('memoryGameScores', JSON.stringify(topScores));
            
            alert('Score saved successfully!');
            this.loadScores();
            document.getElementById('game-over').classList.add('hidden');
            document.getElementById('player-name').value = '';
            
        } catch (error) {
            console.error('Error saving score:', error);
            alert('Error saving score. Please try again.');
        }
    }

    loadScores() {
        try {
            const scores = JSON.parse(localStorage.getItem('memoryGameScores') || '[]');
            
            const scoresList = document.getElementById('scores-list');
            scoresList.innerHTML = '';
            
            if (scores.length === 0) {
                scoresList.innerHTML = '<p>No scores yet. Be the first!</p>';
                return;
            }
            
            scores.forEach((score, index) => {
                const scoreItem = document.createElement('div');
                scoreItem.className = 'score-item';
                const minutes = Math.floor(score.time / 60);
                const seconds = score.time % 60;
                const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`;
                
                scoreItem.innerHTML = `
                    <span>${index + 1}. ${score.name}</span>
                    <span>${score.score} pts (${score.moves} moves, ${timeString})</span>
                `;
                scoresList.appendChild(scoreItem);
            });
        } catch (error) {
            console.error('Error loading scores:', error);
            document.getElementById('scores-list').innerHTML = '<p>Error loading scores.</p>';
        }
    }

    bindEvents() {
        document.getElementById('new-game').addEventListener('click', () => this.newGame());
        document.getElementById('submit-score').addEventListener('click', () => this.submitScore());
        
        // Allow Enter key to submit score
        document.getElementById('player-name').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.submitScore();
            }
        });
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MemoryGame();
});