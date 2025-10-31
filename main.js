// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-moon';
    } else {
        themeIcon.className = 'fas fa-sun';
    }
}

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileMenuToggle.querySelector('i');
    icon.className = navMenu.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.className = 'fas fa-bars';
    });
});

// Generate code lines for hero background
const codeLinesContainer = document.getElementById('codeLines');
const codeLines = [
    'const portfolio = {',
    '  name: "Fazal Abbas",',
    '  role: "Multi-talented Professional",',
    '  skills: ["Web Dev", "Design", "Editing"],',
    '  location: "Gujrat, Pakistan"',
    '};',
    '',
    'function createProject() {',
    '  return {',
    '    design: "Modern",',
    '    code: "Clean",',
    '    result: "Perfect"',
    '  };',
    '}',
    '',
    'const experience = {',
    '  years: "Continuous Learning",',
    '  passion: "Infinite"',
    '};',
];

codeLines.forEach((line, index) => {
    const codeLine = document.createElement('div');
    codeLine.className = 'code-line';
    codeLine.textContent = line || '';
    codeLine.style.animationDelay = `${index * 0.1}s`;
    codeLinesContainer.appendChild(codeLine);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Animate skill bars on scroll with smooth staggered animations
const skillBars = document.querySelectorAll('.skill-progress');
const skillItems = document.querySelectorAll('.skill-item');
let animatedSkills = new Set();

// Function to animate percentage counter
function animatePercentage(element, target) {
    let current = 0;
    const increment = target / 50; // Smooth increment over animation duration
    const duration = 1500; // Match the transition duration
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + '%';
    }, stepTime);
}

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !animatedSkills.has(entry.target)) {
            const width = entry.target.getAttribute('data-width');
            const skillItem = entry.target.closest('.skill-item');
            
            // Add a slight delay based on position for staggered effect
            const delay = Array.from(skillBars).indexOf(entry.target) * 50;
            
            setTimeout(() => {
                entry.target.style.width = width + '%';
                entry.target.classList.add('animated');
                
                // Animate percentage counter
                const percentageElement = skillItem?.querySelector('.skill-percentage');
                if (percentageElement) {
                    const targetPercentage = parseInt(width);
                    animatePercentage(percentageElement, targetPercentage);
                }
                
                animatedSkills.add(entry.target);
            }, delay);
        }
    });
}, { 
    threshold: 0.3,
    rootMargin: '0px 0px -50px 0px'
});

skillBars.forEach((bar, index) => {
    // Set initial state
    bar.style.width = '0';
    skillObserver.observe(bar);
    
    // Animate skill items fade in
    const skillItem = bar.closest('.skill-item');
    if (skillItem) {
        const itemObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 30); // Stagger the fade-in
                    itemObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        itemObserver.observe(skillItem);
    }
});

// Contact form handling with EmailJS
const contactForm = document.getElementById('contactForm');

// Wait for EmailJS to load
window.addEventListener('load', () => {
    if (typeof emailjs !== 'undefined') {
        emailjs.init("-d5mbg5ig7Jw6y8EM");
        console.log('EmailJS initialized');
    } else {
        console.error('EmailJS library not loaded');
    }
});

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Check if EmailJS is available
        if (typeof emailjs === 'undefined') {
            console.error('EmailJS not loaded, using mailto fallback');
            // Fallback to mailto
            const formData = {
                from_name: document.getElementById('name').value,
                from_email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value,
            };
            const mailtoLink = `mailto:syedfazalabbasraza@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.from_name}\nEmail: ${formData.from_email}\n\nMessage:\n${formData.message}`)}`;
            window.location.href = mailtoLink;
            contactForm.reset();
            return;
        }
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        const formData = {
            from_name: document.getElementById('name').value,
            from_email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
        };

        try {
            // Send email using EmailJS
            // Make sure your EmailJS template uses these exact variable names
            const result = await emailjs.send(
                'service_c5mu59f',      // Your EmailJS Service ID
                'template_wrw36w6',     // Your EmailJS Template ID
                {
                    from_name: formData.from_name,
                    from_email: formData.from_email,
                    subject: formData.subject,
                    message: formData.message,
                    reply_to: formData.from_email
                }
            );
            
            console.log('Email sent successfully:', result);
            
            // Success message
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
            submitBtn.style.background = '#58d68d';
            submitBtn.disabled = false;
            
            // Reset form
            contactForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
            }, 3000);
            
        } catch (error) {
            console.error('Error sending email:', error);
            console.error('Error status:', error.status);
            console.error('Error text:', error.text);
            console.error('Error details:', error.text || error.message || JSON.stringify(error));
            
            // Show detailed error message
            let errorMessage = 'Failed to send email. ';
            
            if (error.text) {
                errorMessage += `Error: ${error.text}. `;
            } else if (error.message) {
                errorMessage += `Error: ${error.message}. `;
            }
            
            errorMessage += 'Please check console (F12) for details or contact me directly at syedfazalabbasraza@gmail.com';
            
            // Error message
            submitBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error! Try again';
            submitBtn.style.background = '#e74c3c';
            submitBtn.disabled = false;
            
            // Reset button after 5 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
            }, 5000);
            
            // Show alert with more details
            alert(errorMessage);
        }
    });
}

// Set current year in footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Add hover effects to project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Typing effect for hero name - triggered when scrolled into view
const heroName = document.querySelector('.hero-name');
const heroButtons = document.querySelector('.hero-buttons');
let nameTyped = false;
let buttonsAnimated = false;

// Function to animate buttons
function animateButtons() {
    if (heroButtons && !buttonsAnimated) {
        heroButtons.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        heroButtons.style.opacity = '1';
        heroButtons.style.transform = 'translateY(0)';
        buttonsAnimated = true;
    }
}

if (heroName) {
    const originalText = heroName.textContent.trim();
    
    // Reset the name initially - keep it visible but empty
    heroName.textContent = '';
    heroName.style.opacity = '1';
    heroName.style.minHeight = '1.2em'; // Maintain height
    heroName.style.position = 'relative';
    heroName.style.display = 'inline-block';
    
    // Remove any cursor-like pseudo elements
    const style = document.createElement('style');
    style.textContent += `
        .hero-name::before,
        .hero-name::after {
            display: none !important;
            content: none !important;
        }
    `;
    document.head.appendChild(style);
    
    // Initialize buttons as hidden
    if (heroButtons) {
        heroButtons.style.opacity = '0';
        heroButtons.style.transform = 'translateY(30px)';
    }
    
    function typeWriter() {
        if (!nameTyped && heroName) {
            let i = 0;
            const textLength = originalText.length;
            
            function type() {
                if (i < textLength) {
                    heroName.textContent += originalText.charAt(i);
                    i++;
                    setTimeout(type, 100);
                } else {
                    nameTyped = true;
                    // Animate buttons immediately after name finishes typing
                    animateButtons();
                }
            }
            // Small delay before starting to type
            setTimeout(() => type(), 300);
        }
    }
    
    // Check if hero is already in view on page load
    const checkIfInView = () => {
        const rect = heroName.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInView && !nameTyped) {
            // If already in view, wait a bit then start typing
            setTimeout(typeWriter, 800);
        } else {
            // Use Intersection Observer to trigger when hero name comes into view
            const nameObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !nameTyped) {
                        typeWriter();
                        nameObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3, rootMargin: '0px 0px -100px 0px' });
            
            nameObserver.observe(heroName);
            
            // Also observe buttons separately for scroll scenarios
            if (heroButtons && !buttonsAnimated) {
                const buttonsObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting && !buttonsAnimated && nameTyped) {
                            animateButtons();
                            buttonsObserver.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });
                
                buttonsObserver.observe(heroButtons);
            }
        }
    };
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', checkIfInView);
    } else {
        checkIfInView();
    }
}

// Animate counters or numbers (if needed in future)
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Add active state to navigation links based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinksList = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinksList.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active class styling for nav links and fix any cursor issues
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--text-accent);
    }
    .nav-link.active::after {
        width: 100%;
    }
    
    /* Remove any unwanted cursor or line elements */
    .hero-name::after,
    .social-link::after,
    .btn::after,
    .hero-description::after,
    .hero-subtitle::after {
        display: none !important;
        content: none !important;
    }
    
    /* Ensure no text selection creates weird artifacts */
    .hero-content * {
        user-select: none;
    }
    
    .hero-content a,
    .hero-content button {
        user-select: auto;
    }
`;
document.head.appendChild(style);

