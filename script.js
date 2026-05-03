document.addEventListener('DOMContentLoaded', () => {
    // Nav scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 14, 29, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.background = 'rgba(5, 14, 29, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Animate progress bars
    const progressFills = document.querySelectorAll('.progress-fill');
    
    const observerOptions = {
        threshold: 0.5
    };

    const dashboardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate progress bars to their target widths
                progressFills.forEach(fill => {
                    const targetWidth = fill.getAttribute('data-target');
                    fill.style.width = targetWidth;
                });
                dashboardObserver.disconnect(); // Only animate once
            }
        });
    }, observerOptions);

    const dashboardSection = document.querySelector('.dashboard-preview');
    if (dashboardSection) {
        dashboardObserver.observe(dashboardSection);
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
