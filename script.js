document.addEventListener('DOMContentLoaded', () => {
    const clockElement = document.getElementById('clock');
    const startButton = document.getElementById('start-button');
    const startMenu = document.getElementById('start-menu');

    function updateClock() {
        const now = new Date();
        const options = { hour: '2-digit', minute: '2-digit' };
        clockElement.textContent = now.toLocaleTimeString([], options);
    }

    startButton.addEventListener('click', (event) => {
        event.stopPropagation();
        startMenu.classList.toggle('hidden');
    });

    document.addEventListener('click', (event) => {
        if (!startMenu.contains(event.target) && !startButton.contains(event.target)) {
            startMenu.classList.add('hidden');
        }
    });

    setInterval(updateClock, 1000);
    updateClock();
});
