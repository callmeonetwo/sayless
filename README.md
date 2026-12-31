# SayLess — Say less. Get text.

Offline speech-to-text in browser, subtitles SRT/VTT, translate, AI check. Built on tinyasr by callmeonetwo.

Распознавание речи в браузере через WebAssembly, аудио не покидает устройство.
Модели: русский/английский/украинский и немецкий/французский (~32 МБ каждая, уже скачаны в repo/models/).

## Запуск
```bash
cd ~/workspace/tinyasr-demo
python3 serve.py
```
Открыть http://127.0.0.1:8765/ в Chrome/Edge/Firefox.
Заголовки COOP/COEP в serve.py нужны для многопоточного WASM; без них работает в один поток медленнее.
Микрофон работает на localhost. Файл: кнопка загрузки или перетаскивание аудио/видео на страницу.

## Состав
- index.html — страница (русский UI, на базе web/index.html из репозитория, Apache-2.0)
- *.wasm — готовые сборки tinyasr из репозитория
- repo/models/*.gz — модели en-ru-uk, fr-de, silero_vad, tinypar, tinylid
- repo/web/ — исходное демо автора

Не опубликовано публично.

## Portfolio version (2026-12-29)
English UI, title "SayLess — Say less. Get text.", feature chips, Try sample (sample.mp3), Copy transcript, Download .txt, model picker Russian/English/Ukrainian + German/French with language auto-detect. Cover: ~/workspace/profile-images/portfolio/tinyasr.jpg

## Product version (2026-12-29)
Live: https://sayless.run/ (Vercel project tinyasr-demo, deploy/ folder).
Minimal sharp black/white UI, how-it-works, FAQ, privacy banner, footer callmeonetwo.
Exports: TXT, SRT, VTT from word timestamps.
AI settings: user adds own API key (localStorage only), no model field — model is hardcoded per provider:
Google Gemini (gemini-flash-latest), Groq (openai/gpt-oss-20b), OpenRouter (openrouter/free),
DeepSeek (deepseek-chat; trial credit, may later ask small balance). Save / test key button.
Per-provider step-by-step key instructions on page.
Actions: Translate — Google free (unofficial translate.googleapis.com gtx endpoint, no key, may rate-limit),
AI translate, Translate + check (one click), AI check after translating. Russian/English/German/Ukrainian,
preserving cue numbering/timing; download translated SRT/TXT or apply result.

## Rename (2026-12-29)
Product renamed to SayLess everywhere on page (title, header, tagline, footer). Credit kept: Built on tinyasr by callmeonetwo. Cover updated to SayLess (tinyasr.jpg / sayless.jpg). Vercel project/URL unchanged: sayless.run.
