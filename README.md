# Ravishankar Singh | Developer portfolio

Extract the entire folder. Open index.html in a browser to use the built site offline. Keep all four HTML files together. Framer Motion is bundled into each document. Reduced motion disables entrances and starts the canvas paused.

## Edit in VS Code

1. Open the extracted portfolio folder in VS Code. Use a current Node.js LTS release with npm.
2. In the integrated terminal run `npm ci` once to install the pinned dependencies.
3. Open content.js and find EDIT PROJECT LINKS HERE. Each project has its own two fields.

    githubUrl: "",
    liveDemoUrl: "",

Paste your project's real HTTPS repository address between the first pair of quotes and its live site between the second pair. Keep the commas. Leave either string empty to keep that button disabled. Valid HTTPS links open in a new tab after rebuilding. The GitHub profile in the footer is independent.

4. Save, run `npm run build`, then reopen or refresh index.html. Check Projects under Implementation notes and open a card to check its dialog. Repeat the build after every source change.

## Files

- content.js contains trusted portfolio text and URLs. Use plain text for descriptions.
- portfolio.js renders navigation, page content and dialogs.
- style.css handles responsive layouts and system light/dark preferences.
- motion.js contains Framer Motion transitions. knot.js draws the interactive 3D canvas.
- ravi.jpeg is the original portrait. Replace it with a JPEG and rebuild to change it.
- build.mjs generates index.html, projects.html, experience.html and profile.html using esbuild. Direct edits to generated files are overwritten.
- package.json and package-lock.json define the build dependencies. The bundled licenses are in THIRD-PARTY.txt.

If a managed browser blocks file URLs, run `python3 -m http.server 8000 --bind 127.0.0.1` from the folder with Python 3 available. Visit http://127.0.0.1:8000/index.html and stop the server with Ctrl+C.
