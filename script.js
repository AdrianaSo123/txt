// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

mobileMenuToggle.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    if (navLinks.style.display === 'flex') {
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        navLinks.style.flexDirection = 'column';
        navLinks.style.padding = '1rem';
        navLinks.style.gap = '1rem';
    }
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        }
    });
});

// Members Carousel
let currentMemberIndex = 0;
const membersContainer = document.querySelector('.members-container');
const memberCards = document.querySelectorAll('.member-card');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

function updateCarousel() {
    const cardWidth = memberCards[0].offsetWidth + 32; // width + gap
    membersContainer.scrollTo({
        left: cardWidth * currentMemberIndex,
        behavior: 'smooth'
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        currentMemberIndex = Math.max(0, currentMemberIndex - 1);
        updateCarousel();
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentMemberIndex = Math.min(memberCards.length - 1, currentMemberIndex + 1);
        updateCarousel();
    });
}

// Community Board - Post Submission
const submitPostBtn = document.getElementById('submit-post');
const usernameInput = document.getElementById('username');
const postContentInput = document.getElementById('post-content');
const postsContainer = document.querySelector('.posts-container');

if (submitPostBtn) {
    submitPostBtn.addEventListener('click', () => {
        const username = usernameInput.value.trim();
        const content = postContentInput.value.trim();

        if (username && content) {
            const newPost = createPostCard(username, content);
            postsContainer.insertBefore(newPost, postsContainer.firstChild);
            
            // Clear inputs
            usernameInput.value = '';
            postContentInput.value = '';

            // Show success message
            showNotification('Post shared successfully! 🎉');
        } else {
            showNotification('Please fill in both your name and message!');
        }
    });
}

function createPostCard(username, content) {
    const postCard = document.createElement('div');
    postCard.className = 'post-card';
    postCard.style.animation = 'fadeInUp 0.5s ease';
    
    postCard.innerHTML = `
        <div class="post-header">
            <span class="post-author">${escapeHtml(username)}</span>
            <span class="post-time">Just now</span>
        </div>
        <div class="post-content">
            ${escapeHtml(content)}
        </div>
        <div class="post-actions">
            <button class="like-btn">♥ 0</button>
            <button class="comment-btn">💬 0</button>
        </div>
    `;

    // Add like functionality to new post
    const likeBtn = postCard.querySelector('.like-btn');
    addLikeFunctionality(likeBtn);

    return postCard;
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: fadeInUp 0.5s ease;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Like Button Functionality
function addLikeFunctionality(likeBtn) {
    let isLiked = false;
    let likeCount = 0;

    likeBtn.addEventListener('click', function() {
        if (!isLiked) {
            likeCount++;
            isLiked = true;
            this.style.color = '#FF6B9D';
            this.style.fontWeight = 'bold';
        } else {
            likeCount--;
            isLiked = false;
            this.style.color = '#666';
            this.style.fontWeight = 'normal';
        }
        
        // Extract current count from button text
        const currentCount = parseInt(this.textContent.match(/\d+/)[0]) || 0;
        this.textContent = `♥ ${currentCount + (isLiked ? 1 : -1)}`;
    });
}

// Add like functionality to existing posts
document.querySelectorAll('.like-btn').forEach(btn => {
    addLikeFunctionality(btn);
});

// CTA Button Action
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        document.querySelector('#community').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards for animation
document.querySelectorAll('.news-card, .member-card, .event-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add CSS for fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Update member card active state based on scroll
if (membersContainer) {
    membersContainer.addEventListener('scroll', () => {
        const scrollLeft = membersContainer.scrollLeft;
        const cardWidth = memberCards[0].offsetWidth + 32;
        currentMemberIndex = Math.round(scrollLeft / cardWidth);
    });
}

// Console welcome message for fans
console.log('%c🎵 Welcome MOA! 🎵', 'font-size: 24px; color: #0A9FDC; font-weight: bold;');
console.log('%cTXT MOA Hub - "You and I, Different but Together" 💙', 'font-size: 14px; color: #9D6DD7;');
console.log('%c투모로우바이투게더 • TOMORROW X TOGETHER', 'font-size: 12px; color: #FF6B9D;');
