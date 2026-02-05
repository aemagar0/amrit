// Simple scroll-in animation
document.addEventListener('DOMContentLoaded', () => {
    const fadeInElements = document.querySelectorAll('.fade-in');
    
    // Trigger animation on load
    setTimeout(() => {
        fadeInElements.forEach(el => el.classList.add('visible'));
    }, 100);

    // Click tracker for CTA
    const ctaButton = document.getElementById('cta-button');
    ctaButton.addEventListener('click', (e) => {
        e.preventDefault();
        alert('登録フォームへ移動します（PASONA法のActionフェーズ）');
    });
});