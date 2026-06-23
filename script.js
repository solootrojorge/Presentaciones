document.addEventListener('DOMContentLoaded', () => {
    /* ===== PCB Node Dots ===== */
    const container = document.querySelector('.pcb-nodes');
    if (container) {
        const count = 28;
        for (let i = 0; i < count; i++) {
            const node = document.createElement('div');
            const isActive = i % 4 === 0;
            node.className = isActive ? 'pcb-node active' : 'pcb-node';
            node.style.width = '4px';
            node.style.height = '4px';
            node.style.left = Math.random() * 100 + '%';
            node.style.top = Math.random() * 100 + '%';
            if (!isActive) {
                node.style.opacity = 0.03 + Math.random() * 0.08;
            }
            container.appendChild(node);
        }
    }

    /* ===== Tab Navigation ===== */
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab;

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            button.classList.add('active');

            document.getElementById(targetTab).classList.add('active');
        });
    });

    /* ===== Header Scroll Collapse ===== */
    const header = document.querySelector('.header');
    let ticking = false;

    /* Window scroll (legacy / non-container scroll) */
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 30) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    });

    /* Project-view scroll (each project panel is its own scroll container) */
    const isobandView = document.getElementById('isoband');
    if (isobandView) {
        let ivTicking = false;
        isobandView.addEventListener('scroll', function () {
            if (!ivTicking) {
                window.requestAnimationFrame(function () {
                    header.classList.toggle('scrolled', isobandView.scrollTop > 30);
                    ivTicking = false;
                });
                ivTicking = true;
            }
        });
    }

    /* ═══════════════════════════════════════════════
       ARQUITECTURA PROPUESTA — DECK NAVIGATION
       ═══════════════════════════════════════════════ */
    let arquitecturaCurrent = 1;
    let arquitecturaTotal = 0;
    let arquitecturaInitialized = false;

    function initArquitecturaDeck() {
        const deck = document.getElementById('arquitectura-deck');
        if (!deck) return;
        const slides = deck.querySelectorAll('.slide');
        arquitecturaTotal = slides.length;
        if (arquitecturaTotal === 0) return;

        const dotsContainer = document.getElementById('arquitectura-dots');
        const counter = document.getElementById('arquitectura-counter');
        if (!dotsContainer || !counter) return;

        dotsContainer.innerHTML = '';
        for (let i = 1; i <= arquitecturaTotal; i++) {
            const dot = document.createElement('div');
            dot.className = 'dot' + (i === 1 ? ' active' : '');
            dot.onclick = (function(n) { return function() { goToArquitecturaSlide(n); }; })(i);
            dotsContainer.appendChild(dot);
        }
        counter.textContent = '1 / ' + arquitecturaTotal;

        /* Init particles on slide 1 */
        const pCanvas = deck.querySelector('.slide[data-slide="1"] .particle-canvas');
        if (pCanvas) initArquitecturaParticles(pCanvas, { count: 45 });

        arquitecturaInitialized = true;

        /* Animate initial slide */
        animateArquitecturaSlide(deck.querySelector('.slide.active'));
    }

    function goToArquitecturaSlide(n) {
        const deck = document.getElementById('arquitectura-deck');
        if (!deck) return;
        const slides = deck.querySelectorAll('.slide');
        if (n < 1) n = arquitecturaTotal;
        if (n > arquitecturaTotal) n = 1;
        const prev = deck.querySelector('.slide.active');
        const next = deck.querySelector('.slide[data-slide="' + n + '"]');
        if (prev) prev.classList.remove('active');
        if (next) { next.classList.add('active'); animateArquitecturaSlide(next); }
        arquitecturaCurrent = n;
        updateArquitecturaNav();
    }

    window.changeArquitecturaSlide = function(dir) {
        let n = arquitecturaCurrent + dir;
        goToArquitecturaSlide(n);
    };

    function updateArquitecturaNav() {
        const dots = document.querySelectorAll('#arquitectura-dots .dot');
        const counter = document.getElementById('arquitectura-counter');
        dots.forEach(function(d, i) { d.classList.toggle('active', i + 1 === arquitecturaCurrent); });
        if (counter) counter.textContent = arquitecturaCurrent + ' / ' + arquitecturaTotal;
    }

    /* Keyboard + touch for deck */
    document.addEventListener('keydown', function(e) {
        const deckTab = document.getElementById('arquitectura-propuesta');
        if (!deckTab || !deckTab.classList.contains('active')) return;
        if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); window.changeArquitecturaSlide(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); window.changeArquitecturaSlide(-1); }
    });

    let arquitecturaTouchStartX = 0;
    document.addEventListener('touchstart', function(e) {
        const deckTab = document.getElementById('arquitectura-propuesta');
        if (!deckTab || !deckTab.classList.contains('active')) return;
        arquitecturaTouchStartX = e.touches[0].clientX;
    });
    document.addEventListener('touchend', function(e) {
        const deckTab = document.getElementById('arquitectura-propuesta');
        if (!deckTab || !deckTab.classList.contains('active')) return;
        var d = arquitecturaTouchStartX - e.changedTouches[0].clientX;
        if (Math.abs(d) > 50) window.changeArquitecturaSlide(d > 0 ? 1 : -1);
    });

    /* ═══════════════════════════════════════════════
       REVEAL ANIMATIONS
       ═══════════════════════════════════════════════ */
    function animateArquitecturaSlide(slide) {
        if (!slide) return;
        slide.querySelectorAll('.reveal').forEach(function(el, i) {
            el.style.transition = 'none';
            el.style.opacity = '0';
            el.style.transform = 'translateY(18px)';
            el.offsetHeight;
            var delay = i * 0.08;
            el.style.transition = 'opacity 0.38s ease ' + delay + 's, transform 0.38s ease ' + delay + 's';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }

    /* ═══════════════════════════════════════════════
       MOUSE SPOTLIGHT (deck only)
       ═══════════════════════════════════════════════ */
    document.addEventListener('mousemove', function(e) {
        const deckTab = document.getElementById('arquitectura-propuesta');
        if (!deckTab || !deckTab.classList.contains('active')) return;
        const deck = document.getElementById('arquitectura-deck');
        if (!deck) return;
        var existing = deck.querySelector('.mouse-spotlight');
        if (!existing) {
            existing = document.createElement('div');
            existing.className = 'mouse-spotlight';
            deck.appendChild(existing);
        }
        existing.style.background = 'radial-gradient(600px circle at ' + e.clientX + 'px ' + e.clientY + 'px, rgba(245,184,0,0.055), transparent 40%)';
    });

    /* ═══════════════════════════════════════════════
       PARTICLES
       ═══════════════════════════════════════════════ */
    function initArquitecturaParticles(canvas, opts) {
        if (!canvas) return;
        var ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        var count = (opts && opts.count) || 45;
        var mx = -1000, my = -1000;
        var particles = [];
        for (var i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.28,
                vy: (Math.random() - 0.5) * 0.28,
                size: Math.random() * 2.2 + 0.7,
                alpha: Math.random() * 0.3 + 0.08
            });
        }
        canvas.addEventListener('mousemove', function(e) {
            var r = canvas.getBoundingClientRect();
            mx = e.clientX - r.left;
            my = e.clientY - r.top;
        });
        canvas.addEventListener('mouseleave', function() { mx = -1000; my = -1000; });
        (function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (var i = 0; i < particles.length; i++) {
                var p = particles[i];
                var dx = p.x - mx, dy = p.y - my, dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < 110) { var f = (110 - dist) / 110 * 1.8; p.vx += (dx/dist)*f*0.1; p.vy += (dy/dist)*f*0.1; }
                p.vx *= 0.98; p.vy *= 0.98; p.x += p.vx; p.y += p.vy;
                if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
                ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(245,184,0,' + p.alpha + ')';
                ctx.fill();
            }
            requestAnimationFrame(animate);
        })();
    }

    /* ═══════════════════════════════════════════════
       ETAPA DE ENTRADA — DECK NAVIGATION
       ═══════════════════════════════════════════════ */
    let etapaCurrent = 1;
    let etapaTotal = 0;
    let etapaInitialized = false;

    function initEtapaDeck() {
        const deck = document.getElementById('etapa-deck');
        if (!deck) return;
        const slides = deck.querySelectorAll('.slide');
        etapaTotal = slides.length;
        if (etapaTotal === 0) return;

        const dotsContainer = document.getElementById('etapa-dots');
        const counter = document.getElementById('etapa-counter');
        if (!dotsContainer || !counter) return;

        dotsContainer.innerHTML = '';
        for (let i = 1; i <= etapaTotal; i++) {
            const dot = document.createElement('div');
            dot.className = 'dot' + (i === 1 ? ' active' : '');
            dot.onclick = (function(n) { return function() { goToEtapaSlide(n); }; })(i);
            dotsContainer.appendChild(dot);
        }
        counter.textContent = '1 / ' + etapaTotal;

        etapaInitialized = true;
        animateEtapaSlide(deck.querySelector('.slide.active'));
    }

    function goToEtapaSlide(n) {
        const deck = document.getElementById('etapa-deck');
        if (!deck) return;
        if (n < 1) n = etapaTotal;
        if (n > etapaTotal) n = 1;
        const prev = deck.querySelector('.slide.active');
        const next = deck.querySelector('.slide[data-slide="' + n + '"]');
        if (prev) prev.classList.remove('active');
        if (next) { next.classList.add('active'); animateEtapaSlide(next); }
        etapaCurrent = n;
        updateEtapaNav();
    }

    window.changeEtapaSlide = function(dir) {
        let n = etapaCurrent + dir;
        goToEtapaSlide(n);
    };

    function updateEtapaNav() {
        const dots = document.querySelectorAll('#etapa-dots .dot');
        const counter = document.getElementById('etapa-counter');
        dots.forEach(function(d, i) { d.classList.toggle('active', i + 1 === etapaCurrent); });
        if (counter) counter.textContent = etapaCurrent + ' / ' + etapaTotal;
    }

    function animateEtapaSlide(slide) {
        if (!slide) return;
        /* CSS animation handles reveal; re-trigger by removing/adding class */
        slide.querySelectorAll('.reveal').forEach(function(el) {
            el.style.animation = 'none';
            el.offsetHeight;
            el.style.animation = '';
        });
    }

    /* ═══════════════════════════════════════════════
       CAROUSEL INIT (for etapa deck)
       ═══════════════════════════════════════════════ */
    function initCarousels(container) {
        container.querySelectorAll('[data-carousel]').forEach(function(carousel) {
            const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
            const dotsWrap = carousel.querySelector('.carousel-dots');
            const prev = carousel.querySelector('[data-prev]');
            const next = carousel.querySelector('[data-next]');
            if (!slides.length || !dotsWrap || !prev || !next) return;
            dotsWrap.innerHTML = '';
            let index = 0;

            slides.forEach(function(_, i) {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
                dot.addEventListener('click', function() { go(i); });
                dotsWrap.appendChild(dot);
            });

            const dots = Array.from(dotsWrap.querySelectorAll('.carousel-dot'));

            function go(i) {
                slides[index].classList.remove('active');
                dots[index].classList.remove('active');
                index = (i + slides.length) % slides.length;
                slides[index].classList.add('active');
                dots[index].classList.add('active');
            }

            prev.addEventListener('click', function() { go(index - 1); });
            next.addEventListener('click', function() { go(index + 1); });
        });
    }

    /* ═══════════════════════════════════════════════
       Init deck when tab is activated
       ═══════════════════════════════════════════════ */
    function onTabChanged(tabId) {
        if (tabId === 'arquitectura-propuesta') {
            if (!arquitecturaInitialized) {
                initArquitecturaDeck();
            } else {
                var deck = document.getElementById('arquitectura-deck');
                if (deck) animateArquitecturaSlide(deck.querySelector('.slide.active'));
            }
            document.body.style.overflow = 'hidden';
        } else if (tabId === 'etapa-entrada') {
            if (!etapaInitialized) {
                initEtapaDeck();
                var etapaDeck = document.getElementById('etapa-deck');
                if (etapaDeck) initCarousels(etapaDeck);
            } else {
                var etapaDeck = document.getElementById('etapa-deck');
                if (etapaDeck) animateEtapaSlide(etapaDeck.querySelector('.slide.active'));
            }
            document.body.style.overflow = 'hidden';
        } else if (tabId === 'power-supply') {
            document.body.style.overflow = 'hidden';
        } else if (tabId === 'proximos-prototipos') {
            document.body.style.overflow = 'hidden';
        } else if (tabId === 'general') {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    /* Hook into existing tab system */
    var origTabButtons = document.querySelectorAll('.tab-button');
    origTabButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            var target = this.dataset.tab;
            if (target) onTabChanged(target);
        });
    });

    /* Also run on page load if any deck tab is default active */
    var activeTab = document.querySelector('.tab-button.active');
    if (activeTab) onTabChanged(activeTab.dataset.tab);

    /* ═══════════════════════════════════════════════
       MULTI-PROJECT SIDEBAR NAVIGATION
       ═══════════════════════════════════════════════ */
    const projectBtns = document.querySelectorAll('.project-btn');
    const projectViews = document.querySelectorAll('.project-view');

    projectBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const target = this.dataset.project;
            projectBtns.forEach(b => b.classList.remove('active'));
            projectViews.forEach(v => v.classList.remove('active'));
            this.classList.add('active');
            const view = document.getElementById(target);
            if (view) {
                view.classList.add('active');
                /* Reset body overflow in case ISOBAND deck tabs left it hidden */
                document.body.style.overflow = '';
            }
        });
    });
});
