# Muhammad Faisal | Academic portfolio

This is a drop-in update for your existing dr-mfaisal.github.io repository. Do not create another repository or change the Pages publishing settings. The ZIP is not a website by itself: copy its contents, not the ZIP.

## Publish from VS Code

See [START_HERE.md](START_HERE.md) for the Windows copy, preview, commit and sync steps. This release adds a rotating [Learning Lab](LAB_UPDATE.md) and a small 3D scene panel above Weather & prayer times. The CV and existing theme and widget code are unchanged.

## Make it yours

- **Photo**: Create an `assets` folder in the repository. Place a small cropped image there as `portrait.jpg`, then replace the `<figure class="cv-photo">…</figure>` in cv.html with:
  ```html
  <img class="cv-photo" src="assets/portrait.jpg" alt="Portrait of Muhammad Faisal" width="128" height="160">
  ```
  Remove location metadata from the image if present. The existing CV page intentionally has no private phone number, email, or printable job-application PDF. Its **Print / save as PDF** button prints the public web CV only.
- **CSS**: Edit the light and dark tokens at the top and in the dark-palette block of styles.css. Keep the widget-specific rules in widgets.css and Lab rules in lab.css.
- **JavaScript**: theme.js handles saved appearance, widgets.js handles cities and live data, and cv.js handles printing. No server or API key is needed. Do not add any secret to a GitHub Pages repository.
- **React**: The Lab is isolated from the main page and CV. See the Lab source instructions below for future edits. Do not edit a generated bundle by hand.
- **Homepage animation**: Edit `ambient.css` for the palettes and `ambient.js` for scene timing, motion and forms. It uses local Canvas drawing, stops offscreen, and starts still when reduced motion is enabled. No API, CDN or build is needed.
- **External data**: Weather is from [Open-Meteo](https://open-meteo.com/en/docs) (free tier for noncommercial use; subject to limits). Prayer times are calculated by [AlAdhan](https://aladhan.com/prayer-times-api), method 4 (Umm Al-Qura), and may differ from your mosque's posted schedule. The data calls are ad-free and do not require keys. Visitor coordinates are requested only when the visitor chooses their location; the page keeps it only in memory for refresh and clears it when a preset city is selected or the page is closed. The weather service receives approximate coordinates for the forecast. Check the free-tier terms before repurposing the site commercially.
- **Git**: [VS Code source control quickstart](https://code.visualstudio.com/docs/sourcecontrol/quickstart) and [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart).


## Modify the React Lab later (optional)

The included js/lab.js is already built, so Node.js is not needed to preview or publish this release. For future Lab changes, install Node.js LTS if needed. Open a VS Code terminal in the repository root and run:

```powershell
cd lab-src
npm ci
npm test
npm run build
cd ..
```

- Edit `lab.html` for page copy and `lab.css` for layout. Edit `lab-src/library.js` for mini-lectures and practice questions, `lab-src/collection.jsx` and `extra-games.js` for game components and board rules, `lab-src/app.jsx` for React components, `lab-src/challenges.js` for maze and classification generators and quantum challenges, `lab-src/settings.js` for fallback examples and measurement defaults, and `lab-src/logic.js` for shared algorithms.
- Run the build again after editing, then commit the changed source files **and** js/lab.js. Never commit the node_modules folder.
- The Lab uses a locally bundled React runtime, no CDNs or AI services. The search puzzle uses breadth-first search; the quantum activity simulates measurement on a classical computer.
