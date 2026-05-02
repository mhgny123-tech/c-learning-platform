/* ============================================
   مختبر البرمجة بالكتل - JavaScript
   ============================================ */

// متغيرات عامة
let workspaceBlocks = [];
let undoStack = [];
let blockIdCounter = 0;
let declaredVariables = [];
let blockCount = 0;
let achievements = JSON.parse(localStorage.getItem('labAchievements') || '{}');
let currentScenarioKey = 'average';
let currentScenarioStepIndex = 0;
let currentScenarioHintIndex = 0;

const guidedScenarios = {
    average: {
        title: 'معدل الدرجات',
        description: 'اقرأ ثلاث درجات، اجمعها، ثم احسب المتوسط واطبعه. هذه المهمة تربط الإدخال بالحساب والإخراج.',
        example: 'average',
        recommendedGroups: ['input', 'variables', 'math', 'output'],
        steps: [
            'أضف ثلاث كتل إدخال لقراءة الدرجات.',
            'أنشئ متغيراً للمجموع أو للمعدل.',
            'استخدم كتل العمليات لحساب المتوسط.',
            'أضف كتلة إخراج تعرض قيمة المعدل بوضوح.'
        ],
        hints: [
            'ابدأ بالمدخلات أولاً قبل أي حساب.',
            'إذا حسبت المجموع أولاً فسيصبح حساب المتوسط أسهل.',
            'تأكد أن القسمة على 3 موجودة في الحل.',
            'اجعل رسالة الإخراج توضح أن الناتج هو المعدل.'
        ]
    },
    calculator: {
        title: 'آلة حاسبة بسيطة',
        description: 'حل مبسط لقراءة رقمين، تنفيذ عملية حسابية، ثم عرض الناتج. مناسب لترتيب الخطوات الأساسية في البرنامج.',
        example: 'calculator',
        recommendedGroups: ['input', 'variables', 'math', 'output'],
        steps: [
            'اقرأ الرقم الأول ثم الرقم الثاني.',
            'أنشئ متغيراً للناتج أو استخدم كتلة تخزين.',
            'أضف عملية الجمع أو العملية المطلوبة.',
            'اطبع الناتج برسالة واضحة.'
        ],
        hints: [
            'لا تبدأ بالطباعة قبل إدخال القيم.',
            'وجود متغير للناتج يجعل الحل أوضح.',
            'راجع أن العملية المستخدمة تناسب المطلوب.',
            'الإخراج يجب أن يوضح ما تم حسابه.'
        ]
    },
    conditions: {
        title: 'قرار شرطي',
        description: 'اقرأ درجة أو قيمة، ثم استخدم if لاتخاذ قرار وإظهار رسالة مختلفة حسب الشرط.',
        example: 'grade',
        recommendedGroups: ['input', 'control', 'output', 'variables'],
        steps: [
            'اقرأ الدرجة أو القيمة من المستخدم.',
            'أضف كتلة if أو if-else.',
            'حدّد المقارنة المناسبة داخل الشرط.',
            'اكتب رسالة لكل حالة حتى يفهم الطالب نتيجة القرار.'
        ],
        hints: [
            'اسأل نفسك: ما الحد الذي يغيّر القرار؟',
            'بدون مقارنة واضحة لن يكون للشرط معنى.',
            'احرص على وجود رسالة مختلفة لكل فرع من الشرط.',
            'الشرط يستخدم عندما نحتاج قراراً، لا تكراراً.'
        ]
    },
    loops: {
        title: 'الحلقات',
        description: 'استخدم التكرار لطباعة الأعداد أو تنفيذ خطوة متكررة، مثل العد من 1 إلى 10 أو جدول الضرب.',
        example: 'loop',
        recommendedGroups: ['control', 'output', 'variables', 'math'],
        steps: [
            'اختر مهمة تتكرر أكثر من مرة.',
            'أضف حلقة for أو while مع عداد واضح.',
            'ضع كتلة الإخراج أو الحساب داخل الحلقة.',
            'راجع بداية الحلقة ونهايتها حتى لا يتعطل التكرار.'
        ],
        hints: [
            'إذا كان عدد مرات التكرار معروفاً فابدأ بـ for.',
            'وجود عداد واضح يسهل تتبع ما يحدث في كل دورة.',
            'ضع الكتلة التي تريد تكرارها داخل الحلقة نفسها.',
            'راجع حد البداية والنهاية قبل التشغيل.'
        ]
    }
};

const exampleToScenarioMap = {
    average: 'average',
    calculator: 'calculator',
    grade: 'conditions',
    evenodd: 'conditions',
    loop: 'loops',
    multiplication: 'loops'
};

// تهيئة المختبر
document.addEventListener('DOMContentLoaded', () => {
    initDragAndDrop();
    initWorkspaceActions();
    initLabEventDelegation();
    initExamples();
    initGuidedLab();
    initCopyCode();
    initRunCode();
    initBlockGroups();
    initParticles();
    initKeyboardShortcuts();
    initSoundEffects();
    showWelcomeMessage();
});

/* ============================================
   رسالة ترحيب سحرية
   ============================================ */
function showWelcomeMessage() {
    const hour = new Date().getHours();
    let greeting = '';
    let emoji = '';
    
    if (hour >= 5 && hour < 12) {
        greeting = 'صباح الخير';
        emoji = '🌅';
    } else if (hour >= 12 && hour < 17) {
        greeting = 'مساء النور';
        emoji = '☀️';
    } else if (hour >= 17 && hour < 21) {
        greeting = 'مساء الخير';
        emoji = '🌆';
    } else {
        greeting = 'أهلاً بالمبرمج الليلي';
        emoji = '🌙';
    }
    
    showToast(`${emoji} ${greeting}! هيا نبدأ البرمجة`, 'welcome');
}

/* ============================================
   نظام الإشعارات (Toast)
   ============================================ */
function showToast(message, type = 'info') {
    const existing = document.querySelector('.magic-toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = `magic-toast toast-${type}`;
    toast.innerHTML = `<span class="toast-message">${message}</span>`;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/* ============================================
   نظام الإنجازات
   ============================================ */
function checkAchievement(type) {
    const achievementsList = {
        'first_block': { title: '🎯 أول خطوة!', desc: 'أضفت أول كتلة برمجية' },
        'five_blocks': { title: '🌟 مبرمج ناشئ', desc: 'أضفت 5 كتل في برنامج واحد' },
        'ten_blocks': { title: '🚀 مبرمج متقدم', desc: 'أضفت 10 كتل في برنامج واحد' },
        'first_run': { title: '▶️ أول تشغيل!', desc: 'شغّلت برنامجك لأول مرة' },
        'first_copy': { title: '📋 جاهز للتطبيق!', desc: 'نسخت الكود لاستخدامه' },
        'loop_master': { title: '🔁 سيد الحلقات', desc: 'استخدمت حلقة تكرار' },
        'math_wizard': { title: '🧮 ساحر الرياضيات', desc: 'أجريت عملية حسابية' },
        'variable_pro': { title: '📦 خبير المتغيرات', desc: 'أنشأت 3 متغيرات' }
    };
    
    if (!achievements[type] && achievementsList[type]) {
        achievements[type] = true;
        localStorage.setItem('labAchievements', JSON.stringify(achievements));
        showAchievement(achievementsList[type]);
    }
}

function showAchievement(achievement) {
    const div = document.createElement('div');
    div.className = 'achievement-popup';
    div.innerHTML = `
        <div class="achievement-icon">🏆</div>
        <div class="achievement-content">
            <div class="achievement-title">${achievement.title}</div>
            <div class="achievement-desc">${achievement.desc}</div>
        </div>
    `;
    document.body.appendChild(div);
    
    playSound('achievement');
    createConfetti();
    
    setTimeout(() => div.classList.add('show'), 10);
    setTimeout(() => {
        div.classList.remove('show');
        setTimeout(() => div.remove(), 500);
    }, 4000);
}

/* ============================================
   تأثير الكونفيتي
   ============================================ */
function createConfetti() {
    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#ef4444'];
    const container = document.createElement('div');
    container.className = 'confetti-container';
    document.body.appendChild(container);
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(confetti);
    }
    
    setTimeout(() => container.remove(), 4000);
}

/* ============================================
   جزيئات الخلفية السحرية
   ============================================ */
function initParticles() {
    const workspace = document.getElementById('workspace');
    if (!workspace) return;
    
    // إنشاء جزيئات عائمة
    setInterval(() => {
        if (document.querySelectorAll('.workspace-block').length > 0) {
            createFloatingParticle(workspace);
        }
    }, 2000);
}

function createFloatingParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'floating-particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
    container.appendChild(particle);
    
    setTimeout(() => particle.remove(), 6000);
}

/* ============================================
   أصوات التفاعل
   ============================================ */
let soundEnabled = true;

function initSoundEffects() {
    // يمكن تفعيل/تعطيل الأصوات
}

function playSound(type) {
    if (!soundEnabled) return;
    
    // أصوات بسيطة باستخدام Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        const sounds = {
            'drop': { freq: 600, duration: 0.1 },
            'delete': { freq: 300, duration: 0.15 },
            'achievement': { freq: 800, duration: 0.3 },
            'success': { freq: 700, duration: 0.2 },
            'click': { freq: 500, duration: 0.05 }
        };
        
        const sound = sounds[type] || sounds['click'];
        oscillator.frequency.value = sound.freq;
        gainNode.gain.value = 0.1;
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + sound.duration);
    } catch (e) {
        // تجاهل أخطاء الصوت
    }
}

/* ============================================
   اختصارات لوحة المفاتيح
   ============================================ */
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl+Z للتراجع
        if (e.ctrlKey && e.key === 'z') {
            e.preventDefault();
            document.getElementById('undoAction')?.click();
            showToast('↩️ تم التراجع', 'info');
        }
        
        // Ctrl+C لنسخ الكود
        if (e.ctrlKey && e.key === 'c' && !window.getSelection().toString()) {
            document.getElementById('copyCode')?.click();
        }
        
        // F5 أو Ctrl+Enter للتشغيل
        if (e.key === 'F5' || (e.ctrlKey && e.key === 'Enter')) {
            e.preventDefault();
            document.getElementById('runCode')?.click();
        }
        
        // Escape لإغلاق النافذة
        if (e.key === 'Escape') {
            closeOutputModal();
        }
    });
}

/* ============================================
   طي/فتح مجموعات الكتل
   ============================================ */
function initBlockGroups() {
    const groupHeaders = document.querySelectorAll('.group-header');
    
    groupHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const blocks = header.nextElementSibling;
            const toggle = header.querySelector('.group-toggle');
            
            blocks.classList.toggle('hidden');
            toggle.textContent = blocks.classList.contains('hidden') ? '+' : '−';
            playSound('click');
        });
    });
}

function initLabEventDelegation() {
    const workspace = document.getElementById('workspace');
    const outputModal = document.getElementById('outputModal');

    workspace?.addEventListener('click', (event) => {
        const actionButton = event.target.closest('[data-lab-action]');
        if (!actionButton) {
            return;
        }

        const { labAction, blockId, direction } = actionButton.dataset;
        const numericBlockId = Number(blockId);

        if (labAction === 'move-workspace') {
            moveWorkspaceBlock(numericBlockId, direction);
        } else if (labAction === 'delete-workspace') {
            deleteBlock(numericBlockId);
        } else if (labAction === 'move-inner') {
            moveInnerBlock(numericBlockId, direction);
        } else if (labAction === 'delete-inner') {
            deleteInnerBlock(numericBlockId);
        }
    });

    outputModal?.addEventListener('click', (event) => {
        if (event.target.classList.contains('modal-overlay') ||
            event.target.closest('[data-modal-close]')) {
            closeOutputModal();
        }
    });
}

function bindFieldListeners(scope) {
    scope.querySelectorAll('input, select').forEach((input) => {
        if (input._fieldListenersBound) {
            return;
        }

        input.addEventListener('input', updateGeneratedCode);
        input.addEventListener('change', updateGeneratedCode);
        input.addEventListener('focus', () => {
            input.parentElement?.classList.add('input-focused');
        });
        input.addEventListener('blur', () => {
            input.parentElement?.classList.remove('input-focused');
        });
        input._fieldListenersBound = true;
    });
}

function bindInnerDropAreas(scope) {
    scope.querySelectorAll('.inner-blocks-area').forEach((area) => {
        if (area._dropAreaBound) {
            return;
        }

        area.addEventListener('dragover', handleInnerDragOver);
        area.addEventListener('dragleave', handleInnerDragLeave);
        area.addEventListener('drop', handleInnerDrop);
        area._dropAreaBound = true;
    });
}

function bindInnerBlockDragEvents(scope) {
    scope.querySelectorAll('.inner-block').forEach((block) => {
        if (block._dragEventsBound) {
            return;
        }

        block.addEventListener('dragstart', handleInnerBlockDragStart);
        block.addEventListener('dragend', handleInnerBlockDragEnd);
        block.addEventListener('dragover', handleInnerBlockDragOver);
        block.addEventListener('drop', handleInnerBlockDropReorder);
        block._dragEventsBound = true;
    });
}

function bindWorkspaceHoverEffects(scope) {
    scope.querySelectorAll('.workspace-block').forEach((block) => {
        if (block._hoverEffectsBound) {
            return;
        }

        block.addEventListener('mouseenter', () => {
            block.style.setProperty('--glow-color', getCategoryColor(block.dataset.category));
        });
        block._hoverEffectsBound = true;
    });
}

function rehydrateWorkspace(scope = document) {
    bindFieldListeners(scope);
    bindInnerDropAreas(scope);
    bindInnerBlockDragEvents(scope);
    bindWorkspaceHoverEffects(scope);
}

function initGuidedLab() {
    const params = new URLSearchParams(window.location.search);
    const requestedScenario = params.get('scenario');
    const shouldAutoload = Boolean(guidedScenarios[requestedScenario]);
    if (guidedScenarios[requestedScenario]) {
        currentScenarioKey = requestedScenario;
    }

    document.querySelectorAll('.guide-scenario-btn').forEach((button) => {
        button.addEventListener('click', () => {
            setScenario(button.dataset.scenario);
        });
    });

    document.getElementById('loadScenario')?.addEventListener('click', () => {
        loadCurrentScenario();
    });

    document.getElementById('nextHint')?.addEventListener('click', () => {
        showNextScenarioHint();
    });

    document.getElementById('nextStep')?.addEventListener('click', () => {
        advanceScenarioStep();
    });

    setScenario(currentScenarioKey);

    if (shouldAutoload) {
        loadCurrentScenario();
    }
}

function setScenario(scenarioKey) {
    if (!guidedScenarios[scenarioKey]) {
        return;
    }

    currentScenarioKey = scenarioKey;
    currentScenarioStepIndex = 0;
    currentScenarioHintIndex = 0;

    document.querySelectorAll('.guide-scenario-btn').forEach((button) => {
        button.classList.toggle('active', button.dataset.scenario === scenarioKey);
    });

    renderScenarioGuide();
    focusScenarioGroups();
}

function renderScenarioGuide() {
    const scenario = guidedScenarios[currentScenarioKey];
    if (!scenario) {
        return;
    }

    const name = document.getElementById('currentScenarioName');
    const title = document.getElementById('currentScenarioTitle');
    const description = document.getElementById('currentScenarioDescription');
    const steps = document.getElementById('guideSteps');
    const hint = document.getElementById('scenarioHint');
    const focus = document.getElementById('scenarioFocus');
    const progress = document.getElementById('currentStepLabel');

    if (name) {
        name.textContent = scenario.title;
    }
    if (title) {
        title.textContent = scenario.title;
    }
    if (description) {
        description.textContent = scenario.description;
    }
    if (hint) {
        hint.textContent = scenario.hints[0];
    }
    if (focus) {
        focus.textContent = `الكتل الموصى بها الآن: ${scenario.recommendedGroups.join('، ')}. ركز على هذه المجموعات أولاً لتقليل التشتت.`;
    }
    if (progress) {
        progress.textContent = `الخطوة الحالية: ${currentScenarioStepIndex + 1} / ${scenario.steps.length}`;
    }

    if (steps) {
        steps.innerHTML = scenario.steps.map((step, index) => `
            <li class="${index === currentScenarioStepIndex ? 'active' : ''} ${index < currentScenarioStepIndex ? 'done' : ''}">
                <span class="step-index">${index + 1}</span>
                <span>${step}</span>
            </li>
        `).join('');
    }
}

function showNextScenarioHint() {
    const scenario = guidedScenarios[currentScenarioKey];
    if (!scenario) {
        return;
    }

    currentScenarioHintIndex = Math.min(currentScenarioHintIndex + 1, scenario.hints.length - 1);
    const hint = document.getElementById('scenarioHint');
    if (hint) {
        hint.textContent = scenario.hints[currentScenarioHintIndex];
    }
}

function advanceScenarioStep() {
    const scenario = guidedScenarios[currentScenarioKey];
    if (!scenario) {
        return;
    }

    if (currentScenarioStepIndex < scenario.steps.length - 1) {
        currentScenarioStepIndex += 1;
        renderScenarioGuide();
        return;
    }

    showToast('✅ أنهيت جميع الخطوات الإرشادية لهذا السيناريو. جرّب التشغيل ثم انتقل إلى التقييم.', 'success');
}

function focusScenarioGroups() {
    const scenario = guidedScenarios[currentScenarioKey];
    if (!scenario) {
        return;
    }

    document.querySelectorAll('.group-header').forEach((header) => {
        const groupName = header.dataset.group;
        const groupBlocks = header.nextElementSibling;
        const isRecommended = scenario.recommendedGroups.includes(groupName);

        header.classList.toggle('guide-relevant', isRecommended);
        if (groupBlocks) {
            groupBlocks.classList.toggle('hidden', !isRecommended);
        }
    });
}

function loadCurrentScenario() {
    const scenario = guidedScenarios[currentScenarioKey];
    if (!scenario) {
        return;
    }

    loadExample(scenario.example);
    showToast(`📚 تم تحميل سيناريو ${scenario.title}`, 'success');
}

/* ============================================
   السحب والإفلات
   ============================================ */
function initDragAndDrop() {
    const blockItems = document.querySelectorAll('.block-item');
    const workspace = document.getElementById('workspace');
    
    blockItems.forEach(block => {
        block.addEventListener('dragstart', handleDragStart);
        block.addEventListener('dragend', handleDragEnd);
    });
    
    workspace.addEventListener('dragover', handleDragOver);
    workspace.addEventListener('dragleave', handleDragLeave);
    workspace.addEventListener('drop', handleDrop);
}

function handleDragStart(e) {
    e.dataTransfer.setData('blockType', e.target.dataset.blockType);
    e.dataTransfer.setData('category', e.target.dataset.category);
    e.target.style.opacity = '0.5';
    e.target.classList.add('dragging');
}

function handleDragEnd(e) {
    e.target.style.opacity = '1';
    e.target.classList.remove('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.currentTarget.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    const blockType = e.dataTransfer.getData('blockType');
    const category = e.dataTransfer.getData('category');
    
    if (blockType) {
        addBlockToWorkspace(blockType, category);
        playSound('drop');
        
        // تحقق من الإنجازات
        blockCount++;
        if (blockCount === 1) checkAchievement('first_block');
        if (blockCount === 5) checkAchievement('five_blocks');
        if (blockCount === 10) checkAchievement('ten_blocks');
        
        if (blockType === 'for-loop') checkAchievement('loop_master');
        if (blockType.startsWith('math-')) checkAchievement('math_wizard');
        if (declaredVariables.length >= 3) checkAchievement('variable_pro');
    }
}

/* ============================================
   إضافة الكتل مع تأثيرات
   ============================================ */
function addBlockToWorkspace(blockType, category, values = {}) {
    const workspace = document.getElementById('workspace');
    const hint = document.getElementById('workspaceHint');
    
    if (hint) hint.style.display = 'none';
    workspace.classList.add('has-blocks');
    
    saveForUndo();
    
    const block = createBlockElement(blockType, category, values);
    block.classList.add('block-entering');
    workspace.appendChild(block);
    
    // تأثير الدخول
    setTimeout(() => block.classList.remove('block-entering'), 300);
    
    updateGeneratedCode();
    updateVariablesList();
    updateBlockCounter();
}

function updateBlockCounter() {
    const count = document.querySelectorAll('.workspace-block').length;
    const counter = document.getElementById('blockCounter');
    if (counter) {
        counter.textContent = count;
        counter.classList.add('pulse');
        setTimeout(() => counter.classList.remove('pulse'), 300);
    }
}

function createBlockElement(blockType, category, values = {}) {
    const blockId = ++blockIdCounter;
    const blockDiv = document.createElement('div');
    blockDiv.className = 'workspace-block';
    blockDiv.dataset.blockType = blockType;
    blockDiv.dataset.category = category;
    blockDiv.dataset.blockId = blockId;
    blockDiv.draggable = true;
    
    const blockConfig = getBlockConfig(blockType);
    const isContainer = ['for-loop', 'while-loop', 'if', 'if-else'].includes(blockType);
    
    // أزرار التحريك للكتل الرئيسية
    let innerHTML = `
        <div class="block-move-controls">
            <button type="button" class="move-btn move-up" data-lab-action="move-workspace" data-block-id="${blockId}" data-direction="up" title="تحريك لأعلى">▲</button>
            <button type="button" class="move-btn move-down" data-lab-action="move-workspace" data-block-id="${blockId}" data-direction="down" title="تحريك لأسفل">▼</button>
        </div>
    `;
    innerHTML += `<span class="block-icon">${blockConfig.icon}</span>`;
    innerHTML += `<div class="block-content">${blockConfig.template(values)}</div>`;
    innerHTML += `<button type="button" class="delete-block" data-lab-action="delete-workspace" data-block-id="${blockId}" aria-label="حذف الكتلة">✕</button>`;
    
    // إضافة منطقة الكتل الداخلية للحلقات والشروط
    if (isContainer) {
        blockDiv.classList.add('container-block');
        innerHTML += `
            <div class="inner-blocks-container">
                <div class="inner-blocks-area" data-parent-id="${blockId}">
                    <div class="inner-hint">⬇️ أفلت الكتل هنا</div>
                </div>
            </div>
        `;
        
        // إضافة منطقة else للشرط if-else
        if (blockType === 'if-else') {
            innerHTML += `
                <div class="else-label">وإلا:</div>
                <div class="inner-blocks-container else-container">
                    <div class="inner-blocks-area else-area" data-parent-id="${blockId}-else">
                        <div class="inner-hint">⬇️ أفلت كتل الـ else هنا</div>
                    </div>
                </div>
            `;
        }
    }
    
    blockDiv.innerHTML = innerHTML;
    rehydrateWorkspace(blockDiv);
    
    return blockDiv;
}

// معالجة السحب للمنطقة الداخلية
function handleInnerDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.add('inner-drag-over');
}

function handleInnerDragLeave(e) {
    e.currentTarget.classList.remove('inner-drag-over');
}

function handleInnerDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.remove('inner-drag-over');
    
    const blockType = e.dataTransfer.getData('blockType');
    const category = e.dataTransfer.getData('category');
    
    // منع إضافة حلقات داخل حلقات (لتبسيط الأمور)
    if (blockType && !['for-loop', 'while-loop', 'if', 'if-else'].includes(blockType)) {
        const innerBlock = createInnerBlockElement(blockType, category);
        
        // إخفاء التلميح
        const hint = e.currentTarget.querySelector('.inner-hint');
        if (hint) hint.style.display = 'none';
        
        e.currentTarget.appendChild(innerBlock);
        playSound('drop');
        updateGeneratedCode();
    } else if (blockType) {
        showToast('⚠️ لا يمكن إضافة حلقات متداخلة', 'info');
    }
}

// إنشاء كتلة داخلية (مبسطة)
function createInnerBlockElement(blockType, category, values = {}) {
    const blockId = ++blockIdCounter;
    const blockDiv = document.createElement('div');
    blockDiv.className = 'inner-block';
    blockDiv.dataset.blockType = blockType;
    blockDiv.dataset.category = category;
    blockDiv.dataset.blockId = blockId;
    blockDiv.draggable = true;
    
    const blockConfig = getBlockConfig(blockType);
    
    blockDiv.innerHTML = `
        <div class="inner-block-controls">
            <button type="button" class="move-btn move-up" data-lab-action="move-inner" data-block-id="${blockId}" data-direction="up" title="تحريك لأعلى">▲</button>
            <button type="button" class="move-btn move-down" data-lab-action="move-inner" data-block-id="${blockId}" data-direction="down" title="تحريك لأسفل">▼</button>
        </div>
        <span class="block-icon">${blockConfig.icon}</span>
        <div class="block-content">${blockConfig.template(values)}</div>
        <button type="button" class="delete-inner-block" data-lab-action="delete-inner" data-block-id="${blockId}" aria-label="حذف الكتلة الداخلية">✕</button>
    `;
    rehydrateWorkspace(blockDiv);
    
    return blockDiv;
}

// دالة مساعدة لإضافة كتلة داخلية إلى كتلة حاوية
function addInnerBlockToContainer(containerBlockId, blockType, category, values = {}, isElseArea = false) {
    const containerBlock = document.querySelector(`.workspace-block[data-block-id="${containerBlockId}"]`);
    if (!containerBlock) return null;
    
    let innerArea;
    if (isElseArea) {
        innerArea = containerBlock.querySelector('.inner-blocks-area.else-area');
    } else {
        innerArea = containerBlock.querySelector('.inner-blocks-area:not(.else-area)');
    }
    
    if (!innerArea) return null;
    
    const innerBlock = createInnerBlockElement(blockType, category, values);
    
    // إخفاء التلميح
    const hint = innerArea.querySelector('.inner-hint');
    if (hint) hint.style.display = 'none';
    
    innerArea.appendChild(innerBlock);
    return innerBlock;
}

// تحريك كتلة داخلية بالأزرار
function moveInnerBlock(blockId, direction) {
    const block = document.querySelector(`.inner-block[data-block-id="${blockId}"]`);
    if (!block) return;
    
    const parent = block.parentElement;
    
    if (direction === 'up' && block.previousElementSibling && !block.previousElementSibling.classList.contains('inner-hint')) {
        parent.insertBefore(block, block.previousElementSibling);
        playSound('click');
    } else if (direction === 'down' && block.nextElementSibling) {
        parent.insertBefore(block.nextElementSibling, block);
        playSound('click');
    }
    
    updateGeneratedCode();
}

// Drag & Drop للكتل الداخلية
let draggedInnerBlock = null;

function handleInnerBlockDragStart(e) {
    draggedInnerBlock = e.currentTarget;
    e.currentTarget.classList.add('inner-dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('innerBlockId', e.currentTarget.dataset.blockId);
}

function handleInnerBlockDragEnd(e) {
    e.currentTarget.classList.remove('inner-dragging');
    draggedInnerBlock = null;
    
    // إزالة كل مؤشرات الإسقاط
    document.querySelectorAll('.inner-block').forEach(b => {
        b.classList.remove('drop-above', 'drop-below');
    });
}

function handleInnerBlockDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    
    if (!draggedInnerBlock || draggedInnerBlock === e.currentTarget) return;
    
    // التأكد من أنهما في نفس المنطقة
    if (draggedInnerBlock.parentElement !== e.currentTarget.parentElement) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    
    e.currentTarget.classList.remove('drop-above', 'drop-below');
    
    if (e.clientY < midY) {
        e.currentTarget.classList.add('drop-above');
    } else {
        e.currentTarget.classList.add('drop-below');
    }
}

function handleInnerBlockDropReorder(e) {
    e.preventDefault();
    e.stopPropagation();
    
    if (!draggedInnerBlock || draggedInnerBlock === e.currentTarget) return;
    if (draggedInnerBlock.parentElement !== e.currentTarget.parentElement) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    const parent = e.currentTarget.parentElement;
    
    if (e.clientY < midY) {
        parent.insertBefore(draggedInnerBlock, e.currentTarget);
    } else {
        parent.insertBefore(draggedInnerBlock, e.currentTarget.nextSibling);
    }
    
    e.currentTarget.classList.remove('drop-above', 'drop-below');
    playSound('drop');
    updateGeneratedCode();
}

// حذف كتلة داخلية
function deleteInnerBlock(blockId) {
    const block = document.querySelector(`.inner-block[data-block-id="${blockId}"]`);
    if (block) {
        const parent = block.parentElement;
        block.remove();
        
        // إظهار التلميح إذا لم يتبقَ كتل
        if (parent.querySelectorAll('.inner-block').length === 0) {
            const hint = parent.querySelector('.inner-hint');
            if (hint) hint.style.display = 'block';
        }
        
        updateGeneratedCode();
        playSound('delete');
    }
}

// تحريك كتلة رئيسية في منطقة العمل
function moveWorkspaceBlock(blockId, direction) {
    const block = document.querySelector(`.workspace-block[data-block-id="${blockId}"]`);
    if (!block) return;
    
    const workspace = document.getElementById('workspace');
    const hint = workspace.querySelector('.workspace-hint');
    
    if (direction === 'up') {
        const prev = block.previousElementSibling;
        if (prev && prev !== hint) {
            workspace.insertBefore(block, prev);
            playSound('click');
        }
    } else if (direction === 'down') {
        const next = block.nextElementSibling;
        if (next) {
            workspace.insertBefore(next, block);
            playSound('click');
        }
    }
    
    updateGeneratedCode();
}

function getCategoryColor(category) {
    const colors = {
        'output': '#10b981',
        'input': '#3b82f6',
        'variables': '#f59e0b',
        'math': '#8b5cf6',
        'control': '#ec4899',
        'arrays': '#06b6d4',
        'text': '#f97316',
        'comments': '#6b7280'
    };
    return colors[category] || '#6366f1';
}

function getBlockConfig(blockType) {
    const configs = {
        'print': {
            icon: '📝',
            template: (v) => `<span class="block-label">اطبع:</span>
                <input type="text" placeholder="النص" value="${v.text || 'مرحباً!'}" data-field="text">`
        },
        'print-var': {
            icon: '📊',
            template: (v) => `<span class="block-label">اطبع المتغير:</span>
                <select data-field="varName">${getVariablesOptions(v.varName)}</select>`
        },
        'read-text': {
            icon: '✏️',
            template: (v) => `<span class="block-label">اقرأ نص في:</span>
                <input type="text" placeholder="اسم المتغير" value="${v.varName || 'text'}" data-field="varName" style="width:70px;">
                <span class="block-label">رسالة:</span>
                <input type="text" placeholder="الرسالة" value="${v.message || 'أدخل نص:'}" data-field="message">`
        },
        'read-number': {
            icon: '🔢',
            template: (v) => `<span class="block-label">اقرأ رقم في:</span>
                <input type="text" placeholder="اسم المتغير" value="${v.varName || 'num'}" data-field="varName" style="width:70px;">
                <span class="block-label">رسالة:</span>
                <input type="text" placeholder="الرسالة" value="${v.message || 'أدخل رقم:'}" data-field="message">`
        },
        'var-string': {
            icon: '🔤',
            template: (v) => `<span class="block-label">نص</span>
                <input type="text" placeholder="الاسم" value="${v.varName || 'text'}" data-field="varName" style="width:70px;">
                <span class="block-label">=</span>
                <input type="text" placeholder="القيمة" value="${v.value || ''}" data-field="value">`
        },
        'var-int': {
            icon: '🔢',
            template: (v) => `<span class="block-label">رقم</span>
                <input type="text" placeholder="الاسم" value="${v.varName || 'num'}" data-field="varName" style="width:70px;">
                <span class="block-label">=</span>
                <input type="number" placeholder="0" value="${v.value || '0'}" data-field="value" style="width:70px;">`
        },
        'set-var': {
            icon: '📝',
            template: (v) => `<span class="block-label">عيّن</span>
                <select data-field="varName">${getVariablesOptions(v.varName)}</select>
                <span class="block-label">=</span>
                <input type="text" placeholder="القيمة" value="${v.value || ''}" data-field="value">`
        },
        'math-add': {
            icon: '➕',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">=</span>
                <input type="text" placeholder="قيمة" value="${v.val1 || ''}" data-field="val1" style="width:60px;">
                <span class="block-label">+</span>
                <input type="text" placeholder="قيمة" value="${v.val2 || ''}" data-field="val2" style="width:60px;">`
        },
        'math-subtract': {
            icon: '➖',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">=</span>
                <input type="text" placeholder="قيمة" value="${v.val1 || ''}" data-field="val1" style="width:60px;">
                <span class="block-label">-</span>
                <input type="text" placeholder="قيمة" value="${v.val2 || ''}" data-field="val2" style="width:60px;">`
        },
        'math-multiply': {
            icon: '✖️',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">=</span>
                <input type="text" placeholder="قيمة" value="${v.val1 || ''}" data-field="val1" style="width:60px;">
                <span class="block-label">×</span>
                <input type="text" placeholder="قيمة" value="${v.val2 || ''}" data-field="val2" style="width:60px;">`
        },
        'math-divide': {
            icon: '➗',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">=</span>
                <input type="text" placeholder="قيمة" value="${v.val1 || ''}" data-field="val1" style="width:60px;">
                <span class="block-label">÷</span>
                <input type="text" placeholder="قيمة" value="${v.val2 || ''}" data-field="val2" style="width:60px;">`
        },
        'if': {
            icon: '❓',
            template: (v) => `<span class="block-label">إذا</span>
                <input type="text" placeholder="متغير" value="${v.var1 || ''}" data-field="var1" style="width:60px;">
                <select data-field="operator">
                    <option value="==" ${v.operator === '==' ? 'selected' : ''}>=</option>
                    <option value="!=" ${v.operator === '!=' ? 'selected' : ''}>≠</option>
                    <option value=">" ${v.operator === '>' ? 'selected' : ''}>></option>
                    <option value="<" ${v.operator === '<' ? 'selected' : ''}><</option>
                </select>
                <input type="text" placeholder="قيمة" value="${v.var2 || ''}" data-field="var2" style="width:60px;">`
        },
        'if-else': {
            icon: '🔀',
            template: (v) => `<span class="block-label">إذا</span>
                <input type="text" placeholder="متغير" value="${v.var1 || ''}" data-field="var1" style="width:60px;">
                <select data-field="operator">
                    <option value="==" ${v.operator === '==' ? 'selected' : ''}>=</option>
                    <option value="!=" ${v.operator === '!=' ? 'selected' : ''}>≠</option>
                    <option value=">" ${v.operator === '>' ? 'selected' : ''}>></option>
                    <option value="<" ${v.operator === '<' ? 'selected' : ''}><</option>
                </select>
                <input type="text" placeholder="قيمة" value="${v.var2 || ''}" data-field="var2" style="width:60px;">
                <span class="block-label">(وإلا)</span>`
        },
        'for-loop': {
            icon: '🔁',
            template: (v) => `<span class="block-label">كرر من</span>
                <input type="number" value="${v.start || '1'}" data-field="start" style="width:50px;">
                <span class="block-label">إلى</span>
                <input type="number" value="${v.end || '10'}" data-field="end" style="width:50px;">
                <span class="block-label">باسم</span>
                <input type="text" value="${v.varName || 'i'}" data-field="varName" style="width:40px;">`
        },
        // كتل جديدة - الإخراج
        'print-line': {
            icon: '➖',
            template: () => `<span class="block-label">سطر فارغ</span>`
        },
        'print-concat': {
            icon: '🔗',
            template: (v) => `<span class="block-label">اطبع:</span>
                <input type="text" placeholder="نص" value="${v.text || ''}" data-field="text" style="width:80px;">
                <span class="block-label">+</span>
                <select data-field="varName">${getVariablesOptions(v.varName)}</select>`
        },
        // كتل جديدة - الإدخال
        'read-double': {
            icon: '🔣',
            template: (v) => `<span class="block-label">اقرأ عشري في:</span>
                <input type="text" placeholder="اسم" value="${v.varName || 'num'}" data-field="varName" style="width:60px;">
                <span class="block-label">رسالة:</span>
                <input type="text" value="${v.message || 'أدخل رقم:'}" data-field="message">`
        },
        'read-char': {
            icon: '🔤',
            template: (v) => `<span class="block-label">اقرأ حرف في:</span>
                <input type="text" placeholder="اسم" value="${v.varName || 'ch'}" data-field="varName" style="width:60px;">
                <span class="block-label">رسالة:</span>
                <input type="text" value="${v.message || 'أدخل حرف:'}" data-field="message">`
        },
        // كتل جديدة - المتغيرات
        'var-double': {
            icon: '🔣',
            template: (v) => `<span class="block-label">عشري</span>
                <input type="text" placeholder="الاسم" value="${v.varName || 'num'}" data-field="varName" style="width:60px;">
                <span class="block-label">=</span>
                <input type="text" placeholder="0.0" value="${v.value || '0.0'}" data-field="value" style="width:60px;">`
        },
        'var-bool': {
            icon: '✅',
            template: (v) => `<span class="block-label">منطقي</span>
                <input type="text" placeholder="الاسم" value="${v.varName || 'flag'}" data-field="varName" style="width:60px;">
                <span class="block-label">=</span>
                <select data-field="value">
                    <option value="true" ${v.value === 'true' ? 'selected' : ''}>صح (true)</option>
                    <option value="false" ${v.value !== 'true' ? 'selected' : ''}>خطأ (false)</option>
                </select>`
        },
        'increment': {
            icon: '⬆️',
            template: (v) => `<select data-field="varName">${getVariablesOptions(v.varName)}</select>
                <span class="block-label">++ (زيادة 1)</span>`
        },
        'decrement': {
            icon: '⬇️',
            template: (v) => `<select data-field="varName">${getVariablesOptions(v.varName)}</select>
                <span class="block-label">-- (إنقاص 1)</span>`
        },
        // كتل جديدة - الحساب
        'math-mod': {
            icon: '%',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">=</span>
                <input type="text" placeholder="قيمة" value="${v.val1 || ''}" data-field="val1" style="width:60px;">
                <span class="block-label">%</span>
                <input type="text" placeholder="قيمة" value="${v.val2 || ''}" data-field="val2" style="width:60px;">`
        },
        'math-power': {
            icon: '^',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">= أس(</span>
                <input type="text" placeholder="أساس" value="${v.val1 || ''}" data-field="val1" style="width:50px;">
                <span class="block-label">,</span>
                <input type="text" placeholder="قوة" value="${v.val2 || ''}" data-field="val2" style="width:50px;">
                <span class="block-label">)</span>`
        },
        'math-sqrt': {
            icon: '√',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">= جذر(</span>
                <input type="text" placeholder="قيمة" value="${v.val1 || ''}" data-field="val1" style="width:60px;">
                <span class="block-label">)</span>`
        },
        'math-abs': {
            icon: '|x|',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">= |</span>
                <input type="text" placeholder="قيمة" value="${v.val1 || ''}" data-field="val1" style="width:60px;">
                <span class="block-label">|</span>`
        },
        // كتل جديدة - التحكم
        'while-loop': {
            icon: '🔄',
            template: (v) => `<span class="block-label">طالما</span>
                <input type="text" placeholder="متغير" value="${v.var1 || ''}" data-field="var1" style="width:60px;">
                <select data-field="operator">
                    <option value="<" ${v.operator === '<' ? 'selected' : ''}><</option>
                    <option value=">" ${v.operator === '>' ? 'selected' : ''}>></option>
                    <option value="==" ${v.operator === '==' ? 'selected' : ''}>=</option>
                    <option value="!=" ${v.operator === '!=' ? 'selected' : ''}>≠</option>
                </select>
                <input type="text" placeholder="قيمة" value="${v.var2 || ''}" data-field="var2" style="width:60px;">`
        },
        'break': {
            icon: '🛑',
            template: () => `<span class="block-label">توقف عن التكرار (break)</span>`
        },
        'continue': {
            icon: '⏭️',
            template: () => `<span class="block-label">انتقل للتكرار التالي (continue)</span>`
        },
        // كتل جديدة - المصفوفات
        'array-int': {
            icon: '📚',
            template: (v) => `<span class="block-label">مصفوفة أرقام</span>
                <input type="text" placeholder="الاسم" value="${v.varName || 'arr'}" data-field="varName" style="width:60px;">
                <span class="block-label">بحجم</span>
                <input type="number" value="${v.size || '5'}" data-field="size" style="width:50px;">`
        },
        'array-string': {
            icon: '📖',
            template: (v) => `<span class="block-label">مصفوفة نصوص</span>
                <input type="text" placeholder="الاسم" value="${v.varName || 'arr'}" data-field="varName" style="width:60px;">
                <span class="block-label">بحجم</span>
                <input type="number" value="${v.size || '5'}" data-field="size" style="width:50px;">`
        },
        'array-set': {
            icon: '✏️',
            template: (v) => `<select data-field="arrName">${getVariablesOptions(v.arrName)}</select>
                <span class="block-label">[</span>
                <input type="text" placeholder="فهرس" value="${v.index || '0'}" data-field="index" style="width:40px;">
                <span class="block-label">] =</span>
                <input type="text" placeholder="قيمة" value="${v.value || ''}" data-field="value" style="width:60px;">`
        },
        'array-get': {
            icon: '📤',
            template: (v) => `<span class="block-label">اطبع</span>
                <select data-field="arrName">${getVariablesOptions(v.arrName)}</select>
                <span class="block-label">[</span>
                <input type="text" placeholder="فهرس" value="${v.index || '0'}" data-field="index" style="width:40px;">
                <span class="block-label">]</span>`
        },
        'array-length': {
            icon: '📏',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">= طول</span>
                <select data-field="arrName">${getVariablesOptions(v.arrName)}</select>`
        },
        // كتل جديدة - النصوص
        'text-length': {
            icon: '📏',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">= طول</span>
                <select data-field="textVar">${getVariablesOptions(v.textVar)}</select>`
        },
        'text-upper': {
            icon: '🔠',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">= أحرف كبيرة</span>
                <select data-field="textVar">${getVariablesOptions(v.textVar)}</select>`
        },
        'text-lower': {
            icon: '🔡',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">= أحرف صغيرة</span>
                <select data-field="textVar">${getVariablesOptions(v.textVar)}</select>`
        },
        'text-contains': {
            icon: '🔍',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">=</span>
                <select data-field="textVar">${getVariablesOptions(v.textVar)}</select>
                <span class="block-label">يحتوي</span>
                <input type="text" placeholder="نص" value="${v.search || ''}" data-field="search" style="width:60px;">`
        },
        'text-concat': {
            icon: '🔗',
            template: (v) => `<select data-field="resultVar">${getVariablesOptions(v.resultVar)}</select>
                <span class="block-label">=</span>
                <select data-field="text1">${getVariablesOptions(v.text1)}</select>
                <span class="block-label">+</span>
                <select data-field="text2">${getVariablesOptions(v.text2)}</select>`
        },
        // كتل جديدة - التعليقات
        'comment': {
            icon: '💬',
            template: (v) => `<span class="block-label">//</span>
                <input type="text" placeholder="تعليقك هنا..." value="${v.text || ''}" data-field="text" style="width:200px;">`
        },
        'comment-multi': {
            icon: '📝',
            template: (v) => `<span class="block-label">/* تعليق:</span>
                <input type="text" placeholder="تعليق متعدد الأسطر" value="${v.text || ''}" data-field="text" style="width:180px;">
                <span class="block-label">*/</span>`
        }
    };
    
    return configs[blockType] || { icon: '❓', template: () => 'كتلة غير معروفة' };
}

function getVariablesOptions(selected) {
    let options = '<option value="">--</option>';
    declaredVariables.forEach(v => {
        options += `<option value="${v}" ${v === selected ? 'selected' : ''}>${v}</option>`;
    });
    return options;
}

function updateVariablesList() {
    declaredVariables = [];
    const workspace = document.getElementById('workspace');
    const blocks = workspace.querySelectorAll('.workspace-block');
    
    blocks.forEach(block => {
        const type = block.dataset.blockType;
        if (['var-string', 'var-int', 'var-double', 'var-bool', 'read-text', 'read-number', 'read-double', 'read-char', 'for-loop', 'array-int', 'array-string'].includes(type)) {
            const input = block.querySelector('[data-field="varName"]');
            if (input && input.value) {
                declaredVariables.push(input.value);
            }
        }
    });
    
    const selects = workspace.querySelectorAll('select[data-field="varName"], select[data-field="resultVar"], select[data-field="arrName"], select[data-field="textVar"], select[data-field="text1"], select[data-field="text2"]');
    selects.forEach(select => {
        const current = select.value;
        select.innerHTML = getVariablesOptions(current);
    });
}

/* ============================================
   حذف وتراجع مع تأثيرات
   ============================================ */
function deleteBlock(blockId) {
    saveForUndo();
    const block = document.querySelector(`[data-block-id="${blockId}"]`);
    if (block) {
        block.classList.add('block-deleting');
        playSound('delete');
        
        setTimeout(() => {
            block.remove();
            updateGeneratedCode();
            updateVariablesList();
            checkWorkspaceEmpty();
            updateBlockCounter();
        }, 200);
    }
}

function saveForUndo() {
    const workspace = document.getElementById('workspace');
    undoStack.push(workspace.innerHTML);
    if (undoStack.length > 20) undoStack.shift();
}

function checkWorkspaceEmpty() {
    const workspace = document.getElementById('workspace');
    const blocks = workspace.querySelectorAll('.workspace-block');
    const hint = document.getElementById('workspaceHint');
    
    if (blocks.length === 0) {
        workspace.classList.remove('has-blocks');
        if (hint) hint.style.display = 'block';
        blockCount = 0;
    }
}

/* ============================================
   توليد كود C# مع تأثيرات
   ============================================ */
function updateGeneratedCode() {
    const workspace = document.getElementById('workspace');
    const blocks = workspace.querySelectorAll('.workspace-block');
    const codeElement = document.getElementById('generatedCode');
    
    let mainCode = '';
    
    blocks.forEach(block => {
        const type = block.dataset.blockType;
        const code = generateBlockCode(block, type);
        if (code) {
            mainCode += '        ' + code + '\n';
        }
    });
    
    const fullCode = `using System;

class Program
{
    static void Main()
    {
${mainCode || '        // ابدأ ببناء برنامجك!'}
    }
}`;
    
    // تأثير الكتابة المتحركة للكود
    if (codeElement.textContent !== fullCode) {
        codeElement.style.opacity = '0.5';
        codeElement.textContent = fullCode;
        setTimeout(() => codeElement.style.opacity = '1', 100);
    }
}

// توليد كود الكتل الداخلية
function generateInnerBlocksCode(parentBlock, selector = '.inner-blocks-area') {
    const innerArea = parentBlock.querySelector(selector);
    if (!innerArea) return '';
    
    const innerBlocks = innerArea.querySelectorAll('.inner-block');
    if (innerBlocks.length === 0) return '';
    
    let code = '';
    innerBlocks.forEach(block => {
        const type = block.dataset.blockType;
        const innerCode = generateBlockCode(block, type);
        if (innerCode) {
            code += '            ' + innerCode + '\n';
        }
    });
    
    return code.trimEnd();
}

function generateBlockCode(block, type) {
    const getField = (f) => {
        const el = block.querySelector(`[data-field="${f}"]`);
        return el ? el.value : '';
    };
    
    switch (type) {
        case 'print':
            return `Console.WriteLine("${getField('text')}");`;
        case 'print-var':
            const pv = getField('varName');
            return pv ? `Console.WriteLine(${pv});` : '// اختر متغير';
        case 'read-text':
            return `Console.Write("${getField('message')} ");\n        string ${getField('varName')} = Console.ReadLine();`;
        case 'read-number':
            return `Console.Write("${getField('message')} ");\n        int ${getField('varName')} = int.Parse(Console.ReadLine());`;
        case 'var-string':
            return `string ${getField('varName')} = "${getField('value')}";`;
        case 'var-int':
            return `int ${getField('varName')} = ${getField('value') || '0'};`;
        case 'set-var':
            const sv = getField('varName');
            const val = getField('value');
            if (!sv) return '// اختر متغير';
            return isNaN(val) || val === '' ? `${sv} = "${val}";` : `${sv} = ${val};`;
        case 'math-add':
            const ar = getField('resultVar');
            return ar ? `${ar} = ${getField('val1') || '0'} + ${getField('val2') || '0'};` : '// اختر متغير';
        case 'math-subtract':
            const sr = getField('resultVar');
            return sr ? `${sr} = ${getField('val1') || '0'} - ${getField('val2') || '0'};` : '// اختر متغير';
        case 'math-multiply':
            const mr = getField('resultVar');
            return mr ? `${mr} = ${getField('val1') || '0'} * ${getField('val2') || '0'};` : '// اختر متغير';
        case 'math-divide':
            const dr = getField('resultVar');
            return dr ? `${dr} = ${getField('val1') || '0'} / ${getField('val2') || '1'};` : '// اختر متغير';
        case 'if':
            const v2 = getField('var2');
            const cmp = isNaN(v2) || v2 === '' ? `"${v2}"` : v2;
            const ifInnerCode = generateInnerBlocksCode(block);
            return `if (${getField('var1')} ${getField('operator')} ${cmp})\n        {\n${ifInnerCode || '            // الكود هنا'}\n        }`;
        case 'if-else':
            const v2e = getField('var2');
            const cmpe = isNaN(v2e) || v2e === '' ? `"${v2e}"` : v2e;
            const ifElseInnerCode = generateInnerBlocksCode(block, '.inner-blocks-area:not(.else-area)');
            const elseInnerCode = generateInnerBlocksCode(block, '.else-area');
            return `if (${getField('var1')} ${getField('operator')} ${cmpe})\n        {\n${ifElseInnerCode || '            // إذا تحقق'}\n        }\n        else\n        {\n${elseInnerCode || '            // وإلا'}\n        }`;
        case 'for-loop':
            const fv = getField('varName') || 'i';
            const forInnerCode = generateInnerBlocksCode(block);
            return `for (int ${fv} = ${getField('start') || '1'}; ${fv} <= ${getField('end') || '10'}; ${fv}++)\n        {\n${forInnerCode || '            Console.WriteLine(' + fv + ');'}\n        }`;
        
        // كتل الإخراج الجديدة
        case 'print-line':
            return `Console.WriteLine();`;
        case 'print-concat':
            const pcv = getField('varName');
            return pcv ? `Console.WriteLine("${getField('text')}" + ${pcv});` : `Console.WriteLine("${getField('text')}");`;
        
        // كتل الإدخال الجديدة
        case 'read-double':
            return `Console.Write("${getField('message')} ");\n        double ${getField('varName')} = double.Parse(Console.ReadLine());`;
        case 'read-char':
            return `Console.Write("${getField('message')} ");\n        char ${getField('varName')} = Console.ReadKey().KeyChar;`;
        
        // كتل المتغيرات الجديدة
        case 'var-double':
            return `double ${getField('varName')} = ${getField('value') || '0.0'};`;
        case 'var-bool':
            return `bool ${getField('varName')} = ${getField('value') || 'false'};`;
        case 'increment':
            const incV = getField('varName');
            return incV ? `${incV}++;` : '// اختر متغير';
        case 'decrement':
            const decV = getField('varName');
            return decV ? `${decV}--;` : '// اختر متغير';
        
        // كتل الحساب الجديدة
        case 'math-mod':
            const modR = getField('resultVar');
            return modR ? `${modR} = ${getField('val1') || '0'} % ${getField('val2') || '1'};` : '// اختر متغير';
        case 'math-power':
            const powR = getField('resultVar');
            return powR ? `${powR} = Math.Pow(${getField('val1') || '0'}, ${getField('val2') || '1'});` : '// اختر متغير';
        case 'math-sqrt':
            const sqrtR = getField('resultVar');
            return sqrtR ? `${sqrtR} = Math.Sqrt(${getField('val1') || '0'});` : '// اختر متغير';
        case 'math-abs':
            const absR = getField('resultVar');
            return absR ? `${absR} = Math.Abs(${getField('val1') || '0'});` : '// اختر متغير';
        
        // كتل التحكم الجديدة
        case 'while-loop':
            const wv2 = getField('var2');
            const wcmp = isNaN(wv2) || wv2 === '' ? `"${wv2}"` : wv2;
            const whileInnerCode = generateInnerBlocksCode(block);
            return `while (${getField('var1')} ${getField('operator')} ${wcmp})\n        {\n${whileInnerCode || '            // الكود هنا'}\n        }`;
        case 'break':
            return `break;`;
        case 'continue':
            return `continue;`;
        
        // كتل المصفوفات
        case 'array-int':
            return `int[] ${getField('varName')} = new int[${getField('size') || '5'}];`;
        case 'array-string':
            return `string[] ${getField('varName')} = new string[${getField('size') || '5'}];`;
        case 'array-set':
            const arrS = getField('arrName');
            const arrVal = getField('value');
            const isNum = !isNaN(arrVal) && arrVal !== '';
            return arrS ? `${arrS}[${getField('index') || '0'}] = ${isNum ? arrVal : '"' + arrVal + '"'};` : '// اختر مصفوفة';
        case 'array-get':
            const arrG = getField('arrName');
            return arrG ? `Console.WriteLine(${arrG}[${getField('index') || '0'}]);` : '// اختر مصفوفة';
        case 'array-length':
            const arrL = getField('arrName');
            const lenR = getField('resultVar');
            return (arrL && lenR) ? `${lenR} = ${arrL}.Length;` : '// اختر مصفوفة ومتغير';
        
        // كتل النصوص
        case 'text-length':
            const txtL = getField('textVar');
            const txtLR = getField('resultVar');
            return (txtL && txtLR) ? `${txtLR} = ${txtL}.Length;` : '// اختر نص ومتغير';
        case 'text-upper':
            const txtU = getField('textVar');
            const txtUR = getField('resultVar');
            return (txtU && txtUR) ? `${txtUR} = ${txtU}.ToUpper();` : '// اختر نص ومتغير';
        case 'text-lower':
            const txtLo = getField('textVar');
            const txtLoR = getField('resultVar');
            return (txtLo && txtLoR) ? `${txtLoR} = ${txtLo}.ToLower();` : '// اختر نص ومتغير';
        case 'text-contains':
            const txtC = getField('textVar');
            const txtCR = getField('resultVar');
            return (txtC && txtCR) ? `${txtCR} = ${txtC}.Contains("${getField('search')}");` : '// اختر نص ومتغير';
        case 'text-concat':
            const t1 = getField('text1');
            const t2 = getField('text2');
            const tcR = getField('resultVar');
            return (t1 && t2 && tcR) ? `${tcR} = ${t1} + ${t2};` : '// اختر المتغيرات';
        
        // كتل التعليقات
        case 'comment':
            return `// ${getField('text') || 'تعليق'}`;
        case 'comment-multi':
            return `/* ${getField('text') || 'تعليق متعدد الأسطر'} */`;
        
        default:
            return `// ${type}`;
    }
}

/* ============================================
   أزرار التحكم
   ============================================ */
function initWorkspaceActions() {
    document.getElementById('clearWorkspace')?.addEventListener('click', () => {
        const blocks = document.querySelectorAll('.workspace-block');
        if (blocks.length === 0) {
            showToast('🤷 لا توجد كتل للمسح', 'info');
            return;
        }
        
        if (confirm('هل تريد مسح جميع الكتل؟')) {
            saveForUndo();
            blocks.forEach((b, i) => {
                setTimeout(() => {
                    b.classList.add('block-deleting');
                    setTimeout(() => b.remove(), 200);
                }, i * 50);
            });
            
            setTimeout(() => {
                checkWorkspaceEmpty();
                updateGeneratedCode();
                declaredVariables = [];
                showToast('🗑️ تم مسح جميع الكتل', 'info');
            }, blocks.length * 50 + 300);
        }
    });
    
    document.getElementById('undoAction')?.addEventListener('click', () => {
        if (undoStack.length > 0) {
            const workspace = document.getElementById('workspace');
            workspace.innerHTML = undoStack.pop();
            rehydrateWorkspace(workspace);
            updateGeneratedCode();
            updateVariablesList();
            updateBlockCounter();
            showToast('↩️ تم التراجع', 'info');
        } else {
            showToast('📭 لا يوجد شيء للتراجع عنه', 'info');
        }
    });
}

/* ============================================
   نسخ الكود مع تأثيرات
   ============================================ */
function initCopyCode() {
    document.getElementById('copyCode')?.addEventListener('click', function() {
        const code = document.getElementById('generatedCode').textContent;
        navigator.clipboard.writeText(code).then(() => {
            this.innerHTML = '✅ تم النسخ!';
            this.classList.add('copied');
            playSound('success');
            checkAchievement('first_copy');
            showToast('📋 تم نسخ الكود بنجاح!', 'success');
            
            setTimeout(() => {
                this.innerHTML = '📋 نسخ الكود';
                this.classList.remove('copied');
            }, 2000);
        });
    });
}

/* ============================================
   تشغيل الكود مع تأثيرات رائعة
   ============================================ */
function initRunCode() {
    document.getElementById('runCode')?.addEventListener('click', () => {
        const btn = document.getElementById('runCode');
        btn.classList.add('running');
        btn.innerHTML = '⏳ جاري التشغيل...';
        
        setTimeout(() => {
            simulateCode();
            btn.classList.remove('running');
            btn.innerHTML = '▶️ تشغيل';
            checkAchievement('first_run');
            window.appUtils?.saveProgress('unit_apply', true);
        }, 500);
    });
}

function simulateCode() {
    const blocks = document.querySelectorAll('.workspace-block');
    
    if (blocks.length === 0) {
        showOutputModal('<div class="output-empty">⚠️ أضف كتل أولاً!</div>');
        return;
    }
    
    // جمع جميع كتل الإدخال المطلوبة (من الكتل الرئيسية والداخلية)
    let inputRequests = [];
    
    function collectInputBlocks(container) {
        const inputBlocks = container.querySelectorAll('[data-block-type="read-text"], [data-block-type="read-number"], [data-block-type="read-double"], [data-block-type="read-char"]');
        inputBlocks.forEach(block => {
            const type = block.dataset.blockType;
            const getField = (f) => block.querySelector(`[data-field="${f}"]`)?.value || '';
            const varName = getField('varName');
            
            // تجنب التكرار
            if (!inputRequests.some(r => r.varName === varName)) {
                inputRequests.push({
                    type: type,
                    varName: varName,
                    message: getField('message')
                });
            }
        });
    }
    
    // جمع من الكتل الرئيسية
    collectInputBlocks(document.getElementById('workspace'));
    
    // إذا كان هناك إدخالات مطلوبة، اعرض نموذج الإدخال
    if (inputRequests.length > 0) {
        showInputModal(inputRequests, (userInputs) => {
            executeCodeWithInputs(blocks, userInputs);
        });
    } else {
        executeCodeWithInputs(blocks, {});
    }
}

function showInputModal(inputRequests, callback) {
    const modal = document.getElementById('outputModal');
    const screen = document.getElementById('outputScreen');
    
    let formHtml = `
        <div class="input-form-container">
            <div class="input-form-title">📝 أدخل القيم المطلوبة</div>
            <form id="codeInputForm">
    `;
    
    inputRequests.forEach((req, index) => {
        const inputType = (req.type === 'read-number' || req.type === 'read-double') ? 'number' : 'text';
        const step = req.type === 'read-double' ? 'step="0.01"' : '';
        const maxLength = req.type === 'read-char' ? 'maxlength="1"' : '';
        
        formHtml += `
            <div class="input-form-group">
                <label class="input-form-label">${req.message}</label>
                <input type="${inputType}" 
                       class="input-form-field" 
                       name="${req.varName}" 
                       data-var-type="${req.type}"
                       placeholder="أدخل قيمة لـ ${req.varName}"
                       ${step}
                       ${maxLength}
                       required>
            </div>
        `;
    });
    
    formHtml += `
                <div class="input-form-actions">
                    <button type="submit" class="input-form-submit">▶️ تشغيل البرنامج</button>
                    <button type="button" class="input-form-cancel" data-modal-close>إلغاء</button>
                </div>
            </form>
        </div>
    `;
    
    screen.innerHTML = formHtml;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // تركيز على أول حقل
    setTimeout(() => {
        const firstInput = screen.querySelector('.input-form-field');
        if (firstInput) firstInput.focus();
    }, 100);
    
    // معالجة الإرسال
    document.getElementById('codeInputForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const userInputs = {};
        const inputs = e.target.querySelectorAll('.input-form-field');
        inputs.forEach(input => {
            const varType = input.dataset.varType;
            let value = input.value;
            
            if (varType === 'read-number') {
                value = parseInt(value) || 0;
            } else if (varType === 'read-double') {
                value = parseFloat(value) || 0.0;
            } else if (varType === 'read-char') {
                value = value.charAt(0) || '';
            }
            
            userInputs[input.name] = value;
        });
        
        closeOutputModal();
        setTimeout(() => callback(userInputs), 100);
    });
}

function executeCodeWithInputs(blocks, userInputs) {
    let output = [];
    let variables = { ...userInputs };
    
    // دالة لتنفيذ كتلة واحدة
    function executeBlock(block, loopVar = null, loopVal = null) {
        const type = block.dataset.blockType;
        const getField = (f) => block.querySelector(`[data-field="${f}"]`)?.value || '';
        
        // إضافة متغير الحلقة إذا وُجد
        if (loopVar && loopVal !== null) {
            variables[loopVar] = loopVal;
        }
        
        switch (type) {
            case 'print':
                output.push({ type: 'text', value: getField('text') });
                break;
            case 'print-var':
                const vn = getField('varName');
                const val = variables[vn] !== undefined ? variables[vn] : `[${vn}]`;
                output.push({ type: 'var', value: val });
                break;
            case 'print-line':
                output.push({ type: 'text', value: '' });
                break;
            case 'print-concat':
                const pcText = getField('text');
                const pcVar = getField('varName');
                const pcVal = variables[pcVar] !== undefined ? variables[pcVar] : '';
                output.push({ type: 'text', value: pcText + pcVal });
                break;
            case 'var-string':
                variables[getField('varName')] = getField('value');
                break;
            case 'var-int':
                variables[getField('varName')] = parseInt(getField('value')) || 0;
                break;
            case 'var-double':
                variables[getField('varName')] = parseFloat(getField('value')) || 0.0;
                break;
            case 'var-bool':
                variables[getField('varName')] = getField('value') === 'true';
                break;
            case 'read-text':
            case 'read-number':
            case 'read-double':
            case 'read-char':
                const varName = getField('varName');
                output.push({ type: 'prompt', value: getField('message') });
                output.push({ type: 'input', value: `✏️ ${userInputs[varName]}` });
                break;
            case 'increment':
                const incVar = getField('varName');
                if (incVar && typeof variables[incVar] === 'number') {
                    variables[incVar]++;
                }
                break;
            case 'decrement':
                const decVar = getField('varName');
                if (decVar && typeof variables[decVar] === 'number') {
                    variables[decVar]--;
                }
                break;
            case 'for-loop':
                const start = parseInt(getField('start')) || 1;
                const end = Math.min(parseInt(getField('end')) || 10, start + 50);
                const loopVarName = getField('varName') || 'i';
                const innerBlocks = block.querySelectorAll('.inner-blocks-area:not(.else-area) > .inner-block');
                
                for (let i = start; i <= end; i++) {
                    variables[loopVarName] = i;
                    
                    if (innerBlocks.length > 0) {
                        // تنفيذ الكتل الداخلية
                        innerBlocks.forEach(innerBlock => {
                            executeBlock(innerBlock, loopVarName, i);
                        });
                    } else {
                        // لا توجد كتل داخلية - طباعة قيمة العداد افتراضياً
                        output.push({ type: 'loop', value: i });
                    }
                }
                break;
            case 'while-loop':
                // محاكاة بسيطة للـ while - تكرار محدود
                const whileInnerBlocks = block.querySelectorAll('.inner-blocks-area:not(.else-area) > .inner-block');
                let whileCount = 0;
                const maxWhile = 20; // حد أقصى لمنع الحلقات اللانهائية
                
                while (whileCount < maxWhile) {
                    whileCount++;
                    if (whileInnerBlocks.length > 0) {
                        whileInnerBlocks.forEach(innerBlock => {
                            executeBlock(innerBlock);
                        });
                    }
                }
                break;
            case 'if':
            case 'if-else':
                const condVar1 = getField('var1');
                const condOp = getField('operator');
                const condVar2 = getField('var2');
                
                let leftVal = variables[condVar1] !== undefined ? variables[condVar1] : condVar1;
                let rightVal = variables[condVar2] !== undefined ? variables[condVar2] : condVar2;
                
                // تحويل للأرقام إذا أمكن
                if (!isNaN(leftVal)) leftVal = parseFloat(leftVal);
                if (!isNaN(rightVal)) rightVal = parseFloat(rightVal);
                
                let conditionMet = false;
                switch (condOp) {
                    case '==': conditionMet = leftVal == rightVal; break;
                    case '!=': conditionMet = leftVal != rightVal; break;
                    case '>': conditionMet = leftVal > rightVal; break;
                    case '<': conditionMet = leftVal < rightVal; break;
                }
                
                if (conditionMet) {
                    const ifInnerBlocks = block.querySelectorAll('.inner-blocks-area:not(.else-area) > .inner-block');
                    ifInnerBlocks.forEach(innerBlock => {
                        executeBlock(innerBlock);
                    });
                } else if (type === 'if-else') {
                    const elseInnerBlocks = block.querySelectorAll('.else-area > .inner-block');
                    elseInnerBlocks.forEach(innerBlock => {
                        executeBlock(innerBlock);
                    });
                }
                break;
            case 'math-add':
            case 'math-subtract':
            case 'math-multiply':
            case 'math-divide':
            case 'math-mod':
                const resultVar = getField('resultVar');
                if (resultVar) {
                    let val1 = getField('val1');
                    let val2 = getField('val2');
                    val1 = variables[val1] !== undefined ? variables[val1] : (parseFloat(val1) || 0);
                    val2 = variables[val2] !== undefined ? variables[val2] : (parseFloat(val2) || 0);
                    
                    let result;
                    if (type === 'math-add') result = val1 + val2;
                    else if (type === 'math-subtract') result = val1 - val2;
                    else if (type === 'math-multiply') result = val1 * val2;
                    else if (type === 'math-divide') result = val2 !== 0 ? val1 / val2 : 'خطأ: قسمة على صفر';
                    else if (type === 'math-mod') result = val2 !== 0 ? val1 % val2 : 'خطأ: قسمة على صفر';
                    
                    variables[resultVar] = result;
                }
                break;
            case 'math-power':
                const powR = getField('resultVar');
                if (powR) {
                    let base = getField('val1');
                    let exp = getField('val2');
                    base = variables[base] !== undefined ? variables[base] : (parseFloat(base) || 0);
                    exp = variables[exp] !== undefined ? variables[exp] : (parseFloat(exp) || 0);
                    variables[powR] = Math.pow(base, exp);
                }
                break;
            case 'math-sqrt':
                const sqrtR = getField('resultVar');
                if (sqrtR) {
                    let sqrtVal = getField('val1');
                    sqrtVal = variables[sqrtVal] !== undefined ? variables[sqrtVal] : (parseFloat(sqrtVal) || 0);
                    variables[sqrtR] = Math.sqrt(sqrtVal);
                }
                break;
            case 'math-abs':
                const absR = getField('resultVar');
                if (absR) {
                    let absVal = getField('val1');
                    absVal = variables[absVal] !== undefined ? variables[absVal] : (parseFloat(absVal) || 0);
                    variables[absR] = Math.abs(absVal);
                }
                break;
            case 'set-var':
                const setVarName = getField('varName');
                const setValue = getField('value');
                if (setVarName) {
                    // تحقق إذا كانت القيمة متغير
                    if (variables[setValue] !== undefined) {
                        variables[setVarName] = variables[setValue];
                    } else if (!isNaN(setValue) && setValue !== '') {
                        variables[setVarName] = parseFloat(setValue);
                    } else {
                        variables[setVarName] = setValue;
                    }
                }
                break;
        }
    }
    
    // تنفيذ جميع الكتل الرئيسية
    blocks.forEach(block => {
        executeBlock(block);
    });
    
    if (output.length === 0) {
        showOutputModal('<div class="output-empty">📭 لا يوجد إخراج للعرض</div>');
    } else {
        const html = output.map((item, index) => {
            const delay = index * 0.05;
            switch (item.type) {
                case 'text':
                    return `<div class="output-line output-text" style="animation-delay: ${delay}s">${item.value}</div>`;
                case 'var':
                    return `<div class="output-line output-var" style="animation-delay: ${delay}s">${item.value}</div>`;
                case 'prompt':
                    return `<div class="output-line output-prompt" style="animation-delay: ${delay}s">${item.value}</div>`;
                case 'input':
                    return `<div class="output-line output-input" style="animation-delay: ${delay}s">${item.value}</div>`;
                case 'loop':
                    return `<div class="output-line output-loop" style="animation-delay: ${delay}s">${item.value}</div>`;
                default:
                    return `<div class="output-line" style="animation-delay: ${delay}s">${item.value}</div>`;
            }
        }).join('');
        showOutputModal(html);
        playSound('success');
    }
}

function showOutputModal(content) {
    const modal = document.getElementById('outputModal');
    const screen = document.getElementById('outputScreen');
    screen.innerHTML = content;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeOutputModal() {
    const modal = document.getElementById('outputModal');
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

/* ============================================
   الأمثلة الجاهزة
   ============================================ */
function initExamples() {
    const btn = document.getElementById('examplesBtn');
    const dropdown = btn?.closest('.examples-dropdown');
    
    btn?.addEventListener('click', () => {
        dropdown?.classList.toggle('open');
        playSound('click');
    });
    
    document.addEventListener('click', (e) => {
        if (!dropdown?.contains(e.target)) dropdown?.classList.remove('open');
    });
    
    document.querySelectorAll('.dropdown-menu button').forEach(btn => {
        btn.addEventListener('click', () => {
            const scenarioKey = exampleToScenarioMap[btn.dataset.example];
            if (scenarioKey) {
                setScenario(scenarioKey);
            }
            loadExample(btn.dataset.example);
            dropdown?.classList.remove('open');
            showToast('📚 تم تحميل المثال', 'success');
        });
    });
}

function loadExample(name) {
    const workspace = document.getElementById('workspace');
    workspace.querySelectorAll('.workspace-block').forEach(b => b.remove());
    declaredVariables = [];
    blockCount = 0;
    
    const hint = document.getElementById('workspaceHint');
    if (hint) hint.style.display = 'none';
    workspace.classList.add('has-blocks');
    
    switch (name) {
        // === أمثلة أساسية ===
        case 'hello':
            addBlockToWorkspace('print', 'output', { text: 'مرحباً بالعالم!' });
            break;
            
        case 'greeting':
            addBlockToWorkspace('read-text', 'input', { varName: 'name', message: 'ما اسمك؟' });
            setTimeout(() => {
                addBlockToWorkspace('print-concat', 'output', { text: 'مرحباً ', varName: 'name' });
            }, 50);
            break;
            
        case 'variables':
            addBlockToWorkspace('var-string', 'variables', { varName: 'name', value: 'أحمد' });
            addBlockToWorkspace('var-int', 'variables', { varName: 'age', value: '25' });
            addBlockToWorkspace('var-double', 'variables', { varName: 'height', value: '1.75' });
            setTimeout(() => {
                addBlockToWorkspace('print-concat', 'output', { text: 'الاسم: ', varName: 'name' });
                addBlockToWorkspace('print-concat', 'output', { text: 'العمر: ', varName: 'age' });
                addBlockToWorkspace('print-concat', 'output', { text: 'الطول: ', varName: 'height' });
            }, 100);
            break;
        
        // === العمليات الحسابية ===
        case 'calculator':
            addBlockToWorkspace('read-number', 'input', { varName: 'num1', message: 'أدخل الرقم الأول:' });
            addBlockToWorkspace('read-number', 'input', { varName: 'num2', message: 'أدخل الرقم الثاني:' });
            addBlockToWorkspace('var-int', 'variables', { varName: 'result', value: '0' });
            setTimeout(() => {
                addBlockToWorkspace('math-add', 'math', { resultVar: 'result', val1: 'num1', val2: 'num2' });
                addBlockToWorkspace('print-concat', 'output', { text: 'المجموع = ', varName: 'result' });
            }, 100);
            break;
            
        case 'average':
            addBlockToWorkspace('read-number', 'input', { varName: 'a', message: 'الدرجة الأولى:' });
            addBlockToWorkspace('read-number', 'input', { varName: 'b', message: 'الدرجة الثانية:' });
            addBlockToWorkspace('read-number', 'input', { varName: 'c', message: 'الدرجة الثالثة:' });
            addBlockToWorkspace('var-int', 'variables', { varName: 'sum', value: '0' });
            addBlockToWorkspace('var-double', 'variables', { varName: 'avg', value: '0' });
            setTimeout(() => {
                addBlockToWorkspace('math-add', 'math', { resultVar: 'sum', val1: 'a', val2: 'b' });
                addBlockToWorkspace('math-add', 'math', { resultVar: 'sum', val1: 'sum', val2: 'c' });
                addBlockToWorkspace('math-divide', 'math', { resultVar: 'avg', val1: 'sum', val2: '3' });
                addBlockToWorkspace('print-concat', 'output', { text: 'المعدل = ', varName: 'avg' });
            }, 100);
            break;
            
        case 'area':
            addBlockToWorkspace('read-number', 'input', { varName: 'length', message: 'أدخل الطول:' });
            addBlockToWorkspace('read-number', 'input', { varName: 'width', message: 'أدخل العرض:' });
            addBlockToWorkspace('var-int', 'variables', { varName: 'area', value: '0' });
            setTimeout(() => {
                addBlockToWorkspace('math-multiply', 'math', { resultVar: 'area', val1: 'length', val2: 'width' });
                addBlockToWorkspace('print-concat', 'output', { text: 'المساحة = ', varName: 'area' });
            }, 100);
            break;
        
        // === الحلقات ===
        case 'loop':
            // العد من 1 إلى 10 مع طباعة كل رقم
            addBlockToWorkspace('print', 'output', { text: 'العد من 1 إلى 10:' });
            addBlockToWorkspace('for-loop', 'control', { start: '1', end: '10', varName: 'i' });
            setTimeout(() => {
                // إضافة طباعة المتغير داخل الحلقة
                const forBlock = document.querySelector('.workspace-block[data-block-type="for-loop"]');
                if (forBlock) {
                    const blockId = forBlock.dataset.blockId;
                    addInnerBlockToContainer(blockId, 'print-var', 'output', { varName: 'i' });
                }
                updateGeneratedCode();
            }, 200);
            break;
            
        case 'sum':
            // مجموع الأرقام من 1 إلى 10
            addBlockToWorkspace('var-int', 'variables', { varName: 'sum', value: '0' });
            addBlockToWorkspace('for-loop', 'control', { start: '1', end: '10', varName: 'i' });
            setTimeout(() => {
                const forBlock = document.querySelector('.workspace-block[data-block-type="for-loop"]');
                if (forBlock) {
                    const blockId = forBlock.dataset.blockId;
                    // sum = sum + i داخل الحلقة
                    addInnerBlockToContainer(blockId, 'math-add', 'math', { resultVar: 'sum', val1: 'sum', val2: 'i' });
                }
            }, 200);
            setTimeout(() => {
                addBlockToWorkspace('print-concat', 'output', { text: 'المجموع = ', varName: 'sum' });
                updateGeneratedCode();
            }, 300);
            break;
            
        case 'multiplication':
            // جدول الضرب
            addBlockToWorkspace('read-number', 'input', { varName: 'num', message: 'أدخل رقم لجدول الضرب:' });
            addBlockToWorkspace('var-int', 'variables', { varName: 'result', value: '0' });
            addBlockToWorkspace('print-concat', 'output', { text: 'جدول ضرب العدد: ', varName: 'num' });
            addBlockToWorkspace('for-loop', 'control', { start: '1', end: '10', varName: 'i' });
            setTimeout(() => {
                const forBlock = document.querySelector('.workspace-block[data-block-type="for-loop"]');
                if (forBlock) {
                    const blockId = forBlock.dataset.blockId;
                    // result = num * i
                    addInnerBlockToContainer(blockId, 'math-multiply', 'math', { resultVar: 'result', val1: 'num', val2: 'i' });
                    setTimeout(() => {
                        // طباعة النتيجة
                        addInnerBlockToContainer(blockId, 'print-var', 'output', { varName: 'result' });
                        updateGeneratedCode();
                    }, 100);
                }
            }, 200);
            break;
        
        // === الشروط ===
        case 'evenodd':
            // زوجي أم فردي
            addBlockToWorkspace('read-number', 'input', { varName: 'num', message: 'أدخل رقماً:' });
            addBlockToWorkspace('var-int', 'variables', { varName: 'remainder', value: '0' });
            setTimeout(() => {
                addBlockToWorkspace('math-mod', 'math', { resultVar: 'remainder', val1: 'num', val2: '2' });
                addBlockToWorkspace('if-else', 'control', { var1: 'remainder', operator: '==', var2: '0' });
            }, 100);
            setTimeout(() => {
                const ifBlock = document.querySelector('.workspace-block[data-block-type="if-else"]');
                if (ifBlock) {
                    const blockId = ifBlock.dataset.blockId;
                    // إذا كان الباقي = 0 فالرقم زوجي
                    addInnerBlockToContainer(blockId, 'print', 'output', { text: 'الرقم زوجي ✓' }, false);
                    setTimeout(() => {
                        // وإلا فالرقم فردي
                        addInnerBlockToContainer(blockId, 'print', 'output', { text: 'الرقم فردي' }, true);
                        updateGeneratedCode();
                    }, 100);
                }
            }, 250);
            break;
            
        case 'grade':
            // تقييم الدرجة
            addBlockToWorkspace('read-number', 'input', { varName: 'score', message: 'أدخل الدرجة (0-100):' });
            setTimeout(() => {
                addBlockToWorkspace('if-else', 'control', { var1: 'score', operator: '>', var2: '89' });
            }, 100);
            setTimeout(() => {
                const ifBlocks = document.querySelectorAll('.workspace-block[data-block-type="if-else"]');
                const ifBlock = ifBlocks[0];
                if (ifBlock) {
                    const blockId = ifBlock.dataset.blockId;
                    // ممتاز
                    addInnerBlockToContainer(blockId, 'print', 'output', { text: 'ممتاز! 🌟' }, false);
                    // وإلا
                    addInnerBlockToContainer(blockId, 'print', 'output', { text: 'راجع درجتك' }, true);
                    updateGeneratedCode();
                }
            }, 250);
            break;
            
        case 'max':
            // الأكبر بين رقمين
            addBlockToWorkspace('read-number', 'input', { varName: 'a', message: 'أدخل الرقم الأول:' });
            addBlockToWorkspace('read-number', 'input', { varName: 'b', message: 'أدخل الرقم الثاني:' });
            setTimeout(() => {
                addBlockToWorkspace('if-else', 'control', { var1: 'a', operator: '>', var2: 'b' });
            }, 100);
            setTimeout(() => {
                const ifBlock = document.querySelector('.workspace-block[data-block-type="if-else"]');
                if (ifBlock) {
                    const blockId = ifBlock.dataset.blockId;
                    // a أكبر
                    addInnerBlockToContainer(blockId, 'print-concat', 'output', { text: 'الأكبر هو: ', varName: 'a' }, false);
                    setTimeout(() => {
                        // b أكبر
                        addInnerBlockToContainer(blockId, 'print-concat', 'output', { text: 'الأكبر هو: ', varName: 'b' }, true);
                        updateGeneratedCode();
                    }, 100);
                }
            }, 250);
            break;
    }
    
    setTimeout(updateGeneratedCode, 400);
}
