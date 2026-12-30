# SayLess — Say less. Get text.

Free speech to text that runs entirely in your browser. Record or upload audio,
get text and SRT/VTT subtitles. Audio never leaves your device.

**Live:** https://sayless.run/

## What it does

- Speech recognition on your device (WebAssembly), no account, no upload
- 74 languages, with automatic language detection (tinylid, 78 languages)
- Live text while recording; files get a full-context second pass
- Automatic punctuation, capitalization, paragraph splitting
- Export TXT, SRT and VTT subtitles with timecodes
- Translate subtitles with free Google Translate (no key)
- AI check / AI translation with your own free API key
  (Gemini, Groq, OpenRouter or DeepSeek) — the key stays in your browser

## Run it yourself

Any static server works, but the page needs COOP/COEP headers for
multithreaded WebAssembly:

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: credentialless
```

`vercel.json` in this repo sets them on Vercel. The microphone needs
HTTPS or localhost.

Note: recognition models (30–38 MB per language pack) and the WASM engine
are loaded from the upstream tinyasr project on first use and cached by
the browser. They are not stored in this repository.

## Credit

Built by [callmeonetwo](https://github.com/callmeonetwo) on
[tinyasr](https://github.com/dkaraush/tinyasr) by dkaraush,
licensed under the Apache License 2.0. Voice activity detection uses
[Silero VAD](https://github.com/snakers4/silero-vad) (MIT).

## License

Apache License 2.0 — see [LICENSE](LICENSE) and [NOTICE](NOTICE) for
attribution and the changes made from tinyasr's web demo.

## Support

SayLess is free. Donations welcome:

- Buy Me a Coffee: https://buymeacoffee.com/callmeonetwo
- Boosty: https://boosty.to/callmeonetwo
- Crypto: https://nowpayments.io/donation/callmeonetwo

Feedback: Telegram [@callmeonetwo](https://t.me/callmeonetwo)
