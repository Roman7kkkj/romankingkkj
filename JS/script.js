const container = document.querySelector('.container');
const startScreen = document.getElementById('start-screen');
const audio = document.getElementById('bg-audio');
const volumeSlider = document.getElementById('volume');

// Efeito 3D
container.addEventListener('mousemove', (e) => {
    const { width, height, left, top } = container.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const rotateX = ((y / height) - 0.5) * 20;
    const rotateY = ((x / width) - 0.5) * 20;
    container.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
});
container.addEventListener('mouseleave', () => { container.style.transform = 'rotateX(0deg) rotateY(0deg)'; });

// Start-screen
startScreen.addEventListener('click', () => {
    startScreen.classList.add('fade-out');
    setTimeout(() => { startScreen.style.display = 'none'; }, 1000);
    if(audio) audio.play();
});

// Volume
volumeSlider.addEventListener('input', () => { audio.volume = volumeSlider.value; });
