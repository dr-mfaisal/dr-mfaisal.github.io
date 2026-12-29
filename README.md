# Muhammad Faisal · Academic portfolio

A static homepage for teaching and research. It needs no framework, JavaScript, extensions, or build command.

## What lives where?

- **Download / Extract All:** the files are on your Windows drive.
- **Clone:** Git creates a second local folder with a connection to your GitHub repository. Do your ongoing editing in the cloned folder, not the extracted ZIP.
- **Save (Ctrl+S):** only updates the local file.
- **Commit:** takes a named snapshot in local Git. This does not upload it.
- **Push:** uploads those commits to your GitHub repository. GitHub Pages serves the published site from the configured branch.
- **Pull:** copies new commits from GitHub into your local folder. If you used GitHub's web editor on another device, pull before editing here.

## First setup (Windows)

1. Open GitHub in your browser and sign in there first. Find your exact username in the avatar menu under **Your profile** or at the end of your profile URL. You don't have to sign in to VS Code to write or preview the files. If VS Code or Git Credential Manager launches a browser sign-in during the first push, complete it there using the same account. Don't paste your password or a token into VS Code's terminal.
2. In VS Code choose **Terminal → New Terminal** and type `git --version`. If Git isn't recognized, install **Git for Windows** from <https://git-scm.com/install/windows>, then close and reopen VS Code and rerun the command.
3. In your browser, go to <https://github.com/new>. Set **Owner** to your personal account. Enter `YOUR-USERNAME.github.io` as the repository name, using your real GitHub username. Select **Public**, turn **Add README** on, and choose **Create repository**. If this exact repository already exists, use it rather than creating another; inspect its contents before replacing any file.
4. Open the repo's **Code** tab and choose the green **Code** button. Under **HTTPS**, copy the URL ending in `.git`.
5. In VS Code press **Ctrl+Shift+P**, choose **Git: Clone**, paste that address, and press Enter. When asked where to clone, select a parent folder such as **Documents**. Git creates its own named folder, for example `Documents\YOUR-USERNAME.github.io`. Choose **Open** when asked to open the clone.
6. In File Explorer right-click the starter ZIP and select **Extract All**. Open the extracted folder; copy `index.html`, `styles.css`, and optionally this `README.md` into the *root of the cloned folder*. Copy the files, not the enclosing ZIP or enclosing folder. Allow replacing the default GitHub README only if it's the empty starter README. In VS Code Explorer, verify that `index.html`, `styles.css`, and `README.md` sit side by side. Keep any hidden `.git` directory intact.
7. Double-click `index.html` from File Explorer to preview it. Narrow the browser window, test the menu, and click the profile and DOI links. Before pushing, verify that you want everything shown to be public, including the award wording, affiliation, and profile links. No personal contact information, clinical/student data, private documents or full CV is included.

## Commit, push, and enable the website

1. In VS Code press **Ctrl+Shift+G** to open **Source Control**. Under **Changes**, click the **+** next to the three intended files (or the section's **+** if those are the only changes). The files should move under **Staged Changes**. Review the changes by clicking the filenames.
2. Enter `Build initial academic portfolio` in the message box and select **Commit**. If Git asks you to identify yourself, go to **Terminal → New Terminal**, set a commit name with `git config user.name "Muhammad Faisal"`, and set a commit email with `git config user.email "PASTE-YOUR-EXACT-GITHUB-NOREPLY-EMAIL"`. Use the exact no-reply address displayed in your GitHub **Settings → Emails** if you want to keep your personal email out of public commit metadata. Then commit again. These commands apply only to the current repository.
3. In the Source Control **…** menu select **Push** (or select **Sync Changes** when your remote is current). Approve the browser authorization prompt if prompted; switch back to VS Code and wait for push to finish. Refresh the GitHub repo's **Code** tab to make sure `index.html` and `styles.css` are there.
4. In the GitHub repo choose **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Select **main**, then **/ (root)**, then **Save**. If the repo uses another default branch, select that branch instead.
5. Wait for the Pages deployment to finish, then visit `https://YOUR-USERNAME.github.io/`. If the check takes a few minutes, open **Actions** to see deployment progress; GitHub notes that publishing can take up to 10 minutes. Open the URL in a private browser window and check it on your phone before putting it on the CV.

For later changes, use **edit → preview → stage → commit → push**. GitHub Pages updates from the published branch. If you see a 404, check the Pages source and make sure the filename is lowercase `index.html` at the branch root. If the page is unstyled, check that the filename is exactly `styles.css` and is beside `index.html` in GitHub's Code tab.

## Design references

- [Jacob Steinhardt, UC Berkeley](https://jsteinhardt.stat.berkeley.edu/): put the academic role up front and give teaching and publications distinct navigation.
- [Carolyn Penstein Rosé, Carnegie Mellon](https://cp3a.github.io/): use a short research biography and let the publications index point to Scholar.
- [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart) · [VS Code repositories and remotes](https://code.visualstudio.com/docs/sourcecontrol/repos-remotes).

The next additions worth making are a public-safe CV PDF, a fuller teaching case study, and a focused research page. Add those only after the basic site is live; the starter intentionally avoids dashboards, contact forms, and live APIs.
