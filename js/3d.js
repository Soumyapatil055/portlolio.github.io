// =========================================
// ARCHIPELAGO OS — INTERACTIVE 3D STUDIO ISLAND STAGE
// + SILKY AMBIENT COSMOS CANVAS LOOP
// Works identically on file://, Live Server, and GitHub Pages!
// =========================================

const stage = document.getElementById('archipelago-stage');
const plane = document.getElementById('archipelago-plane');
const islandNodes = document.querySelectorAll('.island-node[data-island]');
const miniNodes = document.querySelectorAll('.mm-node[data-island]');
const dossierCards = document.querySelectorAll('.dossier-card[data-panel]');
const dossierPanel = document.getElementById('dossier-panel');

let targetTiltX = 0;
let targetTiltY = 0;
let currentTiltX = 0;
let currentTiltY = 0;
let archipelagoAngle = 0;

function selectIsland(index, shouldZoom = true) {
    if (index < 0 || index > 3) return;

    islandNodes.forEach(node => {
        const isCurrent = Number(node.dataset.island) === index;
        node.classList.toggle('active', shouldZoom && isCurrent);
        node.setAttribute('aria-pressed', String(shouldZoom && isCurrent));
    });

    miniNodes.forEach(node => {
        node.classList.toggle('active', Number(node.dataset.island) === index);
    });

    dossierCards.forEach(card => {
        card.classList.toggle('active', Number(card.dataset.panel) === index);
    });

    if (dossierPanel) dossierPanel.scrollTop = 0;
}

function focusAndMaybeScroll(index) {
    selectIsland(index, true);
    if (dossierPanel && window.innerWidth <= 1024) {
        dossierPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function resetOverview() {
    targetTiltX = 0;
    targetTiltY = 0;
    currentTiltX = 0;
    currentTiltY = 0;
    if (plane) plane.style.transform = 'rotateX(0deg) rotateY(0deg)';
    selectIsland(0, false);
}

islandNodes.forEach(node => {
    node.addEventListener('click', () => focusAndMaybeScroll(Number(node.dataset.island)));
});

miniNodes.forEach(node => {
    node.addEventListener('click', () => focusAndMaybeScroll(Number(node.dataset.island)));
    node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            focusAndMaybeScroll(Number(node.dataset.island));
        }
    });
});

document.querySelectorAll('[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => focusAndMaybeScroll(Number(btn.dataset.jump)));
});

document.querySelectorAll('[data-overview]').forEach(el => {
    el.addEventListener('click', (e) => {
        e.preventDefault();
        resetOverview();
    });
});

if (stage && plane) {
    stage.addEventListener('pointermove', (event) => {
        if (window.innerWidth <= 1024) return;
        const rect = stage.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        targetTiltY = nx * 5;
        targetTiltX = -ny * 4;
    });

    stage.addEventListener('pointerleave', () => {
        targetTiltX = 0;
        targetTiltY = 0;
    });
}

// Subtle transparent looping background: 0/1, special code chars & delicate mini programming badges
const cosmosCanvas = document.getElementById('cosmos-canvas');
const ctx = cosmosCanvas ? cosmosCanvas.getContext('2d') : null;

let width = window.innerWidth;
let height = window.innerHeight;
const floatItems = [];
const ITEM_COUNT = 28;
// Pure light, transparent tones (zero dark/heavy colors or glowing blobs)
const LIGHT_COLORS = ['#f0f9ff', '#e0f2fe', '#bae6fd', '#cbd5e1', '#99f6e4'];
const CHAR_TOKENS = ['0', '1', '0', '1', '{ }', '</>', '=>', '( )', '[ ]', ';', '&&', '++', '//', '#'];
const MINI_LOGOS = ['HTML', 'CSS', 'JS', 'JAVA', 'PY', 'SQL', 'PHP'];

function resizeCosmos() {
    if (!cosmosCanvas) return;
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cosmosCanvas.width = width * dpr;
    cosmosCanvas.height = height * dpr;
    cosmosCanvas.style.width = `${width}px`;
    cosmosCanvas.style.height = `${height}px`;
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function initFloatItems() {
    floatItems.length = 0;
    for (let i = 0; i < ITEM_COUNT; i++) {
        const isLogo = i < MINI_LOGOS.length;
        floatItems.push({
            kind: isLogo ? 'logo' : 'char',
            text: isLogo ? MINI_LOGOS[i] : CHAR_TOKENS[i % CHAR_TOKENS.length],
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.14,
            vy: isLogo ? (-0.12 - Math.random() * 0.1) : (-0.16 - Math.random() * 0.18),
            size: isLogo ? 9.5 : (11 + Math.floor(Math.random() * 5)),
            phase: Math.random() * Math.PI * 2,
            speed: 0.35 + Math.random() * 0.35,
            baseAlpha: isLogo ? 0.13 : 0.09,
            color: LIGHT_COLORS[i % LIGHT_COLORS.length]
        });
    }
}

resizeCosmos();
initFloatItems();

window.addEventListener('resize', () => {
    resizeCosmos();
    initFloatItems();
    if (plane && window.innerWidth <= 1024) {
        targetTiltX = 0;
        targetTiltY = 0;
        currentTiltX = 0;
        currentTiltY = 0;
        plane.style.transform = '';
    }
});

// Live 3D Circular Orbit Animation for Island 02 (Skills) & Island 04 (Connect Apps)
function createOrbitLoop(stageId, islandSelector, rxFactor, ryFactor, tiltFactor, speed) {
    const stageEl = document.getElementById(stageId);
    const items = stageEl ? Array.from(stageEl.querySelectorAll('.orbit-skill')) : [];
    const btn = document.querySelector(islandSelector);
    let paused = false;
    let angle = 0;

    if (btn) {
        btn.addEventListener('pointerenter', () => { paused = true; });
        btn.addEventListener('pointerleave', () => { paused = false; });
    }

    return function update() {
        if (!stageEl || items.length === 0) return;
        const w = stageEl.offsetWidth || 1;
        const h = stageEl.offsetHeight || 1;
        const rx = w * rxFactor;
        const ry = h * ryFactor;
        const count = items.length;

        if (!paused) {
            angle += speed;
        }

        for (let i = 0; i < count; i++) {
            const theta = angle + (i / count) * Math.PI * 2;
            const x = Math.cos(theta) * rx;
            const sinT = Math.sin(theta);
            const y = sinT * ry + Math.cos(theta) * (-h * tiltFactor);
            const depth = (sinT + 1) * 0.5;
            const scale = 0.72 + depth * 0.34;
            const opacity = 0.58 + depth * 0.42;
            const el = items[i];
            el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;
            el.style.opacity = opacity.toFixed(2);
            el.style.zIndex = sinT >= 0 ? '6' : '1';
        }
    };
}

const updateSkillOrbit = createOrbitLoop('skill-orbit-stage', '.island-1', 0.38, 0.15, 0.045, 0.0085);
const updateConnectOrbit = createOrbitLoop('connect-orbit-stage', '.island-3', 0.36, 0.14, 0.038, -0.0095);

// Real Live 3D Rotating Metallic Gyroscope Rings Around Island 02's Globe Core
const gyroCanvas = document.getElementById('tech-gyro-canvas');
const gyroCtx = gyroCanvas ? gyroCanvas.getContext('2d') : null;
let gyroPhase = 0;

function drawGyroRings() {
    if (!gyroCanvas || !gyroCtx) return;
    const w = Math.max(1, gyroCanvas.offsetWidth);
    const h = Math.max(1, gyroCanvas.offsetHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (gyroCanvas.width !== w * dpr || gyroCanvas.height !== h * dpr) {
        gyroCanvas.width = w * dpr;
        gyroCanvas.height = h * dpr;
    }
    gyroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    gyroCtx.clearRect(0, 0, w, h);

    gyroPhase += 0.016;
    const cx = w * 0.5;
    const cy = h * 0.355;

    // Aligned directly to the 3 EXISTING painted rings in island-02-skills.jpg (no extra duplicate circles!)
    const rings = [
        { rx: w * 0.222, ry: w * 0.082, tilt: 0, spin: gyroPhase * 0.85, color: '#7dd3fc', glow: '#38bdf8', width: 2.2 },
        { rx: w * 0.215, ry: w * 0.088, tilt: 0.52, spin: -gyroPhase * 1.15, color: '#bae6fd', glow: '#38bdf8', width: 2.1 },
        { rx: w * 0.215, ry: w * 0.088, tilt: -0.52, spin: gyroPhase * 0.98, color: '#fcd34d', glow: '#f59e0b', width: 2.1 }
    ];

    rings.forEach(ring => {
        gyroCtx.save();
        gyroCtx.translate(cx, cy);
        gyroCtx.rotate(ring.tilt);

        // Luminous traveling light arc gliding directly along the existing painted ring
        gyroCtx.beginPath();
        gyroCtx.ellipse(0, 0, ring.rx, ring.ry, 0, ring.spin, ring.spin + 0.95);
        gyroCtx.strokeStyle = ring.color;
        gyroCtx.globalAlpha = 0.95;
        gyroCtx.lineWidth = ring.width;
        gyroCtx.lineCap = 'round';
        gyroCtx.shadowColor = ring.glow;
        gyroCtx.shadowBlur = 11;
        gyroCtx.stroke();

        // Trailing faint second pulse opposite side of the ring
        gyroCtx.beginPath();
        gyroCtx.ellipse(0, 0, ring.rx, ring.ry, 0, ring.spin + Math.PI, ring.spin + Math.PI + 0.55);
        gyroCtx.globalAlpha = 0.55;
        gyroCtx.lineWidth = ring.width - 0.5;
        gyroCtx.shadowBlur = 7;
        gyroCtx.stroke();

        // Specular bright node bead riding smoothly along the ring
        const nx = Math.cos(ring.spin + 0.95) * ring.rx;
        const ny = Math.sin(ring.spin + 0.95) * ring.ry;
        gyroCtx.beginPath();
        gyroCtx.arc(nx, ny, 2.4, 0, Math.PI * 2);
        gyroCtx.globalAlpha = 1;
        gyroCtx.fillStyle = '#ffffff';
        gyroCtx.shadowColor = ring.glow;
        gyroCtx.shadowBlur = 10;
        gyroCtx.fill();

        gyroCtx.restore();
    });
}

// Live Interactive Island Orbits, Gyroscope Rings & Soft Transparent Background Code Loop
function drawBackgroundStream(t) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let i = 0; i < floatItems.length; i++) {
        const item = floatItems[i];
        item.x += item.vx;
        item.y += item.vy;
        if (item.y < -30) { item.y = height + 30; item.x = Math.random() * width; }
        if (item.x < -40) item.x = width + 40;
        if (item.x > width + 40) item.x = -40;

        const alpha = item.baseAlpha + 0.06 * (0.5 + 0.5 * Math.sin(t * item.speed + item.phase));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = `600 ${item.size}px "JetBrains Mono", monospace`;

        if (item.kind === 'logo') {
            // Ultra-transparent outlined pill frame — zero dark fill, zero heavy highlight
            const padX = 8;
            const bw = ctx.measureText(item.text).width + padX * 2;
            const bh = 20;
            const bx = item.x - bw * 0.5;
            const by = item.y - bh * 0.5;
            const r = 6;
            ctx.beginPath();
            ctx.moveTo(bx + r, by);
            ctx.lineTo(bx + bw - r, by);
            ctx.quadraticCurveTo(bx + bw, by, bx + bw, by + r);
            ctx.lineTo(bx + bw, by + bh - r);
            ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw - r, by + bh);
            ctx.lineTo(bx + r, by + bh);
            ctx.quadraticCurveTo(bx, by + bh, bx, by + bh - r);
            ctx.lineTo(bx, by + r);
            ctx.quadraticCurveTo(bx, by, bx + r, by);
            ctx.closePath();
            ctx.strokeStyle = item.color;
            ctx.lineWidth = 0.85;
            ctx.stroke();
        }

        ctx.fillStyle = item.color;
        ctx.fillText(item.text, item.x, item.y + 0.5);
        ctx.restore();
    }
}

function loop(now) {
    requestAnimationFrame(loop);

    updateSkillOrbit();
    updateConnectOrbit();
    drawGyroRings();
    drawBackgroundStream(now * 0.001);

    if (plane && window.innerWidth > 1024) {
        const dx = targetTiltX - currentTiltX;
        const dy = targetTiltY - currentTiltY;
        if (Math.abs(dx) > 0.005 || Math.abs(dy) > 0.005) {
            currentTiltX += dx * 0.05;
            currentTiltY += dy * 0.05;
            plane.style.transform = `rotateX(${currentTiltX.toFixed(2)}deg) rotateY(${currentTiltY.toFixed(2)}deg)`;
        }
    }
}

requestAnimationFrame(loop);
selectIsland(0, false);

// Forced Resume PDF Download + Glassmorphic Download Notification Toast
const toastEl = document.getElementById('download-toast');
let toastTimer = null;

function showToast(message) {
    if (!toastEl) return;
    toastEl.hidden = false;
    toastEl.textContent = message;
    clearTimeout(toastTimer);
    requestAnimationFrame(() => toastEl.classList.add('show'));
    toastTimer = setTimeout(() => {
        toastEl.classList.remove('show');
        setTimeout(() => {
            if (!toastEl.classList.contains('show')) toastEl.hidden = true;
        }, 300);
    }, 3600);
}

function triggerBlobDownload(bytes, filename) {
    const blob = new Blob([bytes], { type: 'application/octet-stream' });
    const blobUrl = URL.createObjectURL(blob);
    const tempLink = document.createElement('a');
    tempLink.href = blobUrl;
    tempLink.download = filename;
    tempLink.style.display = 'none';
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
}

function base64ToUint8Array(base64) {
    const binary = atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
}

document.querySelectorAll('a[download$=".pdf"]').forEach(link => {
    link.addEventListener('click', async (event) => {
        event.preventDefault();
        const href = link.getAttribute('href');
        const filename = link.getAttribute('download') || 'SOUMYA_PATIL_Resume.pdf';

        // 1. Direct download on http/https (Live Server, GitHub Pages, deployed site)
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
            try {
                const response = await fetch(href);
                if (!response.ok) throw new Error('File fetch failed');
                const arrayBuf = await response.arrayBuffer();
                triggerBlobDownload(arrayBuf, filename);
                showToast(`Downloading ${filename} \u2014 check your Downloads folder.`);
                return;
            } catch (err) {
                // Fall through to embedded local bytes if fetch fails
            }
        }

        // 2. Direct download on file:// (bypasses browser inline PDF preview & CORS restriction!)
        if (typeof window.SOUMYA_RESUME_BASE64 === 'string' && window.SOUMYA_RESUME_BASE64.length > 0) {
            const bytes = base64ToUint8Array(window.SOUMYA_RESUME_BASE64);
            triggerBlobDownload(bytes, filename);
            showToast(`Downloading ${filename} \u2014 check your Downloads folder.`);
            return;
        }

        showToast('Could not locate resume file.');
    });
});

// Recruiter Connect Form -> Opens Gmail Compose in a New Tab Pre-Filled
const hudForm = document.querySelector('.hud-form');
if (hudForm) {
    hudForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = (document.getElementById('recruiter-name')?.value || '').trim();
        const email = (document.getElementById('recruiter-email')?.value || '').trim();
        const msg = (document.getElementById('recruiter-msg')?.value || '').trim();
        const subject = encodeURIComponent(`Portfolio Opportunity from ${name || 'Recruiter'}`);
        const body = encodeURIComponent(`${msg}\n\nFrom: ${name}\nReply Email: ${email}`);
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=patilsoumya055@gmail.com&su=${subject}&body=${body}`;
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
        showToast('Opening Gmail compose in a new tab...');
    });
}

// =========================================
// DIRECT CONNECT MAILBOX (Direct Email Delivery via Web3Forms or FormSubmit)
// =========================================
const OWNER_EMAIL = 'patilsoumya055@gmail.com';
// Web3Forms access key enables direct email delivery from both file:// and live web origins
const WEB3FORMS_ACCESS_KEY = 'a9b04ace-d0ff-4a58-bb0b-fe685a9272ef';

const contactForm = document.getElementById('contact-form');
const contactSubmitBtn = document.getElementById('contact-submit-btn');
const mailboxStatus = document.getElementById('mailbox-status');

function setMailboxStatus(type, message) {
    if (!mailboxStatus) return;
    mailboxStatus.className = `mailbox-status is-${type}`;
    mailboxStatus.textContent = message;
    mailboxStatus.hidden = false;
}

if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const nameInput = document.getElementById('recruiter-name');
        const emailInput = document.getElementById('recruiter-email');
        const msgInput = document.getElementById('recruiter-msg');
        const honeyInput = contactForm.querySelector('input[name="_honey"]');

        if (honeyInput && honeyInput.value.trim() !== '') return;

        const name = nameInput ? nameInput.value.trim() : '';
        const email = emailInput ? emailInput.value.trim() : '';
        const message = msgInput ? msgInput.value.trim() : '';

        if (nameInput && !name) {
            nameInput.value = '';
            nameInput.reportValidity();
            return;
        }
        if (emailInput && !email) {
            emailInput.value = '';
            emailInput.reportValidity();
            return;
        }
        if (msgInput && !message) {
            msgInput.value = '';
            msgInput.reportValidity();
            return;
        }
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const isWebOrigin = window.location.protocol === 'http:' || window.location.protocol === 'https:';
        const useWeb3Forms = WEB3FORMS_ACCESS_KEY.trim().length > 0;

        if (!useWeb3Forms && !isWebOrigin) {
            setMailboxStatus(
                'info',
                `Direct sending requires running on Live Server / GitHub Pages (http/https), or adding a free Web3Forms key in js/3d.js.`
            );
            showToast('Open with Live Server or GitHub Pages to send mail directly.');
            return;
        }

        const defaultBtnLabel = contactSubmitBtn ? contactSubmitBtn.textContent : 'Send Message \u2192';
        if (contactSubmitBtn) {
            contactSubmitBtn.disabled = true;
            contactSubmitBtn.textContent = 'Sending...';
        }
        if (mailboxStatus) mailboxStatus.hidden = true;

        try {
            const subject = `Portfolio Inquiry from ${name}`;
            const endpoint = useWeb3Forms
                ? 'https://api.web3forms.com/submit'
                : `https://formsubmit.co/ajax/${OWNER_EMAIL}`;

            const payload = useWeb3Forms
                ? {
                    access_key: WEB3FORMS_ACCESS_KEY.trim(),
                    name,
                    email,
                    message,
                    subject,
                    from_name: `${name} (Portfolio)`,
                    replyto: email
                }
                : {
                    name,
                    email,
                    message,
                    _subject: subject,
                    _replyto: email,
                    _template: 'table'
                };

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json().catch(() => ({}));
            const succeeded = response.ok && (result.success === true || result.success === 'true');

            if (succeeded) {
                setMailboxStatus('success', `Message sent to ${OWNER_EMAIL}! Thank you, ${name}.`);
                showToast(`Message sent to ${OWNER_EMAIL}!`);
                contactForm.reset();
            } else {
                const rawMsg = typeof result.message === 'string' ? result.message : '';
                const needsActivation = rawMsg.toLowerCase().includes('activat');
                const errorText = needsActivation
                    ? `One-time activation needed: check ${OWNER_EMAIL} inbox and click the FormSubmit "Activate Form" link, then try again.`
                    : (rawMsg || `Could not deliver message right now. Please try again or email ${OWNER_EMAIL}.`);
                setMailboxStatus(needsActivation ? 'info' : 'error', errorText);
                showToast(needsActivation ? `Check ${OWNER_EMAIL} to activate FormSubmit.` : 'Failed to send message.');
            }
        } catch (err) {
            setMailboxStatus(
                'error',
                `Network error while sending. Check your internet connection or email ${OWNER_EMAIL} directly.`
            );
            showToast('Network error — could not send message.');
        } finally {
            if (contactSubmitBtn) {
                contactSubmitBtn.disabled = false;
                contactSubmitBtn.textContent = defaultBtnLabel;
            }
        }
    });
}
