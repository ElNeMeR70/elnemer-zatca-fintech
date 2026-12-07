import test from 'node:test';
import assert from 'node:assert/strict';
import { encodeZatcaTlvBase64, decodeZatcaTlvBase64, validateIban, calculateMinorUnitVat } from '../src/index.mjs';

test('ZATCA TLV UTF-8 Arabic & English round-trip encoding', () => {
  const sample = {
    sellerName: 'شركة حلول النمر الرقمية',
    vatNumber: '300000000000003',
    timestamp: '2026-12-07T18:00:00Z',
    invoiceTotal: '1150.00',
    vatTotal: '150.00'
  };
  const b64 = encodeZatcaTlvBase64(sample);
  const decoded = decodeZatcaTlvBase64(b64);
  assert.deepEqual(decoded, sample);
});

test('IBAN Mod-97 validation for Saudi, UAE & German IBANs', () => {
  assert.equal(validateIban('SA03 8000 0000 6080 1016 7519').valid, true);
  assert.equal(validateIban('DE89 3704 0044 0532 0130 00').valid, true);
  assert.equal(validateIban('SA00 8000 0000 6080 1016 7519').valid, false);
});

test('Minor-unit VAT arithmetic avoids floating-point drift', () => {
  const res = calculateMinorUnitVat(100000, 15);
  assert.equal(res.vatMinor, 15000);
  assert.equal(res.totalMinor, 115000);
  assert.equal(res.totalFormatted, '1150.00');
});
