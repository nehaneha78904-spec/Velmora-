/* ============================================================
   VELMORA – Premium Luxury Car Website
   JavaScript | Animations, Interactions & Effects
   ============================================================ */

'use strict';

// ===================== DOM READY =====================
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initNavigation();
    initCursorGlow();
    initParticles();
    initScrollReveal();
    initAnimatedUnderlines();
    initCounters();
    initProgressBars();
    initParallax();
    initModelCards3DTilt();
    initButtonRipples();
    initContactForm();
    initSmoothScroll();
    initActiveNavOnScroll();
});

// ===================== PRELOADER =====================
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    // Minimum display time for dramatic effect
    const minDisplayTime = 2200;
    const startTime = Date.now();

    window.addEventListener('load', () => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, minDisplayTime - elapsed);

        setTimeout(() => {
            preloader.classList.add('loaded');
            // Remove from DOM after transition
            setTimeout(() => {
                preloader.remove();
            }, 700);
        }, remaining);
    });

    // Fallback: hide preloader after max wait
    setTimeout(() => {
        if (!preloader.classList.contains('loaded')) {
            preloader.classList.add('loaded');
            setTimeout(() => preloader.remove(), 700);
        }
    }, 6000);
}

// ===================== NAVIGATION =====================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navbar) return;

    // Sticky navbar on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('open');
            document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });

        // Close menu on outside click
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('open') &&
                !navMenu.contains(e.target) &&
                !navToggle.contains(e.target)) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }
}

// ===================== ACTIVE NAV ON SCROLL =====================
function initActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');

    if (sections.length === 0 || navLinks.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -70% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === currentId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

// ===================== CURSOR GLOW =====================
function initCursorGlow() {
    const cursorGlow = document.getElementById('cursor-glow');
    if (!cursorGlow) return;

    // Check if device supports hover (not touch-only)
    if (window.matchMedia('(hover: none)').matches) {
        cursorGlow.style.display = 'none';
        return;
    }

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    }, { passive: true });

    // Smooth follow animation
    function animateCursor() {
        const speed = 0.08;
        glowX += (mouseX - glowX) * speed;
        glowY += (mouseY - glowY) * speed;

        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;

        requestAnimationFrame(animateCursor);
    }
    animateCursor();
}

// ===================== PARTICLES =====================
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();

    // Debounced resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(resizeCanvas, 200);
    });

    // Particle class
    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.4 + 0.1;
            this.pulse = Math.random() * Math.PI * 2;
            this.pulseSpeed = Math.random() * 0.02 + 0.005;
            // Color: mix of green and silver
            this.isGreen = Math.random() > 0.7;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.pulse += this.pulseSpeed;

            // Wrap around screen
            if (this.x < -10) this.x = canvas.width + 10;
            if (this.x > canvas.width + 10) this.x = -10;
            if (this.y < -10) this.y = canvas.height + 10;
            if (this.y > canvas.height + 10) this.y = -10;
        }

        draw() {
            const currentOpacity = this.opacity * (0.5 + Math.sin(this.pulse) * 0.5);
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

            if (this.isGreen) {
                ctx.fillStyle = `rgba(0, 200, 83, ${currentOpacity})`;
            } else {
                ctx.fillStyle = `rgba(192, 192, 192, ${currentOpacity * 0.6})`;
            }
            ctx.fill();
        }
    }

    // Create particles
    const particleCount = Math.min(80, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Draw connections between close particles
    function drawConnections() {
        const maxDist = 120;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDist) {
                    const opacity = (1 - dist / maxDist) * 0.08;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 200, 83, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        drawConnections();
        animationId = requestAnimationFrame(animate);
    }

    animate();

    // Pause particles when tab is not visible
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            animate();
        }
    });
}

// ===================== SCROLL REVEAL =====================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
}

// ===================== ANIMATED UNDERLINES =====================
function initAnimatedUnderlines() {
    const underlines = document.querySelectorAll('.animated-underline');
    if (underlines.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    underlines.forEach(el => observer.observe(el));
}

// ===================== ANIMATED COUNTERS =====================
function initCounters() {
    const statValues = document.querySelectorAll('.stat-value[data-target]');
    if (statValues.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statValues.forEach(el => observer.observe(el));
}

function animateCounter(element) {
    const target = parseFloat(element.dataset.target);
    const suffix = element.dataset.suffix || '';
    const decimal = parseInt(element.dataset.decimal) || 0;
    const duration = 2000;
    const startTime = performance.now();
    const startValue = 0;

    function easeOutExpo(t) {
        return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutExpo(progress);
        const current = startValue + (target - startValue) * easedProgress;

        element.textContent = current.toFixed(decimal) + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ===================== PROGRESS BARS =====================
function initProgressBars() {
    const bars = document.querySelectorAll('.stat-bar-fill[data-width]');
    if (bars.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.dataset.width;
                entry.target.style.width = `${width}%`;
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    bars.forEach(bar => observer.observe(bar));
}

// ===================== PARALLAX =====================
function initParallax() {
    const parallaxBgs = document.querySelectorAll('.parallax-bg[data-speed]');
    if (parallaxBgs.length === 0) return;

    // Skip parallax on mobile for performance
    if (window.matchMedia('(max-width: 768px)').matches) return;

    function updateParallax() {
        const scrolled = window.pageYOffset;

        parallaxBgs.forEach(bg => {
            const speed = parseFloat(bg.dataset.speed) || 0.3;
            const section = bg.closest('section');
            if (!section) return;

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const windowHeight = window.innerHeight;

            // Only apply parallax when section is in view
            if (scrolled + windowHeight > sectionTop &&
                scrolled < sectionTop + sectionHeight) {
                const yPos = (scrolled - sectionTop) * speed;
                bg.style.transform = `translateY(${yPos}px)`;
            }
        });
    }

    window.addEventListener('scroll', updateParallax, { passive: true });
    updateParallax();
}

// ===================== 3D TILT ON MODEL CARDS =====================
function initModelCards3DTilt() {
    const cards = document.querySelectorAll('.model-card');
    if (cards.length === 0) return;

    // Skip on touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    cards.forEach(card => {
        const inner = card.querySelector('.model-card-inner');
        if (!inner) return;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            inner.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            inner.style.transition = 'transform 0.5s ease';
            setTimeout(() => {
                inner.style.transition = '';
            }, 500);
        });

        card.addEventListener('mouseenter', () => {
            inner.style.transition = 'none';
        });
    });
}

// ===================== BUTTON RIPPLE EFFECTS =====================
function initButtonRipples() {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = this.querySelector('.btn-ripple');
            if (!ripple) return;

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            ripple.classList.remove('active');
            // Trigger reflow
            void ripple.offsetWidth;
            ripple.classList.add('active');

            setTimeout(() => {
                ripple.classList.remove('active');
            }, 700);
        });
    });
}

// ===================== SMOOTH SCROLL =====================
function initSmoothScroll() {
    const scrollLinks = document.querySelectorAll('a[href^="#"]');

    scrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            const navHeight = document.getElementById('navbar')?.offsetHeight || 0;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
}

// ===================== CONTACT FORM =====================
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');

    // Float labels on page load for pre-filled fields
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        // Add placeholder for :placeholder-shown CSS selector
        if (input.tagName !== 'SELECT') {
            input.setAttribute('placeholder', ' ');
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic validation
        const name = document.getElementById('contact-name');
        const email = document.getElementById('contact-email');
        const message = document.getElementById('contact-message');

        if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
            showFormStatus('Please fill in all required fields.', 'error');
            return;
        }

        if (!isValidEmail(email.value)) {
            showFormStatus('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate form submission
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;

            showFormStatus('YOUR INQUIRY HAS BEEN SENT. WE WILL BE IN TOUCH SHORTLY.', 'success');

            // Reset form
            form.reset();

            // Hide status after delay
            setTimeout(() => {
                formStatus.classList.remove('show', 'success', 'error');
            }, 5000);
        }, 2000);
    });

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showFormStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = 'form-status show ' + type;
    }

    // Input validation feedback
    const emailInput = document.getElementById('contact-email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value && !isValidEmail(this.value)) {
                this.style.borderColor = '#ff4444';
                this.style.boxShadow = '0 0 0 3px rgba(255, 68, 68, 0.1)';
            } else if (this.value) {
                this.style.borderColor = '';
                this.style.boxShadow = '';
                this.classList.add('success');
            }
        });

        emailInput.addEventListener('focus', function() {
            this.style.borderColor = '';
            this.style.boxShadow = '';
        });
    }
}
