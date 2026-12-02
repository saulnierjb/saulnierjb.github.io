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
});

// ============================
// Header movie: still image only if the visitor asks for reduced motion
// ============================
const heroVideo = document.getElementById('hero-video');
if (heroVideo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
}
