# 🛡️ Spoiler Shield

A free browser extension that **blurs or hides posts, videos and comments containing keywords you choose** on Facebook, Instagram, YouTube, X (Twitter) and Reddit, so you can keep using social media without getting spoiled.

It comes with ready-made keyword lists for **Avengers: Doomsday**, and you can add your own keywords for any movie, show, game or sports match.

## Features
- Blur (click to reveal) or fully hide matching content
- One-click keyword presets, plus your own keywords
- Works on Facebook, Instagram, YouTube, X/Twitter and Reddit
- Everything runs locally in your browser. No data is collected or sent anywhere.

## Install (Chrome, Edge, Brave)
1. Click the green **Code** button on this page, then **Download ZIP**, and unzip it.
2. Open `chrome://extensions` (or `edge://extensions`).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the unzipped folder.
5. Click the extension icon, add your keywords, then reload your social media tabs.

## Limitations
- It only reads text (captions, titles, comments). Spoilers inside images or videos without matching text won't be caught.
- Keywords match as plain text, so very short words can cause false matches. Use specific words.
- Social sites change their layout often, so the selectors in `content.js` may need updates.
- Desktop browsers only. It doesn't affect the phone apps.

## Customizing
- Keyword presets live at the top of `popup.js`. Edit them for another movie or show.
- Supported sites are listed in `manifest.json` under `matches`, and post selectors are in `content.js`.

## Contributing
Pull requests are welcome, especially for new keyword presets, Firefox support and selector fixes.

## License
MIT
