/* ============================================
   التقييمات - تغذية راجعة ذكية وفحص بنيوي
   ============================================ */

const hintProgress = {};

const quizDefinitions = {
    quiz1: {
        resultId: 'quiz1-result',
        hintId: 'quiz1-hint',
        hints: [
            'فكر في وظيفة المتغير: هل هو اسم فقط أم مكان نخزن فيه قيمة؟',
            'إذا كان البرنامج يحتاج قراراً، فأنت تبحث عن بنية تقارن بين قيمتين.',
            'القرار الشرطي يرتبط غالباً بـ if، لا بـ for.'
        ],
        questions: [
            {
                name: 'q1',
                label: '1',
                correct: 'b',
                success: 'صحيح. المتغير يحفظ القيمة حتى نستخدمها في الحساب أو الإخراج.',
                failure: 'راجع مفهوم المتغير: دوره الأساسي تخزين قيمة قابلة للاستخدام لاحقاً.'
            },
            {
                name: 'q2',
                label: '2',
                correct: 'b',
                success: 'صحيح. if هي البنية المناسبة عندما نحتاج إلى اتخاذ قرار.',
                failure: 'الحلقة للتكرار، أما if فهي للمقارنة واتخاذ القرار.'
            }
        ]
    },
    quiz2: {
        resultId: 'quiz2-result',
        hintId: 'quiz2-hint',
        hints: [
            'الحلقة مناسبة عندما نكرر خطوة وفق عدد أو شرط محدد.',
            'اسأل نفسك: هل أحتاج تكراراً أم قراراً واحداً؟',
            'أي برنامج حاسوبي منطقي يبدأ بالمدخلات ثم المعالجة ثم الإخراج.'
        ],
        questions: [
            {
                name: 'q3',
                label: '1',
                correct: 'a',
                success: 'صحيح. حلقة for ممتازة عندما يكون عدد مرات التكرار معروفاً.',
                failure: 'إذا كان عدد مرات التكرار معروفاً أو محدوداً، فكر في for.'
            },
            {
                name: 'q4',
                label: '2',
                correct: 'b',
                success: 'ممتاز. التسلسل الصحيح هو: مدخلات ثم معالجة ثم مخرجات.',
                failure: 'رتب خطواتك: لا يمكن إظهار ناتج قبل قراءة القيم أو معالجتها.'
            }
        ]
    }
};

const taskDefinitions = {
    average: {
        resultId: 'average-result',
        hintId: 'average-hint',
        hints: [
            'ابدأ بتحديد المدخلات: كم درجة ستقرأ؟',
            'فكر في متغير للمجموع أو المتوسط، ولا تنس القسمة على 3.',
            'الحل المكتمل يحتاج: ثلاث قراءات، حساب، ثم إخراج واضح للمعدل.'
        ],
        checks: [
            { label: 'يوجد ثلاث قراءات من المستخدم على الأقل', test: (code) => countMatches(code, /Console\.ReadLine\s*\(/g) >= 3 },
            { label: 'هناك متغيرات عددية أو صريحة تخزن القيم', test: (code) => countMatches(code, /\b(?:int|double|float|var)\s+\w+/g) >= 3 },
            { label: 'يوجد حساب للمعدل يتضمن القسمة على 3', test: (code) => /\/\s*3\b/.test(code) },
            { label: 'يوجد إخراج للنتيجة', test: (code) => /Console\.Write(Line)?\s*\(/.test(code) }
        ]
    },
    calculator: {
        resultId: 'calculator-result',
        hintId: 'calculator-hint',
        hints: [
            'هذه المهمة تحتاج مدخلين، ناتجاً، ثم إخراجاً واحداً على الأقل.',
            'استخدم عملية جمع بين متغيرين، وليس قيمة ثابتة فقط.',
            'إذا لم يظهر الفحص البنيوي كاملاً، تحقق من وجود قراءة رقمين ومتغير للناتج.'
        ],
        checks: [
            { label: 'يوجد قراءتان من المستخدم', test: (code) => countMatches(code, /Console\.ReadLine\s*\(/g) >= 2 },
            { label: 'يوجد متغير للناتج أو تخزين للحساب', test: (code) => /\b(?:int|double|float|var)\s+\w+\s*=/.test(code) },
            { label: 'يوجد استخدام لعملية الجمع', test: (code) => /\+/.test(code) },
            { label: 'يوجد إخراج للناتج', test: (code) => /Console\.Write(Line)?\s*\(/.test(code) }
        ]
    },
    conditions: {
        resultId: 'conditions-result',
        hintId: 'conditions-hint',
        hints: [
            'ابدأ بقراءة الدرجة ثم حدّد الحد الفاصل الذي سيبنى عليه القرار.',
            'أنت بحاجة إلى if أو if-else ورسالتين مختلفتين على الأقل.',
            'افحص وجود مقارنة مثل >= أو > أو == داخل الشرط.'
        ],
        checks: [
            { label: 'يوجد إدخال للدرجة', test: (code) => /Console\.ReadLine\s*\(/.test(code) },
            { label: 'يوجد شرط if أو if-else', test: (code) => /\bif\s*\(/.test(code) },
            { label: 'يوجد عامل مقارنة داخل الشرط', test: (code) => /(==|>=|<=|>|<)/.test(code) },
            { label: 'يوجد إخراج لرسالة أو رسالتين حسب الحالة', test: (code) => countMatches(code, /Console\.Write(Line)?\s*\(/g) >= 1 }
        ]
    },
    loops: {
        resultId: 'loops-result',
        hintId: 'loops-hint',
        hints: [
            'حدد أولاً ما الذي سيتكرر: طباعة أعداد، أو حساب داخل نطاق.',
            'الحل يحتاج عداداً أو شرط توقف واضحاً.',
            'افحص أن الإخراج يحدث داخل منطق التكرار وليس خارجه فقط.'
        ],
        checks: [
            { label: 'يوجد استخدام لحلقة for أو while', test: (code) => /\bfor\s*\(|\bwhile\s*\(/.test(code) },
            { label: 'يوجد عداد أو متغير تكرار واضح', test: (code) => /\bfor\s*\(\s*(?:int\s+)?\w+/.test(code) || /\bwhile\s*\(.+\)/.test(code) },
            { label: 'يوجد إخراج أو معالجة أثناء التكرار', test: (code) => /Console\.Write(Line)?\s*\(/.test(code) },
            { label: 'يوجد حد بداية ونهاية أو شرط توقف', test: (code) => /\bfor\s*\([^;]+;[^;]+;[^\)]+\)|\bwhile\s*\(.+\)/.test(code) }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initAssessActions();
    loadResults();
    updateAnalytics();
});

function initTabs() {
    const tabs = document.querySelectorAll('.assess-tab');
    const contents = document.querySelectorAll('.assess-content');

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const target = `${tab.dataset.tab}-tab`;
            tabs.forEach((item) => item.classList.remove('active'));
            contents.forEach((content) => content.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(target)?.classList.add('active');

            if (tab.dataset.tab === 'analytics') {
                setTimeout(updateCharts, 100);
            }
        });
    });
}

function initAssessActions() {
    document.querySelectorAll('[data-submit-quiz]').forEach((button) => {
        button.addEventListener('click', () => submitQuiz(button.dataset.submitQuiz));
    });

    document.querySelectorAll('[data-show-quiz-hint]').forEach((button) => {
        button.addEventListener('click', () => showQuizHint(button.dataset.showQuizHint));
    });

    document.querySelectorAll('[data-check-task]').forEach((button) => {
        button.addEventListener('click', () => checkTask(button.dataset.checkTask));
    });

    document.querySelectorAll('[data-show-task-hint]').forEach((button) => {
        button.addEventListener('click', () => showTaskHint(button.dataset.showTaskHint));
    });
}

function submitQuiz(quizId) {
    const definition = quizDefinitions[quizId];
    if (!definition) {
        return;
    }

    let correct = 0;
    const feedback = [];
    const answers = {};

    definition.questions.forEach((question) => {
        const selected = document.querySelector(`input[name="${question.name}"]:checked`);
        answers[question.name] = selected?.value || null;

        if (!selected) {
            feedback.push(`<li>السؤال ${question.label}: لم تختر إجابة بعد.</li>`);
            return;
        }

        if (selected.value === question.correct) {
            correct += 1;
            feedback.push(`<li>${question.success}</li>`);
        } else {
            feedback.push(`<li>${question.failure}</li>`);
        }
    });

    const total = definition.questions.length;
    const score = Math.round((correct / total) * 100);
    const result = document.getElementById(definition.resultId);
    if (result) {
        const resultClass = score === 100 ? 'success' : score >= 50 ? 'warning' : 'error';
        result.className = `quiz-result show ${resultClass}`;
        result.innerHTML = `
            <strong>النتيجة: ${score}%</strong>
            <p>${getQuizSummary(score)}</p>
            <ul class="feedback-list">${feedback.join('')}</ul>
        `;
    }

    saveQuizResult(quizId, {
        score,
        correct,
        total,
        answers,
        timestamp: new Date().toISOString()
    });

    if (score >= 60) {
        window.appUtils?.saveProgress('unit_assess', true);
    }

    updateAnalytics();
}

function getQuizSummary(score) {
    if (score === 100) {
        return 'فهمك المفاهيمي متماسك. انتقل إلى المهام التطبيقية أو التأمل.';
    }
    if (score >= 50) {
        return 'الفهم الأساسي موجود، لكن ما زال هناك جزء يحتاج تثبيتاً.';
    }
    return 'أعد المحاولة بعد مراجعة التلميحات وربط المفهوم بمثال تطبيقي.';
}

function showQuizHint(quizId) {
    const definition = quizDefinitions[quizId];
    if (!definition) {
        return;
    }

    const hintIndex = hintProgress[definition.hintId] || 0;
    const nextHint = definition.hints[Math.min(hintIndex, definition.hints.length - 1)];
    const panel = document.getElementById(definition.hintId);
    if (panel) {
        panel.className = 'hint-panel show';
        panel.innerHTML = `<strong>تلميح ${Math.min(hintIndex + 1, definition.hints.length)}:</strong> ${nextHint}`;
    }

    hintProgress[definition.hintId] = Math.min(hintIndex + 1, definition.hints.length - 1);
}

function checkTask(taskId) {
    const definition = taskDefinitions[taskId];
    const textarea = document.getElementById(`${taskId}-code`);
    const result = document.getElementById(definition?.resultId || '');

    if (!definition || !textarea || !result) {
        return;
    }

    const code = textarea.value.trim();
    if (!code) {
        result.className = 'task-result show error';
        result.textContent = 'اكتب المحاولة أولاً حتى يمكن فحصها.';
        return;
    }

    const checks = definition.checks.map((check) => ({
        label: check.label,
        passed: check.test(code)
    }));

    const passedChecks = checks.filter((check) => check.passed);
    const missingChecks = checks.filter((check) => !check.passed);
    const score = Math.round((passedChecks.length / checks.length) * 100);
    const resultClass = score === 100 ? 'success' : score >= 50 ? 'warning' : 'error';

    result.className = `task-result show ${resultClass}`;
    result.innerHTML = `
        <strong>التطابق البنيوي: ${score}%</strong>
        <p>${getTaskSummary(score)}</p>
        <div class="feedback-columns">
            <div>
                <strong>ما تحقق:</strong>
                <ul class="feedback-list">${renderCheckList(passedChecks, 'يوجد')}</ul>
            </div>
            <div>
                <strong>ما يزال ناقصاً:</strong>
                <ul class="feedback-list">${renderCheckList(missingChecks, 'أضف')}</ul>
            </div>
        </div>
    `;

    saveTaskResult(taskId, {
        score,
        completed: score === 100,
        timestamp: new Date().toISOString()
    });

    if (score === 100) {
        window.appUtils?.saveProgress('unit_assess', true);
    }

    updateAnalytics();
}

function getTaskSummary(score) {
    if (score === 100) {
        return 'البنية كاملة ومناسبة للمهمة. الآن تأكد أنك تستطيع شرح الحل لفظياً.';
    }
    if (score >= 50) {
        return 'الحل يسير في الاتجاه الصحيح، لكنه ما زال يحتاج مكونات بنيوية إضافية.';
    }
    return 'الحل ما زال بعيداً عن البنية المطلوبة. استخدم التلميحات المتدرجة ثم حاول من جديد.';
}

function renderCheckList(items, prefix) {
    if (!items.length) {
        return '<li>لا يوجد عنصر في هذه الفئة.</li>';
    }

    return items.map((item) => `<li>${prefix} ${item.label}</li>`).join('');
}

function showTaskHint(taskId) {
    const definition = taskDefinitions[taskId];
    if (!definition) {
        return;
    }

    const hintIndex = hintProgress[definition.hintId] || 0;
    const nextHint = definition.hints[Math.min(hintIndex, definition.hints.length - 1)];
    const panel = document.getElementById(definition.hintId);
    if (panel) {
        panel.className = 'hint-panel show';
        panel.innerHTML = `<strong>تلميح ${Math.min(hintIndex + 1, definition.hints.length)}:</strong> ${nextHint}`;
    }

    hintProgress[definition.hintId] = Math.min(hintIndex + 1, definition.hints.length - 1);
}

function saveQuizResult(quizId, result) {
    const results = JSON.parse(localStorage.getItem('quizResults') || '{}');
    results[quizId] = result;
    localStorage.setItem('quizResults', JSON.stringify(results));
}

function saveTaskResult(taskId, result) {
    const results = JSON.parse(localStorage.getItem('taskResults') || '{}');
    results[taskId] = result;
    localStorage.setItem('taskResults', JSON.stringify(results));
}

function loadResults() {
    const quizResults = JSON.parse(localStorage.getItem('quizResults') || '{}');
    const taskResults = JSON.parse(localStorage.getItem('taskResults') || '{}');

    Object.entries(quizResults).forEach(([quizId, result]) => {
        if (!result || typeof result.score !== 'number') {
            return;
        }

        const element = document.getElementById(`${quizId}-result`);
        if (!element) {
            return;
        }

        const resultClass = result.score === 100 ? 'success' : result.score >= 50 ? 'warning' : 'error';
        element.className = `quiz-result show ${resultClass}`;
        element.innerHTML = `
            <strong>آخر نتيجة: ${result.score}%</strong>
            <p>${getQuizSummary(result.score)}</p>
            <small>آخر محاولة: ${formatDate(result.timestamp)}</small>
        `;
    });

    Object.entries(taskResults).forEach(([taskId, result]) => {
        if (!result || typeof result.score !== 'number') {
            return;
        }

        const element = document.getElementById(`${taskId}-result`);
        if (!element) {
            return;
        }

        const resultClass = result.score === 100 ? 'success' : result.score >= 50 ? 'warning' : 'error';
        element.className = `task-result show ${resultClass}`;
        element.innerHTML = `
            <strong>آخر فحص بنيوي: ${result.score}%</strong>
            <p>${getTaskSummary(result.score)}</p>
            <small>آخر محاولة: ${formatDate(result.timestamp)}</small>
        `;
    });
}

function updateAnalytics() {
    updateSummaryStats();
    updateCharts();
}

function updateSummaryStats() {
    const quizResults = Object.values(JSON.parse(localStorage.getItem('quizResults') || '{}'))
        .filter((result) => typeof result.score === 'number');
    const taskResults = Object.values(JSON.parse(localStorage.getItem('taskResults') || '{}'))
        .filter((result) => typeof result.score === 'number');

    const totalQuizScore = quizResults.reduce((sum, result) => sum + result.score, 0);
    const totalTaskScore = taskResults.reduce((sum, result) => sum + result.score, 0);
    const totalAttempts = quizResults.length + taskResults.length;
    const averageScore = totalAttempts > 0 ? Math.round((totalQuizScore + totalTaskScore) / totalAttempts) : 0;
    const completedTasks = taskResults.filter((result) => result.completed).length;

    document.getElementById('totalScore').textContent = totalQuizScore + totalTaskScore;
    document.getElementById('completedQuizzes').textContent = quizResults.length;
    document.getElementById('completedTasks').textContent = completedTasks;
    document.getElementById('averageScore').textContent = `${averageScore}%`;
}

function updateCharts() {
    drawQuizChart();
    drawTasksChart();
}

function drawQuizChart() {
    const canvas = document.getElementById('quizChart');
    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext('2d');
    const results = JSON.parse(localStorage.getItem('quizResults') || '{}');
    const quizzes = Object.entries(results).filter(([, result]) => typeof result.score === 'number');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!quizzes.length) {
        drawEmptyState(ctx, canvas, 'لا توجد نتائج اختبارات بعد');
        return;
    }

    const barWidth = (canvas.width - 100) / quizzes.length;
    quizzes.forEach(([quizId, result], index) => {
        const score = result.score;
        const barHeight = (score / 100) * (canvas.height - 80);
        const x = 50 + index * (barWidth + 20);
        const y = canvas.height - 30 - barHeight;

        ctx.fillStyle = score >= 80 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';
        ctx.fillRect(x, y, barWidth, barHeight);

        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-primary');
        ctx.font = '12px Cairo';
        ctx.textAlign = 'center';
        ctx.fillText(`${score}%`, x + barWidth / 2, y - 8);
        ctx.fillText(quizId.toUpperCase(), x + barWidth / 2, canvas.height - 10);
    });
}

function drawTasksChart() {
    const canvas = document.getElementById('tasksChart');
    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext('2d');
    const results = JSON.parse(localStorage.getItem('taskResults') || '{}');
    const tasks = Object.entries(results).filter(([, result]) => typeof result.score === 'number');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!tasks.length) {
        drawEmptyState(ctx, canvas, 'لا توجد نتائج مهام بعد');
        return;
    }

    const completed = tasks.filter(([, result]) => result.completed).length;
    const total = tasks.length;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 90;
    const successAngle = (completed / total) * Math.PI * 2;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + successAngle);
    ctx.closePath();
    ctx.fillStyle = '#10b981';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI / 2 + successAngle, -Math.PI / 2 + Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = '#e5e7eb';
    ctx.fill();

    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-primary');
    ctx.font = 'bold 24px Cairo';
    ctx.textAlign = 'center';
    ctx.fillText(`${completed}/${total}`, centerX, centerY);
    ctx.font = '14px Cairo';
    ctx.fillText('مهام متقنة', centerX, centerY + 120);
}

function drawEmptyState(ctx, canvas, text) {
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary');
    ctx.font = '16px Cairo';
    ctx.textAlign = 'center';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);
}

function countMatches(text, pattern) {
    const matches = text.match(pattern);
    return matches ? matches.length : 0;
}

function formatDate(dateString) {
    if (!dateString) {
        return 'غير متاح';
    }

    return new Date(dateString).toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}
