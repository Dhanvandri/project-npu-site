document.addEventListener('DOMContentLoaded', () => {
    if (typeof tsParticles !== 'undefined') {
        tsParticles.load('tsparticles', {
            fpsLimit: 60,
            background: { color: 'transparent' },
            particles: {
                number: { value: 60, density: { enable: true, area: 1200 } },
                color: { value: ['#00D4FF', '#0068B5', '#8B5CF6'] },
                shape: { type: 'circle' },
                opacity: { value: 0.4, random: true },
                size: { value: { min: 1, max: 3 }, random: true },
                links: { enable: true, distance: 150, color: '#00D4FF', opacity: 0.15, width: 1 },
                move: { enable: true, speed: 0.5, random: true, outModes: 'out' }
            },
            interactivity: {
                detectsOn: 'canvas',
                events: {
                    onHover: { enable: true, mode: 'grab' },
                    resize: true
                },
                modes: { grab: { distance: 160, links: { opacity: 0.3 } } }
            },
            detectRetina: true
        });
    }

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = el.dataset.target;
                const suffix = el.dataset.suffix || '';
                const numEl = el.querySelector('.stat-number');

                if (target === 'infinity') {
                    numEl.textContent = '∞';
                } else {
                    const targetNum = parseInt(target);
                    let start;
                    const duration = 1800;
                    const animate = (timestamp) => {
                        if (!start) start = timestamp;
                        const progress = Math.min((timestamp - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const value = Math.floor(targetNum * eased);
                        numEl.textContent = value + suffix;
                        if (progress < 1) requestAnimationFrame(animate);
                    };
                    requestAnimationFrame(animate);
                }
                statObserver.unobserve(el);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.stat-item').forEach(el => statObserver.observe(el));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});