# Gmail Ad Blocker

A tiny Chrome extension that hides sponsored emails (ads) in the Gmail inbox list, such as the ones in the Promotions and Social tabs.

It is meant for personal use and is not published in the Chrome Web Store.

## Installation

The extension is not in the Chrome Web Store, so you load it in developer mode:

1. Get the code:
   ```bash
   git clone https://github.com/manoelcampos/gmail-ad-blocker.git
   ```
   Or download the ZIP from GitHub (**Code > Download ZIP**) and unzip it.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the `gmail-ad-blocker` folder.
5. Reload any open Gmail tab.

Keep the folder where it is: Chrome loads the extension from it every time it starts.

### Updating

Run `git pull` in the project folder (or download the ZIP again), then click the reload button on the extension's card in `chrome://extensions` and reload Gmail.

## How it works

Gmail's CSS class names are obfuscated and change often, so the extension finds ads by the badge text Gmail shows before the subject ("Ad", "Sponsored", "Anúncio", "Patrocinado") and hides that row. A `MutationObserver` keeps hiding new ads as Gmail loads more emails.

The extension only runs on `https://mail.google.com/*` and asks for no extra permissions.

## Other languages

If your Gmail uses another language, add that language's word for "Ad" to `AD_LABELS` in [content.js](content.js).

## Tests

```bash
node --test
```

## Known limits

- An email whose whole subject is exactly one of the ad labels (e.g. "Ad") is also hidden.
- If Google changes how the ad badge is shown, the extension may stop working.

## Privacy

The extension collects no data at all. See the [Privacy Policy](PRIVACY.md).

## License

[MIT](LICENSE)
