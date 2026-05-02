/* ============================================
   Example runtime configuration
   ============================================

   This file contains public settings only.
   Do not place API keys or secrets in the browser.
   Point the site to a secure backend endpoint instead.
*/

window.CSHARP_EDU_CONFIG = {
    ai: {
        provider: 'openai',
        endpoint: 'https://your-backend.example.com/api/ai/chat',
        model: 'gpt-4o-mini',
        temperature: 0.7,
        timeoutMs: 30000
    }
};
