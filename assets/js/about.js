/* ============================================
   About page interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initUsageGuide();
});

function initUsageGuide() {
    const modal = document.getElementById('usageGuideModal');
    const openButton = document.getElementById('openGuideBtn');

    if (!modal) {
        return;
    }

    openButton?.addEventListener('click', openUsageGuide);

    modal.addEventListener('click', (event) => {
        const closeTrigger = event.target.closest('[data-guide-close]');
        if (closeTrigger || event.target.classList.contains('modal-overlay')) {
            closeUsageGuide();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            closeUsageGuide();
        }
    });
}

function openUsageGuide() {
    const modal = document.getElementById('usageGuideModal');
    modal?.classList.add('show');
    document.body.style.overflow = 'hidden';
    modal?.querySelector('button[data-guide-close]')?.focus();
}

function closeUsageGuide() {
    const modal = document.getElementById('usageGuideModal');
    modal?.classList.remove('show');
    document.body.style.overflow = '';
    document.getElementById('openGuideBtn')?.focus();
}
