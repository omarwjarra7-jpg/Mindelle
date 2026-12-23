# Mindelle

## Run in VS Code
1. Install Node.js 20.6 or newer. Extract the ZIP, then File > Open Folder > `Mindelle`.
2. In the terminal run `npm start` and open http://localhost:3000. There is nothing to install.

## Connect the AI
Copy `.env.example` to `.env`, add your API key, then run `npm run dev`. Never commit `.env`.
Without a key, chat gives a labelled demonstration reply. API use is billed by the provider, so set a spending limit.
To switch provider, edit `provider()` in `backend/server.js`.

## Files
Keep everything inside this folder and save with Ctrl/Cmd+S. Page: `public/`. Tests and daily items: `public/js/tests.js`. Languages: `public/js/translations.js`.
Assessments, results text and daily items are in English only; the interface is in five languages.

## Publish
1. Push the folder to a private GitHub repository.
2. On Render or Railway, create a Node web service from it. Build command `npm install`, start command `npm start`.
3. Add `AI_API_KEY` and `AI_MODEL` in the host's environment settings.
A static-only host can serve `public/`, but chat stays in demo mode.

## Domain and HTTPS
1. Check `mindelle.com` at a registrar (Cloudflare, Namecheap, Porkbun). It may be taken; try `mindelle.app` or `getmindelle.com`, and check trademarks.
2. Buy it, add it under the host's custom domains, and create the DNS records the host shows.
3. The host issues HTTPS once DNS resolves. Confirm the padlock appears.

## Updates
`git add . && git commit -m "Update" && git push`, and the host redeploys if auto-deploy is on.

## Before going public
Add a privacy policy, have translations reviewed and strengthen rate limiting (behind a proxy, visitors share one limit). Crisis keyword detection is a basic safety net and will miss things.

## Phase 2: Discover Yourself
`#discover` (code in `public/js/discover.js`) adds:
- A personality map of the five assessment areas. Solid circles are completed; select one for its latest result.
- A value-ranking exercise.
- A strength picker showing how each strength can be overused.

Its own text is in five languages; assessment results shown inside the map are still English. Choices are saved in this browser and removed by "Erase my data". Earlier results, notes and chats use the same storage as before.

To upgrade, stop the server, copy your `.env` into the new folder, and run it on the same address and port so saved data appears.

## Version 3: run with Live Server
Extract, open the `Mindelle` folder in VS Code, right-click `index.html` and choose **Open with Live Server**. No npm is needed.
Fixes the blank page in earlier versions, adds the Psychology Library (`#library`) and more homepage sections.
Under Live Server the chat is in demo mode. For real AI, follow "Connect the AI" above and use http://localhost:3000. The two addresses keep separate saved data.
Still English only: assessment questions, results and daily entries.

## Version 4
- **AI replies:** earlier versions showed one fixed sentence whenever the backend or key was missing. That is replaced by a connection status.
  To get real replies: copy `.env.example` to `.env` (not `.env.txt`), add `AI_API_KEY`, run `npm run dev`, and keep it running. Live Server pages connect to it on port 3000.
- **Arabic:** assessment content, results and daily entries. French, Spanish and German content is still English.
- **14-day plan:** start it from a result; track it in My journey. It advances when you mark a day done, so pausing needs no action. One plan at a time.
- **Dark mode:** button in the header.
There are no accounts; data stays in one browser.
