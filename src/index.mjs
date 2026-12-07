// Zero-Dependency ZATCA e-Invoicing TLV QR, MENA/EU IBAN Mod-97 & Minor-Unit FinTech SDK
// Author: Eng. Mahmoud Bek ElNemer (https://tools.elnemer-ai.com/dev/)

export function encodeZatcaTlvBase64({ sellerName, vatNumber, timestamp, invoiceTotal, vatTotal }) {
  const fields = [
    [1, String(sellerName)],
    [2, String(vatNumber)],
    [3, String(timestamp)],
    [4, String(invoiceTotal)],
    [5, String(vatTotal)],
  ];
  const chunks = [];
  for (const [tag, val] of fields) {
    const valBytes = Buffer.from(val, 'utf8');
    if (valBytes.length > 255) throw new RangeError(`Tag ${tag} exceeds 255 UTF-8 bytes`);
    chunks.push(Buffer.from([tag, valBytes.length]), valBytes);
  }
  return Buffer.concat(chunks).toString('base64');
}

export function decodeZatcaTlvBase64(b64) {
  const buf = Buffer.from(String(b64).trim(), 'base64');
  const names = { 1: 'sellerName', 2: 'vatNumber', 3: 'timestamp', 4: 'invoiceTotal', 5: 'vatTotal' };
  const out = {};
  let offset = 0;
  while (offset + 2 <= buf.length) {
    const tag = buf[offset];
    const len = buf[offset + 1];
    offset += 2;
    if (offset + len > buf.length) throw new Error('Malformed ZATCA TLV byte length');
    const val = buf.subarray(offset, offset + len).toString('utf8');
    out[names[tag] || `tag_${tag}`] = val;
    offset += len;
  }
  return out;
}

const IBAN_LENGTHS = {
  SA: 24, EG: 29, AE: 23, KW: 30, QA: 29, BH: 22, JO: 30, LB: 28,
  TN: 24, MA: 28, TR: 26, DE: 22, GB: 22, FR: 27, NL: 18, ES: 24, CH: 21
};

export function validateIban(rawIban) {
  const clean = String(rawIban).replace(/\s+/g, '').toUpperCase();
  if (!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{10,30}$/.test(clean)) {
    return { valid: false, country: clean.slice(0, 2), reason: 'Invalid IBAN character format' };
  }
  const country = clean.slice(0, 2);
  if (IBAN_LENGTHS[country] && clean.length !== IBAN_LENGTHS[country]) {
    return { valid: false, country, reason: `Expected length ${IBAN_LENGTHS[country]} for ${country}, got ${clean.length}` };
  }
  const rearranged = clean.slice(4) + clean.slice(0, 4);
  let numeric = '';
  for (const ch of rearranged) {
    const code = ch.charCodeAt(0);
    numeric += (code >= 65 && code <= 90) ? String(code - 55) : ch;
  }
  let rem = 0n;
  for (let i = 0; i < numeric.length; i += 9) {
    rem = BigInt(String(rem) + numeric.slice(i, i + 9)) % 97n;
  }
  return { valid: rem === 1n, country, formatted: clean.replace(/(.{4})/g, '$1 ').trim() };
}

export function calculateMinorUnitVat(subtotalMinor, vatRatePercent = 15) {
  const sub = BigInt(Math.round(Number(subtotalMinor)));
  const rateBasisPts = BigInt(Math.round(Number(vatRatePercent) * 100));
  const vatMinor = (sub * rateBasisPts + 5000n) / 10000n;
  const totalMinor = sub + vatMinor;
  return {
    subtotalMinor: Number(sub),
    vatMinor: Number(vatMinor),
    totalMinor: Number(totalMinor),
    totalFormatted: (Number(totalMinor) / 100).toFixed(2)
  };
}
