// Algérie Poste CCP / RIP keys.
// RIP layout: 007 (bank) + 99999 (agency) + 10-digit account + 2-digit key.

const BANK = '007';
const AGENCY = '99999';
const PREFIX = BANK + AGENCY;
const MAX_CCP_DIGITS = 10;

function pad2(n) {
  return String(n).padStart(2, '0');
}

function toDigits(input, label) {
  if (typeof input === 'number') {
    if (!Number.isSafeInteger(input) || input < 0) {
      throw new TypeError(`${label} must be a non-negative integer`);
    }
    return String(input);
  }
  if (typeof input !== 'string') {
    throw new TypeError(`${label} must be a string or a number`);
  }
  const s = input.replace(/[\s.-]/g, '');
  if (!/^\d+$/.test(s)) {
    throw new TypeError(`${label} must contain digits only`);
  }
  return s;
}

function normalizeCcp(ccp) {
  const s = toDigits(ccp, 'CCP number').replace(/^0+(?=\d)/, '');
  if (s.length > MAX_CCP_DIGITS) {
    throw new RangeError(`CCP number must have at most ${MAX_CCP_DIGITS} digits`);
  }
  return s;
}

/**
 * CCP key: each digit, from the right, is weighted 4, 5, 6, …; the key is the sum mod 100.
 * @param {string|number} ccp
 * @returns {string} two digits, e.g. "48"
 */
export function ccpKey(ccp) {
  const s = normalizeCcp(ccp);
  let sum = 0;
  for (let i = s.length - 1, w = 4; i >= 0; i--, w++) {
    sum += (s.charCodeAt(i) - 48) * w;
  }
  return pad2(sum % 100);
}

/**
 * RIP key: 97 - ((ccp * 100 + 85) mod 97). Ranges from 01 to 97, never 00.
 * ccp * 100 stays below 2^53 for 10-digit numbers, so plain numbers are exact.
 * @param {string|number} ccp
 * @returns {string} two digits, e.g. "88"
 */
export function ripKey(ccp) {
  const n = Number(normalizeCcp(ccp));
  return pad2(97 - ((n * 100 + 85) % 97));
}

/**
 * Builds the 20-digit RIP of a CCP account.
 * @param {string|number} ccp
 * @param {{ spaced?: boolean }} [options] spaced: "007 99999 0012345678 XX"
 * @returns {string}
 */
export function toRip(ccp, { spaced = false } = {}) {
  const account = normalizeCcp(ccp).padStart(MAX_CCP_DIGITS, '0');
  const key = ripKey(account);
  return spaced
    ? `${BANK} ${AGENCY} ${account} ${key}`
    : PREFIX + account + key;
}

function splitRip(rip) {
  let s;
  try {
    s = toDigits(rip, 'RIP');
  } catch {
    return null;
  }
  if (s.length !== 20 || !s.startsWith(PREFIX)) return null;
  return { account: s.slice(8, 18), key: s.slice(18) };
}

/**
 * True when the input is a well-formed Algérie Poste RIP with a correct key.
 * Never throws.
 * @param {unknown} rip
 * @returns {boolean}
 */
export function isValidRip(rip) {
  const parts = splitRip(rip);
  return parts !== null && ripKey(parts.account) === parts.key;
}

/**
 * True when `key` is the correct CCP key for `ccp`. Never throws.
 * @param {unknown} ccp
 * @param {unknown} key
 * @returns {boolean}
 */
export function isValidCcp(ccp, key) {
  try {
    return ccpKey(/** @type {string} */ (ccp)) === pad2(toDigits(key, 'CCP key'));
  } catch {
    return false;
  }
}

/**
 * Extracts the CCP number and its CCP key from a RIP.
 * @param {string} rip
 * @returns {{ ccp: string, key: string }}
 * @throws {Error} when the RIP is malformed or its key is wrong
 */
export function ripToCcp(rip) {
  const parts = splitRip(rip);
  if (parts === null) {
    throw new Error('Not an Algérie Poste RIP (expected 20 digits starting with 00799999)');
  }
  if (ripKey(parts.account) !== parts.key) {
    throw new Error('Invalid RIP key');
  }
  const ccp = parts.account.replace(/^0+(?=\d)/, '');
  return { ccp, key: ccpKey(ccp) };
}

/**
 * Formats a valid RIP as "007 99999 0012345678 XX".
 * @param {string} rip
 * @returns {string}
 * @throws {Error} when the RIP is invalid
 */
export function formatRip(rip) {
  return toRip(ripToCcp(rip).ccp, { spaced: true });
}
