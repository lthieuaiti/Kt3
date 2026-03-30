function changeSpeed(mode) {
    const carousel = document.getElementById('carousel');
    let speedValue;

    switch(mode) {
        case 'fast':
            speedValue = '5s';
            break;
        case 'slow':
            speedValue = '25s';
            break;
        default:
            speedValue = '15s'; // Bình thường
    }

    // Cập nhật biến CSS --speed
    document.documentElement.style.setProperty('--speed', speedValue);
    
    // Thông báo nhẹ để người dùng biết (Tùy chọn)
    console.log("Tốc độ hiện tại: " + speedValue);
}