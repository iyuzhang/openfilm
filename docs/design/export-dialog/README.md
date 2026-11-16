# Export dialog proposal

Proposal for [#230, item 4](https://github.com/openfilm/openfilm/issues/230), based on main at `0bc0800`.

Open `index.html` locally. This is a standalone layout preview; it does not start Studio, read projects, save settings or export files. The destination list shows the proposed grouping; only the video settings are interactive.

- Keep the existing H.264 / 1080p / high-quality defaults. The recommended card explicitly applies them, rather than resetting a returning user's saved settings when the dialog opens.
- Keep presets, resolution, range, sound and burned-in subtitles visible. Keep filenames and the destination beside the export action.
- Move encoding, frame rate, quality, framing, loudness and subtitle sidecars into More settings. Its collapsed summary shows the current encoding and any loudness target or subtitle sidecar, including when settings are custom.
- Keep the existing export destinations, with Common and More headings and shorter navigation labels.

The preview uses a 30 fps example. Production would use the project's frame rate and existing capability checks, settings storage, caption-track behavior and export queue. The mockup does not propose changes to rendering or encoding. Bitrate and file-size targets remain in #435.

Collapsed and expanded screenshots show the same default configuration. A third screenshot shows custom settings with the disclosure closed.
