const player = document.getElementById('player');
let posX = 190, posY = 20;

document.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft' && posX > 0) posX -= 20;
    if(e.key === 'ArrowRight' && posX < 380) posX += 20;
    player.style.left = posX + 'px';
});