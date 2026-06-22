# public/audio/

Drop a background-music loop here as `guzheng-loop.mp3`.

The header's music toggle (`src/components/layout/MusicToggle.jsx`) is
already wired to this path. Without the file, clicking the toggle is a
silent no-op — the button is shown, but `<audio>.play()` rejects and the
toggle resets to OFF.

Recommended:

- Format: MP3, ~128 kbps, mono is fine
- Length: 60–180 s, looped seamlessly
- Style: traditional guzheng, dizi, pipa, or ensemble — keep it soft
- Volume: the toggle plays at `volume = 0.35` so source can be hot

Filename: `guzheng-loop.mp3`. The path is hard-coded in `MusicToggle.jsx`.
Change both the file and the path if you want a different name.
