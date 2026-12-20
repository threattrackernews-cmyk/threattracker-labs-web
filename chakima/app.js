const PLATFORM_ICONS = {
  linux: '🐧',
  windows: '🪟',
  macos: '',
  android: '🤖',
  ios: '📱',
};

let vaultManifest = null;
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

function b64ToBytes(b64) {
  const bin = atob(b64);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function unwrapEnvelope(secret, envelopes, uppercase = true) {
  const clean = uppercase ? secret.trim().toUpperCase() : secret.trim();
  const secretBytes = new TextEncoder().encode(clean);

  // Find matching envelope via salted SHA-256 lookup tag first
  let target = null;
  for (const env of envelopes) {
    const salt = b64ToBytes(env.salt);
    const combined = new Uint8Array(salt.length + secretBytes.length);
    combined.set(salt, 0);
    combined.set(secretBytes, salt.length);
    const digest = await crypto.subtle.digest('SHA-256', combined);
    const tag = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
    if (tag === env.id) {
      target = { env, salt };
      break;
    }
  }
  if (!target) return null;

  const baseKey = await crypto.subtle.importKey('raw', secretBytes, 'PBKDF2', false, ['deriveKey']);
  const kek = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: target.salt, iterations: target.env.iter, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );

  const blob = b64ToBytes(target.env.blob);
  const iv = blob.slice(0, 12);
  const ct = blob.slice(12);
  const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, kek, ct);
  return JSON.parse(new TextDecoder().decode(plainBuf));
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
    const res = await fetch('/chakima/vault-envelopes.json', { cache: 'no-cache' });
    vaultManifest = await res.json();
    platforms = vaultManifest.platforms || [];
    if (vaultManifest.stripePaymentLink) stripePaymentLink = vaultManifest.stripePaymentLink;

    const detectedSpec = platforms.find((p) => p.id === detectedPlatform);
    const pill = document.getElementById('detected-pill');
    if (pill && detectedSpec) {
      pill.textContent = `● DETECTED ${detectedSpec.name.toUpperCase()} — DIRECT ENCRYPTED PAYLOAD READY (${detectedSpec.badge})`;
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
  if (!vaultManifest?.envelopes) {
    if (status) status.textContent = 'Vault manifest still loading — try again in a second.';
    return;
  }

  if (btn) btn.disabled = true;
  if (status) status.textContent = 'Unwrapping AES-256-GCM sovereign key...';

  try {
    const unwrapped = await unwrapEnvelope(code, vaultManifest.envelopes, true);
    if (!unwrapped || !unwrapped.k) {
      throw new Error('Invalid Founder / VIP access code.');
    }
    sessionStorage.setItem(
      'chakima_unlocked_grant',
      JSON.stringify({
        k: unwrapped.k,
        grant: unwrapped.grant,
        role: unwrapped.role,
        seed: `vip:${unwrapped.role}:${code.trim().toUpperCase()}`,
        platform: selectedPlatform,
      })
    );
    if (status) status.textContent = `✓ ${unwrapped.grant} — unlocking all 5 platforms...`;
    window.location.href = `/chakima/download.html?vip=1&platform=${encodeURIComponent(selectedPlatform)}`;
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
