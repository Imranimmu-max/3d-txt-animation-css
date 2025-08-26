class FallingLoveEffect {
    constructor() {
        this.container = document.querySelector('.falling-elements');
        this.texts = ['Love u', 'Love U', 'love u', 'LOVE U'];
        this.hearts = ['❤️', '💖', '💕', '♥️'];
        this.init();
    }

    init() {
        // Create initial elements
        this.createMultipleElements();
        
        // Continuously create new elements
        setInterval(() => {
            this.createFallingText();
        }, 800);

        setInterval(() => {
            this.createFallingHeart();
        }, 1200);
    }

    createMultipleElements() {
        // Create initial batch of elements
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createFallingText();
            }, i * 200);
        }

        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createFallingHeart();
            }, i * 300);
        }
    }

    createFallingText() {
        const textElement = document.createElement('div');
        textElement.className = 'falling-text';
        
        // Random text
        textElement.textContent = this.texts[Math.floor(Math.random() * this.texts.length)];
        
        // Random size
        const sizes = ['small', 'medium', 'large', 'extra-large'];
        const sizeWeights = [0.4, 0.3, 0.2, 0.1];
        const size = this.getWeightedRandom(sizes, sizeWeights);
        textElement.classList.add(size);
        
        // Random horizontal position
        textElement.style.left = Math.random() * (window.innerWidth - 100) + 'px';
        
        // Random animation delay
        textElement.style.animationDelay = Math.random() * 2 + 's';
        
        this.container.appendChild(textElement);
        
        // Remove element after animation
        setTimeout(() => {
            if (textElement.parentNode) {
                textElement.parentNode.removeChild(textElement);
            }
        }, 15000);
    }

    createFallingHeart() {
        const heartElement = document.createElement('div');
        heartElement.className = 'falling-heart';
        
        // Random heart
        heartElement.textContent = this.hearts[Math.floor(Math.random() * this.hearts.length)];
        
        // Random size
        const sizes = ['small', 'medium', 'large'];
        heartElement.classList.add(sizes[Math.floor(Math.random() * sizes.length)]);
        
        // Random horizontal position
        heartElement.style.left = Math.random() * (window.innerWidth - 50) + 'px';
        
        // Random animation delay
        heartElement.style.animationDelay = Math.random() * 3 + 's';
        
        this.container.appendChild(heartElement);
        
        // Remove element after animation
        setTimeout(() => {
            if (heartElement.parentNode) {
                heartElement.parentNode.removeChild(heartElement);
            }
        }, 13000);
    }

    getWeightedRandom(items, weights) {
        const random = Math.random();
        let weightSum = 0;
        
        for (let i = 0; i < items.length; i++) {
            weightSum += weights[i];
            if (random < weightSum) {
                return items[i];
            }
        }
        
        return items[items.length - 1];
    }
}

// Initialize the effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    new FallingLoveEffect();
});
