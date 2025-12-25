// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Chat Interface
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const voiceBtn = document.getElementById('voiceBtn');

// Sample responses for demo
const responses = [
    "That's a great question! Let me help you with that.",
    "I understand. Here's what I can tell you about that topic.",
    "Interesting point! I'd be happy to explore that further with you.",
    "Thank you for sharing that. How else can I assist you today?",
    "I'm here to help! Let me know if you need more information.",
    "That makes sense. Is there anything specific you'd like to know more about?",
];

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'assistant-message'}`;

    const messageText = document.createElement('p');
    messageText.textContent = text;
    messageDiv.appendChild(messageText);

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getRandomResponse() {
    return responses[Math.floor(Math.random() * responses.length)];
}

function handleSendMessage() {
    const message = chatInput.value.trim();
    if (message) {
        addMessage(message, true);
        chatInput.value = '';

        // Simulate AI response with a delay
        setTimeout(() => {
            addMessage(getRandomResponse());
        }, 1000);
    }
}

if (sendBtn) {
    sendBtn.addEventListener('click', handleSendMessage);
}

if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    });
}

// Voice Button (Demo - shows alert)
if (voiceBtn) {
    voiceBtn.addEventListener('click', () => {
        // Check if browser supports Web Speech API
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();

            recognition.lang = 'en-US';
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            recognition.onstart = () => {
                voiceBtn.textContent = '🎙️';
                voiceBtn.style.backgroundColor = '#ef4444';
                voiceBtn.style.color = 'white';
            };

            recognition.onresult = (event) => {
                const speechResult = event.results[0][0].transcript;
                chatInput.value = speechResult;
                voiceBtn.textContent = '🎤';
                voiceBtn.style.backgroundColor = '';
                voiceBtn.style.color = '';
            };

            recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                voiceBtn.textContent = '🎤';
                voiceBtn.style.backgroundColor = '';
                voiceBtn.style.color = '';
                alert('Voice recognition error. Please try again or type your message.');
            };

            recognition.onend = () => {
                voiceBtn.textContent = '🎤';
                voiceBtn.style.backgroundColor = '';
                voiceBtn.style.color = '';
            };

            recognition.start();
        } else {
            alert('Voice recognition is not supported in your browser. Please try using Chrome, Edge, or Safari.');
        }
    });
}

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;

        // Simulate form submission
        alert(`Thank you for subscribing! We'll send updates to ${email}`);
        newsletterForm.reset();
    });
}

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        return;
    }

    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        navbar.style.transform = 'translateY(0)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    }

    lastScroll = currentScroll;
});

// Add transition to navbar
if (navbar) {
    navbar.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
}

// Intersection Observer for fade-in animations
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

// Observe all major sections
document.querySelectorAll('.goal-card, .feature-item, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add typing indicator function
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message assistant-message typing-indicator';
    typingDiv.id = 'typing-indicator';

    const dotsContainer = document.createElement('div');
    dotsContainer.style.display = 'flex';
    dotsContainer.style.gap = '4px';

    for (let i = 0; i < 3; i++) {
        const dot = document.createElement('span');
        dot.style.width = '8px';
        dot.style.height = '8px';
        dot.style.backgroundColor = '#666';
        dot.style.borderRadius = '50%';
        dot.style.display = 'inline-block';
        dot.style.animation = `bounce 1.4s infinite ease-in-out ${i * 0.2}s`;
        dotsContainer.appendChild(dot);
    }

    typingDiv.appendChild(dotsContainer);
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Add bounce animation for typing indicator
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 60%, 100% {
            transform: translateY(0);
        }
        30% {
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(style);

// Update handleSendMessage to use typing indicator
const originalHandleSendMessage = handleSendMessage;
handleSendMessage = function() {
    const message = chatInput.value.trim();
    if (message) {
        addMessage(message, true);
        chatInput.value = '';

        showTypingIndicator();

        // Simulate AI response with a delay
        setTimeout(() => {
            hideTypingIndicator();
            addMessage(getRandomResponse());
        }, 1500);
    }
};

// Update button click handler
if (sendBtn) {
    sendBtn.removeEventListener('click', originalHandleSendMessage);
    sendBtn.addEventListener('click', handleSendMessage);
}

console.log('Website loaded successfully! 🚀');
