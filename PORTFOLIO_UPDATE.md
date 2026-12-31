# Portfolio update: sticky menu, weather card and color scenes

This update is for the existing `Portfolio\dr-mfaisal.github.io` repository, after the rotating Learning Lab release. It does not change GitHub Pages settings, weather providers, prayer times, or the Learning Lab activities.

## Install in VS Code on Windows

1. Open your existing `Portfolio\dr-mfaisal.github.io` folder in VS Code. Save or commit any work in progress, then run **Git: Pull** from **Ctrl+Shift+P** to bring down any newer edits.
2. Download the ZIP and choose **Extract All** in File Explorer. Open the extracted folder that directly contains `index.html`, `cv.html` and `lab.html`. Copy its **contents** into the repository. Replace matching files only if you have not customized them; otherwise use **Select for Compare** and **Compare with Selected** in VS Code to merge your edits. Keep your existing styles, weather files, Lab bundle and any photo. If you already added a photo, keep your own `<img class="cv-photo" …>` when merging `cv.html`.
3. Preview with **Terminal → New Terminal**, then run `py -m http.server 8000 --bind 127.0.0.1` if Python is installed. Open <http://localhost:8000/>. No installation or npm build is needed.
4. Open **Source Control** (**Ctrl+Shift+G**), review the changes and stage them. Type `Keep navigation visible and add a movable weather card` in the commit message box. Click **Commit**, then **Sync Changes**.
5. Check [GitHub Actions](https://github.com/dr-mfaisal/dr-mfaisal.github.io/actions). When the Pages workflow succeeds, open the live [home](https://dr-mfaisal.github.io/), [CV](https://dr-mfaisal.github.io/cv.html) and [Lab](https://dr-mfaisal.github.io/lab.html). If the browser shows an old version, press **Ctrl+F5**. If the run says **Queued**, there is no need to commit or sync again.

## Preview checklist

- On all three pages, scroll and make sure the top menu stays visible. On Home, click Research or Teaching and check that the heading is not under the menu.
- Compare the floating card’s temperature with the main weather panel. Choose Karachi in the main panel and check that both show the same forecast. Try refresh, dragging and close/reopen. Check the card at phone width.
- Under **Geometry in motion**, use **Next scene** to view all three color palettes and **Pause animation** to stop movement.
- On the CV, check Education, the 15-course teaching figure and the photo area. **Print / save as PDF** still prints the public CV only. It does not publish your private application CV or personal contact details.

## Edit later

- `sticky-nav.css` styles the bar. `sticky-nav.js` measures it so links bring headings into view below the bar.
- `floating-widget.js` contains the local quote collection. `floating-widget.css` styles the card. The card reuses the existing weather panel; it does not request location or start a separate forecast.
- `ambient.css` controls the colors; `ambient.js` controls scene timing and motion. Existing reduced-motion behavior stays in place.
