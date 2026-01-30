// ====== GALLERY IMAGE MODAL ======
const galleryImages = [
    {
        url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=1000&h=800&fit=crop',
        alt: 'Couple Together'
    },
    {
        url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1000&h=800&fit=crop',
        alt: 'Beautiful Moment'
    },
    {
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&h=800&fit=crop',
        alt: 'Special Love'
    },
    {
        url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1000&h=800&fit=crop',
        alt: 'Celebration'
    },
    {
        url: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=1000&h=800&fit=crop',
        alt: 'Sweet Moments'
    },
    {
        url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000&h=800&fit=crop',
        alt: 'Magical Moments'
    }
];

let currentImageIndex = 0;

function openImageModal(index) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    
    currentImageIndex = index;
    modalImage.src = galleryImages[currentImageIndex].url;
    modalImage.alt = galleryImages[currentImageIndex].alt;
    
    document.getElementById('currentImageIndex').textContent = currentImageIndex + 1;
    document.getElementById('totalImages').textContent = galleryImages.length;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.removeEventListener('keydown', handleKeyboardNavigation);
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateModalImage();
}

function previousImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateModalImage();
}

function updateModalImage() {
    const modalImage = document.getElementById('modalImage');
    modalImage.src = galleryImages[currentImageIndex].url;
    modalImage.alt = galleryImages[currentImageIndex].alt;
    
    document.getElementById('currentImageIndex').textContent = currentImageIndex + 1;
}

function handleKeyboardNavigation(e) {
    if (e.key === 'ArrowRight') {
        nextImage();
    } else if (e.key === 'ArrowLeft') {
        previousImage();
    } else if (e.key === 'Escape') {
        closeImageModal();
    }
}

// Close modal when clicking outside the image
document.addEventListener('click', function(event) {
    const modal = document.getElementById('imageModal');
    const modalContent = document.querySelector('.modal-content');
    
    if (event.target === modal) {
        closeImageModal();
    }
});

// ====== HERO BACKGROUND SLIDER ======
const backgroundImages = [
    'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&h=800&fit=crop'
];

let currentBackgroundIndex = 0;

function changeHeroBackground() {
    const heroBackgroundSlider = document.getElementById('heroBackgroundSlider');
    if (heroBackgroundSlider) {
        heroBackgroundSlider.style.backgroundImage = `url('${backgroundImages[currentBackgroundIndex]}')`;
        heroBackgroundSlider.style.transition = 'opacity 1s ease-in-out, background-image 0.5s ease-in-out';
        
        currentBackgroundIndex = (currentBackgroundIndex + 1) % backgroundImages.length;
    }
}

// Change background every 5 seconds
setInterval(changeHeroBackground, 5000);

// Set initial background
changeHeroBackground();

// ====== FALLING HEARTS FUNCTIONALITY ======
function createFallingHeart() {
    const heartsContainer = document.getElementById('hearts-container');
    const heart = document.createElement('div');
    heart.className = 'falling-heart';
    
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    
    const randomLeft = Math.random() * 100;
    heart.style.left = randomLeft + '%';
    heart.style.top = '-10px';
    
    const randomDuration = Math.random() * 3 + 4;
    heart.style.animationDuration = randomDuration + 's';
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, randomDuration * 1000);
}

// Create falling hearts every 500ms
setInterval(createFallingHeart, 500);

// ====== SURPRISE FUNCTIONALITY ======
function showSurprise() {
    const surpriseCard = document.getElementById('surpriseCard');
    surpriseCard.style.display = 'block';
    surpriseCard.scrollIntoView({ behavior: 'smooth' });
}

function closeSurprise() {
    const surpriseCard = document.getElementById('surpriseCard');
    surpriseCard.style.display = 'none';
}

// ====== LOVE COUNTER ======
let smileCount = 0;

function incrementSmiles() {
    smileCount++;
    document.getElementById('smileCount').textContent = smileCount;
    
    // Add celebration effect
    createConfetti();
    
    // Add a small animation to the counter
    const counter = document.getElementById('smileCount');
    counter.style.transform = 'scale(1.2)';
    setTimeout(() => {
        counter.style.transform = 'scale(1)';
    }, 300);
}

// ====== CONFETTI EFFECT ======
function createConfetti() {
    const colors = ['#ff1744', '#ff5252', '#d81b60', '#ffb3ba'];
    const confettiPiece = document.createElement('div');
    confettiPiece.style.position = 'fixed';
    confettiPiece.style.left = Math.random() * 100 + '%';
    confettiPiece.style.top = '0px';
    confettiPiece.style.width = '10px';
    confettiPiece.style.height = '10px';
    confettiPiece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confettiPiece.style.borderRadius = '50%';
    confettiPiece.style.pointerEvents = 'none';
    confettiPiece.style.zIndex = '999';
    
    document.body.appendChild(confettiPiece);
    
    const duration = Math.random() * 2 + 2;
    const startTime = Date.now();
    
    function animate() {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = elapsed / duration;
        
        if (progress > 1) {
            confettiPiece.remove();
            return;
        }
        
        confettiPiece.style.top = (progress * 100) + 'vh';
        confettiPiece.style.opacity = 1 - progress;
        confettiPiece.style.transform = `translateX(${Math.sin(progress * Math.PI * 4) * 50}px) rotate(${progress * 360}deg)`;
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ====== MESSAGE SAVING FUNCTIONALITY ======
function saveMessage() {
    const messageInput = document.getElementById('messageInput');
    const messageDisplay = document.getElementById('messageDisplay');
    const message = messageInput.value.trim();
    
    if (message === '') {
        alert('Please write a message first! 💌');
        return;
    }
    
    // Display the message
    messageDisplay.innerHTML = `
        <p style="font-size: 1.2rem; color: var(--primary-color);">
            <strong>Your Message:</strong><br>
            "${message}"
        </p>
        <p style="margin-top: 1rem; font-size: 0.9rem; color: var(--secondary-color);">
            ✨ Saved with love on ${new Date().toLocaleDateString()} ✨
        </p>
    `;
    messageDisplay.classList.add('active');
    
    // Save to localStorage
    const messages = JSON.parse(localStorage.getItem('valentineMessages')) || [];
    messages.push({
        text: message,
        date: new Date().toLocaleDateString()
    });
    localStorage.setItem('valentineMessages', JSON.stringify(messages));
    
    // Clear input
    messageInput.value = '';
    
    // Show celebration
    for (let i = 0; i < 5; i++) {
        setTimeout(createConfetti, i * 100);
    }
}

// ====== GALLERY INTERACTIONS WITH PHOTO ZOOM ======
document.querySelectorAll('.gallery-card').forEach(card => {
    card.addEventListener('click', function() {
        const photo = this.querySelector('.gallery-photo');
        if (photo) {
            photo.style.animation = 'none';
            setTimeout(() => {
                photo.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    photo.style.transform = 'scale(1)';
                }, 300);
            }, 10);
        }
    });
    
    // Add smooth transition on hover
    card.addEventListener('mouseenter', function() {
        const photo = this.querySelector('.gallery-photo');
        if (photo) {
            photo.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
        }
    });
});

// ====== SMOOTH SCROLLING FOR NAVIGATION ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ====== TYPING EFFECT FOR MESSAGES ======
function typeMessage(element, message, speed = 50) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < message.length) {
            element.textContent += message.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ====== LOAD SAVED MESSAGES ======
window.addEventListener('load', function() {
    const messages = JSON.parse(localStorage.getItem('valentineMessages')) || [];
    if (messages.length > 0) {
        const messageDisplay = document.getElementById('messageDisplay');
        const lastMessage = messages[messages.length - 1];
        messageDisplay.innerHTML = `
            <p style="font-size: 1.2rem; color: var(--primary-color);">
                <strong>Your Last Message:</strong><br>
                "${lastMessage.text}"
            </p>
            <p style="margin-top: 1rem; font-size: 0.9rem; color: var(--secondary-color);">
                ✨ Saved on ${lastMessage.date} ✨
            </p>
        `;
        messageDisplay.classList.add('active');
    }
});

// ====== EASTER EGG: SPECIAL ANIMATION ======
let clickCount = 0;
document.addEventListener('keydown', function(e) {
    if (e.key === 'l') {
        clickCount++;
        if (clickCount === 3) {
            triggerHeartExplosion();
            clickCount = 0;
        }
    }
});

function triggerHeartExplosion() {
    const colors = ['❤️', '💕', '💖', '💗', '💝', '💞'];
    
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.textContent = colors[Math.floor(Math.random() * colors.length)];
        heart.style.position = 'fixed';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.fontSize = '2rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        
        document.body.appendChild(heart);
        
        const angle = (Math.PI * 2 * i) / 20;
        const velocity = 5;
        let x = 0;
        let y = 0;
        let vx = Math.cos(angle) * velocity;
        let vy = Math.sin(angle) * velocity;
        
        const startTime = Date.now();
        
        function animateExplosion() {
            const elapsed = (Date.now() - startTime) / 1000;
            
            if (elapsed > 2) {
                heart.remove();
                return;
            }
            
            x += vx;
            y += vy;
            vy += 0.1; // Gravity
            
            heart.style.left = 'calc(50% + ' + x + 'px)';
            heart.style.top = 'calc(50% + ' + y + 'px)';
            heart.style.opacity = 1 - (elapsed / 2);
            
            requestAnimationFrame(animateExplosion);
        }
        
        animateExplosion();
    }
}

// ====== SCROLL ANIMATIONS ======
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease-out';
        }
    });
}, observerOptions);

// Observe gallery items
document.querySelectorAll('.gallery-card').forEach(card => {
    observer.observe(card);
});

// ====== HEART PULSE ON SCROLL ======
window.addEventListener('scroll', function() {
    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    
    // Change background opacity based on scroll
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const rect = heroSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const opacity = 1 - (rect.top / window.innerHeight);
            heroSection.style.opacity = Math.max(1 - opacity * 0.5, 0.5);
        }
    }
});

// ====== RANDOM COMPLIMENTS ======
const compliments = [
    "You're amazing! 💖",
    "You light up my life! ✨",
    "You're one of a kind! 🌟",
    "You make me smile! 😊",
    "You're absolutely wonderful! 💕",
    "You inspire me! 🌹",
    "You're beautiful inside and out! 💝"
];

function showRandomCompliment() {
    const compliment = compliments[Math.floor(Math.random() * compliments.length)];
    const notification = document.createElement('div');
    notification.textContent = compliment;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff1744, #d81b60);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 8px 20px rgba(255, 23, 68, 0.3);
        z-index: 1000;
        animation: slideInUp 0.5s ease-out;
        font-weight: bold;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.5s ease-out forwards';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Show compliment every 10 seconds when user is on the page
setInterval(showRandomCompliment, 10000);

// Show first compliment after 3 seconds
setTimeout(showRandomCompliment, 3000);
