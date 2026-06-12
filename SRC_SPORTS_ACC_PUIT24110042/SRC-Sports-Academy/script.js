/* ============================================
   SRC SPORTS ACADEMY - INTERACTIVE JAVASCRIPT
   Modern Frontend Functionality & Interactivity
   ============================================ */

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', function() {
    console.log('SRC Sports Academy Website Loaded');
    initializeApp();
});

function initializeApp() {
    // Mobile navigation
    setupMobileNavigation();
    
    // Visitor counter
    updateVisitorCounter();
    
    // Forms
    setupForms();
    
    // CAPTCHA
    generateCaptcha();
    setupCaptchaRefresh();
    
    // Search functionality
    setupSearch();
    
    // Hero parallax and 3D motion
    setupHeroParallax();
    setupInteractiveCards();
    setupThreeHero();
    setupScrollParallax();

    // Event filtering
    setupEventFilters();
    
    // Animations
    observeElements();
}

// ============ MOBILE NAVIGATION ============
function setupMobileNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (!hamburger) return;

    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', 
            hamburger.getAttribute('aria-expanded') === 'false' ? 'true' : 'false'
        );
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

// ============ VISITOR COUNTER ============
function updateVisitorCounter() {
    const visitorKey = 'srcsports_visitors';
    let count = localStorage.getItem(visitorKey) || 0;
    count = parseInt(count) + 1;
    localStorage.setItem(visitorKey, count);
    
    const counter = document.getElementById('visitorCount');
    if (counter) {
        counter.textContent = count.toLocaleString();
    }
}

// ============ CAPTCHA SYSTEM ============
let captchaAnswer = 0;

function generateCaptcha() {
    // Generate random numbers for CAPTCHA
    const num1 = Math.floor(Math.random() * 10);
    const num2 = Math.floor(Math.random() * 10);
    captchaAnswer = num1 + num2;

    const display = document.getElementById('captchaDisplay');
    if (display) {
        display.textContent = `${num1} + ${num2} = ?`;
    }

    const bookingDisplay = document.getElementById('bookingCaptchaDisplay');
    if (bookingDisplay) {
        bookingDisplay.textContent = `${num1} + ${num2} = ?`;
    }
}

function setupCaptchaRefresh() {
    const refreshBtn = document.getElementById('refreshCaptcha');
    const refreshBookingBtn = document.getElementById('refreshBookingCaptcha');

    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            generateCaptcha();
            document.getElementById('captchaAnswer').value = '';
        });
    }

    if (refreshBookingBtn) {
        refreshBookingBtn.addEventListener('click', function() {
            generateCaptcha();
            document.getElementById('bookingCaptchaAnswer').value = '';
        });
    }
}

function verifyCaptcha(userAnswer) {
    return parseInt(userAnswer) === captchaAnswer;
}

// ============ FORM VALIDATION ============
function setupForms() {
    setupRegistrationForm();
    setupBookingForm();
    setupNewsletterForm();
    setupCommentForm();
    setupForumForm();
    setupJQuerySearch();
}

// Registration Form
function handleRegistration(event) {
    event.preventDefault();

    // Get form elements
    const form = event.target;
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const sports = Array.from(document.querySelectorAll('input[name="sports"]:checked')).map(cb => cb.value);
    const captchaAnswer = document.getElementById('captchaAnswer').value.trim();
    const terms = document.getElementById('terms').checked;
    const liability = document.getElementById('liability').checked;

    // Validation
    let isValid = true;
    const errors = [];

    if (firstName.length < 2) {
        errors.push('First name must be at least 2 characters');
        isValid = false;
    }

    if (lastName.length < 2) {
        errors.push('Last name must be at least 2 characters');
        isValid = false;
    }

    if (!validateEmail(email)) {
        errors.push('Please enter a valid email address');
        isValid = false;
    }

    if (phone.length < 9) {
        errors.push('Phone number must be at least 9 digits');
        isValid = false;
    }

    if (sports.length === 0) {
        errors.push('Please select at least one sport');
        isValid = false;
    }

    if (!verifyCaptcha(captchaAnswer)) {
        errors.push('CAPTCHA verification failed');
        isValid = false;
    }

    if (!terms || !liability) {
        errors.push('You must agree to all terms and conditions');
        isValid = false;
    }

    // Display errors or success
    const messageEl = document.getElementById('registrationMessage');
    if (!isValid) {
        messageEl.className = 'form-message error';
        messageEl.textContent = 'Errors: ' + errors.join(', ');
        return;
    }

    // Success
    messageEl.className = 'form-message success';
    messageEl.textContent = `✅ Registration successful! Welcome, ${firstName}! A confirmation email will be sent to ${email}.`;
    messageEl.style.background = '#d4edda';
    messageEl.style.color = '#155724';
    messageEl.style.border = '1px solid #c3e6cb';
    messageEl.style.padding = '15px';
    messageEl.style.borderRadius = '8px';

    // Reset form
    setTimeout(() => {
        form.reset();
        generateCaptcha();
        messageEl.textContent = '';
    }, 3000);
}

// Booking Form
function calculatePrice() {
    const duration = document.getElementById('sessionDuration')?.value || 0;
    const participants = Number(document.getElementById('numParticipants')?.value || 1);
    const sessionType = document.querySelector('input[name="sessionType"]:checked')?.value || 'single';
    const sport = document.querySelector('input[name="sport"]:checked')?.value || 'Not selected';
    const bookingDate = document.getElementById('bookingDate')?.value || 'Not selected';
    const bookingTime = document.getElementById('bookingTime')?.value || 'Not selected';

    let price = 0;

    if (sessionType === 'single') {
        const basePrice = {
            '30': 25,
            '60': 45,
            '90': 60,
            '120': 80
        };
        price = (basePrice[duration] || 0) * participants;
    } else if (sessionType === 'weekly') {
        price = 150;
    } else if (sessionType === 'membership') {
        price = 250;
    }

    const summaryPrice = document.getElementById('summaryPrice');
    if (summaryPrice) summaryPrice.textContent = `GH₵${price}`;
    updateBookingSummary({
        sport,
        type: sessionType,
        date: bookingDate,
        time: bookingTime,
        duration,
        participants
    });
}

function updateBookingSummary(summary = {}) {
    const sport = summary.sport || document.querySelector('input[name="sport"]:checked')?.value || 'Not selected';
    const type = summary.type || document.querySelector('input[name="sessionType"]:checked')?.value || 'Not selected';
    const date = summary.date || document.getElementById('bookingDate')?.value || 'Not selected';
    const time = summary.time || document.getElementById('bookingTime')?.value || 'Not selected';
    const duration = summary.duration || document.getElementById('sessionDuration')?.value || 'Not selected';
    const participants = summary.participants || document.getElementById('numParticipants')?.value || '1';

    const summarySport = document.getElementById('summarySport');
    const summaryType = document.getElementById('summaryType');
    const summaryDateTime = document.getElementById('summaryDateTime');
    const summaryDuration = document.getElementById('summaryDuration');
    const summaryParticipants = document.getElementById('summaryParticipants');

    if (summarySport) summarySport.textContent = sport.replace(/\b\w/g, l => l.toUpperCase());
    if (summaryType) summaryType.textContent = type.replace(/\b\w/g, l => l.toUpperCase());
    if (summaryDateTime) summaryDateTime.textContent = `${date} ${time}`;
    if (summaryDuration) summaryDuration.textContent = duration ? `${duration} min` : 'Not selected';
    if (summaryParticipants) summaryParticipants.textContent = participants;
}

function handleBooking(event) {
    event.preventDefault();

    const form = event.target;
    const sport = document.querySelector('input[name="sport"]:checked')?.value;
    const bookerName = document.getElementById('bookerName').value.trim();
    const bookerEmail = document.getElementById('bookerEmail').value.trim();
    const bookerPhone = document.getElementById('bookerPhone').value.trim();
    const bookingDate = document.getElementById('bookingDate').value;
    const bookingTime = document.getElementById('bookingTime').value;
    const captchaAnswer = document.getElementById('bookingCaptchaAnswer').value.trim();

    let isValid = true;
    const errors = [];

    if (!sport) {
        errors.push('Please select a sport');
        isValid = false;
    }

    if (bookerName.length < 3) {
        errors.push('Please enter your full name');
        isValid = false;
    }

    if (!validateEmail(bookerEmail)) {
        errors.push('Please enter a valid email');
        isValid = false;
    }

    if (bookerPhone.length < 9) {
        errors.push('Please enter a valid phone number');
        isValid = false;
    }

    if (!bookingDate || !bookingTime) {
        errors.push('Please select date and time');
        isValid = false;
    }

    if (!verifyCaptcha(captchaAnswer)) {
        errors.push('CAPTCHA verification failed');
        isValid = false;
    }

    const messageEl = document.getElementById('bookingMessage');
    if (!isValid) {
        messageEl.className = 'form-message error';
        messageEl.textContent = '❌ Errors: ' + errors.join(', ');
        messageEl.style.background = '#f8d7da';
        messageEl.style.color = '#721c24';
        messageEl.style.border = '1px solid #f5c6cb';
        messageEl.style.padding = '15px';
        messageEl.style.borderRadius = '8px';
        return;
    }

    messageEl.className = 'form-message success';
    messageEl.textContent = `✅ Booking confirmed! A confirmation email has been sent to ${bookerEmail}. Session: ${sport} on ${bookingDate} at ${bookingTime}`;
    messageEl.style.background = '#d4edda';
    messageEl.style.color = '#155724';
    messageEl.style.border = '1px solid #c3e6cb';
    messageEl.style.padding = '15px';
    messageEl.style.borderRadius = '8px';

    setTimeout(() => {
        form.reset();
        generateCaptcha();
        messageEl.textContent = '';
    }, 3000);
}

// Newsletter
function handleNewsletterSubscription(event) {
    event.preventDefault();

    const form = event.target;
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value.trim();

    if (!validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    const messageEl = document.getElementById('formMessage');
    if (messageEl) {
        messageEl.textContent = `✅ Thank you for subscribing! Check your email at ${email}`;
        messageEl.style.color = '#155724';
        messageEl.style.background = '#d4edda';
        messageEl.style.padding = '10px';
        messageEl.style.borderRadius = '5px';
    }

    setTimeout(() => {
        form.reset();
        if (messageEl) messageEl.textContent = '';
    }, 3000);
}

// Forum submission
function handleForumSubmission(event) {
    event.preventDefault();

    const form = event.target;
    const name = form.querySelector('input').value.trim();
    const comment = form.querySelector('textarea').value.trim();

    if (!name || !comment) {
        alert('Please fill in all fields');
        return;
    }

    alert(`Thank you ${name}! Your question will be reviewed by our team and answered shortly.`);
    form.reset();
}

// Comment form
function handleComment(event) {
    event.preventDefault();

    const name = document.getElementById('commentName').value;
    const email = document.getElementById('commentEmail').value;
    const text = document.getElementById('commentText').value;

    if (!name || !email || !text) {
        alert('Please fill in all fields');
        return;
    }

    const comment = {
        name,
        email,
        text,
        date: new Date().toLocaleDateString()
    };

    // Store in localStorage
    let comments = JSON.parse(localStorage.getItem('blog_comments')) || [];
    comments.push(comment);
    localStorage.setItem('blog_comments', JSON.stringify(comments));

    displayComments();

    document.querySelector('.comment-form').reset();
    alert('Thank you for your comment!');
}

function displayComments() {
    const comments = JSON.parse(localStorage.getItem('blog_comments')) || [];
    const display = document.getElementById('commentsDisplay');

    if (!display) return;

    let html = '';
    comments.forEach(comment => {
        html += `
            <div style="background: var(--light-bg); padding: 20px; border-radius: 8px; margin-bottom: 15px;">
                <strong>${comment.name}</strong> - ${comment.date}
                <p>${comment.text}</p>
            </div>
        `;
    });

    display.innerHTML = html;
}

function setupCommentForm() {
    displayComments();
}

function setupForumForm() {
    // Setup handled in handleForumSubmission
}

function setupRegistrationForm() {
    const form = document.getElementById('registerForm');
    if (form) {
        form.addEventListener('submit', handleRegistration);
    }
}

function setupBookingForm() {
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', handleBooking);
    }

    // Update price and summary on change
    const priceElements = document.querySelectorAll('[onchange="calculatePrice()"]');
    priceElements.forEach(el => {
        el.addEventListener('change', calculatePrice);
    });

    calculatePrice();
}

function setupNewsletterForm() {
    const forms = document.querySelectorAll('.newsletter-form');
    forms.forEach(form => {
        form.addEventListener('submit', handleNewsletterSubscription);
    });
}

// ============ SEARCH FUNCTIONALITY ============
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const blogSearch = document.getElementById('blogSearch');

    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const sportCards = document.querySelectorAll('.sport-card');

            sportCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(query) ? '' : 'none';
            });
        });
    }

    if (blogSearch) {
        blogSearch.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const blogCards = document.querySelectorAll('.blog-card');

            blogCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(query) ? '' : 'none';
            });
        });
    }
}

function setupHeroParallax() {
    const hero = document.querySelector('.hero');
    const heroContent = hero ? hero.querySelector('.hero-content') : null;
    const shapes = hero ? hero.querySelectorAll('.hero-shape') : [];

    if (!hero || !heroContent || shapes.length === 0) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = null;

    const render = () => {
        current.x += (target.x - current.x) * 0.08;
        current.y += (target.y - current.y) * 0.08;

        hero.style.setProperty('--hero-pointer-x', `${current.x}`);
        hero.style.setProperty('--hero-pointer-y', `${current.y}`);
        heroContent.style.transform = `translate3d(${current.x * 14}px, ${current.y * 12}px, 44px) rotateX(${current.y * -2.4}deg) rotateY(${current.x * 2.8}deg)`;

        shapes.forEach((shape, index) => {
            const depth = 10 + index * 6;
            const rotate = current.x * (index % 2 === 0 ? 5 : -5);
            shape.style.transform = `translate3d(${current.x * depth}px, ${current.y * depth}px, 0) rotate(${rotate}deg)`;
        });

        if (Math.abs(target.x - current.x) > 0.001 || Math.abs(target.y - current.y) > 0.001) {
            frame = requestAnimationFrame(render);
        } else {
            frame = null;
        }
    };

    const startRender = () => {
        if (!frame) frame = requestAnimationFrame(render);
    };

    hero.addEventListener('pointermove', function(event) {
        const rect = hero.getBoundingClientRect();
        target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        target.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        startRender();
    }, { passive: true });

    hero.addEventListener('pointerleave', function() {
        target.x = 0;
        target.y = 0;
        startRender();
    }, { passive: true });
}

function setupInteractiveCards() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = document.querySelectorAll('.sport-card, .event-card, .blog-card, .highlight-item, .sport-detail-card');

    cards.forEach(card => {
        card.addEventListener('pointermove', event => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            card.style.setProperty('--pointer-x', `${x * 100}%`);
            card.style.setProperty('--pointer-y', `${y * 100}%`);
            card.style.setProperty('--tilt-y', `${(x - 0.5) * 10}deg`);
            card.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`);
        }, { passive: true });

        card.addEventListener('pointerleave', () => {
            card.style.setProperty('--tilt-y', '0deg');
            card.style.setProperty('--tilt-x', '0deg');
            card.style.setProperty('--pointer-x', '50%');
            card.style.setProperty('--pointer-y', '50%');
        }, { passive: true });
    });
}

function setupThreeHero() {
    const canvas = document.getElementById('hero3dCanvas');
    const hero = document.querySelector('.hero');

    if (!canvas || !hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    if (!window.THREE) {
        setupCanvasHeroFallback(canvas, hero);
        return;
    }

    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0.35, 7);

    const keyLight = new THREE.PointLight(0x00f5ff, 1.7, 14);
    keyLight.position.set(3.5, 3, 4);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xff2bd6, 1.25, 12);
    fillLight.position.set(-4, -1, 5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xb6ff00, 0.75, 11);
    rimLight.position.set(0, -3, 5);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    const ringMaterial = new THREE.MeshStandardMaterial({
        color: 0x00f5ff,
        metalness: 0.72,
        roughness: 0.25,
        transparent: true,
        opacity: 0.78
    });

    const accentMaterial = new THREE.MeshStandardMaterial({
        color: 0xff2bd6,
        metalness: 0.45,
        roughness: 0.28,
        transparent: true,
        opacity: 0.55
    });

    const coralMaterial = new THREE.MeshStandardMaterial({
        color: 0xb6ff00,
        metalness: 0.5,
        roughness: 0.32,
        transparent: true,
        opacity: 0.5
    });

    const core = new THREE.Mesh(new THREE.TorusKnotGeometry(1.05, 0.08, 150, 18), ringMaterial);
    core.position.set(2.65, 0.1, -1.25);
    group.add(core);

    const orbit = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.018, 16, 160), accentMaterial);
    orbit.position.copy(core.position);
    orbit.rotation.x = Math.PI / 2.7;
    group.add(orbit);

    const secondaryOrbit = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.012, 12, 160), coralMaterial);
    secondaryOrbit.position.copy(core.position);
    secondaryOrbit.rotation.x = Math.PI / 1.9;
    secondaryOrbit.rotation.y = Math.PI / 7;
    group.add(secondaryOrbit);

    const particles = new THREE.Group();
    const particleGeometry = new THREE.IcosahedronGeometry(0.045, 0);
    for (let i = 0; i < 70; i += 1) {
        const material = i % 5 === 0 ? coralMaterial : i % 3 === 0 ? accentMaterial : ringMaterial;
        const particle = new THREE.Mesh(particleGeometry, material);
        particle.position.set(
            (Math.random() - 0.5) * 9,
            (Math.random() - 0.5) * 4.8,
            (Math.random() - 0.5) * 3.5
        );
        particle.userData.speed = 0.35 + Math.random() * 0.65;
        particles.add(particle);
    }
    scene.add(particles);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = event => {
        const rect = hero.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const resize = () => {
        const rect = hero.getBoundingClientRect();
        renderer.setSize(rect.width, rect.height, false);
        camera.aspect = rect.width / Math.max(rect.height, 1);
        camera.updateProjectionMatrix();
    };

    hero.addEventListener('pointermove', onPointerMove);
    window.addEventListener('resize', resize);
    resize();

    let animationFrame;
    const animate = time => {
        const t = time * 0.001;
        const scrollProgress = Math.min(window.scrollY / Math.max(hero.offsetHeight, 1), 1.25);

        group.rotation.y = t * 0.28 + pointer.x * 0.24;
        group.rotation.x = pointer.y * 0.12 - scrollProgress * 0.26;
        core.rotation.x = t * 0.45;
        core.rotation.z = t * 0.25;
        orbit.rotation.z = -t * 0.34;
        secondaryOrbit.rotation.z = t * 0.22;
        secondaryOrbit.rotation.y = Math.PI / 7 + Math.sin(t * 0.7) * 0.18;

        particles.children.forEach((particle, index) => {
            particle.position.y += Math.sin(t * particle.userData.speed + index) * 0.0015;
            particle.rotation.x = t * particle.userData.speed;
            particle.rotation.y = -t * 0.4;
        });

        camera.position.x += (pointer.x * 0.24 - camera.position.x) * 0.035;
        camera.position.y += (0.35 - pointer.y * 0.18 - camera.position.y) * 0.035;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
        animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    window.addEventListener('pagehide', () => {
        cancelAnimationFrame(animationFrame);
        renderer.dispose();
    }, { once: true });
}

function setupCanvasHeroFallback(canvas, hero) {
    const context = canvas.getContext('2d');
    const pointer = { x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let animationFrame;

    const nodes = Array.from({ length: 76 }, (_, index) => ({
        angle: (index / 76) * Math.PI * 2,
        orbit: 0.42 + Math.random() * 0.58,
        z: Math.random() * 2 - 1,
        speed: 0.28 + Math.random() * 0.58,
        size: 1.6 + Math.random() * 2.4
    }));

    const resize = () => {
        const rect = hero.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.max(1, Math.floor(width * ratio));
        canvas.height = Math.max(1, Math.floor(height * ratio));
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const onPointerMove = event => {
        const rect = hero.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const project = point => {
        const depth = 3.6 / (3.6 + point.z);
        return {
            x: width * 0.72 + point.x * width * 0.16 * depth + pointer.x * 28,
            y: height * 0.48 + point.y * height * 0.22 * depth + pointer.y * 18,
            depth
        };
    };

    const draw = time => {
        const t = time * 0.001;
        context.clearRect(0, 0, width, height);
        context.save();
        context.globalCompositeOperation = 'lighter';

        const corePoints = nodes.map(node => {
            const angle = node.angle + t * node.speed;
            const tilt = Math.sin(angle + t * 0.3);
            return {
                x: Math.cos(angle) * node.orbit,
                y: Math.sin(angle * 1.3) * node.orbit * 0.72 + tilt * 0.12,
                z: node.z + Math.sin(angle) * 0.85,
                size: node.size
            };
        }).map(project);

        for (let i = 0; i < corePoints.length; i += 1) {
            const current = corePoints[i];
            const next = corePoints[(i + 7) % corePoints.length];
            const opacity = Math.max(0.06, Math.min(0.26, current.depth * 0.14));
            context.strokeStyle = `rgba(45, 212, 191, ${opacity})`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(current.x, current.y);
            context.lineTo(next.x, next.y);
            context.stroke();
        }

        corePoints.forEach((point, index) => {
            const glow = index % 4 === 0 ? '255, 215, 0' : '45, 212, 191';
            context.fillStyle = `rgba(${glow}, ${Math.min(0.9, point.depth * 0.42)})`;
            context.beginPath();
            context.arc(point.x, point.y, point.size * point.depth, 0, Math.PI * 2);
            context.fill();
        });

        const ringCenter = project({ x: 0, y: 0, z: Math.sin(t * 0.5) * 0.25 });
        context.translate(ringCenter.x, ringCenter.y);
        context.rotate(t * 0.45);
        context.strokeStyle = 'rgba(255, 215, 0, 0.32)';
        context.lineWidth = 2;
        context.beginPath();
        context.ellipse(0, 0, width * 0.17, height * 0.105, 0, 0, Math.PI * 2);
        context.stroke();
        context.strokeStyle = 'rgba(251, 113, 133, 0.2)';
        context.beginPath();
        context.ellipse(0, 0, width * 0.12, height * 0.18, Math.PI / 3, 0, Math.PI * 2);
        context.stroke();
        context.restore();

        animationFrame = requestAnimationFrame(draw);
    };

    hero.addEventListener('pointermove', onPointerMove);
    window.addEventListener('resize', resize);
    resize();
    animationFrame = requestAnimationFrame(draw);

    window.addEventListener('pagehide', () => cancelAnimationFrame(animationFrame), { once: true });
}

function setupScrollParallax() {
    const parallaxSections = document.querySelectorAll('.sports-programs, .highlights, .featured-events, .newsletter, .page-header');
    parallaxSections.forEach(section => section.classList.add('parallax-band'));

    const update = () => {
        const viewportCenter = window.innerHeight / 2;
        parallaxSections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const distance = rect.top + rect.height / 2 - viewportCenter;
            const shift = Math.max(Math.min(distance * -0.035, 26), -26);
            section.style.setProperty('--parallax-y', `${shift}px`);

            if (section.classList.contains('page-header')) {
                section.style.setProperty('--header-shift', `${Math.max(Math.min(distance * -0.045, 22), -22)}px`);
            }
        });

        const heroVideo = document.querySelector('.hero-video');
        if (heroVideo) {
            heroVideo.style.transform = `translate3d(0, ${Math.min(window.scrollY * 0.18, 90)}px, 0) scale(1.12)`;
        }
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
}

function setupJQuerySearch() {
    if (!window.jQuery) {
        return;
    }

    $('#searchInput').on('input', function() {
        const query = $(this).val().toLowerCase();
        $('.sport-card').each(function() {
            const text = $(this).text().toLowerCase();
            $(this).toggle(text.indexOf(query) !== -1);
        });
    });

    $('#blogSearch').on('input', function() {
        const query = $(this).val().toLowerCase();
        $('.blog-card').each(function() {
            const text = $(this).text().toLowerCase();
            $(this).toggle(text.indexOf(query) !== -1);
        });
    });
}

// ============ EVENT FILTERING ============
function filterEvents(category) {
    const events = document.querySelectorAll('.event-card');
    const buttons = document.querySelectorAll('.filter-btn');

    events.forEach(event => {
        if (category === 'all' || event.dataset.category === category) {
            event.style.display = '';
        } else {
            event.style.display = 'none';
        }
    });

    // Update button states
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(category) || 
            (category === 'all' && btn.textContent.includes('All'))) {
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
        } else {
            btn.setAttribute('aria-pressed', 'false');
        }
    });

    setupEventFilters();
}

function setupEventFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.textContent.toLowerCase()
                .replace('all events', 'all')
                .replace('tournaments', 'tournament')
                .replace('training', 'training')
                .replace('exhibitions', 'exhibition')
                .replace('workshops', 'workshop')
                .trim();
            
            filterEvents(category.split(' ')[0]);
        });
    });
}

// ============ INTERSECTION OBSERVER (For animations) ============
function observeElements() {
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.sport-card, .blog-card, .event-card, .highlight-item, .mission-card, .vision-card, .values-card, .funding-card, .achievement-card, .timeline-item, .sport-detail-card').forEach((el, index) => {
        el.classList.add('scroll-reveal');
        el.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 70}ms`);
        observer.observe(el);
    });
}

// ============ UTILITY FUNCTIONS ============
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validatePhone(phone) {
    const regex = /^[\d\s\-\+\(\)]+$/;
    return regex.test(phone) && phone.replace(/\D/g, '').length >= 9;
}

// ============ KEYBOARD NAVIGATION ============
document.addEventListener('keydown', function(event) {
    // Escape key closes mobile menu
    if (event.key === 'Escape') {
        const navMenu = document.getElementById('navMenu');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            document.getElementById('hamburger').setAttribute('aria-expanded', 'false');
        }
    }

    // Tab through form fields
    if (event.key === 'Tab') {
        const focusableElements = document.querySelectorAll(
            'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        // Focus management is handled by browser automatically
    }
});

// ============ SMOOTH SCROLLING ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============ FORM FIELD ERROR HANDLING ============
document.querySelectorAll('.form-input, .form-textarea').forEach(field => {
    field.addEventListener('blur', function() {
        validateField(this);
    });
});

function validateField(field) {
    const errorEl = document.getElementById(field.id + '-error');
    if (!errorEl) return;

    if (field.type === 'email' && field.value && !validateEmail(field.value)) {
        errorEl.textContent = 'Please enter a valid email address';
        errorEl.classList.add('show');
        return;
    }

    if (field.required && !field.value.trim()) {
        errorEl.textContent = 'This field is required';
        errorEl.classList.add('show');
        return;
    }

    errorEl.classList.remove('show');
    errorEl.textContent = '';
}

// ============ ACCESSIBILITY ENHANCEMENTS ============
// Add skip to content link
const skipLink = document.createElement('a');
skipLink.href = '#main-content';
skipLink.className = 'skip-to-content';
skipLink.textContent = 'Skip to main content';
document.body.prepend(skipLink);

// Make all buttons keyboard accessible
document.querySelectorAll('[role="button"]').forEach(btn => {
    btn.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            this.click();
        }
    });
});

// Announce dynamic content changes to screen readers
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);

    setTimeout(() => announcement.remove(), 1000);
}

// ============ CONSOLE LOGGING ============
console.log('%c SRC Sports Academy', 'font-size: 20px; color: #667eea; font-weight: bold;');
console.log('%c Professional. Modern. Responsive.', 'color: #764ba2; font-size: 12px;');
console.log('%c Website loaded successfully', 'color: #38ef7d; font-size: 12px;');
