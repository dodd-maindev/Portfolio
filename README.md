# Đào Đức Độ — Portfolio

The live source is in site/. Use Node.js 20 or later. Run `npm ci` once to install GSAP and Three.js. The build and dev server prepare the same-origin JavaScript files in site/media/.

- `node scripts.mjs` or `npm start` serves http://127.0.0.1:3000.
- `npm test` checks JavaScript syntax, local links and media.
- `npm run build` copies site/ into build/. Vercel uses vercel.json to publish build/.
- Edit the projects array in site/main.js to change the gallery. Store optimized images in site/media/.
- Edit site/index.html for the biography, experience and contact links. The email link opens the visitor’s mail app.

Scroll through the sticky opening sequence or use its arrow buttons. GSAP seeks a paused timeline driven by native scroll position. The optional Three.js layer loads on idle and draws on demand. Reduced motion keeps chapter navigation manual. Edit the studies object in site/main.js for project details.

The previous React source, public assets and server.js remain for reference. They are excluded from the new build. Use the earlier Git revision with its matching package files to run the previous version.

### Scroll diagnostics

Start the server and open http://127.0.0.1:3000/?fps in a foreground tab. Keep the viewport fixed and avoid interacting during the 20-second pass. The benchmark uses requestAnimationFrame timestamps during identical scripted scrolls down and back, with the wheel controller disconnected for reproducibility. It measures browser frame cadence, not guaranteed display presentation. The table shows FPS, 95th percentile frame time in ms, number of intervals over 50 ms and worst interval in ms. A resize or hidden tab invalidates the result.

Use the normal page to test wheel, keyboard and touch settling. The landing function in site/glide.js selects the next scene in the user's direction. It leaves reading areas free. Reduced motion bypasses the controller.
