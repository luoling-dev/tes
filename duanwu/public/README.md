# public/

Static assets served verbatim by Vite at the site root.

## og-image.svg

Open Graph share preview, 1200×630. Referenced from `index.html` via
`<meta property="og:image">` and `<meta name="twitter:image">`.

**Note on compatibility**: Twitter, LinkedIn, and many WeChat / Weibo
crawlers do not render SVG og-images. For best share-preview support,
export this SVG to PNG at 1200×630 and add a second meta tag pointing at
the PNG. Any SVG-to-PNG tool will do (Inkscape `--export-png`, the
`sharp`/`@resvg/resvg-js` Node packages, or an online converter).

```html
<meta property="og:image" content="/og-image.png" />
```

## audio/

Drop your background-music loop here as `guzheng-loop.mp3`. The music
toggle in the header is wired but silent without a file — see
`audio/README.md`.
