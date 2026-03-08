function celebrate() {
    if (typeof confetti === 'undefined') {
        alert("Đang tải hiệu ứng, bạn đợi 1 chút rồi bấm lại nhé!");
        return;
    }

    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 40 * (timeLeft / duration);

        // Bắn pháo hoa màu Hồng & Đỏ từ 2 góc dưới màn hình lên
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#ff0000', '#ff69b4', '#ff1493', '#fb6f92']
        }));
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#ff0000', '#ff69b4', '#ff1493', '#fb6f92']
        }));
    }, 250);
}