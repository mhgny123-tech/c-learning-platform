/* ============================================
   Public runtime configuration
   ============================================ */

const DEFAULT_APP_CONFIG = {
    ai: {
        provider: 'claude-backend',
        endpoint: 'http://localhost:3001/api/ai',
        model: 'claude-3-5-sonnet-20241022',
        temperature: 0.7,
        timeoutMs: 30000
    }
};

const runtimeConfig = window.CSHARP_EDU_CONFIG || {};
const runtimeAiConfig = runtimeConfig.ai || {};

const APP_CONFIG = {
    ...DEFAULT_APP_CONFIG,
    ...runtimeConfig,
    ai: {
        ...DEFAULT_APP_CONFIG.ai,
        ...runtimeAiConfig
    }
};

const AI_PROVIDER = APP_CONFIG.ai.provider;
const AI_API_URL = (APP_CONFIG.ai.endpoint || '').trim();
const AI_MODEL = APP_CONFIG.ai.model;
const AI_TEMPERATURE = APP_CONFIG.ai.temperature;
const AI_TIMEOUT_MS = Number(APP_CONFIG.ai.timeoutMs) || DEFAULT_APP_CONFIG.ai.timeoutMs;
const AI_ENABLED = AI_API_URL.length > 0;

window.APP_CONFIG = APP_CONFIG;
