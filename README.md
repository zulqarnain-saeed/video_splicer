# Video Splicer

A browser-based video editing experiment for selecting portions of a video and exporting an edited result. The interface uses built-in browser media APIs and is designed to process files locally in the browser.

**Live demo:** https://zulqarnain-saeed.github.io/video_splicer/

## Features

- Select a local video file
- Preview and mark start/end points for cutting
- Produce an edited recording from the selected material using browser capture and recording APIs
- Download the generated video when supported by the browser

## Technologies

- HTML5, CSS3 and JavaScript
- HTML video element
- Browser `captureStream()` and `MediaRecorder` APIs

## Run locally

Open `index.html` using a modern browser. A local server can be started with:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Browser compatibility and limitations

- Editing depends on browser support for `MediaRecorder`, `captureStream()` and the requested media codecs.
- Export format and playback behavior may vary between browsers; do not assume every source will export as MP4.
- This is a client-side editor, not an FFmpeg-based transcoding service or cloud video-processing backend.
- Verify output playback, timing and audio before relying on an exported file.

## Repository

The single-file implementation is in [index.html](./index.html).
