const canvas = document.getElementById('paint-canvas');
const ctx = canvas.getContext('2d');

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

const drawBtn = document.getElementById('draw-button');
const eraseBtn = document.getElementById('erase-button');
const stampBtn = document.getElementById('stamp-button');
const undoBtn = document.getElementById('undo-button');
const cleanBtn = document.getElementById('clean-button');
const brushSize = document.getElementById('brush-size');
const colorPicker = document.getElementById('color-picker');

let mode = 'draw';
let isDrawing = false;
let history = [];

function saveState() {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    history.push(imageData);
}

function drawStamp(x, y) {
    const size = Number(brushSize.value);
    ctx.fillStyle = colorPicker.value;
    ctx.font = `${size}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('*', x, y);
}

canvas.addEventListener('mouseup', () => {
    isDrawing = false;
});

drawBtn.addEventListener('click', () => {
    mode = 'draw';
});

eraseBtn.addEventListener('click', () => {
    mode = 'erase';
});

stampBtn?.addEventListener('click', () => {
    mode = 'stamp';
});

undoBtn.addEventListener('click', () => {
    if (history.length === 0) return;
    const previousState = history.pop();
    ctx.putImageData(previousState, 0, 0);
});

canvas.addEventListener('mousedown', (event) => {
    saveState();

    if (mode === 'stamp') {
        drawStamp(event.offsetX, event.offsetY);
        return;
    }

    isDrawing = true;
    ctx.beginPath();
    ctx.moveTo(event.offsetX, event.offsetY);
});

canvas.addEventListener('mousemove', (event) => {
    if (!isDrawing) return;

    ctx.lineWidth = brushSize.value;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (mode === 'draw') {
        ctx.strokeStyle = colorPicker.value;
    } else if (mode === 'erase') {
        ctx.strokeStyle = '#ffffff';
    }

    ctx.lineTo(event.offsetX, event.offsetY);
    ctx.stroke();
});

cleanBtn.addEventListener('click', () => {
    saveState();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});