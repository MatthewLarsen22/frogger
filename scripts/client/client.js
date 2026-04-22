import { Renderer } from './renderer.js';

const socket = io();
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let worldState = [];
const renderer = new Renderer(ctx);

// Helper to emit moves to the server
const sendMove = (move) => {
    socket.emit('move', { move, sequence: Date.now() });
};

// 1. Keyboard Controls
window.addEventListener('keydown', (e) => {
    const moves = {
        'ArrowUp': 'UP', 'w': 'UP',
        'ArrowDown': 'DOWN', 's': 'DOWN',
        'ArrowLeft': 'LEFT', 'a': 'LEFT',
        'ArrowRight': 'RIGHT', 'd': 'RIGHT'
    };

    if (moves[e.key]) {
        sendMove(moves[e.key]);
    }
});

// 2. Mobile Touch / Swipe Controls
let touchStartX = 0;
let touchStartY = 0;
const SWIPE_THRESHOLD = 30; // Minimum pixels to travel to count as a swipe

window.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

window.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const touchEndY = e.changedTouches[0].screenY;

    const dx = touchEndX - touchStartX;
    const dy = touchEndY - touchStartY;

    let move = null;

    // Determine if the swipe was horizontal or vertical
    if (Math.abs(dx) > Math.abs(dy)) {
        // Horizontal Swipe
        if (Math.abs(dx) > SWIPE_THRESHOLD) {
            move = dx > 0 ? 'RIGHT' : 'LEFT';
        }
    } else {
        // Vertical Swipe
        if (Math.abs(dy) > SWIPE_THRESHOLD) {
            move = dy > 0 ? 'DOWN' : 'UP';
        }
    }

    if (move) {
        sendMove(move);
    }
}, { passive: true });

// Prevent scrolling when swiping on the canvas (Mobile UX)
canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
canvas.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

// 1. Listen for Server Snapshots
socket.on('u', (data) => {
    // data.e is the array of entities from NetworkSystem.js
    worldState = data.e;
});

//// 2. Capture Input
//window.addEventListener('keydown', (e) => {
//    let move = null;
//    if (e.key === 'ArrowUp')    move = 'UP';
//    if (e.key === 'ArrowDown')  move = 'DOWN';
//    if (e.key === 'ArrowLeft')  move = 'LEFT';
//    if (e.key === 'ArrowRight') move = 'RIGHT';
//
//    if (move) {
//        // Send move and a placeholder sequence number
//        socket.emit('move', { move, sequence: Date.now() });
//    }
//});

// 3. Client Draw Loop
function loop() {
    renderer.draw(worldState);
    requestAnimationFrame(loop);
}

loop();