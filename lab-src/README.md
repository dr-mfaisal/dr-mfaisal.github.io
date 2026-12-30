# Learning lab source
The portfolio serves lab.html, lab.css, and the prebuilt js/lab.js. The live lab uses no API, no external CDN, and no AI service. Edit lab.html for lesson explanations, lab.css for layout, settings.js for examples, logic.js for algorithms, and app.jsx for React components. To regenerate the browser bundle, install Node.js LTS and open a terminal in this folder:
```
npm ci
npm test
npm run build
```
Then refresh the page and commit the updated js/lab.js alongside any source edits. Do not commit node_modules. The JS bundle contains open-source dependency license notices.

