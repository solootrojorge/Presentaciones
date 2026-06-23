document.addEventListener('DOMContentLoaded', () => {
    /* ===== PCB Node Dots ===== */
    const container = document.querySelector('.pcb-nodes');
    if (container) {
        const count = 28;
        for (let i = 0; i < count; i++) {
            const node = document.createElement('div');
            const isActive = i % 4 === 0;
            node.className = isActive ? 'pcb-node active' : 'pcb-node';
            node.style.width = '4px';
            node.style.height = '4px';
            node.style.left = Math.random() * 100 + '%';
            node.style.top = Math.random() * 100 + '%';
            if (!isActive) {
                node.style.opacity = 0.03 + Math.random() * 0.08;
            }
            container.appendChild(node);
        }
    }

    /* ═══════════════════════════════════════════════
       MULTI-PROJECT SIDEBAR NAVIGATION
       ═══════════════════════════════════════════════ */
    const projectBtns = document.querySelectorAll('.project-btn');
    const projectViews = document.querySelectorAll('.project-view');

    projectBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const target = this.dataset.project;
            projectBtns.forEach(b => b.classList.remove('active'));
            projectViews.forEach(v => v.classList.remove('active'));
            this.classList.add('active');
            const view = document.getElementById(target);
            if (view) {
                view.classList.add('active');
                /* Reset body overflow in case ISOBAND deck tabs left it hidden */
                document.body.style.overflow = '';
            }
        });
    });
});
