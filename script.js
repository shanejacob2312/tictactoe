// Tic-Tac-Toe Game JavaScript
// Game state management and logic

class TicTacToe {
    constructor() {
        // Game state variables
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.winningCombinations = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];
        
        // Statistics tracking
        this.stats = {
            xWins: 0,
            oWins: 0,
            ties: 0
        };
        
        // DOM elements
        this.elements = {
            board: document.getElementById('gameBoard'),
            cells: document.querySelectorAll('.cell'),
            statusMessage: document.getElementById('statusMessage'),
            playerX: document.getElementById('playerX'),
            playerO: document.getElementById('playerO'),
            resetBtn: document.getElementById('resetBtn'),
            winnerModal: document.getElementById('winnerModal'),
            modalTitle: document.getElementById('modalTitle'),
            modalMessage: document.getElementById('modalMessage'),
            playAgainBtn: document.getElementById('playAgainBtn'),
            xWins: document.getElementById('xWins'),
            oWins: document.getElementById('oWins'),
            ties: document.getElementById('ties')
        };
        
        // Initialize the game
        this.initializeGame();
    }
    
    /**
     * Initialize the game and set up event listeners
     */
    initializeGame() {
        this.setupEventListeners();
        this.updateDisplay();
        this.loadStats();
    }
    
    /**
     * Set up all event listeners for the game
     */
    setupEventListeners() {
        // Cell click events
        this.elements.cells.forEach((cell, index) => {
            cell.addEventListener('click', () => this.handleCellClick(index));
            cell.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleCellClick(index);
                }
            });
        });
        
        // Reset button
        this.elements.resetBtn.addEventListener('click', () => this.resetGame());
        
        // Modal play again button
        this.elements.playAgainBtn.addEventListener('click', () => this.closeModal());
        
        // Modal overlay click to close
        this.elements.winnerModal.addEventListener('click', (e) => {
            if (e.target === this.elements.winnerModal) {
                this.closeModal();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }
    
    /**
     * Handle cell click events
     * @param {number} index - The index of the clicked cell
     */
    handleCellClick(index) {
        // Check if the cell is empty and game is active
        if (this.board[index] === '' && this.gameActive) {
            this.makeMove(index);
        }
    }
    
    /**
     * Make a move on the board
     * @param {number} index - The index where to place the move
     */
    makeMove(index) {
        // Place the current player's symbol
        this.board[index] = this.currentPlayer;
        
        // Update the cell display
        const cell = this.elements.cells[index];
        cell.textContent = this.currentPlayer;
        cell.classList.add(this.currentPlayer.toLowerCase());
        
        // Check for win or tie
        if (this.checkWin()) {
            this.handleGameEnd('win');
        } else if (this.checkTie()) {
            this.handleGameEnd('tie');
        } else {
            // Switch players and continue
            this.switchPlayer();
        }
    }
    
    /**
     * Check if the current player has won
     * @returns {boolean} True if there's a winner
     */
    checkWin() {
        for (const combination of this.winningCombinations) {
            const [a, b, c] = combination;
            if (this.board[a] && 
                this.board[a] === this.board[b] && 
                this.board[a] === this.board[c]) {
                
                // Highlight winning cells
                this.highlightWinningCells(combination);
                return true;
            }
        }
        return false;
    }
    
    /**
     * Highlight the winning cells with animation
     * @param {Array} combination - Array of winning cell indices
     */
    highlightWinningCells(combination) {
        combination.forEach(index => {
            this.elements.cells[index].classList.add('winning');
        });
    }
    
    /**
     * Check if the game is a tie
     * @returns {boolean} True if the game is a tie
     */
    checkTie() {
        return this.board.every(cell => cell !== '');
    }
    
    /**
     * Handle game end (win or tie)
     * @param {string} result - 'win' or 'tie'
     */
    handleGameEnd(result) {
        this.gameActive = false;
        
        if (result === 'win') {
            // Update statistics
            if (this.currentPlayer === 'X') {
                this.stats.xWins++;
            } else {
                this.stats.oWins++;
            }
            
            // Show winner modal
            this.showWinnerModal(this.currentPlayer);
        } else {
            // Update tie statistics
            this.stats.ties++;
            this.showTieModal();
        }
        
        // Update display and save stats
        this.updateDisplay();
        this.saveStats();
        
        // Disable all cells
        this.disableCells();
    }
    
    /**
     * Switch to the next player
     */
    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        this.updateDisplay();
    }
    
    /**
     * Update the game display
     */
    updateDisplay() {
        // Update status message
        if (this.gameActive) {
            this.elements.statusMessage.textContent = `Player ${this.currentPlayer}'s Turn`;
        }
        
        // Update player indicators
        this.elements.playerX.classList.toggle('active', this.currentPlayer === 'X' && this.gameActive);
        this.elements.playerO.classList.toggle('active', this.currentPlayer === 'O' && this.gameActive);
        
        // Update statistics display
        this.elements.xWins.textContent = this.stats.xWins;
        this.elements.oWins.textContent = this.stats.oWins;
        this.elements.ties.textContent = this.stats.ties;
    }
    
    /**
     * Show winner modal
     * @param {string} winner - The winning player ('X' or 'O')
     */
    showWinnerModal(winner) {
        this.elements.modalTitle.textContent = '🎉 Game Over! 🎉';
        this.elements.modalMessage.textContent = `Player ${winner} wins!`;
        this.elements.winnerModal.classList.add('show');
    }
    
    /**
     * Show tie modal
     */
    showTieModal() {
        this.elements.modalTitle.textContent = '🤝 It\'s a Tie! 🤝';
        this.elements.modalMessage.textContent = 'No one wins this round.';
        this.elements.winnerModal.classList.add('show');
    }
    
    /**
     * Close the modal
     */
    closeModal() {
        this.elements.winnerModal.classList.remove('show');
        this.resetGame();
    }
    
    /**
     * Disable all cells (prevent further moves)
     */
    disableCells() {
        this.elements.cells.forEach(cell => {
            cell.classList.add('disabled');
        });
    }
    
    /**
     * Reset the game to initial state
     */
    resetGame() {
        // Reset game state
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        
        // Clear board display
        this.elements.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'winning', 'disabled');
        });
        
        // Update display
        this.updateDisplay();
    }
    
    /**
     * Save game statistics to localStorage
     */
    saveStats() {
        try {
            localStorage.setItem('tictactoe-stats', JSON.stringify(this.stats));
        } catch (error) {
            console.warn('Could not save statistics:', error);
        }
    }
    
    /**
     * Load game statistics from localStorage
     */
    loadStats() {
        try {
            const savedStats = localStorage.getItem('tictactoe-stats');
            if (savedStats) {
                this.stats = { ...this.stats, ...JSON.parse(savedStats) };
                this.updateDisplay();
            }
        } catch (error) {
            console.warn('Could not load statistics:', error);
        }
    }
    
    /**
     * Get current game state for debugging
     * @returns {Object} Current game state
     */
    getGameState() {
        return {
            board: [...this.board],
            currentPlayer: this.currentPlayer,
            gameActive: this.gameActive,
            stats: { ...this.stats }
        };
    }
}

// Utility functions

/**
 * Add smooth scrolling and focus management
 */
function enhanceAccessibility() {
    // Smooth scrolling for better UX
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Focus management for modal
    const modal = document.getElementById('winnerModal');
    const playAgainBtn = document.getElementById('playAgainBtn');
    
    if (modal && playAgainBtn) {
        // Focus the play again button when modal opens
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (modal.classList.contains('show')) {
                        playAgainBtn.focus();
                    }
                }
            });
        });
        
        observer.observe(modal, { attributes: true });
    }
}

/**
 * Add touch support for mobile devices
 */
function addTouchSupport() {
    // Prevent double-tap zoom on mobile
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (event) => {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

/**
 * Add haptic feedback for mobile devices (if supported)
 */
function addHapticFeedback() {
    if ('vibrate' in navigator) {
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.addEventListener('click', () => {
                navigator.vibrate(50);
            });
        });
    }
}

/**
 * Initialize the game when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', () => {
    // Create and start the game
    const game = new TicTacToe();
    
    // Enhance accessibility
    enhanceAccessibility();
    
    // Add mobile support
    addTouchSupport();
    addHapticFeedback();
    
    // Make game instance globally available for debugging
    window.tictactoeGame = game;
    
    // Add some fun Easter eggs
    addEasterEggs();
});

/**
 * Add some fun Easter eggs to the game
 */
function addEasterEggs() {
    // Konami code easter egg
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.keyCode);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            activateEasterEgg();
        }
    });
}

/**
 * Activate the Konami code easter egg
 */
function activateEasterEgg() {
    const title = document.querySelector('h1');
    if (title) {
        title.style.animation = 'rainbow 2s linear infinite';
        title.textContent = '🎮 Tic-Tac-Toe Pro 🎮';
        
        // Add rainbow animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rainbow {
                0% { color: #ff0000; }
                14% { color: #ff7f00; }
                28% { color: #ffff00; }
                42% { color: #00ff00; }
                57% { color: #0000ff; }
                71% { color: #4b0082; }
                85% { color: #9400d3; }
                100% { color: #ff0000; }
            }
        `;
        document.head.appendChild(style);
        
        // Reset after 5 seconds
        setTimeout(() => {
            title.style.animation = '';
            title.textContent = 'Tic-Tac-Toe';
        }, 5000);
    }
}

// Export for testing purposes (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TicTacToe;
}
