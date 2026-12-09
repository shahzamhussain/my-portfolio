# Shahzam Hussain — Portfolio

A responsive, single-page portfolio for Shahzam Hussain, MEP Supervisor. The visual direction is a building-systems field console: a dark, atmospheric 3D hero gives way to warm technical editorial sections, a chronological work/education timeline, verified capabilities, and a direct contact workflow.

## Run locally

The site uses browser ES modules for Three.js, so serve the folder over HTTP rather than opening `index.html` directly. On Windows, use the included PowerShell server:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Open [http://localhost:8765](http://localhost:8765). Stop the server with `Ctrl+C`. To choose another port, add `-Port 8081`.

Three.js and GSAP are loaded from jsDelivr, and the typefaces are loaded from Google Fonts; an internet connection is needed for those assets. If GSAP is unavailable, the page uses the browser's IntersectionObserver for section reveals. If WebGL or Three.js is unavailable, the text and all site sections remain usable. The contact form validates fields in the browser and hands the message to the visitor's default email application; it does not send or store form data on a server.

## Project files

- `index.html` — semantic page structure, metadata, navigation, and content.
- `styles.css` — responsive layout, visual system, motion, and reduced-motion handling.
- `app.js` — menu, scroll indicator, cursor, scroll reveals, form validation, and procedural Three.js scene.
- `serve.ps1` — small local static-file server for Windows PowerShell.
- `assets/background-particles.mp4` and `assets/background-poster.jpg` — site-wide background video and fallback image.

The 3D mechanical core is built from Three.js primitives, so no external model is required. Blender is not required to run this version. A custom GLB/GLTF model can be added later if a supplied asset better represents the work.

The site-wide video background uses a 720p MP4 and poster image from [Pexels](https://www.pexels.com/video/purple-dots-in-darkness-12920706/) by Crazy Motions, under the [Pexels License](https://www.pexels.com/license/).

## Content accuracy

Education, employers, dates, languages, and capabilities are taken from the supplied CV. The current FDE course at Adversity is included as stated in the project brief; its details were not supplied. Project samples, GitHub, and LinkedIn were not provided, so the project area is an explicit placeholder and those profile links are not fabricated. CNIC, passport number, date of birth, and street address are omitted from this public portfolio. The CV's experience dates and wording are otherwise retained; review them before publishing if they need correction.