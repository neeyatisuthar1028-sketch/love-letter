setInterval(() => {
    let heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.style.position = "absolute";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = "24px";
    heart.style.animation = "floatUp 4s linear";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
}, 500);

const style = document.createElement('style');
style.innerHTML = `
@keyframes floatUp {
    from {transform: translateY(0); opacity: 1;}
    to {transform: translateY(-100vh); opacity: 0;}
}`;
document.head.appendChild(style);
const music = document.getElementById('bg-music');

// Restore last time when page loads
window.addEventListener('load', () => {
    const savedTime = localStorage.getItem('musicTime');
    if (savedTime) {
        music.currentTime = savedTime;
    }

    music.volume = 0.4;
    music.play().catch(() => {});
});

// Save current time continuously
setInterval(() => {
    localStorage.setItem('musicTime', music.currentTime);
}, 1000);