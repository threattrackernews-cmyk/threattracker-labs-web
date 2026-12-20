const PLATFORM_ICONS = {
  linux: '🐧',
  windows: '🪟',
  macos: '',
  android: '🤖',
  ios: '📱',
};

let platforms = [];
let stripePaymentLink = 'https://buy.stripe.com/cNifZg91ldLb9TaaEv5EY03';
let detectedPlatform = 'linux';
let selectedPlatform = 'linux';

function detectUserPlatform() {
  const ua = (navigator.userAgent || '').toLowerCase();
  const plat = (navigator.platform || '').toLowerCase();
  if (/iphone|ipad|ipod/.test(ua) || (plat === 'macintel' && navigator.maxTouchPoints > 1)) {
    return 'ios';
  }
  if (/android/.test(ua)) return 'android';
  if (/win/.test(plat) || /windows/.test(ua)) return 'windows';
  if (/mac/.test(plat) || /macintosh/.test(ua)) return 'macos';
  return 'linux';
}

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return 'Ready';
  const units = ['B', 'KB', 'MB', 'GB'];
  let idx = 0;
  let val = bytes;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  return `${val.toFixed(idx >= 2 ? 1 : 0)} ${units[idx]}`;
}

function renderPlatforms() {
  const grid = document.getElementById('platform-grid');
  if (!grid) return;

  grid.innerHTML = '';
  for (const p of platforms) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `platform-card${p.id === selectedPlatform ? ' active' : ''}`;
    btn.innerHTML = `
      ${p.id === detectedPlatform ? '<span class="detected-chip">YOUR OS</span>' : ''}
      <div class="platform-icon">${PLATFORM_ICONS[p.id] || '⚡'}</div>
      <div class="platform-name">${p.shortName}</div>
      <span class="platform-badge">${p.badge}</span>
    `;
    btn.addEventListener('click', () => {
      selectedPlatform = p.id;
      try { localStorage.setItem('chakima_selected_platform', selectedPlatform); } catch {}
      renderPlatforms();
      updateCheckoutSummary();
    });
    grid.appendChild(btn);
  }
}

function updateCheckoutSummary() {
  const spec = platforms.find((p) => p.id === selectedPlatform) || platforms[0];
  if (!spec) return;

  const heading = document.getElementById('selected-heading');
  const note = document.getElementById('selected-note');
  const btn = document.getElementById('checkout-btn');

  if (heading) heading.textContent = `CHAKIMA for ${spec.name}`;
  if (note) {
    note.textContent = `${spec.installNote} (${spec.filename} · ${formatBytes(spec.sizeBytes)})`;
  }
  if (btn) btn.textContent = `PAY $20 & DOWNLOAD FOR ${spec.shortName.toUpperCase()} →`;
}

function wireSpotlightCards() {
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

async function initStore() {
  detectedPlatform = detectUserPlatform();
  selectedPlatform = detectedPlatform;
  try { localStorage.setItem('chakima_selected_platform', selectedPlatform); } catch {}
  wireSpotlightCards();

  try {
    const res = await fetch('/api/chakima/config');
    const cfg = await res.json();
    platforms = cfg.platforms || [];
    if (cfg.stripePaymentLink) stripePaymentLink = cfg.stripePaymentLink;

    const detectedSpec = platforms.find((p) => p.id === detectedPlatform);
    const pill = document.getElementById('detected-pill');
    if (pill && detectedSpec) {
      pill.textContent = `● DETECTED ${detectedSpec.name.toUpperCase()} — DIRECT PAYLOAD READY (${detectedSpec.badge})`;
    }

    renderPlatforms();
    updateCheckoutSummary();
  } catch {
    const status = document.getElementById('checkout-status');
    if (status) status.textContent = 'Direct Stripe Checkout ready.';
  }
}

function startCheckout() {
  const btn = document.getElementById('checkout-btn');
  const status = document.getElementById('checkout-status');
  try { localStorage.setItem('chakima_selected_platform', selectedPlatform); } catch {}
  if (btn) btn.disabled = true;
  if (status) status.textContent = 'Redirecting to secure Stripe Checkout ($20.00)...';
  window.location.href = stripePaymentLink;
}

async function redeemVipCode() {
  const input = document.getElementById('vip-code-input');
  const btn = document.getElementById('vip-redeem-btn');
  const status = document.getElementById('vip-status');
  const code = (input?.value || '').trim();
  if (!code) {
    if (status) status.textContent = 'Enter your Founder / VIP access code.';
    return;
  }
  if (btn) btn.disabled = true;
  if (status) status.textContent = 'Verifying sovereign access key...';

  try {
    const res = await fetch('/api/chakima/redeem-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, platform: selectedPlatform }),
    });
    const data = await res.json();
    if (!res.ok || !data.url) {
      throw new Error(data.error || 'Invalid Founder / VIP access code.');
    }
    if (status) status.textContent = `✓ ${data.grant} accepted — unlocking all 5 platforms...`;
    window.location.href = data.url;
  } catch (err) {
    if (status) status.textContent = err instanceof Error ? err.message : 'Invalid code.';
    if (btn) btn.disabled = false;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initStore();
  const btn = document.getElementById('checkout-btn');
  if (btn) btn.addEventListener('click', startCheckout);
  const vipBtn = document.getElementById('vip-redeem-btn');
  if (vipBtn) vipBtn.addEventListener('click', redeemVipCode);
  const vipInput = document.getElementById('vip-code-input');
  if (vipInput) {
    vipInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        redeemVipCode();
      }
    });
  }
});
