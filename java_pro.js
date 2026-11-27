document.addEventListener('DOMContentLoaded', () => {
    const curseur = document.querySelector('.curseur-personnalise');
    const blob = document.querySelector('.blob');
    const boutonMode = document.getElementById('mode-switch');
    const hueSlider = document.getElementById('hue-slider');

    // --- CURSEUR & BLOB (uniquement sur appareil avec souris) ---
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (hasFinePointer && (curseur || blob)) {
        if (curseur) curseur.style.opacity = '0';

        document.addEventListener('mousemove', (e) => {
            if (curseur) {
                curseur.style.opacity = '1';
                curseur.style.left = `${e.clientX}px`;
                curseur.style.top = `${e.clientY}px`;
            }
            if (blob) {
                blob.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
            }
        });

        document.addEventListener('mouseleave', () => {
            if (curseur) curseur.style.opacity = '0';
        });

        document.querySelectorAll('a, button, .carte-verre, input').forEach((el) => {
            el.addEventListener('mouseenter', () => curseur?.classList.add('active'));
            el.addEventListener('mouseleave', () => curseur?.classList.remove('active'));
        });
    }

    // --- COULEUR DU THÈME ---
    const savedHue = localStorage.getItem('main-hue');
    if (savedHue) {
        document.documentElement.style.setProperty('--main-hue', savedHue);
        if (hueSlider) hueSlider.value = savedHue;
    }

    if (hueSlider) {
        hueSlider.addEventListener('input', (e) => {
            const hue = e.target.value;
            document.documentElement.style.setProperty('--main-hue', hue);
            localStorage.setItem('main-hue', hue);
        });
    }

    // --- MODE JOUR / NUIT ---
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
    }

    if (boutonMode) {
        boutonMode.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            localStorage.setItem(
                'theme',
                document.body.classList.contains('light-mode') ? 'light' : 'dark'
            );
        });
    }

    // --- EFFET TYPEWRITER ---
    const textElement = document.getElementById('typewriter');
    const texts = [
        'BTS SIO SISR',
        'Admin Sys & Réseaux',
        'Cybersécurité',
        'Virtualisation & Infrastructures'
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        if (!textElement) return;
        const currentText = texts[textIndex];
        let typeSpeed = isDeleting ? 50 : 100;

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        textElement.textContent = currentText.substring(0, charIndex);

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typeSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    type();

    // --- CARROUSEL ---
    const track = document.getElementById('carouselTrack');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');

    if (track && nextBtn && prevBtn) {
        const getScrollStep = () => {
            const card = track.querySelector('.carousel-item');
            return card ? card.offsetWidth + 20 : 340;
        };

        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
        });
    }

    // --- APPARITION AU SCROLL ---
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.05 }
        );

        revealElements.forEach((el) => observer.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add('active'));
    }
});
