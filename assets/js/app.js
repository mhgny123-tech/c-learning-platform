/* ============================================
   Core site interactions
   ============================================ */

const LEARNING_FLOW = [
    {
        key: 'learn',
        title: 'ابدأ من التعلم المنظم',
        description: 'افتح الوحدة وحدد المفاهيم الأساسية قبل الانتقال إلى الأدوات.',
        href: 'unit.html'
    },
    {
        key: 'practice',
        title: 'ثبّت الفهم بالتدريب',
        description: 'أكمل التدريب السريع داخل الوحدة قبل الاستعانة بالأدوات المساندة.',
        href: 'unit.html'
    },
    {
        key: 'ai',
        title: 'انتقل إلى AI للفهم',
        description: 'اسأل، افهم، ثم اكتب شرحك الذاتي قبل بناء الحل.',
        href: 'ai.html'
    },
    {
        key: 'apply',
        title: 'طبّق داخل المختبر',
        description: 'حوّل الفهم إلى حل عملي في سيناريو واضح وموجّه.',
        href: 'lab3d.html?scenario=average'
    },
    {
        key: 'assess',
        title: 'افحص البنية بالتقييم',
        description: 'راجع التغذية الراجعة الذكية وتأكد من جودة بناء الحل.',
        href: 'assess.html'
    },
    {
        key: 'reflect',
        title: 'أغلق الحلقة بالتأمل',
        description: 'وثّق ما تعلمته وكيف ستعيد استخدامه لاحقًا.',
        href: 'unit.html'
    }
];

const AMBIENT_STORAGE_KEY = 'ambientPreference';
const AMBIENT_MAX_PIXEL_LOAD = 8000000;

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.body.classList.add('is-paused');
    } else {
        document.body.classList.remove('is-paused');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    initPageSignature();
    initTheme();
    initAmbientPreferenceControl();
    initImmersiveEntry();
    initAmbientScene();
    init3DExperience();
    initExperientialUI();
    initCyberSecurityUI();
    initNavigation();
    initScrollAnimations();
    initDashboard();
    initFloatingHelp();
    initSkipLink();
});

function initPageSignature() {
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    const pageName = currentFile.replace(/\.html$/i, '') || 'index';
    document.body.dataset.page = pageName;
}

function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle?.querySelector('.theme-icon');
    const savedTheme = localStorage.getItem('theme') || 'dark';

    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme, themeIcon);
    updateThemeMeta(savedTheme);
    updateAmbientDataset();
    themeToggle?.setAttribute('aria-pressed', String(savedTheme === 'dark'));

    themeToggle?.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme, themeIcon);
        updateThemeMeta(newTheme);
        updateAmbientDataset();
        themeToggle.setAttribute('aria-pressed', String(newTheme === 'dark'));
    });
}

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getAmbientPreference() {
    return localStorage.getItem(AMBIENT_STORAGE_KEY) || 'on';
}

function getAmbientPixelLoad() {
    return (window.devicePixelRatio || 1) * window.innerWidth * window.innerHeight;
}

function canRenderAmbientExperience() {
    return !prefersReducedMotion()
        && window.innerWidth >= 768
        && getAmbientPixelLoad() <= AMBIENT_MAX_PIXEL_LOAD
        && getAmbientPreference() !== 'off';
}

function updateAmbientDataset() {
    const enabled = canRenderAmbientExperience();
    document.documentElement.dataset.ambient = enabled ? 'on' : 'off';
    window.__ambientExperienceEnabled = enabled;
    return enabled;
}

function initAmbientPreferenceControl() {
    const hosts = document.querySelectorAll('.footer-bottom, .lab-footer');

    if (!hosts.length) {
        updateAmbientDataset();
        return;
    }

    const syncToggleState = (button) => {
        const preference = getAmbientPreference();
        const enabled = updateAmbientDataset();
        const label = button.querySelector('.ambient-toggle-text');
        button.dataset.state = preference === 'off' ? 'off' : 'on';
        button.setAttribute('aria-pressed', String(preference !== 'off'));
        button.title = enabled ? 'Ambient layer enabled' : 'Ambient layer limited by device or motion settings';

        if (label) {
            label.textContent = `Ambient: ${preference === 'off' ? 'Off' : 'On'}`;
        }
    };

    hosts.forEach((host) => {
        if (host.querySelector('.ambient-toggle')) {
            return;
        }

        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'ambient-toggle';
        toggle.setAttribute('aria-label', 'Toggle ambient background');
        toggle.innerHTML = `
            <span class="ambient-toggle-indicator"></span>
            <span class="ambient-toggle-text"></span>
        `;
        syncToggleState(toggle);

        toggle.addEventListener('click', () => {
            const nextPreference = getAmbientPreference() === 'off' ? 'on' : 'off';
            localStorage.setItem(AMBIENT_STORAGE_KEY, nextPreference);
            syncToggleState(toggle);
            window.location.reload();
        });

        host.appendChild(toggle);
    });

    window.addEventListener('resize', () => {
        document.querySelectorAll('.ambient-toggle').forEach((button) => syncToggleState(button));
    }, { passive: true });
}

function updateThemeIcon(theme, icon) {
    if (!icon) {
        return;
    }

    icon.textContent = theme === 'dark' ? '◐' : '☼';
}

function updateThemeMeta(theme) {
    let themeMeta = document.querySelector('meta[name="theme-color"]');
    if (!themeMeta) {
        themeMeta = document.createElement('meta');
        themeMeta.name = 'theme-color';
        document.head.appendChild(themeMeta);
    }

    themeMeta.setAttribute('content', theme === 'dark' ? '#03080b' : '#eaf6fa');
}

function initImmersiveEntry() {
    initPageTransitions();
    initBootSequence();
}

function initExperientialUI() {
    initSectionTelemetry();
    initGlitchTypography();
    initCustomCursor();
    initMagneticHover();
}

function initSectionTelemetry() {
    const sections = [...document.querySelectorAll('main > section')];

    if (!sections.length) {
        return;
    }

    sections.forEach((section, index) => {
        if (!section.classList.contains('has-section-shell')) {
            section.classList.add('has-section-shell');
        }

        if (!section.querySelector(':scope > .section-shell-label')) {
            const heading = section.querySelector('h1, h2, h3');
            const title = (heading?.textContent || section.id || `section ${index + 1}`)
                .replace(/\s+/g, ' ')
                .trim()
                .slice(0, 28)
                .toUpperCase();
            const label = document.createElement('div');
            label.className = 'section-shell-label';
            label.setAttribute('aria-hidden', 'true');
            label.textContent = `SECTION ${String(index + 1).padStart(2, '0')} // ${title}`;
            section.appendChild(label);
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            entry.target.classList.toggle('is-section-live', entry.isIntersecting);
            if (entry.isIntersecting) {
                document.body.dataset.activeSection = entry.target.id || `section-${sections.indexOf(entry.target) + 1}`;
            }
        });
    }, {
        threshold: 0.34,
        rootMargin: '-10% 0px -35% 0px'
    });

    sections.forEach((section) => observer.observe(section));
}

function initGlitchTypography() {
    const titles = document.querySelectorAll([
        '.hero-title',
        '.unit-title',
        '.ai-title',
        '.assess-title',
        '.about-title',
        '.lab-title',
        '.section-title',
        '.mission-title'
    ].join(', '));

    titles.forEach((title) => {
        if (title.dataset.glitchReady === 'true') {
            return;
        }

        title.dataset.glitchReady = 'true';
        title.classList.add('is-glitch-heading');
        title.setAttribute('data-glitch', title.textContent.replace(/\s+/g, ' ').trim());
    });
}

function initCustomCursor() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (prefersReducedMotion || !supportsFinePointer || document.querySelector('.site-cursor')) {
        return;
    }

    const cursor = document.createElement('div');
    cursor.className = 'site-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = `
        <span class="site-cursor-dot"></span>
        <span class="site-cursor-ring"></span>
        <span class="site-cursor-label"></span>
    `;
    document.body.appendChild(cursor);
    document.body.classList.add('has-custom-cursor');

    const dot = cursor.querySelector('.site-cursor-dot');
    const ring = cursor.querySelector('.site-cursor-ring');
    const label = cursor.querySelector('.site-cursor-label');
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let dotX = targetX;
    let dotY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let visible = false;

    const getCursorLabel = (element) => {
        return element.dataset.cursorLabel
            || element.dataset.transitionLabel
            || element.querySelector('strong')?.textContent?.trim()
            || element.textContent?.trim().replace(/\s+/g, ' ').slice(0, 30)
            || '';
    };

    const activateTarget = (element) => {
        const interactive = element.closest([
            '.btn',
            '.nav-link',
            '.mission-card',
            '.quick-link',
            '.quick-launch-item',
            '.mode-tab',
            '.feature-link',
            '.theme-toggle',
            '.nav-toggle'
        ].join(', '));

        document.querySelectorAll('.cursor-targeted').forEach((node) => node.classList.remove('cursor-targeted'));

        if (!interactive) {
            cursor.classList.remove('is-engaged');
            label.textContent = '';
            return;
        }

        interactive.classList.add('cursor-targeted');
        cursor.classList.add('is-engaged');
        label.textContent = getCursorLabel(interactive);
    };

    const tick = () => {
        dotX += (targetX - dotX) * 0.35;
        dotY += (targetY - dotY) * 0.35;
        ringX += (targetX - ringX) * 0.16;
        ringY += (targetY - ringY) * 0.16;

        dot.style.transform = `translate3d(${dotX.toFixed(2)}px, ${dotY.toFixed(2)}px, 0)`;
        ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
        label.style.transform = `translate3d(${(ringX + 18).toFixed(2)}px, ${(ringY - 24).toFixed(2)}px, 0)`;

        window.requestAnimationFrame(tick);
    };

    document.addEventListener('pointermove', (event) => {
        targetX = event.clientX;
        targetY = event.clientY;

        if (!visible) {
            visible = true;
            cursor.classList.add('is-visible');
        }

        document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
        document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
        activateTarget(event.target);
    }, { passive: true });

    document.addEventListener('pointerdown', () => {
        cursor.classList.add('is-pressed');
    });

    document.addEventListener('pointerup', () => {
        cursor.classList.remove('is-pressed');
    });

    document.addEventListener('pointerleave', () => {
        cursor.classList.remove('is-visible', 'is-engaged', 'is-pressed');
        document.querySelectorAll('.cursor-targeted').forEach((node) => node.classList.remove('cursor-targeted'));
        label.textContent = '';
        visible = false;
    });

    tick();
}

function initMagneticHover() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (prefersReducedMotion || !supportsFinePointer) {
        return;
    }

    const targets = document.querySelectorAll([
        '.btn',
        '.nav-link',
        '.quick-link',
        '.mode-tab',
        '.feature-link',
        '.theme-toggle',
        '.nav-toggle'
    ].join(', '));

    targets.forEach((target) => {
        if (target.dataset.magneticReady === 'true') {
            return;
        }

        target.dataset.magneticReady = 'true';
        target.classList.add('has-magnetic-hover');

        const reset = () => {
            target.style.transform = '';
        };

        target.addEventListener('pointermove', (event) => {
            const rect = target.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width * 0.5;
            const y = event.clientY - rect.top - rect.height * 0.5;
            const factor = target.classList.contains('btn') ? 0.14 : 0.1;
            const lift = target.classList.contains('btn') ? -3 : -1;

            target.style.transform = `translate3d(${(x * factor).toFixed(2)}px, ${(y * factor + lift).toFixed(2)}px, 0)`;
        });

        target.addEventListener('pointerleave', reset);
        target.addEventListener('blur', reset);
    });
}

function initBootSequence() {
    const isHome = document.body.dataset.page === 'index';

    if (!isHome) {
        return;
    }

    const now = Date.now();
    const lastBoot = localStorage.getItem('lastBootTimestamp');
    const skipBoot = lastBoot && (now - parseInt(lastBoot, 10) < 24 * 60 * 60 * 1000);

    if (skipBoot) {
        return;
    }

    localStorage.setItem('lastBootTimestamp', now.toString());

    const loader = document.createElement('div');
    loader.className = 'boot-loader';
    loader.setAttribute('aria-hidden', 'true');
    loader.innerHTML = `
        <div class="boot-loader-shell">
            <div class="boot-loader-copy">
                <span class="boot-loader-kicker">CYBER BOOT SEQUENCE</span>
                <h2 class="boot-loader-title">Decrypting code lattice and mission index</h2>
                <p class="boot-loader-description">Initializing C#, JavaScript, Python, SQL, Bash, HTML, and CSS signatures before unlocking the learning grid.</p>
                <div class="boot-loader-progress">
                    <div class="boot-loader-progress-track">
                        <span class="boot-loader-progress-fill" id="bootLoaderProgressFill"></span>
                    </div>
                    <span class="boot-loader-progress-value" id="bootLoaderProgressValue">0%</span>
                </div>
                <div class="boot-loader-status" id="bootLoaderStatus">Decrypting route signatures...</div>
            </div>
            <div class="boot-loader-console">
                <div class="boot-loader-console-head">
                    <span>secure@academy</span>
                    <span>~/boot/mission-index</span>
                </div>
                <div class="boot-loader-code" id="bootLoaderCode"></div>
            </div>
        </div>
    `;

    document.body.appendChild(loader);
    document.body.classList.add('boot-sequence-active');

    const progressFill = loader.querySelector('#bootLoaderProgressFill');
    const progressValue = loader.querySelector('#bootLoaderProgressValue');
    const codeHost = loader.querySelector('#bootLoaderCode');
    const statusHost = loader.querySelector('#bootLoaderStatus');
    const duration = 3000;
    const codeLines = [
        { lang: 'C#', code: 'using System; var key = entropy ^ seed;' },
        { lang: 'JS', code: 'const route = decrypt(packet, token);' },
        { lang: 'PY', code: 'payload = decode(cipher_stream[::-1])' },
        { lang: 'SQL', code: 'SELECT hash, vector FROM nodes WHERE trust > 90;' },
        { lang: 'BASH', code: 'openssl enc -d -aes-256-cbc -in vault.bin' },
        { lang: 'HTML', code: '<main data-grid="secure-lab"></main>' },
        { lang: 'CSS', code: '.cipher{backdrop-filter:blur(24px);}' }
    ];
    const statusSteps = [
        'Decrypting route signatures...',
        'Resolving encrypted modules...',
        'Verifying transition channels...',
        'Mission index ready.'
    ];

    const renderLines = (ratio) => {
        codeHost.innerHTML = codeLines.map((line, index) => {
            const reveal = Math.max(0, Math.min(1, ratio * 1.2 - index * 0.08));
            return `
                <div class="boot-loader-line">
                    <span class="boot-loader-lang">${line.lang}</span>
                    <span class="boot-loader-fragment">${scrambleBootLine(line.code, reveal)}</span>
                </div>
            `;
        }).join('');
    };

    const start = performance.now();
    const frame = (timestamp) => {
        const elapsed = timestamp - start;
        const ratio = Math.min(elapsed / duration, 1);
        const percentage = Math.round(ratio * 100);
        const stepIndex = Math.min(statusSteps.length - 1, Math.floor(ratio * statusSteps.length));

        progressFill.style.width = `${percentage}%`;
        progressValue.textContent = `${percentage}%`;
        statusHost.textContent = statusSteps[stepIndex];
        renderLines(ratio);

        if (ratio < 1) {
            window.requestAnimationFrame(frame);
            return;
        }

        loader.classList.add('is-complete');

        window.setTimeout(() => {
            loader.remove();
            document.body.classList.remove('boot-sequence-active');
        }, 760);
    };

    renderLines(0);
    window.requestAnimationFrame(frame);
}

function initPageTransitions() {
    const overlay = ensurePageTransitionOverlay();
    const label = overlay.querySelector('.page-transition-label');
    const pendingRaw = sessionStorage.getItem('pendingPageTransition');

    if (pendingRaw) {
        sessionStorage.removeItem('pendingPageTransition');

        try {
            const pending = JSON.parse(pendingRaw);
            if (pending?.label && Date.now() - pending.timestamp < 5000) {
                label.textContent = pending.label;
                overlay.classList.add('is-visible', 'is-entering');
                window.requestAnimationFrame(() => {
                    overlay.classList.add('is-active');
                });
                window.setTimeout(() => {
                    overlay.classList.remove('is-active');
                }, 40);
                window.setTimeout(() => {
                    overlay.classList.remove('is-visible', 'is-entering');
                }, 820);
            }
        } catch (_error) {
            sessionStorage.removeItem('pendingPageTransition');
        }
    }

    document.querySelectorAll('a[href]').forEach((link) => {
        if (link.dataset.transitionBound === 'true') {
            return;
        }

        link.dataset.transitionBound = 'true';
        link.addEventListener('click', (event) => {
            if (
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                link.target === '_blank' ||
                link.hasAttribute('download')
            ) {
                return;
            }

            const href = link.getAttribute('href');
            if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
                return;
            }

            const destination = new URL(link.href, window.location.href);
            const current = new URL(window.location.href);
            const isSameDocument = destination.pathname === current.pathname && destination.search === current.search;

            if (destination.origin !== current.origin || isSameDocument) {
                return;
            }

            event.preventDefault();

            if (document.body.dataset.transitionLock === 'true') {
                return;
            }

            document.body.dataset.transitionLock = 'true';
            const destinationLabel = getTransitionLabel(link, destination);
            label.textContent = destinationLabel;
            sessionStorage.setItem('pendingPageTransition', JSON.stringify({
                label: destinationLabel,
                timestamp: Date.now()
            }));

            overlay.classList.remove('is-entering', 'is-active');
            overlay.classList.add('is-visible', 'is-leaving');

            window.requestAnimationFrame(() => {
                overlay.classList.add('is-active');
            });

            window.setTimeout(() => {
                window.location.href = destination.href;
            }, 620);
        });
    });
}

function ensurePageTransitionOverlay() {
    let overlay = document.querySelector('.page-transition-overlay');
    if (overlay) {
        return overlay;
    }

    overlay = document.createElement('div');
    overlay.className = 'page-transition-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
        <div class="page-transition-curtain curtain-a"></div>
        <div class="page-transition-curtain curtain-b"></div>
        <div class="page-transition-curtain curtain-c"></div>
        <div class="page-transition-frame">
            <span class="page-transition-kicker">OPENING NODE</span>
            <strong class="page-transition-label">TRAINING FILE // 01</strong>
        </div>
    `;

    document.body.appendChild(overlay);
    return overlay;
}

function getTransitionLabel(link, destination) {
    const explicit = link.dataset.transitionLabel?.trim();
    if (explicit) {
        return explicit;
    }

    const strong = link.querySelector('strong')?.textContent?.trim();
    if (strong) {
        return strong.replace(/\s+/g, ' ');
    }

    const text = link.textContent?.trim().replace(/\s+/g, ' ');
    if (text) {
        return text;
    }

    return destination.pathname.split('/').pop() || 'OPENING NODE';
}

function scrambleBootLine(target, revealRatio) {
    const scrambleGlyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}[]();<>/+*-=_#';
    const revealCount = Math.floor(target.length * revealRatio);

    return target.split('').map((character, index) => {
        if (character === ' ') {
            return ' ';
        }

        if (index <= revealCount) {
            return character;
        }

        return scrambleGlyphs[Math.floor(Math.random() * scrambleGlyphs.length)];
    }).join('');
}

function initAmbientScene() {
    if (!updateAmbientDataset()) {
        return;
    }

    if (document.querySelector('.site-ambience')) {
        return;
    }

    const ambience = document.createElement('div');
    ambience.className = 'site-ambience';
    ambience.setAttribute('aria-hidden', 'true');
    ambience.innerHTML = `
        <canvas class="site-matrix"></canvas>
        <canvas class="site-cipher-canvas"></canvas>
        <div class="site-grid"></div>
        <div class="site-decrypt-beam"></div>
        <div class="site-scanline"></div>
        <div class="site-noise"></div>
    `;
    document.body.prepend(ambience);

    const matrixCanvas = ambience.querySelector('.site-matrix');
    const cipherCanvas = ambience.querySelector('.site-cipher-canvas');
    const matrixContext = matrixCanvas?.getContext('2d');
    const cipherContext = cipherCanvas?.getContext('2d');

    if (!matrixCanvas || !matrixContext || !cipherCanvas || !cipherContext) {
        return;
    }

    const glyphs = [...'01{}[]();<>/=+-*#CSPROGRAMIFELSEFORWHILE'];
    const cipherTargets = [
        'DECRYPTION_PIPELINE :: C#',
        'HASH_SIGNATURE :: VERIFIED',
        'AUTH_NODE :: TRUSTED',
        'LOOP_VECTOR :: STABLE',
        'CONDITION_BRANCH :: CLEAR',
        'AVERAGE_ENGINE :: ONLINE',
        'ASSESSMENT_TRACE :: READY',
        'PAYLOAD_MAP :: RESOLVED',
        'SANDBOX_POLICY :: ACTIVE',
        'SELF_EXPLAIN :: REQUIRED'
    ];
    const fontSize = 15;
    let width = 0;
    let height = 0;
    let drops = [];
    let cipherLines = [];
    let meshNodes = [];
    let animationFrame = 0;
    let lastFrame = 0;

    const resizeCanvas = () => {
        const dpr = window.devicePixelRatio || 1;
        width = window.innerWidth;
        height = window.innerHeight;

        matrixCanvas.width = Math.floor(width * dpr);
        matrixCanvas.height = Math.floor(height * dpr);
        matrixCanvas.style.width = `${width}px`;
        matrixCanvas.style.height = `${height}px`;

        cipherCanvas.width = Math.floor(width * dpr);
        cipherCanvas.height = Math.floor(height * dpr);
        cipherCanvas.style.width = `${width}px`;
        cipherCanvas.style.height = `${height}px`;

        matrixContext.setTransform(dpr, 0, 0, dpr, 0, 0);
        cipherContext.setTransform(dpr, 0, 0, dpr, 0, 0);

        const columns = Math.max(Math.floor(width / fontSize), 12);
        drops = Array.from({ length: columns }, () => Math.random() * -height);
        cipherLines = createCipherLines(width, height, cipherTargets);
        meshNodes = createCipherMesh(width, height);
    };

    const drawMatrixLayer = () => {
        matrixContext.fillStyle = document.documentElement.getAttribute('data-theme') === 'light'
            ? 'rgba(234, 246, 250, 0.1)'
            : 'rgba(3, 8, 11, 0.08)';
        matrixContext.fillRect(0, 0, width, height);

        matrixContext.font = `600 ${fontSize}px "IBM Plex Mono", monospace`;
        matrixContext.textAlign = 'center';

        drops.forEach((drop, index) => {
            const x = index * fontSize + fontSize * 0.5;
            const y = drop;
            const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
            const isHighlight = Math.random() > 0.78;

            matrixContext.fillStyle = isHighlight
                ? 'rgba(216, 255, 236, 0.85)'
                : index % 2 === 0
                    ? 'rgba(133, 255, 201, 0.46)'
                    : 'rgba(104, 214, 255, 0.42)';
            matrixContext.fillText(glyph, x, y);

            drops[index] = y > height + 80
                ? Math.random() * -height * 0.35
                : y + fontSize * (0.85 + Math.random() * 0.3);
        });
    };

    const drawCipherLayer = (timestamp) => {
        const palette = getAmbientPalette();
        const time = timestamp * 0.001;
        const beamY = (time * 88) % (height + 220) - 110;
        const beamX = (time * 54) % (width + 260) - 130;

        cipherContext.clearRect(0, 0, width, height);

        cipherContext.strokeStyle = palette.nodeLine;
        cipherContext.lineWidth = 1;
        meshNodes.forEach((node, index) => {
            const next = meshNodes[index + 1];
            if (!next || next.row !== node.row) {
                return;
            }

            cipherContext.beginPath();
            cipherContext.moveTo(node.x, node.y);
            cipherContext.lineTo(next.x, next.y);
            cipherContext.stroke();
        });

        meshNodes.forEach((node, index) => {
            const pulse = (Math.sin(time * 0.9 + node.phase) + 1) * 0.5;
            const radius = node.size + pulse * 1.4;
            cipherContext.fillStyle = index % 2 === 0 ? palette.nodeA : palette.nodeB;
            cipherContext.beginPath();
            cipherContext.arc(node.x, node.y, radius, 0, Math.PI * 2);
            cipherContext.fill();
        });

        const horizontalBeam = cipherContext.createLinearGradient(0, beamY - 45, 0, beamY + 45);
        horizontalBeam.addColorStop(0, 'rgba(0, 0, 0, 0)');
        horizontalBeam.addColorStop(0.5, palette.beam);
        horizontalBeam.addColorStop(1, 'rgba(0, 0, 0, 0)');
        cipherContext.fillStyle = horizontalBeam;
        cipherContext.fillRect(0, beamY - 45, width, 90);

        const verticalBeam = cipherContext.createLinearGradient(beamX - 80, 0, beamX + 80, 0);
        verticalBeam.addColorStop(0, 'rgba(0, 0, 0, 0)');
        verticalBeam.addColorStop(0.5, palette.beamSoft);
        verticalBeam.addColorStop(1, 'rgba(0, 0, 0, 0)');
        cipherContext.fillStyle = verticalBeam;
        cipherContext.fillRect(beamX - 80, 0, 160, height);

        cipherContext.font = '600 13px "IBM Plex Mono", monospace';
        cipherContext.textAlign = 'left';
        cipherContext.textBaseline = 'middle';

        cipherLines.forEach((line) => {
            line.progress += line.speed;
            if (line.progress > 1.28) {
                line.progress = 0;
                line.phase = Math.random() * Math.PI * 2;
                line.target = cipherTargets[Math.floor(Math.random() * cipherTargets.length)];
            }

            const reveal = Math.min(line.progress, 1);
            const phrase = scrambleCipherText(line.target, reveal);
            const alpha = Math.min(0.16 + reveal * 0.42 + Math.sin(time * 1.4 + line.phase) * 0.08, 0.7);
            const shift = Math.sin(time * 0.8 + line.phase) * 18;
            const baselineX = line.x + shift;
            const baselineY = line.y + Math.cos(time * 1.2 + line.phase) * 6;

            cipherContext.fillStyle = palette.chip;
            cipherContext.fillRect(baselineX - 18, baselineY - 9, 10, 2);
            cipherContext.fillRect(baselineX - 18, baselineY - 3, 16, 2);
            cipherContext.fillRect(baselineX - 18, baselineY + 3, 12, 2);

            cipherContext.shadowBlur = 18;
            cipherContext.shadowColor = palette.glow;
            cipherContext.fillStyle = `rgba(${palette.textRgb}, ${Math.max(alpha * 0.55, 0.16).toFixed(3)})`;
            cipherContext.fillText(phrase, baselineX, baselineY);

            cipherContext.shadowBlur = 0;
            cipherContext.fillStyle = `rgba(${palette.textRgb}, ${Math.max(alpha, 0.24).toFixed(3)})`;
            cipherContext.fillText(phrase, baselineX, baselineY);

            cipherContext.fillStyle = `rgba(${palette.mutedRgb}, ${Math.max(alpha * 0.65, 0.12).toFixed(3)})`;
            cipherContext.fillText(`[${line.id}]`, baselineX + 288, baselineY);
        });
    };

    const drawFrame = (timestamp) => {
        animationFrame = window.requestAnimationFrame(drawFrame);

        if (document.hidden || timestamp - lastFrame < 48) {
            return;
        }

        lastFrame = timestamp;
        drawMatrixLayer();
        drawCipherLayer(timestamp);
    };

    resizeCanvas();
    drawMatrixLayer();
    drawCipherLayer(0);

    if (!prefersReducedMotion()) {
        animationFrame = window.requestAnimationFrame(drawFrame);
    }

    let resizeTimeout = 0;
    window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimeout);
        resizeTimeout = window.setTimeout(resizeCanvas, 120);
    });

    window.addEventListener('pagehide', () => {
        if (animationFrame) {
            window.cancelAnimationFrame(animationFrame);
        }
    }, { once: true });
}

function createCipherLines(width, height, targets) {
    const rows = Math.max(Math.floor(height / 110), 6);
    const spacing = height / (rows + 1);

    return Array.from({ length: rows }, (_, index) => ({
        id: `${String(index + 1).padStart(2, '0')}:${Math.floor(100 + Math.random() * 899)}`,
        x: width * (0.08 + (index % 3) * 0.1),
        y: spacing * (index + 1),
        speed: 0.01 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        progress: Math.random(),
        target: targets[index % targets.length]
    }));
}

function createCipherMesh(width, height) {
    const columns = 8;
    const rows = 5;
    const xGap = width / (columns + 1);
    const yGap = height / (rows + 1);
    const nodes = [];

    for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
            nodes.push({
                row,
                x: xGap * (column + 1) + (row % 2 === 0 ? 0 : xGap * 0.35),
                y: yGap * (row + 1) + (column % 2 === 0 ? 0 : yGap * 0.12),
                size: 1.2 + Math.random() * 1.8,
                phase: Math.random() * Math.PI * 2
            });
        }
    }

    return nodes;
}

function scrambleCipherText(target, revealRatio) {
    const scrambleGlyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#<>[]{}+-*/';
    const revealCount = Math.floor(target.length * revealRatio);

    return target.split('').map((character, index) => {
        if (character === ' ') {
            return ' ';
        }

        if (index <= revealCount) {
            return character;
        }

        return scrambleGlyphs[Math.floor(Math.random() * scrambleGlyphs.length)];
    }).join('');
}

function getAmbientPalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    return {
        nodeLine: isLight ? 'rgba(20, 107, 78, 0.12)' : 'rgba(125, 255, 141, 0.08)',
        nodeA: isLight ? 'rgba(25, 128, 80, 0.24)' : 'rgba(125, 255, 141, 0.22)',
        nodeB: isLight ? 'rgba(24, 129, 150, 0.18)' : 'rgba(66, 245, 215, 0.18)',
        beam: isLight ? 'rgba(73, 201, 148, 0.08)' : 'rgba(125, 255, 141, 0.07)',
        beamSoft: isLight ? 'rgba(74, 176, 219, 0.06)' : 'rgba(66, 245, 215, 0.05)',
        chip: isLight ? 'rgba(34, 112, 77, 0.3)' : 'rgba(125, 255, 141, 0.24)',
        glow: isLight ? 'rgba(47, 154, 96, 0.22)' : 'rgba(125, 255, 141, 0.22)',
        textRgb: isLight ? '16, 43, 22' : '210, 255, 228',
        mutedRgb: isLight ? '42, 86, 59' : '115, 163, 129'
    };
}

function init3DExperience() {
    if (!updateAmbientDataset()) {
        return;
    }

    inject3DScenes();

    if (prefersReducedMotion()) {
        return;
    }

    initSceneParallax();

    if (window.matchMedia('(pointer: fine)').matches) {
        initTiltPanels();
    }
}

function inject3DScenes() {
    const sceneTargets = document.querySelectorAll('.hero, .unit-header, .ai-header, .assess-header, .about-header, .lab-guide');

    sceneTargets.forEach((target, index) => {
        if (target.querySelector('.tactical-3d-scene')) {
            return;
        }

        target.dataset.has3dScene = 'true';

        const scene = document.createElement('div');
        scene.className = 'tactical-3d-scene';
        scene.innerHTML = `
            <div class="scene-rig" style="--scene-delay:${index * 0.7}s;">
                <div class="scene-grid-floor"></div>
                <div class="scene-glow scene-glow-a"></div>
                <div class="scene-glow scene-glow-b"></div>
                <div class="scene-ring ring-a"></div>
                <div class="scene-ring ring-b"></div>
                <div class="scene-orb orb-a"></div>
                <div class="scene-orb orb-b"></div>
                <div class="scene-panel panel-a">
                    <span></span>
                    <span></span>
                </div>
                <div class="scene-panel panel-b">
                    <span></span>
                    <span></span>
                </div>
                <div class="scene-beam beam-a"></div>
                <div class="scene-beam beam-b"></div>
                <div class="scene-cube cube-a">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <div class="scene-cube cube-b">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;

        target.prepend(scene);
    });
}

function initSceneParallax() {
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;
    const root = document.documentElement;

    const commit = () => {
        rafId = 0;
        root.style.setProperty('--scene-pan-x', `${(pointerX * 18).toFixed(2)}px`);
        root.style.setProperty('--scene-pan-y', `${(pointerY * 14).toFixed(2)}px`);
        root.style.setProperty('--scene-rotate-x', `${(pointerY * -8).toFixed(2)}deg`);
        root.style.setProperty('--scene-rotate-y', `${(pointerX * 10).toFixed(2)}deg`);
    };

    const handleMove = (event) => {
        pointerX = (event.clientX / window.innerWidth) - 0.5;
        pointerY = (event.clientY / window.innerHeight) - 0.5;

        if (!rafId) {
            rafId = window.requestAnimationFrame(commit);
        }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
}

function initTiltPanels() {
    const panels = document.querySelectorAll([
        '.dashboard-main-panel',
        '.dashboard-side-panel',
        '.dashboard-card',
        '.dashboard-strip',
        '.mission-card',
        '.quick-launch-item',
        '.feature-card',
        '.resource-card',
        '.lesson-section',
        '.activity-card',
        '.ai-modes-panel',
        '.ai-chat-area',
        '.learning-card',
        '.quiz-container',
        '.task-container',
        '.analytics-card',
        '.analytics-summary',
        '.guide-panel',
        '.assessment-notice',
        '.workspace-area',
        '.blocks-sidebar',
        '.code-panel',
        '.about-section',
        '.feature-item',
        '.tech-item',
        '.mode-card',
        '.team-member',
        '.info-item'
    ].join(', '));

    panels.forEach((panel) => {
        if (panel.dataset.tiltReady === 'true') {
            return;
        }

        panel.dataset.tiltReady = 'true';
        panel.classList.add('is-tilt-panel');

        if (!panel.querySelector(':scope > .panel-tilt-shine')) {
            const shine = document.createElement('span');
            shine.className = 'panel-tilt-shine';
            shine.setAttribute('aria-hidden', 'true');
            panel.appendChild(shine);
        }

        const reset = () => {
            panel.style.setProperty('--tilt-rotate-x', '0deg');
            panel.style.setProperty('--tilt-rotate-y', '0deg');
            panel.style.setProperty('--tilt-glow-x', '50%');
            panel.style.setProperty('--tilt-glow-y', '50%');
        };

        panel.addEventListener('pointermove', (event) => {
            const rect = panel.getBoundingClientRect();
            const offsetX = (event.clientX - rect.left) / rect.width;
            const offsetY = (event.clientY - rect.top) / rect.height;
            const rotateY = (offsetX - 0.5) * 10;
            const rotateX = (0.5 - offsetY) * 10;

            panel.style.setProperty('--tilt-rotate-x', `${rotateX.toFixed(2)}deg`);
            panel.style.setProperty('--tilt-rotate-y', `${rotateY.toFixed(2)}deg`);
            panel.style.setProperty('--tilt-glow-x', `${(offsetX * 100).toFixed(2)}%`);
            panel.style.setProperty('--tilt-glow-y', `${(offsetY * 100).toFixed(2)}%`);
        });

        panel.addEventListener('pointerleave', reset);
        panel.addEventListener('pointercancel', reset);
        reset();
    });
}

function initCyberSecurityUI() {
    const page = document.body.dataset.page || 'index';
    const pageConfig = {
        index: {
            label: 'SECURE LEARNING NODE',
            state: 'ENCRYPTED',
            mode: 'GUIDED ACCESS',
            terminal: 'boot --profile learning-dashboard',
            metrics: [
                { label: 'Cipher', value: 'AES-256' },
                { label: 'Trust', value: '99.2%' },
                { label: 'Route', value: 'INDEX>UNIT' }
            ],
            sequence: [
                'Seed mission profile',
                'Map next learning hop',
                'Prime secure dashboard'
            ]
        },
        unit: {
            label: 'TRAINING FILE // 01',
            state: 'SANDBOXED',
            mode: 'CURRICULUM ACTIVE',
            terminal: 'load --module csharp-foundations',
            metrics: [
                { label: 'Vector', value: 'C# ENTRY' },
                { label: 'Entropy', value: '12.8tb' },
                { label: 'Status', value: 'READY' }
            ],
            sequence: [
                'Decode syntax scaffold',
                'Resolve variable signals',
                'Unlock branch and loop paths'
            ]
        },
        ai: {
            label: 'AI ANALYSIS CONSOLE',
            state: 'MONITORED',
            mode: 'SELF-EXPLANATION REQUIRED',
            terminal: 'assist --mode interpret --no-copy',
            metrics: [
                { label: 'Prompt', value: 'FILTERED' },
                { label: 'Explain', value: 'FORCED' },
                { label: 'Memory', value: 'SAFE' }
            ],
            sequence: [
                'Parse learner request',
                'Block blind copy behavior',
                'Return guided explanation'
            ]
        },
        assess: {
            label: 'STRUCTURAL AUDIT',
            state: 'VERIFIED',
            mode: 'FEEDBACK PIPELINE',
            terminal: 'scan --structure --grading smart',
            metrics: [
                { label: 'Logic', value: 'CHECKED' },
                { label: 'Hints', value: 'LAYERED' },
                { label: 'Score', value: 'SMART' }
            ],
            sequence: [
                'Diff answer structure',
                'Trace missing code branch',
                'Release next valid hint'
            ]
        },
        lab3d: {
            label: 'TACTICAL CODE LAB',
            state: 'ISOLATED',
            mode: 'BLOCK ENGINE READY',
            terminal: 'simulate --workspace secure',
            metrics: [
                { label: 'Blocks', value: '4 MODES' },
                { label: 'Build', value: 'LIVE' },
                { label: 'Output', value: 'TRACE' }
            ],
            sequence: [
                'Map input and output nodes',
                'Assemble execution chain',
                'Simulate safe program flow'
            ]
        },
        about: {
            label: 'PROGRAM DOSSIER',
            state: 'CLASSIFIED',
            mode: 'SYSTEM OVERVIEW',
            terminal: 'inspect --project architecture',
            metrics: [
                { label: 'Stack', value: 'STATIC' },
                { label: 'Flow', value: 'LINKED' },
                { label: 'Security', value: 'CLEAN' }
            ],
            sequence: [
                'Inspect system layers',
                'Trace learning architecture',
                'Verify secure delivery path'
            ]
        }
    };
    const current = pageConfig[page] || pageConfig.index;

    const statusTargets = [
        '.hero-content',
        '.unit-header .container',
        '.ai-header .container',
        '.assess-header .container',
        '.about-header .container',
        '.guide-summary'
    ];

    statusTargets.forEach((selector) => {
        const host = document.querySelector(selector);
        if (!host || host.querySelector('.cyber-status-bar')) {
            return;
        }

        const bar = document.createElement('div');
        bar.className = 'cyber-status-bar';
        bar.setAttribute('aria-hidden', 'true');
        bar.innerHTML = `
            <span class="cyber-pill">${current.label}</span>
            <span class="cyber-pill is-passive">${current.mode}</span>
            <span class="cyber-pill is-live"><span class="cyber-live-dot"></span>${current.state}</span>
        `;
        host.prepend(bar);

        if (!host.querySelector('.cyber-security-grid')) {
            const grid = document.createElement('div');
            grid.className = 'cyber-security-grid';
            grid.setAttribute('aria-hidden', 'true');
            grid.innerHTML = '<span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>';
            host.appendChild(grid);
        }

        if (!host.querySelector('.cyber-intel-deck')) {
            const deck = document.createElement('div');
            deck.className = 'cyber-intel-deck';
            deck.setAttribute('aria-hidden', 'true');
            deck.innerHTML = `
                <div class="cyber-intel-card">
                    <span class="cyber-card-kicker">FIELD METRICS</span>
                    <div class="cyber-metric-grid">
                        ${current.metrics.map((metric) => `
                            <div class="cyber-metric">
                                <span class="cyber-metric-label">${metric.label}</span>
                                <strong class="cyber-metric-value">${metric.value}</strong>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="cyber-intel-card is-feed">
                    <span class="cyber-card-kicker">DECRYPTION TRACE</span>
                    <div class="cyber-feed-list">
                        ${current.sequence.map((item, index) => `
                            <div class="cyber-feed-line">
                                <span class="cyber-feed-index">${String(index + 1).padStart(2, '0')}</span>
                                <span class="cyber-feed-text">${item}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            host.appendChild(deck);
        }
    });

    const terminalTargets = [
        '.dashboard-main-panel',
        '.dashboard-side-panel',
        '.dashboard-card',
        '.ai-modes-panel',
        '.ai-chat-area',
        '.workspace-area',
        '.code-panel',
        '.assessment-notice'
    ];

    terminalTargets.forEach((selector) => {
        const host = document.querySelector(selector);
        if (!host || host.querySelector('.cyber-terminal-line')) {
            return;
        }

        const terminal = document.createElement('div');
        terminal.className = 'cyber-terminal-line';
        terminal.setAttribute('aria-hidden', 'true');
        terminal.innerHTML = `
            <span class="cyber-terminal-user">root@cyber-lab</span>
            <span class="cyber-terminal-path">~/academy/${page}</span>
            <span class="cyber-terminal-text">$ ${current.terminal}</span>
            <span class="cyber-terminal-cursor"></span>
        `;
        host.prepend(terminal);
    });
}

function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    const closeMenu = () => {
        navMenu?.classList.remove('active');
        navToggle?.classList.remove('active');
        navToggle?.setAttribute('aria-expanded', 'false');
    };

    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-controls', 'navMenu');

    navToggle?.addEventListener('click', () => {
        navMenu?.classList.toggle('active');
        navToggle.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', String(navMenu?.classList.contains('active')));
    });

    document.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu?.classList.contains('active')) {
            closeMenu();
            navToggle?.focus();
        }
    });

    updateActiveNavLink();
}

function updateActiveNavLink() {
    const currentPath = window.location.pathname;

    document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.remove('active');
        const linkPath = new URL(link.href).pathname;

        if (
            linkPath === currentPath ||
            (currentPath.endsWith('/') && linkPath.endsWith('index.html')) ||
            (currentPath.endsWith('index.html') && linkPath.endsWith('index.html'))
        ) {
            link.classList.add('active');
        }
    });
}

function initScrollAnimations() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const selectors = [
        '[data-aos]',
        '.dashboard-main-panel',
        '.dashboard-side-panel',
        '.section-cue',
        '.inline-hint',
        '.feature-card',
        '.mission-card',
        '.resource-card',
        '.dashboard-strip',
        '.quick-launch-item',
        '.lesson-section',
        '.activity-card',
        '.quiz-container',
        '.task-container',
        '.guide-panel',
        '.analytics-card',
        '.analytics-summary',
        '.assessment-notice',
        '.about-section',
        '.team-member',
        '.feature-item',
        '.tech-item',
        '.mode-card',
        '.info-item',
        '.dashboard-card',
        '.reflection-panel',
        '.stat-card'
    ];
    const animatedElements = [...new Set(document.querySelectorAll(selectors.join(', ')))];

    if (prefersReducedMotion) {
        animatedElements.forEach((element) => {
            element.classList.add('reveal-visible');
        });
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach((element, index) => {
        element.classList.add('reveal-ready');
        element.style.transitionDelay = `${Math.min((index % 6) * 70, 280)}ms`;
        observer.observe(element);
    });
}

function initDashboard() {
    updateOverallProgress();
    updateLastActivity();
    updateCompletedLessons();
    updateLearningPathOverview();
    initResetProgress();
}

function initResetProgress() {
    const resetBtn = document.getElementById('resetProgress');

    resetBtn?.addEventListener('click', () => {
        if (!confirm('هل أنت متأكد من البدء من جديد؟ سيتم حذف جميع تقدمك المحفوظ.')) {
            return;
        }

        localStorage.removeItem('unitProgress');
        localStorage.removeItem('lastActivity');
        localStorage.removeItem('aiConversation');
        localStorage.removeItem('quizResults');
        localStorage.removeItem('taskResults');
        localStorage.removeItem('unitReflection');
        localStorage.removeItem('aiReflection');

        updateOverallProgress();
        updateLastActivity();
        updateCompletedLessons();
        updateLearningPathOverview();

        alert('تمت إعادة تعيين التقدم بنجاح!');
    });
}

function getStoredProgress() {
    return JSON.parse(localStorage.getItem('unitProgress') || '{}');
}

function calculateOverallProgress() {
    const completedLessons = Object.values(getStoredProgress()).filter((value) => value === true).length;
    const totalLessons = LEARNING_FLOW.length;
    return totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
}

function updateOverallProgress() {
    const progress = calculateOverallProgress();
    const progressFill = document.getElementById('progressFill');
    const progressPercentage = document.getElementById('overallProgress');

    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }

    if (progressPercentage) {
        progressPercentage.textContent = `${progress}%`;
    }
}

function updateLastActivity() {
    const lastActivity = document.getElementById('lastActivity');
    if (!lastActivity) {
        return;
    }

    const activity = localStorage.getItem('lastActivity');
    if (!activity) {
        lastActivity.textContent = 'لم يبدأ بعد';
        return;
    }

    const date = new Date(activity);
    const now = new Date();
    const diffMinutes = Math.floor((now - date) / (1000 * 60));

    if (diffMinutes < 1) {
        lastActivity.textContent = 'الآن';
    } else if (diffMinutes < 60) {
        lastActivity.textContent = `منذ ${diffMinutes} دقيقة`;
    } else if (diffMinutes < 1440) {
        lastActivity.textContent = `منذ ${Math.floor(diffMinutes / 60)} ساعة`;
    } else {
        lastActivity.textContent = `منذ ${Math.floor(diffMinutes / 1440)} يوم`;
    }
}

function updateCompletedLessons() {
    const completedLessons = document.getElementById('completedLessons');
    if (!completedLessons) {
        return;
    }

    const count = Object.values(getStoredProgress()).filter((value) => value === true).length;
    completedLessons.textContent = count;
}

function getNextLearningStage() {
    const progress = getStoredProgress();
    return LEARNING_FLOW.find((stage) => progress[`unit_${stage.key}`] !== true) || null;
}

function updateLearningPathOverview() {
    const progress = getStoredProgress();
    const completedCount = Object.values(progress).filter((value) => value === true).length;
    const nextStage = getNextLearningStage();

    document.querySelectorAll('.path-step[data-stage]').forEach((step) => {
        const key = step.dataset.stage;
        const stageConfig = LEARNING_FLOW.find(s => s.key === key);
        if (stageConfig) {
            step.onclick = () => window.location.href = stageConfig.href;
        }

        const isCompleted = progress[`unit_${key}`] === true;
        const isActive = nextStage ? nextStage.key === key : false;

        step.classList.toggle('completed-step', isCompleted);
        step.classList.toggle('active-step', isActive);

        if (isActive) {
            step.setAttribute('aria-current', 'step');
        } else {
            step.removeAttribute('aria-current');
        }
    });

    const nextRecommendedStep = document.getElementById('nextRecommendedStep');
    const nextRecommendedDescription = document.getElementById('nextRecommendedDescription');
    const dashboardStatusNote = document.getElementById('dashboardStatusNote');
    const continueLearningLink = document.getElementById('continueLearningLink');
    const continueLearningLabel = document.getElementById('continueLearningLabel');

    if (!nextRecommendedStep || !nextRecommendedDescription || !dashboardStatusNote) {
        return;
    }

    if (nextStage) {
        nextRecommendedStep.textContent = `الخطوة المقترحة: ${nextStage.title}`;
        nextRecommendedDescription.textContent = nextStage.description;
        dashboardStatusNote.textContent = completedCount > 0
            ? `اكتمل ${completedCount} من ${LEARNING_FLOW.length} مراحل. الخطوة التالية معروضة تلقائيًا.`
            : 'المسار لم يبدأ بعد. تبدأ التجربة من الوحدة التعليمية ثم تنتقل إلى الفهم والتطبيق.';

        if (continueLearningLink) {
            continueLearningLink.href = nextStage.href;
        }

        if (continueLearningLabel) {
            continueLearningLabel.textContent = nextStage.description;
        }
    } else {
        nextRecommendedStep.textContent = 'المسار مكتمل';
        nextRecommendedDescription.textContent = 'يمكن الآن مراجعة التقييم أو إعادة المسار من جديد لتثبيت التعلم.';
        dashboardStatusNote.textContent = 'اكتمل المسار بالكامل. يمكنك مراجعة الأداء أو البدء من جديد.';

        if (continueLearningLink) {
            continueLearningLink.href = 'assess.html';
        }

        if (continueLearningLabel) {
            continueLearningLabel.textContent = 'راجع التقييمات والنتائج أو أعد المسار من البداية.';
        }
    }
}

function updateLastActivityTime() {
    localStorage.setItem('lastActivity', new Date().toISOString());
    updateLastActivity();
}

function initFloatingHelp() {
    const floatingHelp = document.getElementById('floatingHelp');
    const helpPanel = document.getElementById('helpPanel');
    const helpClose = document.getElementById('helpClose');

    floatingHelp?.addEventListener('click', () => {
        helpPanel?.classList.toggle('active');
    });

    helpClose?.addEventListener('click', () => {
        helpPanel?.classList.remove('active');
    });

    document.addEventListener('click', (event) => {
        if (
            helpPanel?.classList.contains('active') &&
            !helpPanel.contains(event.target) &&
            !floatingHelp?.contains(event.target)
        ) {
            helpPanel.classList.remove('active');
        }
    });
}

function initSkipLink() {
    const skipLink = document.querySelector('.skip-link');
    const mainContent = document.getElementById('mainContent');

    if (!skipLink || !mainContent) {
        return;
    }

    skipLink.addEventListener('click', (event) => {
        event.preventDefault();
        mainContent.focus();
        mainContent.scrollIntoView({ block: 'start' });
    });
}

function formatDate(date) {
    const parsedDate = new Date(date);
    return parsedDate.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function saveProgress(key, value) {
    const progress = getStoredProgress();
    progress[key] = value;
    localStorage.setItem('unitProgress', JSON.stringify(progress));
    updateLastActivityTime();
    updateOverallProgress();
    updateCompletedLessons();
    updateLearningPathOverview();
}

function loadProgress(key) {
    return getStoredProgress()[key] || false;
}

window.appUtils = {
    saveProgress,
    loadProgress,
    updateLastActivityTime,
    formatDate
};
