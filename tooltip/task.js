document.addEventListener('click', (event) => {
    const target = event.target;

    if (!target.classList.contains('has-tooltip')) return;

    event.preventDefault();

    let tooltip = target.querySelector('.tooltip');

    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = target.getAttribute('title');
        
        target.appendChild(tooltip);
    }

    tooltip.classList.toggle('tooltip_active');

    if (tooltip.classList.contains('tooltip_active')) {
        const targetRect = target.getBoundingClientRect();
        
        tooltip.style.top = `${target.offsetHeight}px`;
        tooltip.style.left = '50%';
        tooltip.style.transform = 'translateX(-50%)';
    }
});
