# Learning Lab update
1. In VS Code, open your existing dr-mfaisal.github.io folder. If it has pending edits, save or commit them first and back up any customized Lab files.
2. Extract the ZIP separately. Copy the contents into the repository, keeping js/ and lab-src/ as folders. Merge them with the existing folders; replace matching Lab files only. No home page, CV, or widget files are included.
3. Preview locally (py -m http.server 8000 --bind 127.0.0.1, then http://localhost:8000/lab.html). Click each New button. Maze Reset restarts the current board; New maze picks a different one.
4. In VS Code Source Control, stage, commit with "Add dynamic lab challenges", and Sync Changes. After the Pages build succeeds, reload /lab.html.
5. For future React edits, run npm ci, npm test, npm run build from lab-src. The packaged bundle is already built, so these steps are not required to install this update. Do not commit node_modules.
