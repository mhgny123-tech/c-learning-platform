/* ============================================
   الوحدة التعليمية - مسار تعلم C#
   ============================================ */

const UNIT_STAGES = ['learn', 'practice', 'ai', 'apply', 'assess', 'reflect'];

const stageQuizConfig = {
    learn: {
        resultId: 'learn-feedback',
        questions: [
            {
                name: 'qLearn1',
                label: '1',
                correct: 'b',
                success: 'أحسنت. دالة Main() هي نقطة البداية التي ينطلق منها تنفيذ البرنامج.',
                failure: 'راجع بنية البرنامج: Main() لا تخزن القيم ولا تكرر الأوامر. هي فقط نقطة البداية.'
            },
            {
                name: 'qLearn2',
                label: '2',
                correct: 'b',
                success: 'صحيح. في برنامج المعدل، الإدخال يجمع الدرجات والإخراج يعرض المتوسط النهائي.',
                failure: 'فكر في تسلسل الحل: ماذا يدخل الطالب أولاً؟ وماذا يريد أن يرى في النهاية؟'
            }
        ]
    },
    practice: {
        resultId: 'practice-feedback',
        questions: [
            {
                name: 'qPractice1',
                label: '1',
                correct: 'b',
                success: 'صحيح. قبل استخدام AI يجب أن تشرح هدف البرنامج وخطواته المتوقعة.',
                failure: 'AI ليس بديلاً عن الفهم. المطلوب أولاً أن تصف المشكلة والخطوات بكلماتك.'
            }
        ]
    }
};

const activityCatalog = {
    greeting: {
        title: 'تمرين الترحيب',
        description: 'اكتب برنامجاً يطلب اسم المستخدم ثم يطبع رسالة ترحيب. ركز على العلاقة بين الإدخال والمتغير والإخراج.',
        hint: 'ابدأ بطباعة رسالة تطلب الاسم، ثم استخدم Console.ReadLine()، ثم اطبع النتيجة باستخدام المتغير.',
        solution: `Console.Write("أدخل اسمك: ");
string name = Console.ReadLine();
Console.WriteLine($"مرحباً {name}");`,
        code: `using System;

class Program
{
    static void Main()
    {
        // اطلب الاسم من المستخدم

        // خزّن القيمة في متغير

        // اطبع رسالة ترحيب
    }
}`,
        labLink: 'lab3d.html?scenario=calculator'
    },
    calculator: {
        title: 'تمرين آلة حاسبة للجمع',
        description: 'اكتب برنامجاً يقرأ رقمين، ثم يحسب المجموع ويعرضه بوضوح للمستخدم.',
        hint: 'أنت تحتاج متغيرين للإدخال ومتغيراً ثالثاً للناتج، ثم عملية جمع واحدة ورسالة إخراج واضحة.',
        solution: `Console.Write("أدخل الرقم الأول: ");
int first = int.Parse(Console.ReadLine());
Console.Write("أدخل الرقم الثاني: ");
int second = int.Parse(Console.ReadLine());
int sum = first + second;
Console.WriteLine($"المجموع = {sum}");`,
        code: `using System;

class Program
{
    static void Main()
    {
        // اقرأ رقمين من المستخدم

        // احسب المجموع

        // اعرض النتيجة
    }
}`,
        labLink: 'lab3d.html?scenario=calculator'
    },
    'average-grades': {
        title: 'تمرين متوسط ثلاث درجات',
        description: 'اقرأ ثلاث درجات من المستخدم، ثم احسب المتوسط واطبعه. هذا التمرين يمهد مباشرة لسيناريو المختبر.',
        hint: 'استخدم ثلاثة متغيرات للدرجات، ومتغيراً للمجموع أو المتوسط. لا تنس القسمة على 3.',
        solution: `Console.Write("الدرجة الأولى: ");
double first = double.Parse(Console.ReadLine());
Console.Write("الدرجة الثانية: ");
double second = double.Parse(Console.ReadLine());
Console.Write("الدرجة الثالثة: ");
double third = double.Parse(Console.ReadLine());
double average = (first + second + third) / 3;
Console.WriteLine($"المعدل = {average}");`,
        code: `using System;

class Program
{
    static void Main()
    {
        // اقرأ ثلاث درجات

        // احسب المعدل

        // اعرض الناتج
    }
}`,
        labLink: 'lab3d.html?scenario=average'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initModeTabs();
    initProgressTracking();
    initUnitActions();
    initActivities();
    initReflectionForm();
});

function initModeTabs() {
    const tabs = document.querySelectorAll('.mode-tab');
    tabs.forEach((tab) => {
        tab.addEventListener('click', () => switchToStage(tab.dataset.mode));
    });
}

function switchToStage(mode) {
    const tabs = document.querySelectorAll('.mode-tab');
    const contents = document.querySelectorAll('.mode-content');

    tabs.forEach((tab) => {
        tab.classList.toggle('active', tab.dataset.mode === mode);
    });

    contents.forEach((content) => {
        content.classList.toggle('active', content.id === `${mode}-mode`);
    });
}

function initProgressTracking() {
    updateUnitProgress();
    refreshCompleteButtons();

    document.querySelectorAll('.complete-btn').forEach((button) => {
        button.addEventListener('click', () => {
            markStageAsComplete(button.dataset.mode);
        });
    });
}

function calculateUnitProgress() {
    const completed = UNIT_STAGES.filter((stage) => {
        return window.appUtils?.loadProgress(`unit_${stage}`) === true;
    }).length;

    return Math.round((completed / UNIT_STAGES.length) * 100);
}

function updateUnitProgress() {
    const progress = calculateUnitProgress();
    const fill = document.getElementById('unitProgressFill');
    const value = document.getElementById('unitProgressValue');

    if (fill) {
        fill.style.width = `${progress}%`;
    }

    if (value) {
        value.textContent = `${progress}%`;
    }
}

function refreshCompleteButtons() {
    UNIT_STAGES.forEach((stage) => {
        const completed = window.appUtils?.loadProgress(`unit_${stage}`) === true;
        document.querySelectorAll(`.complete-btn[data-mode="${stage}"]`).forEach((button) => {
            button.disabled = completed;
            button.classList.toggle('completed', completed);
            if (completed) {
                button.textContent = '✓ مكتمل';
            }
        });
    });
}

function markStageAsComplete(stage) {
    if (!UNIT_STAGES.includes(stage)) {
        return;
    }

    window.appUtils?.saveProgress(`unit_${stage}`, true);
    updateUnitProgress();
    refreshCompleteButtons();
    showNotification('تم حفظ تقدمك في هذه المرحلة.', 'success');
}

function initUnitActions() {
    document.querySelectorAll('[data-switch-stage]').forEach((button) => {
        button.addEventListener('click', () => {
            const targetStage = button.dataset.switchStage;
            switchToStage(targetStage);
            document.querySelector('.lesson-modes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    document.querySelectorAll('[data-run-code]').forEach((button) => {
        button.addEventListener('click', () => runCode(button.dataset.runCode));
    });

    document.querySelectorAll('[data-clear-code]').forEach((button) => {
        button.addEventListener('click', () => clearCode(button.dataset.clearCode));
    });

    document.querySelectorAll('[data-check-quiz]').forEach((button) => {
        button.addEventListener('click', () => checkQuiz(button.dataset.checkQuiz));
    });

    document.querySelectorAll('[data-download-resource]').forEach((button) => {
        button.addEventListener('click', () => downloadResource(button.dataset.downloadResource));
    });
}

function runCode(mode) {
    const editor = document.getElementById(`${mode}-editor`);
    const output = document.getElementById(`${mode}-output-content`);

    if (!editor || !output) {
        return;
    }

    const code = editor.value.trim();
    if (!code) {
        output.textContent = 'اكتب المحاولة أولاً ثم شغّل المحاكاة.';
        return;
    }

    output.innerHTML = simulateActivityCode(code);
}

function clearCode(mode) {
    const editor = document.getElementById(`${mode}-editor`);
    const output = document.getElementById(`${mode}-output-content`);

    if (editor) {
        editor.value = '';
    }

    if (output) {
        output.textContent = '';
    }
}

function initActivities() {
    document.querySelectorAll('.activity-btn').forEach((button) => {
        button.addEventListener('click', () => startActivity(button.dataset.activity));
    });
}

function startActivity(activityKey) {
    const activity = activityCatalog[activityKey];
    if (!activity) {
        return;
    }

    showActivityModal(activity);
}

function showActivityModal(activity) {
    const modal = document.createElement('div');
    modal.className = 'activity-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${activity.title}</h3>
                <button class="modal-close" type="button" aria-label="إغلاق">×</button>
            </div>
            <div class="modal-body">
                <p>${activity.description}</p>
                <div class="activity-editor-section">
                    <label class="editor-label">اكتب المحاولة هنا:</label>
                    <textarea class="activity-editor" spellcheck="false">${activity.code}</textarea>
                    <div class="editor-buttons">
                        <button class="btn btn-primary run-code-btn" type="button">تشغيل</button>
                        <button class="btn btn-secondary reset-code-btn" type="button">إعادة تعيين</button>
                    </div>
                </div>
                <div class="activity-output" style="display: none;">
                    <label class="output-label">الناتج أو الفحص البنيوي:</label>
                    <div class="output-content"></div>
                </div>
                <div class="activity-actions">
                    <button class="btn btn-outline hint-btn" type="button">تلميح</button>
                    <button class="btn btn-outline solution-btn" type="button">الحل</button>
                    <a class="btn btn-success lab-btn" href="${activity.labLink}">طبّق في المختبر</a>
                </div>
                <div class="hint-box" style="display: none;">
                    <strong>تلميح:</strong> ${activity.hint}
                </div>
                <div class="solution-box" style="display: none;">
                    <p><strong>حل ممكن:</strong></p>
                    <div class="code-block"><pre><code>${escapeHtml(activity.solution)}</code></pre></div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    const editor = modal.querySelector('.activity-editor');
    const outputSection = modal.querySelector('.activity-output');
    const outputContent = modal.querySelector('.output-content');
    const hintBox = modal.querySelector('.hint-box');
    const solutionBox = modal.querySelector('.solution-box');

    const closeModal = () => {
        modal.remove();
        document.body.style.overflow = '';
    };

    modal.querySelector('.modal-close')?.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    modal.querySelector('.run-code-btn')?.addEventListener('click', () => {
        outputSection.style.display = 'block';
        outputContent.innerHTML = simulateActivityCode(editor.value);
    });

    modal.querySelector('.reset-code-btn')?.addEventListener('click', () => {
        editor.value = activity.code;
        outputSection.style.display = 'none';
        outputContent.innerHTML = '';
    });

    modal.querySelector('.hint-btn')?.addEventListener('click', () => {
        hintBox.style.display = hintBox.style.display === 'none' ? 'block' : 'none';
    });

    modal.querySelector('.solution-btn')?.addEventListener('click', () => {
        solutionBox.style.display = solutionBox.style.display === 'none' ? 'block' : 'none';
    });

    const handleEscape = (event) => {
        if (event.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', handleEscape);
        }
    };

    document.addEventListener('keydown', handleEscape);
    setTimeout(() => editor?.focus(), 100);
}

function simulateActivityCode(code) {
    const trimmedCode = code.trim();
    if (!trimmedCode) {
        return '<div class="output-warning">اكتب محاولة أولاً.</div>';
    }

    if (!/static\s+void\s+Main/.test(trimmedCode)) {
        return '<div class="output-error">أضف الدالة Main() حتى يكون للبرنامج نقطة بداية واضحة.</div>';
    }

    const structuralMessages = [];

    if (/Console\.ReadLine/.test(trimmedCode)) {
        structuralMessages.push('<div class="output-input">✓ يوجد إدخال من المستخدم.</div>');
    }

    if (/Console\.Write(Line)?/.test(trimmedCode)) {
        structuralMessages.push('<div class="output-success">✓ يوجد إخراج يعرض النتيجة أو الرسالة.</div>');
    }

    if (/(int|double|string)\s+\w+/.test(trimmedCode)) {
        structuralMessages.push('<div class="output-var">✓ يوجد استخدام لمتغيرات واضحة.</div>');
    }

    const outputs = [];
    const writeLineMatches = trimmedCode.match(/Console\.WriteLine\((.+?)\)\s*;/g) || [];

    writeLineMatches.forEach((line) => {
        const valueMatch = line.match(/Console\.WriteLine\((.+?)\)\s*;/);
        if (!valueMatch) {
            return;
        }

        const value = valueMatch[1]
            .replace(/\$?"/g, '')
            .replace(/[{}]/g, '')
            .replace(/\+/g, ' ')
            .trim();

        outputs.push(`<div class="output-success">${escapeHtml(value || 'تعليمة إخراج')}</div>`);
    });

    if (structuralMessages.length === 0 && outputs.length === 0) {
        return '<div class="output-warning">المحاولة الحالية ما زالت ناقصة. تحقق من وجود Main() وأوامر إدخال أو إخراج واضحة.</div>';
    }

    return structuralMessages.join('') + outputs.join('');
}

function checkQuiz(stage) {
    const config = stageQuizConfig[stage];
    if (!config) {
        return;
    }

    let correctCount = 0;
    const feedbackItems = [];
    const total = config.questions.length;

    config.questions.forEach((question) => {
        const selected = document.querySelector(`input[name="${question.name}"]:checked`);
        if (!selected) {
            feedbackItems.push(`<li>السؤال ${question.label}: لم تختر إجابة بعد.</li>`);
            return;
        }

        if (selected.value === question.correct) {
            correctCount += 1;
            feedbackItems.push(`<li>${question.success}</li>`);
        } else {
            feedbackItems.push(`<li>${question.failure}</li>`);
        }
    });

    const percentage = Math.round((correctCount / total) * 100);
    const result = document.getElementById(config.resultId);
    if (!result) {
        return;
    }

    const resultClass = percentage === 100 ? 'success' : percentage >= 50 ? 'warning' : 'error';
    result.className = `quiz-feedback show ${resultClass}`;
    result.innerHTML = `
        <strong>النتيجة: ${percentage}%</strong>
        <p>${percentage === 100 ? 'الفهم واضح ويمكنك الانتقال.' : 'ما زال هناك جزء يحتاج تثبيتاً قبل الانتقال الكامل.'}</p>
        <ul class="feedback-list">${feedbackItems.join('')}</ul>
    `;
}

function initReflectionForm() {
    const summary = document.getElementById('reflectionSummary');
    const transfer = document.getElementById('reflectionTransfer');
    const saveButton = document.getElementById('saveReflection');
    const status = document.getElementById('reflectionStatus');

    const savedReflection = JSON.parse(localStorage.getItem('unitReflection') || '{}');
    if (summary && typeof savedReflection.summary === 'string') {
        summary.value = savedReflection.summary;
    }
    if (transfer && typeof savedReflection.transfer === 'string') {
        transfer.value = savedReflection.transfer;
    }

    saveButton?.addEventListener('click', () => {
        const summaryText = summary?.value.trim() || '';
        const transferText = transfer?.value.trim() || '';

        if (summaryText.length < 20 || transferText.length < 20) {
            if (status) {
                status.className = 'quiz-feedback show error';
                status.textContent = 'اكتب تأملاً أوضح: المطلوب فكرتان مكتملتان على الأقل في كل حقل.';
            }
            return;
        }

        localStorage.setItem('unitReflection', JSON.stringify({
            summary: summaryText,
            transfer: transferText,
            timestamp: new Date().toISOString()
        }));

        if (status) {
            status.className = 'quiz-feedback show success';
            status.textContent = 'تم حفظ التأمل. يمكنك الآن إنهاء الوحدة أو العودة لتحسين أي مرحلة.';
        }
    });
}

function downloadResource(type) {
    let filename = '';
    let content = '';

    if (type === 'workflow') {
        filename = 'csharp-learning-workflow.txt';
        content = `مسار تعلم C#

1. التعلم: افهم Main والإدخال والإخراج والمتغيرات.
2. التدريب: جرّب تمارين قصيرة.
3. AI للفهم: اطلب شرحاً ثم أجب عن سؤال "ماذا تعلمت؟".
4. التطبيق: ابنِ حلاً في المختبر.
5. التقييم: افحص صحة البنية لا النتيجة فقط.
6. التأمل: اشرح ما تعلمته وكيف ستستخدمه لاحقاً.`;
    } else if (type === 'ai-prompts') {
        filename = 'ai-learning-prompts.txt';
        content = `أسئلة AI للفهم

- اشرح لي كيف أفكر في هذه المسألة خطوة بخطوة.
- ما الفرق بين الشرط والحلقة في هذا المثال؟
- ماذا يجب أن يدخل المستخدم؟ وماذا يجب أن يخرج البرنامج؟
- ماذا تعلمت من هذا الحل؟ وكيف أشرحه بكلماتي؟
- ما الخطأ المنطقي في الكود حتى لو بدا صحيحاً؟`;
    }

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);

    showNotification('تم تحميل المورد بنجاح.', 'success');
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        border-radius: 0.75rem;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
    `;

    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2500);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
