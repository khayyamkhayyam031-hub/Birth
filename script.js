// Navigation Logic
function nextSection(sectionId) {
    const currentSection = document.querySelector('.active-section');
    const nextSection = document.getElementById(sectionId);

    if (currentSection && nextSection) {
        currentSection.style.opacity = '0';
        currentSection.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            currentSection.classList.remove('active-section');
            currentSection.classList.add('hidden-section');
            
            nextSection.classList.remove('hidden-section');
            nextSection.classList.add('active-section');
            
            // Reset styles for fade-in
            nextSection.style.opacity = '1';
            nextSection.style.transform = 'translateY(0)';
        }, 500);
    }
}

// Cake Interaction
let cakeCut = false;

function cutCake() {
    if (cakeCut) return;
    
    const knife = document.getElementById('knife');
    const flame = document.querySelector('.flame');
    const wishContainer = document.getElementById('wish-container');

    knife.style.opacity = '1';
    knife.classList.add('cut-animation');
    
    setTimeout(() => {
        flame.style.display = 'none'; // Blow out candle
        triggerConfetti();
        cakeCut = true;
        
        setTimeout(() => {
            wishContainer.classList.remove('hidden-element');
            wishContainer.style.display = 'block';
            wishContainer.style.animation = 'fadeIn 1s forwards';
        }, 500);
    }, 500);
}

function makeWish() {
    const input = document.getElementById('wish-input');
    if (input.value.trim() !== "") {
        alert("Your wish has been sent to the stars! ✨");
        nextSection('playlist');
    } else {
        alert("Please make a wish first! 🥺");
    }
}

// Music Player
let isPlaying = false;
const audio = document.getElementById('bg-music');
const player = document.querySelector('.music-player');
const controlBtn = document.querySelector('.control-btn');

function toggleMusic() {
    if (isPlaying) {
        audio.pause();
        player.classList.remove('playing');
        controlBtn.textContent = '▶️';
    } else {
        audio.play().catch(e => console.log("Audio play failed:", e));
        player.classList.add('playing');
        controlBtn.textContent = '⏸️';
    }
    isPlaying = !isPlaying;
}

// Card Flip
function flipCard(card) {
    card.classList.toggle('flipped');
}

// Confetti Effect
function triggerConfetti() {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInOut(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// Background Floating Hearts (Simple JS implementation)
function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-20px';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.opacity = Math.random() * 0.5 + 0.3;
    heart.style.animation = `float ${Math.random() * 3 + 3}s linear forwards`;
    
    document.querySelector('.floating-hearts').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 500);

// Add float animation keyframes dynamically
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes float {
    to {
        transform: translateY(-100vh) rotate(360deg);
        opacity: 0;
    }
}
`;
document.head.appendChild(styleSheet);
