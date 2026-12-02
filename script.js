// ============================
// Email Obfuscation (click-to-reveal)
// ============================
var heroBtn = document.getElementById('email-hero');
var revealBtn = document.getElementById('email-reveal');
var _e = [115,97,117,108,110,105,101,114,106,101,97,110,98,97,112,116,105,115,116,101,64,103,109,97,105,108,46,99,111,109];
function _d() { return _e.map(function(c) { return String.fromCharCode(c); }).join(''); }

if (heroBtn) {
    heroBtn.addEventListener('click', function () {
        window.location.href = 'mailto:' + _d();
    });
}

if (revealBtn) {
    var _revealed = false;
    revealBtn.addEventListener('click', function () {
        var addr = _d();
        if (!_revealed) {
            revealBtn.textContent = addr;
            _revealed = true;
        }
        navigator.clipboard.writeText(addr).then(function () {
            var tip = document.createElement('span');
            tip.className = 'copy-tooltip';
            tip.textContent = 'Email copied!';
            revealBtn.style.position = 'relative';
            revealBtn.appendChild(tip);
            setTimeout(function () { tip.remove(); }, 1500);
        });
    });
}

// ============================
// Dark Mode Toggle
// ============================
const toggle = document.getElementById('theme-toggle');
const html = document.documentElement;

function updateThemeToggleLabel() {
    const current = html.getAttribute('data-theme');
    toggle.setAttribute('aria-label', current === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

// Check saved preference, otherwise follow the system preference
const saved = localStorage.getItem('theme');
if (saved) {
    html.setAttribute('data-theme', saved);
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-theme', 'dark');
} else {
    html.setAttribute('data-theme', 'light');
}

updateThemeToggleLabel();

toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeToggleLabel();
    readColors();
    drawCanvas(); // redraw with new colors
});

// ============================
// Header canvas: rod-shaped cells drawn as hairline outlines,
// drifting slowly along their long axis. Static if the visitor
// asks for reduced motion.
// ============================
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let bacteria = [];
let lineColor = '';

function readColors() {
    lineColor = getComputedStyle(document.documentElement).getPropertyValue('--color-canvas-line').trim();
}

function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function generateBacteria() {
    const rect = canvas.getBoundingClientRect();
    // About one cell per 9000 px^2 of header
    const count = Math.round((rect.width * rect.height) / 9000);
    bacteria = [];
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.04 + Math.random() * 0.06;
        bacteria.push({
            x: Math.random() * rect.width,
            y: Math.random() * rect.height,
            angle: angle,
            length: 16 + Math.random() * 18,
            width: 5 + Math.random() * 1.5,
            speed: speed,
            turn: (Math.random() - 0.5) * 0.0015,
            septum: Math.random() < 0.15,
        });
    }
}

function drawRod(b) {
    const r = b.width / 2;
    const half = b.length / 2;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.angle);
    ctx.beginPath();
    ctx.moveTo(-half + r, -r);
    ctx.lineTo(half - r, -r);
    ctx.arc(half - r, 0, r, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(-half + r, r);
    ctx.arc(-half + r, 0, r, Math.PI / 2, (3 * Math.PI) / 2);
    ctx.closePath();
    if (b.septum) {
        ctx.moveTo(0, -r);
        ctx.lineTo(0, r);
    }
    ctx.stroke();
    ctx.restore();
}

function drawCanvas() {
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 0.9;
    bacteria.forEach(drawRod);
}

function step() {
    const rect = canvas.getBoundingClientRect();
    const m = 30;
    bacteria.forEach((b) => {
        b.angle += b.turn;
        b.x += Math.cos(b.angle) * b.speed;
        b.y += Math.sin(b.angle) * b.speed;
        if (b.x < -m) b.x = rect.width + m;
        if (b.x > rect.width + m) b.x = -m;
        if (b.y < -m) b.y = rect.height + m;
        if (b.y > rect.height + m) b.y = -m;
    });
    drawCanvas();
    requestAnimationFrame(step);
}

readColors();
resizeCanvas();
generateBacteria();
if (reduceMotion) {
    drawCanvas();
} else {
    step();
}

window.addEventListener('resize', () => {
    resizeCanvas();
    generateBacteria();
    drawCanvas();
});
