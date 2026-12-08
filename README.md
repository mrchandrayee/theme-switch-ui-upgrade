# Theme Switch UI Upgrade

Complete runnable reconstruction of the uploaded 11.77-second video.

## Video elements recreated
- Title: THEME SWITCH UI UPGRADE
- Subtitle: HTML | CSS
- Basic Switch UI: white pill track, orange sun knob, navy night state and cyan moon.
- Premium Switch UI: 198px × 92px rounded toggle, inset track shadows, 66px orange gradient blob, sun/moon SVG icons, highlight layer.
- Footer: FOLLOW FOR MORE UI INSPIRATION
- Two dark code preview panels showing the readable HTML structure and CSS declarations.

## Source code transcribed from the visible editor
HTML structure:
```html
<div class="premium-switch">
  <input type="checkbox" id="theme">
  <label class="premium-toggle" for="theme">
    <div class="blob"></div>
    <span class="icon sun"><svg viewBox="0 0 24 24"></svg></span>
    <span class="icon moon"><svg viewBox="0 0 24 24"></svg></span>
    <span class="highlight"></span>
  </label>
</div>
```

Readable CSS values retained:
- `.premium-toggle`: width 198px; height 92px; background linear-gradient(145deg, #f8f8f8, #d9d9d9)
- `.premium-toggle::before`: inset shadows
- `.blob`: width 66px; height 66px; orange gradient `#ffc85a` to `#ed8b09`; shadow `7px 9px 12px rgba(0,0,0,.25)`

## Interactions
- Basic and Premium switches independently toggle between day and night states.
- Basic knob slides between sun and moon.
- Premium orange blob slides with smooth animation and changes the track from light to dark.
- Keyboard accessible and reduced-motion friendly.

## Run locally
No dependencies or build step:
```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Extraction note
The HTML structure and the displayed CSS dimensions, gradients, and shadows are readable in the video and preserved. Additional CSS and JavaScript are completed as a working reconstruction because the full original editor contents are not visible.
