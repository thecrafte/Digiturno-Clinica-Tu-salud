const demo = document.getElementById('demo');
const sinVideo = () => document.getElementById('sin-video').classList.remove('d-none');
if (demo.error) sinVideo();
demo.addEventListener('error', sinVideo);
demo.play().catch(() => { demo.muted = true; demo.play().catch(() => {}); });
