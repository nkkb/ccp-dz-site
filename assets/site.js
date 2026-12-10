import { ccpKey, toRip } from './ccp.js';
import { t } from './i18n.js';

const input = document.getElementById('demo-ccp');
const rip = document.getElementById('demo-rip');
const stamp = document.getElementById('demo-stamp');
const key = document.getElementById('demo-key');
const error = document.getElementById('demo-error');
const copyRip = document.getElementById('demo-copy-rip');
const copyCcp = document.getElementById('demo-copy-ccp');
const EMPTY = rip.textContent;
let current = null;

async function copy(button, text) {
  let ok = true;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = Object.assign(document.createElement('textarea'), { value: text, readOnly: true });
    area.style.cssText = 'position:fixed;opacity:0';
    document.body.append(area);
    area.select();
    ok = document.execCommand('copy');
    area.remove();
  }
  button.textContent = t(ok ? 'copied' : 'copyFailed');
  clearTimeout(button.timer);
  button.timer = setTimeout(() => (button.textContent = t(button.dataset.i18n)), 1300);
}

copyRip.addEventListener('click', () => current && copy(copyRip, toRip(current)));
copyCcp.addEventListener('click', () => current && copy(copyCcp, `${current} ${ccpKey(current)}`));

function render() {
  const raw = input.value.replace(/[\s.\-/]/g, '');
  error.textContent = '';

  let ccp = null;
  if (raw && !/^\d+$/.test(raw)) error.textContent = t('errDigits');
  else if (raw.replace(/^0+/, '').length > 10) error.textContent = t('errLength');
  else if (raw) ccp = raw.replace(/^0+(?=\d)/, '');

  current = ccp;
  copyRip.disabled = copyCcp.disabled = !ccp;

  if (!ccp) {
    rip.textContent = EMPTY;
    rip.classList.add('empty');
    stamp.hidden = true;
    return;
  }

  const k = ccpKey(ccp);
  rip.textContent = toRip(ccp, { spaced: true });
  rip.classList.remove('empty');
  if (stamp.hidden || key.textContent !== k) {
    key.textContent = k;
    stamp.hidden = false;
    stamp.classList.remove('fresh');
    void stamp.offsetWidth;
    stamp.classList.add('fresh');
  }
}

input.addEventListener('input', render);
document.addEventListener('langchange', () => input.value && render());

// ?ccp=12345678 pre-fills the demo (handy for sharing an example).
const preset = new URLSearchParams(location.search).get('ccp');
if (preset) {
  input.value = preset;
  render();
}
