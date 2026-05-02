/* ============================================
   AI للفهم الذاتي
   ============================================ */

let currentMode = 'explain';
let conversationHistory = [];
let isLoading = false;

const modeData = {
    explain: {
        title: 'فهم مفهوم',
        description: 'اطلب شرحاً لمفهوم واحد ثم أعد صياغته بكلماتك.',
        showCode: false,
        outcome: 'أحدد الفكرة الأساسية وأشرحها بكلماتي.',
        selfCheck: 'بعد الشرح، اكتب: ما معنى هذا المفهوم؟ ومتى سأستخدمه؟'
    },
    generate: {
        title: 'فك مثال',
        description: 'اطلب مثالاً بسيطاً على فكرة محددة، ثم فسر لماذا يعمل بهذا الشكل.',
        showCode: false,
        outcome: 'أفكك المثال إلى مدخلات، معالجة، ومخرجات.',
        selfCheck: 'بعد المثال، اشرح ما الذي يدخل إلى البرنامج وما الذي يخرج منه.'
    },
    debug: {
        title: 'افهم الخطأ',
        description: 'الصق الكود أو الخطأ واطلب تفسير السبب قبل طلب التصحيح.',
        showCode: true,
        outcome: 'أفهم سبب الخطأ المنطقي أو التركيبي قبل إصلاحه.',
        selfCheck: 'اكتب لماذا حدث الخطأ، وما المؤشر الذي كان يجب أن ألاحظه.'
    },
    improve: {
        title: 'فسّر حلّك',
        description: 'الصق الحل واطلب مساعدة في تحسين تفسيرك أو تنظيم منطقك.',
        showCode: true,
        outcome: 'أستطيع تفسير الحل بلغة تعليمية واضحة.',
        selfCheck: 'اكتب كيف تشرح هذا الحل لزميلك خطوة بخطوة.'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initModes();
    initChat();
    initQuickSuggestions();
    initReflectionPanel();
    checkConnectionStatus();
    applyUrlParams();
    switchToMode(currentMode);
});

function initModes() {
    document.querySelectorAll('.mode-btn').forEach((button) => {
        button.addEventListener('click', () => {
            switchToMode(button.dataset.mode);
        });
    });
}

function switchToMode(mode) {
    if (!modeData[mode]) {
        mode = 'explain';
    }

    currentMode = mode;
    const data = modeData[mode];

    document.querySelectorAll('.mode-btn').forEach((button) => {
        button.classList.toggle('active', button.dataset.mode === mode);
    });

    document.getElementById('currentModeTitle').textContent = data.title;
    document.getElementById('currentModeDescription').textContent = data.description;
    document.getElementById('modeOutcome').textContent = data.outcome;
    document.getElementById('selfCheckPrompt').textContent = data.selfCheck;

    const codeSection = document.getElementById('codeEditorSection');
    if (codeSection) {
        codeSection.style.display = data.showCode ? 'block' : 'none';
    }

    updateSuggestions(mode);
}

function initQuickSuggestions() {
    updateSuggestions(currentMode);
}

function updateSuggestions(mode) {
    const container = document.getElementById('quickSuggestions');
    if (!container) {
        return;
    }

    const suggestions = {
        explain: [
            'اشرح لي الفكرة ببساطة',
            'ما الفرق بين for و while؟',
            'اختبرني بسؤال قصير'
        ],
        generate: [
            'أعطني تلميحًا بدل الحل',
            'كيف أبدأ التفكير في هذه المشكلة؟'
        ],
        debug: [
            'ساعدني في اكتشاف الخطأ',
            'لماذا يظهر لي خطأ في هذا السطر؟'
        ],
        improve: [
            'كيف أحسّن هذا الكود؟',
            'هل يوجد طريقة أفضل لكتابة هذا؟'
        ]
    };

    container.innerHTML = '';
    (suggestions[mode] || []).forEach((item) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'suggestion-chip';
        button.textContent = item;
        button.addEventListener('click', () => {
            const input = document.getElementById('messageInput');
            if (input) {
                input.value = item;
                input.focus();
            }
        });
        container.appendChild(button);
    });
}

function initChat() {
    const input = document.getElementById('messageInput');
    const sendButton = document.getElementById('sendBtn');

    input?.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            if (!isLoading) {
                sendMessage();
            }
        }
    });

    input?.addEventListener('input', function onInput() {
        this.style.height = 'auto';
        this.style.height = `${Math.min(this.scrollHeight, 120)}px`;
    });

    sendButton?.addEventListener('click', () => {
        if (!isLoading) {
            sendMessage();
        }
    });

    document.getElementById('clearChat')?.addEventListener('click', clearChat);
    document.getElementById('saveChat')?.addEventListener('click', saveConversation);
    updateSendButton(false);
}

async function sendMessage() {
    if (!AI_ENABLED) {
        showToast('فعّل الواجهة الخلفية الآمنة أولاً عبر config.js حتى يعمل المساعد.');
        return;
    }

    const messageInput = document.getElementById('messageInput');
    const codeInput = document.getElementById('codeInput');
    const message = messageInput?.value.trim() || '';
    const code = codeInput?.value.trim() || '';

    if (!message && !code) {
        return;
    }

    addUserMessage(message, code);

    if (messageInput) {
        messageInput.value = '';
        messageInput.style.height = 'auto';
    }

    if (codeInput) {
        codeInput.value = '';
    }

    isLoading = true;
    updateSendButton(true);

    const aiMessageDiv = createStreamingMessage();

    try {
        let userContent = message;
        if (code) {
            userContent += `\n\nالكود:\n\`\`\`csharp\n${code}\n\`\`\``;
        }

        const assistantText = await generateTextStream(
            userContent,
            {
                conversationHistory: conversationHistory.slice(-6)
            },
            (_, fullText) => {
                updateStreamingMessage(aiMessageDiv, fullText);
            }
        );

        const finalText = ensureReflectionQuestion(assistantText);
        updateStreamingMessage(aiMessageDiv, finalText);
        conversationHistory.push({ role: 'assistant', content: finalText });

        aiMessageDiv.querySelectorAll('pre code').forEach((block) => {
            if (window.hljs) {
                window.hljs.highlightElement(block);
            }
        });

        document.getElementById('reflectionStatus').textContent = 'اكتب الآن ما تعلمته من الرد قبل الانتقال إلى المختبر.';
    } catch (error) {
        aiMessageDiv.innerHTML = `
            <div class="message-avatar">AI</div>
            <div class="message-content error-state">
                <p><strong>⚠️ خطأ في الاتصال</strong></p>
                <p>${escapeHtml(error.message || 'تعذر إكمال الطلب')}</p>
                <button type="button" class="btn btn-secondary retry-btn" onclick="retryLastMessage()" style="margin-top: 10px; font-size: 0.85rem;">إعادة المحاولة</button>
            </div>
        `;
        conversationHistory.pop(); // Remove the failed user message from history
    } finally {
        isLoading = false;
        updateSendButton(false);
        aiMessageDiv?.classList.remove('streaming');
    }
}

function addUserMessage(text, code) {
    const container = document.getElementById('chatMessages');
    if (!container) {
        return;
    }

    const div = document.createElement('div');
    div.className = 'message user-message';

    let content = '';
    if (text) {
        content += `<p>${escapeHtml(text)}</p>`;
    }
    if (code) {
        content += `<pre><code class="language-csharp">${escapeHtml(code)}</code></pre>`;
    }

    div.innerHTML = `
        <div class="message-content">${content}</div>
        <div class="message-avatar">👤</div>
    `;

    container.appendChild(div);
    scrollToBottom(container);
    conversationHistory.push({ role: 'user', content: `${text}${code ? `\n${code}` : ''}` });
}

function retryLastMessage() {
    // Remove the error message from the DOM
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages && chatMessages.lastElementChild && chatMessages.lastElementChild.querySelector('.error-state')) {
        chatMessages.removeChild(chatMessages.lastElementChild);
    }
    
    // Remove user message from the DOM
    if (chatMessages && chatMessages.lastElementChild && chatMessages.lastElementChild.classList.contains('user-message')) {
        const userMsg = chatMessages.lastElementChild;
        const p = userMsg.querySelector('p');
        const code = userMsg.querySelector('code');
        
        const messageInput = document.getElementById('messageInput');
        const codeInput = document.getElementById('codeInput');
        
        if (messageInput && p) messageInput.value = p.textContent;
        if (codeInput && code) codeInput.value = code.textContent;
        
        chatMessages.removeChild(userMsg);
    }
    
    // Attempt sending again
    sendMessage();
}

function createStreamingMessage() {
    const container = document.getElementById('chatMessages');
    if (!container) {
        return null;
    }

    const div = document.createElement('div');
    div.className = 'message bot-message streaming';
    div.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <div class="message-text"></div>
            <div class="typing-cursor">|</div>
        </div>
    `;

    container.appendChild(div);
    scrollToBottom(container);
    return div;
}

function updateStreamingMessage(div, text) {
    if (!div) {
        return;
    }

    const textDiv = div.querySelector('.message-text');
    if (textDiv) {
        textDiv.innerHTML = formatAIResponse(text);
    }

    scrollToBottom(document.getElementById('chatMessages'));
}

function formatAIResponse(text) {
    const codeBlockPattern = /```(\w*)\n([\s\S]*?)```/g;
    const segments = [];
    let lastIndex = 0;
    let match;

    while ((match = codeBlockPattern.exec(text)) !== null) {
        if (match.index > lastIndex) {
            segments.push(formatTextSegment(text.slice(lastIndex, match.index)));
        }

        const language = escapeHtml(match[1] || 'csharp');
        const code = escapeHtml(match[2].trim());
        segments.push(`<pre><code class="language-${language}">${code}</code></pre>`);
        lastIndex = codeBlockPattern.lastIndex;
    }

    if (lastIndex < text.length) {
        segments.push(formatTextSegment(text.slice(lastIndex)));
    }

    return segments.join('');
}

function formatTextSegment(text) {
    let html = escapeHtml(text);
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\n/g, '<br>');
    return html;
}

function updateSendButton(loading) {
    const button = document.getElementById('sendBtn');
    if (!button) {
        return;
    }

    button.disabled = loading || !AI_ENABLED;
    button.setAttribute('aria-disabled', String(loading || !AI_ENABLED));
    button.innerHTML = loading ? '<span class="spinner"></span>' : '<span>→</span>';
}

function scrollToBottom(container) {
    if (container) {
        container.scrollTop = container.scrollHeight;
    }
}

function getSystemPrompt() {
    const prompts = {
        explain: `أنت مساعد تعلم C# يركز على الفهم.
- اشرح الفكرة بلغة واضحة ومختصرة.
- استخدم مثالاً قريباً من الطالب.
- لا تكتف بإعطاء الجواب النهائي.
- اختم دائماً بسؤال: ماذا تعلّمت؟ ثم اطلب من الطالب شرح الفكرة بكلماته.`,
        generate: `أنت مساعد تعلم يقدم مثالاً تعليمياً بسيطاً في C#.
- قدم مثالاً قصيراً ومشروحاً.
- وضح المدخلات والمعالجة والمخرجات.
- بعد المثال، اسأل الطالب ماذا تعلّم ولماذا يعمل الحل.`,
        debug: `أنت مساعد تعلم يفسر الأخطاء في C#.
- فسّر سبب الخطأ قبل عرضه مصححاً.
- اربط الخطأ بالمفهوم الذي يحتاج الطالب إلى فهمه.
- اختم بسؤال: ماذا تعلّمت؟ وكيف ستتجنب الخطأ لاحقاً؟`,
        improve: `أنت مساعد تعلم يساعد الطالب على تفسير حله.
- اقترح تحسينات قصيرة ومفهومة.
- ركز على الوضوح وأسماء المتغيرات وترتيب الخطوات.
- اطلب من الطالب إعادة شرح الحل بكلماته في النهاية.`
    };

    return prompts[currentMode] || prompts.explain;
}

function ensureReflectionQuestion(text) {
    if (text.includes('ماذا تعلّمت؟')) {
        return text;
    }

    return `${text}\n\nماذا تعلّمت؟\nاشرح الفكرة بكلماتك ثم اذكر أين ستستخدمها.`;
}

function checkConnectionStatus() {
    const indicator = document.getElementById('statusIndicator');
    const text = document.getElementById('statusText');
    const warning = document.getElementById('securityWarning');

    if (AI_ENABLED) {
        indicator?.classList.add('connected');
        if (text) {
            text.textContent = `متصل عبر واجهة خلفية آمنة (${AI_PROVIDER})`;
        }
        if (warning) {
            warning.style.display = 'none';
        }
    } else {
        indicator?.classList.remove('connected');
        if (text) {
            text.textContent = 'غير مفعّل';
        }
        if (warning) {
            warning.style.display = 'block';
        }
    }

    updateSendButton(false);
}

function initReflectionPanel() {
    const learned = document.getElementById('learningReflection');
    const explanation = document.getElementById('selfExplanation');
    const saveButton = document.getElementById('saveLearningReflection');
    const status = document.getElementById('reflectionStatus');

    const saved = JSON.parse(localStorage.getItem('aiReflection') || '{}');
    if (learned && typeof saved.learned === 'string') {
        learned.value = saved.learned;
    }
    if (explanation && typeof saved.explanation === 'string') {
        explanation.value = saved.explanation;
    }

    saveButton?.addEventListener('click', () => {
        const learnedText = learned?.value.trim() || '';
        const explanationText = explanation?.value.trim() || '';

        if (learnedText.length < 15 || explanationText.length < 25) {
            if (status) {
                status.className = 'reflection-status error';
                status.textContent = 'اكتب تفسيراً أوضح. المطلوب فكرتان كاملتان على الأقل.';
            }
            return;
        }

        localStorage.setItem('aiReflection', JSON.stringify({
            learned: learnedText,
            explanation: explanationText,
            mode: currentMode,
            timestamp: new Date().toISOString()
        }));

        window.appUtils?.saveProgress('unit_ai', true);

        if (status) {
            status.className = 'reflection-status success';
            status.textContent = 'تم حفظ الفهم الذاتي. يمكنك الآن الانتقال إلى المختبر بثقة أكبر.';
        }
    });
}

function applyUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    const prompt = params.get('prompt');
    const code = params.get('code');

    if (modeData[mode]) {
        currentMode = mode;
    }

    if (prompt) {
        const input = document.getElementById('messageInput');
        if (input) {
            input.value = prompt;
        }
    }

    if (code) {
        const codeInput = document.getElementById('codeInput');
        if (codeInput) {
            codeInput.value = code;
        }
    }
}

function clearChat() {
    const container = document.getElementById('chatMessages');
    if (container) {
        container.innerHTML = `
            <div class="message bot-message">
                <div class="message-avatar">🤖</div>
                <div class="message-content">
                    <p>ابدأ من جديد. اكتب ما الذي تريد فهمه، وسأطلب منك بعد ذلك تفسيراً ذاتياً.</p>
                </div>
            </div>
        `;
    }

    conversationHistory = [];
    showToast('تم مسح المحادثة.');
}

function saveConversation() {
    const data = {
        mode: currentMode,
        history: conversationHistory,
        reflection: JSON.parse(localStorage.getItem('aiReflection') || '{}'),
        timestamp: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `ai-learning-chat-${Date.now()}.json`;
    anchor.click();
    URL.revokeObjectURL(url);

    showToast('تم حفظ المحادثة.');
}

function showToast(message) {
    const existing = document.querySelector('.ai-toast');
    if (existing) {
        existing.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'ai-toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 2200);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
