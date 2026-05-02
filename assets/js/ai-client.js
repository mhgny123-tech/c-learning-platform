/* ============================================
   Backend AI client
   ============================================ */

async function requestBackendCompletion(message, options = {}) {
    if (!AI_ENABLED) {
        throw new Error('لم يتم إعداد المساعد بعد. تأكد من أن الخادم يعمل.');
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), AI_TIMEOUT_MS);

    try {
        const response = await fetch(AI_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                mode: window.currentMode || 'explain',
                history: options.conversationHistory || []
            }),
            signal: controller.signal
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            const errorMsg = data?.error || `خطأ الخادم ${response.status}`;
            throw new Error(errorMsg);
        }

        const content = data.reply?.trim();
        if (!content) {
            throw new Error('لم يتم استلام رد صالح من الواجهة الخلفية.');
        }

        return content;
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error('انتهت مهلة الاتصال مع الواجهة الخلفية.');
        }

        throw error;
    } finally {
        window.clearTimeout(timeoutId);
    }
}

async function generateText(prompt, options = {}) {
    return requestBackendCompletion(prompt, options);
}

async function generateTextStream(prompt, options = {}, onChunk) {
    // The current backend doesn't support streaming yet, 
    // so we just await the full response and call onChunk once.
    const text = await generateText(prompt, options);

    if (typeof onChunk === 'function') {
        onChunk(text, text);
    }

    return text;
}
