// 1. Dynamic Background Hearts
function createFloatingHearts() {
    const container = document.getElementById('background-hearts');
    const heartCount = 25;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤';
        
        // Random positioning and animation delays
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 4 + 5) + 's';
        heart.style.animationDelay = (Math.random() * 3) + 's';
        heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
        
        container.appendChild(heart);
    }
}

// 2. Create Sparkles Effect
function createSparkles() {
    const container = document.getElementById('sparkles');
    const sparkleCount = 30;

    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.animationDelay = (Math.random() * 3) + 's';
        sparkle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        container.appendChild(sparkle);
    }
}

// Initialize background effects
createFloatingHearts();
createSparkles();

// 3. Button Logic
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const dodgeCounter = document.getElementById('dodge-counter');

let dodgeCount = 0;
let yesBtnScale = 1;
const SCALE_INCREMENT = 0.15;

// Get safe boundaries for the "No" button
function getSafeBoundaries() {
    const card = document.querySelector('.card');
    const cardRect = card.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Add more padding to ensure button stays well within card
    const padding = 30;
    
    return {
        minX: cardRect.left + padding,
        maxX: cardRect.right - btnRect.width - padding,
        minY: cardRect.top + padding + 200, // Below the GIF and text
        maxY: cardRect.bottom - btnRect.height - padding - 100 // Above the counter
    };
}

function dodgeButton() {
    dodgeCount++;
    
    // Add moving class on first dodge
    if (dodgeCount === 1) {
        noBtn.classList.add('moving');
        yesBtn.classList.add('growing');
    }
    
    // Grow the Yes button - IMPORTANT: preserve hover transform
    yesBtnScale += SCALE_INCREMENT;
    yesBtn.style.transform = `scale(${yesBtnScale})`;
    yesBtn.style.transformOrigin = 'center';
    
    // Update counter with playful messages
    const messages = [
        "Come on, you know you want to say yes! 😏",
        "The No button is trying to escape! 🏃",
        "Why are you running? 😅",
        "Just click Yes already! 💕",
        "The No button is getting tired... 😴",
        "Yes is getting bigger for a reason! 👀",
        "This is hilarious but just say Yes! 😂",
        "I see what you're doing... 🤨",
        "The Yes button is taking over! 😎",
        "Resistance is futile! 💖"
    ];
    
    const messageIndex = Math.min(dodgeCount - 1, messages.length - 1);
    dodgeCounter.textContent = messages[messageIndex];
    dodgeCounter.classList.add('visible');
    
    // Get safe boundaries
    const boundaries = getSafeBoundaries();
    
    // Calculate new position within safe boundaries
    const newX = Math.random() * (boundaries.maxX - boundaries.minX) + boundaries.minX;
    const newY = Math.random() * (boundaries.maxY - boundaries.minY) + boundaries.minY;
    
    // Apply new position
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
    
    // Add wiggle animation
    noBtn.classList.add('dodging');
    setTimeout(() => {
        noBtn.classList.remove('dodging');
    }, 300);
    
    // After 5 dodges, make the No button smaller
    if (dodgeCount >= 5) {
        const shrinkScale = Math.max(0.7, 1 - (dodgeCount - 5) * 0.05);
        noBtn.style.transform = `scale(${shrinkScale})`;
    }
    
    // After 10 dodges, make it super hard to click
    if (dodgeCount >= 10) {
        noBtn.style.opacity = '0.5';
        dodgeCounter.textContent = "Fine, you win... Just kidding! Click YES! 😄";
    }
}

// 4. Celebration Function
function celebrate() {
    const content = document.getElementById('content-area');
    const success = document.getElementById('success-content');
    
    // Hide original content
    content.style.display = 'none';
    
    // Show success content
    success.classList.remove('hidden');
    
    // Epic Confetti Celebration
    const duration = 4 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { 
        startVelocity: 30, 
        spread: 360, 
        ticks: 60, 
        zIndex: 1000,
        colors: ['#ff4d6d', '#ff8fa3', '#ffc2d1', '#ffffff', '#ffccd5']
    };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        // Burst from multiple points
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
        }));
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
        }));
    }, 250);
    
    // Add extra heart confetti
    setTimeout(() => {
        confetti({
            particleCount: 100,
            spread: 160,
            origin: { y: 0.6 },
            colors: ['#ff4d6d', '#ff8fa3'],
            shapes: ['circle'],
            scalar: 1.2
        });
    }, 500);
}

// Event Listeners
// Desktop: Hover to dodge
noBtn.addEventListener('mouseover', dodgeButton);

// Mobile: Touch to dodge  
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    dodgeButton();
});

// Click on No button (in case it gets clicked)
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    dodgeButton();
});

// Also trigger dodge when mouse enters the No button area (more aggressive)
noBtn.addEventListener('mouseenter', dodgeButton);

// Yes button click
yesBtn.addEventListener('click', celebrate);

// Responsive adjustments on window resize
window.addEventListener('resize', () => {
    // Reset No button position if it's outside safe boundaries
    if (noBtn.classList.contains('moving')) {
        const boundaries = getSafeBoundaries();
        const currentX = parseFloat(noBtn.style.left);
        const currentY = parseFloat(noBtn.style.top);
        
        if (currentX < boundaries.minX || currentX > boundaries.maxX ||
            currentY < boundaries.minY || currentY > boundaries.maxY) {
            // Reset to relative positioning on small screens
            if (window.innerWidth < 400) {
                noBtn.classList.remove('moving');
                noBtn.style.left = 'auto';
                noBtn.style.top = 'auto';
            }
        }
    }
});