/* =========================================
   1. فلترة محطات الخط الزمني (Timeline Filter)
   ========================================= */
function filterTimeline(category, clickedBtn) {
    // تحديث شكل الأزرار
    const pills = document.querySelectorAll('.hend-portfolio .filter-pill');
    pills.forEach(pill => pill.classList.remove('active'));
    clickedBtn.classList.add('active');

    // إظهار وإخفاء المحطات حسب التصنيف
    const items = document.querySelectorAll('.hend-portfolio .timeline-item');
    items.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (category === 'all' || itemCategory === category) {
            item.classList.remove('hidden');
            item.style.opacity = '0';
            item.style.transform = 'translateY(15px)';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 50);
        } else {
            item.classList.add('hidden');
        }
    });
}

/* =========================================
   2. التبديل بين المظهر النهاري والليلي
   ========================================= */
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('themeBtn');
    
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        btn.textContent = '☀️ مظهر نهاري';
    } else {
        btn.textContent = '🌙 مظهر ليلي';
    }
}

/* =========================================
   3. تأثير ظهور الكروت بنعومة عند التمرير (Scroll Reveal)
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    const cards = document.querySelectorAll('.hend-portfolio .timeline-item');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});
