# Academic portfolio update: publish from VS Code on Windows

This is a drop-in update for your existing dr-mfaisal.github.io repository. Do not create another repository or change the Pages publishing settings. The ZIP is not a website by itself: copy its contents, not the ZIP.

## 1. Open the repository you already cloned

1. Download the ZIP from the chat. In Windows File Explorer, right-click it and select **Extract All**.
2. Open VS Code. Choose **File → Open Folder** and select **Portfolio\dr-mfaisal.github.io**, the folder where you can already see index.html and styles.css.
3. In **Source Control** (Ctrl+Shift+G), make sure you have no unfinished edits before replacing files. Keep a separate backup outside the repository if you have edits you want to preserve.
4. In **Source Control → … → Pull, Push → Pull** (or command palette, **Git: Pull**), bring down any changes already made on GitHub. Do not force-push over a conflict.

## 2. Copy and preview

1. In File Explorer, open the extracted folder that directly contains **index.html**, **cv.html**, and **lab.html**.
2. Copy its contents into **Portfolio\dr-mfaisal.github.io**. Replace the earlier starter files with matching names if you have not customized them; otherwise use the VS Code diff to keep your custom changes. Leave your hidden .git folder alone.
3. In VS Code, open **Terminal → New Terminal**. If Python is installed on Windows, run:

   ```powershell
   py -m http.server 8000 --bind 127.0.0.1
   ```

   Open **http://localhost:8000/** in your browser. If the command is unavailable and you already have a trusted local preview extension, use it instead. Stop the Python server with Ctrl+C. Prefer HTTP preview over double-clicking HTML, since modules and fetch calls can behave differently with file URLs.
4. Test the CV and Lab menu links. Toggle dark mode, go to another page, then reload. On Home, pick another city and try the prayer table. If you test **Use my location**, you'll see a browser permission prompt. Denying access must leave the preset cities usable. Test small screen widths by narrowing the browser. Try the puzzle and at least one AI and quantum exercise.

## 3. Commit, push, and confirm

1. In **Source Control**, click a filename to review what changed. Then use **+** next to **Changes** to stage the release files. Do not include personal documents, photos you haven't chosen to publish, or dependency folders.
2. Enter `Add academic CV, local widgets, and learning lab` and select **Commit**.
3. Click **Sync Changes** or run **Git: Push** from the Ctrl+Shift+P command palette. You only need one. Saving and committing happen locally; pushing sends the commit to GitHub.
4. On GitHub, check **Actions → pages build and deployment**. After it succeeds, open **https://dr-mfaisal.github.io/** in a private browser window. You should see the CV and Learning Lab links. Check **/cv.html** and **/lab.html**. If you see the old site, check the run used the new commit and try Ctrl+F5. No Pages settings change is needed.

## Make it yours

- **Photo**: Create an `assets` folder in the repository. Place a small cropped image there as `portrait.jpg`, then replace the `<figure class="cv-photo">…</figure>` in cv.html with:
  ```html
  <img class="cv-photo" src="assets/portrait.jpg" alt="Portrait of Muhammad Faisal" width="128" height="160">
  ```
  Remove location metadata from the image if present. The existing CV page intentionally has no private phone number, email, or printable job-application PDF. Its **Print / save as PDF** button prints the public web CV only.
- **CSS**: Edit the light and dark tokens at the top and in the dark-palette block of styles.css. Keep the widget-specific rules in widgets.css and Lab rules in lab.css.
- **JavaScript**: theme.js handles saved appearance, widgets.js handles cities and live data, and cv.js handles printing. No server or API key is needed. Do not add any secret to a GitHub Pages repository.
- **React**: The Lab is isolated from the main page and CV. See the Lab source instructions below for future edits. Do not edit a generated bundle by hand.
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

- Edit lab.html for the lesson introductions and lab.css for the visual layout.
- Edit lab-src/settings.js for puzzle boards and examples, app.jsx for React components, and logic.js for the algorithms.
- Run the build again after editing, then commit the changed source files **and** js/lab.js. Never commit the node_modules folder.
- The Lab uses a locally bundled React runtime, no CDNs or AI services. The search puzzle uses breadth-first search; the quantum activity simulates measurement on a classical computer.
