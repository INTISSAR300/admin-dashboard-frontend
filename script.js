document.addEventListener('DOMContentLoaded', () => {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const body = document.body;
    const mainContent = document.querySelector('.main-content');

    // Sidebar Toggle & Persistence
    if (localStorage.getItem('sidebar-collapsed') === 'true') body.classList.add('collapsed');
    
    sidebarToggle.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            body.classList.toggle('mobile-open');
        } else {
            body.classList.toggle('collapsed');
            localStorage.setItem('sidebar-collapsed', body.classList.contains('collapsed'));
        }
    });

    // Common Chart Config
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            y: { beginAtZero: true, grid: { color: '#e2e8f0', borderDash: [5, 5] }, ticks: { color: '#64748b' } },
            x: { grid: { display: false }, ticks: { color: '#64748b' } }
        }
    };

    // Revenue Chart
    const revenueChart = new Chart(document.getElementById('revenueChart'), {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                data: [4000, 3000, 5100, 4500, 6200, 5600],
                borderColor: '#6366f1',
                backgroundColor: 'transparent',
                pointBackgroundColor: '#fff',
                pointBorderColor: '#6366f1',
                pointBorderWidth: 2,
                tension: 0.4,
                borderWidth: 3
            }]
        },
        options: commonOptions
    });

    // Orders Chart
    const ordersChart = new Chart(document.getElementById('ordersChart'), {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                data: [240, 200, 320, 280, 400, 350],
                backgroundColor: '#8b5cf6',
                borderRadius: 6
            }]
        },
        options: commonOptions
    });

    // Handle resize when sidebar collapses
    mainContent.addEventListener('transitionend', (e) => {
        if (e.propertyName === 'width' || e.propertyName === 'margin-left') {
            revenueChart.resize();
            ordersChart.resize();
        }
    });
});