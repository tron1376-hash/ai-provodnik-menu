// Аккордеон FAQ
document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Закрываем все открытые вопросы
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Открываем текущий (если он был закрыт)
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
    
    // Открываем первый вопрос по умолчанию
    if (faqQuestions.length > 0) {
        faqQuestions[0].click();
    }
});
