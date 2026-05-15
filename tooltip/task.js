document.addEventListener('DOMContentLoaded', () => {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    document.body.appendChild(tooltip);

    document.addEventListener('click', (event) => {
        const target = event.target;

        if (!target.classList.contains('has-tooltip')) {
            tooltip.classList.remove('tooltip_active');
            return;
        }

        event.preventDefault();

        const newText = target.getAttribute('title');
        const currentText = tooltip.textContent;
        const isActive = tooltip.classList.contains('tooltip_active');

        if (newText === currentText && isActive) {
            tooltip.classList.remove('tooltip_active');
            return;
        }

        if (newText === currentText && !isActive) {
            tooltip.classList.add('tooltip_active');
            return;
        }

        tooltip.textContent = newText;
        tooltip.classList.add('tooltip_active');

        const targetRect = target.getBoundingClientRect();

        const topPosition = targetRect.bottom + 4;
        const leftPosition = targetRect.left + (targetRect.width / 2);

        tooltip.style.top = `${topPosition}px`;
        tooltip.style.left = `${leftPosition}px`;
        tooltip.style.transform = 'translateX(-50%)';
    });

    window.addEventListener('scroll', () => {
        tooltip.classList.remove('tooltip_active');
    });
});
