<p align="center"><img src="logo.png" alt="Tryone Digital Labs" width="220"></p>

# Free UPI QR Code Generator

Make a UPI payment QR code and a counter poster.

**Live tool:** https://tryonedigitallabsind.github.io/free-upi-qr-code-generator/

[![CI](https://github.com/tryonedigitallabsind/free-upi-qr-code-generator/actions/workflows/ci.yml/badge.svg)](https://github.com/tryonedigitallabsind/free-upi-qr-code-generator/actions) ![license](https://img.shields.io/badge/license-MIT-green)

![Desktop screenshot](docs/screenshot-desktop.png)

## Features

- Amount and note are optional
- Poster text in English, Hindi, Bengali or Nepali
- Download as PNG or SVG, print a poster, copy the UPI link
- Remember your shop details on your device

## Privacy

Everything runs in your browser. No sign-up, no tracking and no server: what you type is not uploaded. A Content Security Policy blocks the page from making network connections.

## Known limitations

- It cannot check that a UPI ID exists or tell you that a payment arrived. Test with your own UPI app and confirm payments in your bank or UPI app.
- Some UPI apps or banks may limit payments made from a QR picture.
- Translations are short and have not been reviewed by a professional translator.

## Run it yourself

No build step. Download the repository and open `index.html`, or host the folder on any static web host.

## Develop

```bash
npm install
npm test                                  # unit tests
npx playwright install chromium && npm run e2e   # browser tests
```

`core.js` holds the logic, `app.js` the page behaviour, `style.css` the design.

## About

Built by [Tryone Digital Labs](https://www.tryonedigitallabsind.com/), Siliguri, West Bengal.

## License

MIT, see [LICENSE](LICENSE). The QR library (`qrcode.js`, Kazuhiko Arase, MIT) keeps its own licence header.
