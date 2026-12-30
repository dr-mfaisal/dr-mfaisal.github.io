# Portfolio update: Learning Lab and 3D scenes

This ZIP updates your existing **Portfolio\\dr-mfaisal.github.io** repository. It is not a new site or a full backup. It does not replace your CV, shared theme, weather or prayer-time code. GitHub Pages settings stay as they are.

## 1. Put the files in your existing repository

1. In VS Code, open **File → Open Folder → Portfolio\\dr-mfaisal.github.io**. Confirm that you can see `index.html` and `lab.html` directly inside it.
2. Press **Ctrl+Shift+G** to open Source Control. If you have work in progress, commit it or back it up separately before copying. When the working tree is clean, use **Ctrl+Shift+P → Git: Pull** to bring down any edits already on GitHub.
3. In Windows File Explorer, right-click the downloaded ZIP and select **Extract All**. Open the extracted folder that contains this guide and the website files.
4. Copy the files and folders into **Portfolio\\dr-mfaisal.github.io**, merging folders with the same names. Replace matching files only if you haven't customized them; otherwise keep a copy of your local version and compare before merging. For a customized homepage, use VS Code's **Select for Compare** on the old file and **Compare with Selected** on the new one to keep your edits. Do not copy the ZIP itself into the repository. Do not touch the hidden `.git` folder.

If you already personalized `index.html` and want to keep your copy, merge only these changes from the supplied version:
- In `<head>`, copy the `ambient.css` link and deferred `ambient.js` script.
- In `<main>`, copy the entire section with `id="ambient"` just before the section with `id="local-info"`.
- Optionally copy the updated description under **Computer Science Learning Lab**.

## 2. Preview before you publish

In VS Code, select **Terminal → New Terminal**, and run this from the repository root if Python is installed:

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Open <http://localhost:8000/> in your browser. If you don't have Python, use a local VS Code preview extension you already trust. Stop the server with **Ctrl+C** when finished. No Node.js or npm is needed for this update because the React bundle is included.

- **Home:** Try **Next scene** and **Pause animation**. Turn on dark mode, narrow the window to phone width, and make sure the homepage text and CV link still work.
- **Lab:** Open it from the menu. Try the refresh/shuffle controls in all three sections, then reload the page. Try more than one type of game, read a mini-lecture, and submit a practice answer.

## 3. Commit and publish

1. Press **Ctrl+Shift+G**. Review the diffs, then click **+** beside **Changes** to stage the website files and README. Do not stage ZIPs, personal documents or `node_modules`.
2. Type `Expand Learning Lab and add rotating 3D scenes` in the Source Control message box **before** clicking **Commit**. If a `COMMIT_EDITMSG` tab opens, enter that message on the first line, press **Ctrl+S**, then close the tab with **Ctrl+W**.
3. Click **Sync Changes**. Saving and committing happen on your local drive; syncing uploads the commit to GitHub.
4. Check **Actions → pages build and deployment** on GitHub. When it succeeds, open <https://dr-mfaisal.github.io/> and <https://dr-mfaisal.github.io/lab.html>. If you still see the old version, press **Ctrl+F5**.
