# califow.github.io

Portfolio site for Califo, Roblox developer (systems, combat & VFX, UI). Static HTML/CSS/JS, served by GitHub Pages.

## Structure

- `index.html`: the whole page
- `assets/css/style.css`, `assets/js/main.js`
- `assets/img/`: covers (JPG), badges, `og.png` (Discord/X link preview, 1200×630), `favicon.svg`
- `assets/video/`: clips (MP4 H.264, muted, 5 to 20 s, ideally under 6 MB each)

## Adding a clip

Every empty media box is a `<figure class="media slot">` marked with a `<!-- TODO clip -->` comment. Replace it with:

```html
<figure class="media">
  <video data-autoplay muted loop playsinline preload="metadata"
         poster="assets/img/clip-name.jpg" src="assets/video/clip-name.mp4"></video>
</figure>
```

Keep `media-main` on the first figure of a project. Clips autoplay only while visible, and show controls instead when the visitor prefers reduced motion.
