// ===== GLOBAL VARIABLES =====
let currentScreen = 1;
let heartsCollected = 0;
const totalHearts = 10;
let gameStarted = false;
let noButtonAttempts = 0;

// Love reasons for the heart clicker game
const loveReasons = [
    "I love your beautiful smile 💕",
    "I love how you care for me",
    "I love when you call me yours",
    "I love your laugh - it's my favorite sound",
    "I love how you understand me",
    "I love our silly conversations",
    "I love how you make everything better",
    "I love your patience with me",
    "I love being your person",
    "I love us, bakudi 💕"
];

// Runaway button messages
const runawayMessages = [
    "Nice try! 😏",
    "Nope! Can't escape love!",
    "Bakudi please! 🥺",
    "You can't click me!",
    "I'm too fast for you!",
    "Love always wins! 💕",
    "Keep trying! 😄",
    "Almost got me!",
    "Not today!",
    "Okay okay, I give up..."
];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initFloatingHearts();
    initNavigation();
    initTypingAnimation();
    initMusicToggle();
    initMemoryCarousel();
    initAngryChoice();
    initLoveChoice();
    initReplayButton();
});

// ===== FLOATING HEARTS BACKGROUND =====
function initFloatingHearts() {
    const heartsBg = document.getElementById('heartsBg');
    const heartEmojis = ['💕', '💗', '💖', '💓', '❤️', '🩷'];

    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
        heartsBg.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 13000);
    }

    // Create hearts periodically
    setInterval(createHeart, 500);

    // Create initial hearts
    for (let i = 0; i < 10; i++) {
        setTimeout(createHeart, i * 200);
    }
}

// ===== NAVIGATION =====
function initNavigation() {
    // Navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const nextScreen = btn.dataset.next;
            const prevScreen = btn.dataset.prev;

            if (nextScreen) {
                goToScreen(parseInt(nextScreen));
            } else if (prevScreen) {
                goToScreen(parseInt(prevScreen));
            }
        });
    });

    // Start button
    const startBtn = document.getElementById('startBtn');
    if (startBtn) {
        startBtn.addEventListener('click', function(e) {
            console.log('Button clicked!');
            e.preventDefault();
            goToScreen(2);
        });
    } else {
        console.log('Start button not found!');
    }
}

function goToScreen(screenNum) {
    // Hide current screen
    document.querySelector('.screen.active')?.classList.remove('active');

    // Show new screen
    const newScreen = document.getElementById(`screen${screenNum}`);
    if (newScreen) {
        newScreen.classList.add('active');
        currentScreen = screenNum;

        // Special actions for specific screens
        if (screenNum === 7 && !gameStarted) {
            startHeartGame();
        }

        if (screenNum === 10) {
            triggerConfetti();
            createFinalHearts();
        }
    }
}

// ===== TYPING ANIMATION =====
function initTypingAnimation() {
    const welcomeText = document.getElementById('welcomeText');
    const startBtn = document.getElementById('startBtn');
    const text = "Hello mam <3";
    let index = 0;

    function type() {
        if (index < text.length) {
            welcomeText.textContent = text.slice(0, index + 1);
            index++;
            setTimeout(type, 150);
        } else {
            // Show button after typing completes
            welcomeText.classList.add('typing-done');
            startBtn.style.transition = 'opacity 0.5s ease';
            startBtn.style.opacity = '1';
            startBtn.style.pointerEvents = 'auto';
        }
    }

    // Start typing after a short delay
    setTimeout(type, 500);
}

// ===== MUSIC TOGGLE =====
function initMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');

    musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                musicToggle.classList.add('playing');
            }).catch(err => {
                console.log('Audio play failed:', err);
            });
        } else {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
        }
    });
}

// ===== MEMORY CAROUSEL =====
function initMemoryCarousel() {
    const dots = document.querySelectorAll('.carousel-dots .dot');
    const cards = document.querySelectorAll('.memory-card');
    let currentMemory = 0;

    function showMemory(index) {
        cards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        cards[index]?.classList.add('active');
        dots[index]?.classList.add('active');
        currentMemory = index;
    }

    // Click on dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showMemory(index));
    });

    // Auto-advance carousel
    setInterval(() => {
        if (currentScreen === 6) {
            const nextIndex = (currentMemory + 1) % cards.length;
            showMemory(nextIndex);
        }
    }, 4000);

    // Swipe support for mobile
    const carousel = document.querySelector('.memory-carousel');
    let startX = 0;

    carousel?.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });

    carousel?.addEventListener('touchend', (e) => {
        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                // Swipe left - next
                showMemory((currentMemory + 1) % cards.length);
            } else {
                // Swipe right - previous
                showMemory((currentMemory - 1 + cards.length) % cards.length);
            }
        }
    });
}

// ===== HEART CLICKER GAME =====
function startHeartGame() {
    gameStarted = true;
    heartsCollected = 0;
    updateProgress();
    spawnHearts();
}

function spawnHearts() {
    const gameArea = document.getElementById('gameArea');
    gameArea.innerHTML = '';

    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            if (heartsCollected < totalHearts) {
                createClickableHeart();
            }
        }, i * 300);
    }
}

function createClickableHeart() {
    const gameArea = document.getElementById('gameArea');
    const heart = document.createElement('div');
    heart.className = 'clickable-heart';
    heart.textContent = '💖';

    // Random position
    const maxX = gameArea.offsetWidth - 50;
    const maxY = gameArea.offsetHeight - 50;
    heart.style.left = Math.random() * maxX + 'px';
    heart.style.top = Math.random() * maxY + 'px';

    heart.addEventListener('click', () => collectHeart(heart));
    gameArea.appendChild(heart);

    // Move heart periodically
    const moveInterval = setInterval(() => {
        if (heart.classList.contains('collected') || !document.body.contains(heart)) {
            clearInterval(moveInterval);
            return;
        }
        heart.style.left = Math.random() * maxX + 'px';
        heart.style.top = Math.random() * maxY + 'px';
    }, 2000);
}

function collectHeart(heart) {
    if (heart.classList.contains('collected')) return;

    heart.classList.add('collected');
    heartsCollected++;
    updateProgress();

    // Show love reason
    const loveReason = document.getElementById('loveReason');
    loveReason.textContent = loveReasons[heartsCollected - 1] || "I love you! 💕";
    loveReason.classList.add('show');

    // Hide reason after delay
    setTimeout(() => {
        loveReason.classList.remove('show');
    }, 2000);

    // Remove and spawn new heart
    setTimeout(() => {
        heart.remove();
        if (heartsCollected < totalHearts) {
            createClickableHeart();
        } else {
            // Game complete!
            gameComplete();
        }
    }, 500);
}

function updateProgress() {
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const percentage = (heartsCollected / totalHearts) * 100;

    progressBar.style.width = percentage + '%';
    progressText.textContent = `${heartsCollected} / ${totalHearts}`;
}

function gameComplete() {
    const loveReason = document.getElementById('loveReason');
    loveReason.textContent = "You caught all my love! 💕💕💕";
    loveReason.classList.add('show');

    const gameNextBtn = document.getElementById('gameNextBtn');
    gameNextBtn.style.display = 'inline-block';

    // Mini confetti celebration
    triggerConfetti();
}

// ===== ANGRY CHOICE =====
function initAngryChoice() {
    const angryYes = document.getElementById('angryYes');
    const angryNo = document.getElementById('angryNo');
    const angryChoice = document.getElementById('angryChoice');
    const angryResponse = document.getElementById('angryResponse');
    const tryAgainBtn = document.getElementById('tryAgainBtn');

    angryYes.addEventListener('click', () => {
        angryChoice.style.display = 'none';
        angryResponse.style.display = 'block';
    });

    angryNo.addEventListener('click', () => {
        triggerConfetti();
        setTimeout(() => {
            goToScreen(9);
        }, 1000);
    });

    tryAgainBtn.addEventListener('click', () => {
        angryChoice.style.display = 'flex';
        angryResponse.style.display = 'none';

        // Make yes button smaller, no button bigger
        const yesWidth = parseInt(window.getComputedStyle(angryYes).width);
        angryYes.style.transform = `scale(${Math.max(0.5, 1 - (0.1 * Math.random()))})`;
        angryNo.style.transform = `scale(${1 + (0.1 * Math.random())})`;
    });
}

// ===== LOVE CHOICE (RUNAWAY BUTTON) =====
function initLoveChoice() {
    const loveYes = document.getElementById('loveYes');
    const loveNo = document.getElementById('loveNo');
    const runawayMessage = document.getElementById('runawayMessage');
    const loveButtons = document.querySelector('.love-buttons');

    loveYes.addEventListener('click', () => {
        triggerConfetti();
        setTimeout(() => {
            goToScreen(10);
        }, 500);
    });

    // Make No button run away
    function moveNoButton() {
        const container = loveButtons.getBoundingClientRect();
        const btnRect = loveNo.getBoundingClientRect();

        const maxX = container.width - btnRect.width - 20;
        const maxY = 150;

        const newX = Math.random() * maxX;
        const newY = Math.random() * maxY;

        loveNo.style.left = newX + 'px';
        loveNo.style.top = newY + 'px';

        noButtonAttempts++;

        // Show runaway message
        const message = runawayMessages[Math.min(noButtonAttempts - 1, runawayMessages.length - 1)];
        runawayMessage.textContent = message;

        // After many attempts, make button disappear
        if (noButtonAttempts >= 10) {
            loveNo.style.opacity = '0';
            loveNo.style.pointerEvents = 'none';
            runawayMessage.textContent = "Fine, you win! Click Yes already! 💕";
        } else {
            // Make button smaller each time
            const scale = Math.max(0.5, 1 - (noButtonAttempts * 0.05));
            loveNo.style.transform = `scale(${scale})`;
        }
    }

    // Desktop hover
    loveNo.addEventListener('mouseenter', moveNoButton);

    // Mobile touch
    loveNo.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveNoButton();
    });
}

// ===== REPLAY BUTTON =====
function initReplayButton() {
    const replayBtn = document.getElementById('replayBtn');

    replayBtn.addEventListener('click', () => {
        // Reset game state
        heartsCollected = 0;
        gameStarted = false;
        noButtonAttempts = 0;

        // Reset UI elements
        const loveNo = document.getElementById('loveNo');
        loveNo.style.opacity = '1';
        loveNo.style.pointerEvents = 'auto';
        loveNo.style.transform = 'scale(1)';
        loveNo.style.left = 'auto';
        loveNo.style.top = 'auto';

        const angryYes = document.getElementById('angryYes');
        const angryNo = document.getElementById('angryNo');
        angryYes.style.transform = 'scale(1)';
        angryNo.style.transform = 'scale(1)';

        const angryChoice = document.getElementById('angryChoice');
        const angryResponse = document.getElementById('angryResponse');
        angryChoice.style.display = 'flex';
        angryResponse.style.display = 'none';

        const gameNextBtn = document.getElementById('gameNextBtn');
        gameNextBtn.style.display = 'none';

        const runawayMessage = document.getElementById('runawayMessage');
        runawayMessage.textContent = '';

        // Go back to start
        goToScreen(1);

        // Reinitialize typing animation
        const welcomeText = document.getElementById('welcomeText');
        const startBtn = document.getElementById('startBtn');
        welcomeText.textContent = '';
        startBtn.style.opacity = '0';

        setTimeout(() => {
            initTypingAnimation();
        }, 500);
    });
}

// ===== CONFETTI =====
function triggerConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti = [];
    const colors = ['#ff6b9d', '#ffc2d1', '#ff8fab', '#c8b6ff', '#ffafcc', '#ff85a2'];
    const shapes = ['❤️', '💕', '💖', '✨', '💗'];

    // Create confetti particles
    for (let i = 0; i < 150; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            vx: (Math.random() - 0.5) * 10,
            vy: Math.random() * 3 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            size: Math.random() * 15 + 10,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10
        });
    }

    let animationId;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let stillActive = false;
        confetti.forEach(particle => {
            if (particle.y < canvas.height + 50) {
                stillActive = true;

                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.vy += 0.1; // Gravity
                particle.rotation += particle.rotationSpeed;

                ctx.save();
                ctx.translate(particle.x, particle.y);
                ctx.rotate(particle.rotation * Math.PI / 180);
                ctx.font = `${particle.size}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(particle.shape, 0, 0);
                ctx.restore();
            }
        });

        if (stillActive) {
            animationId = requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    animate();

    // Stop animation after 5 seconds
    setTimeout(() => {
        cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 5000);
}

// ===== FINAL HEARTS =====
function createFinalHearts() {
    const finalHearts = document.getElementById('finalHearts');
    finalHearts.innerHTML = '';

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = '💕';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
        heart.style.opacity = '0.3';
        finalHearts.appendChild(heart);
    }
}

// ===== WINDOW RESIZE =====
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confettiCanvas');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});
