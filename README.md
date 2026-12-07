# 💳 `elnemer-zatca-fintech` (`v1.0.0`)

[![Live FinTech & ZATCA Tools](https://img.shields.io/badge/Live%20ZATCA%20%26%20FinTech%20API-tools.elnemer--ai.com%2Fdev%2Fapi--docs.php-0284C7?style=for-the-badge)](https://tools.elnemer-ai.com/dev/api-docs.php)
[![Repo SVG Card](https://tools.elnemer-ai.com/dev/card.php?repo=ElNeMeR70/elnemer-zatca-fintech&theme=emerald)](https://github.com/ElNeMeR70/elnemer-zatca-fintech)

Zero-dependency **Saudi ZATCA e-Invoicing TLV Base64 QR Encoder/Decoder** (100% UTF-8 Arabic multi-byte accurate), **24-Country MENA & EU IBAN Mod-97 Validator** (`SA`, `EG`, `AE`, `KW`, `QA`, `BH`, `JO`, `DE`, `GB`...), and **Zero-Float Minor-Unit VAT Ledger Calculator**.

🌐 **Live Browser Tool & Free CORS REST API:** **https://tools.elnemer-ai.com/dev/api-docs.php**

## ⚡ Usage

```js
import { encodeZatcaTlvBase64, decodeZatcaTlvBase64, validateIban, calculateMinorUnitVat } from 'elnemer-zatca-fintech';

const qrBase64 = encodeZatcaTlvBase64({
  sellerName: 'شركة حلول النمر الرقمية',
  vatNumber: '300000000000003',
  timestamp: '2026-12-07T18:00:00Z',
  invoiceTotal: '1150.00',
  vatTotal: '150.00'
});

console.log(decodeZatcaTlvBase64(qrBase64));
console.log(validateIban('SA03 8000 0000 6080 1016 7519')); // { valid: true, country: 'SA', ... }
console.log(calculateMinorUnitVat(100000, 15)); // { subtotalMinor: 100000, vatMinor: 15000, totalFormatted: '1150.00' }
```

---
© 2026 **Eng. Mahmoud Bek ElNemer** · [300+ Live DevTools Studio](https://tools.elnemer-ai.com/dev/)
