# YouTube Auto Unmute

A small Chrome extension made with Claude that automatically unmutes YouTube videos every time you open a new one. Useful if your ad blocker (or YouTube itself) keeps muting videos when you click on them.

## Installation

1. Click the green **Code** button at the top of this page and choose **Download ZIP**.
2. Unzip the file and move the folder somewhere permanent, for example `Documents\Extensions\`. Chrome loads the extension from that folder, so don't move or delete it afterwards.
3. Open Chrome and go to `chrome://extensions`.
4. Turn on **Developer mode** (top right corner).
5. Click **Load unpacked** and select the unzipped folder (the one that contains `manifest.json`).
6. Reload any open YouTube tabs. Done!

Tip: click the puzzle-piece icon in Chrome's toolbar and pin the extension if you want to see its icon.

## Features

- Unmutes videos automatically on watch pages and Shorts
- Doesn't touch the muted hover previews on the homepage
- Doesn't fight you if you mute a video yourself
- Only runs on youtube.com, needs no permissions, and sends no data anywhere

## Requirements

- Google Chrome 111 or newer (also works in Edge, Brave and other Chromium browsers)

## How it works

YouTube is a single-page app, so the extension listens for each new video loading and calls YouTube's own player to unmute it. It retries for about 4 seconds after each video loads, in case the mute happens slightly late.

## Troubleshooting

- **Still muted?** Make sure the extension is turned on at `chrome://extensions` and that you reloaded the YouTube tab.
- **Chrome shows a "disable developer mode extensions" popup?** That is normal for any extension loaded this way. You can dismiss it.
- **Stopped working after a YouTube update?** Open an issue on this page and I'll take a look.

## Privacy

This extension collects no data, makes no network requests, and only runs on youtube.com. The full source code is the two small files in this repository, so you can read exactly what it does.
