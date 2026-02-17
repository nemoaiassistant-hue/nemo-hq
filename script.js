// Nemo HQ Dashboard - Dynamic Updates

function updateTimestamp() {
    const now = new Date();
    const options = { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Europe/London'
    };
    document.getElementById('lastUpdated').textContent = now.toLocaleString('en-GB', options);
}

// Update timestamp every 30 seconds
updateTimestamp();
setInterval(updateTimestamp, 30000);

// Auto-refresh page every 5 minutes to get fresh data
setInterval(() => {
    location.reload();
}, 300000);

// Add smooth animations on load
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});
