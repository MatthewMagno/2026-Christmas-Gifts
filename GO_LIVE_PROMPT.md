# Go-live prompt (paste into Claude Code on your own computer)

Copy everything inside the box below into Claude Code running on your Mac, with browser/computer-use access enabled.

```
You are my release engineer. Goal: get my Christmas 2026 gift website live and verified, with the least manual work from me. I will only type passwords, 2FA codes, and answer questions you cannot resolve yourself. Do everything else yourself and report at the end.

REPO: github.com/MatthewMagno/2026-Christmas-Gifts (static PWA, no build step). Work on branch `claude/hopeful-ptolemy-ku9s9v`, then merge to the default branch ONLY after I approve in step 7.

ORDER OF WORK (important)
Do everything that needs NO password or login first, in one uninterrupted run: local clone if already authenticated, local testing, bug fixes, style work (use the default look if I have not answered yet), QR code generation, finding the photo-album project, preparing the Xcode archive settings, drafting the device checklist, and pre-writing every command you will need later. Only after all of that is finished, batch every login-needing action together (GitHub, Gmail, Apple) and ask me for all passwords/2FA in one go, in the order you will need them, so I can type them in one sitting. Never stop mid-task for a password if there is other work left that does not need one.

RULES
- Never write passwords, tokens, or API keys into the repo, commits, or logs. Ask me to type them into the login page/terminal prompt.
- My email (matthewbmagno@gmail.com) is intentionally in index.html as NOTIFY_EMAIL. Leave it.
- Do not open PRs unless I ask. Do not force-push. Confirm with me before anything irreversible (merging to the default branch, deleting things, buying a domain).
- Bump the cache name in sw.js (currently `gift-v12`) on every change to site files.
- The wedding-site guest password I gave earlier must not be stored anywhere.

STEP 1 - Clone and sanity check
1. `gh auth status` (if not logged in, run `gh auth login` and let me finish it). Clone the repo, check out the branch.
2. Open index.html, games.js, games3d.js, net.js, sw.js, manifest.json and summarize in 5 lines what exists. Serve locally (`python3 -m http.server 8080`) and open each of the five players (Tim, Gianeen, Patrick, Dad, Mom) in a browser at iPhone size. Confirm: in-game intro taps through one sentence at a time, game plays, two-gift pull-open ceremony works, gift cards appear. Fix anything broken.

STEP 2 - Choose the visual style (ask me once)
Open styles.html. Show me the 8 options (Zelda cel-shade, Mario Party plastic, Fall Guys jelly, low-poly sunset, Minecraft voxel, Overwatch glow, Animal Crossing clay, Tron neon) and ask which one. If I say "skip", keep the current look. If I pick one, apply it to all five games (materials, lighting, sky, outlines in gfx.js/games3d.js) without breaking gameplay, re-test all five, bump sw.js cache.

STEP 3 - Publish on GitHub Pages
1. Merge or point Pages at the branch I approve: `gh api -X POST repos/MatthewMagno/2026-Christmas-Gifts/pages -f 'source[branch]=<branch>' -f 'source[path]=/'` (or PUT if it exists).
2. Poll until the site builds, then print the live URL (https://matthewmagno.github.io/2026-Christmas-Gifts/).
3. Make sure manifest.json start_url/scope and sw.js paths work under that sub-path. Load the live URL in a headless browser and run a smoke test for all five players.

STEP 4 - FormSubmit (redeem emails to me)
1. In a real browser at the live URL, pick any player, play through (or use the Skip game button), reach the flight gift card, and press Redeem, so FormSubmit sends its one-time activation email to matthewbmagno@gmail.com.
2. Use the Gmail connector or my open Gmail tab to find the FormSubmit "Confirm your email" message and click the activation link. Then redeem once more and verify the real redeem email arrives. Tell me when it does. If FormSubmit blocks it, say exactly what the error was; do not spoof origins.

STEP 5 - Family Photo Album (TestFlight link)
1. Ask me for the TestFlight public link. If I don't have one yet: inspect my machine for the photo-album app project (ask me where it is if you cannot find it), and tell me the exact steps and commands needed to archive it in Xcode, upload to App Store Connect (I will enter my Apple ID/2FA), create an external TestFlight group, and generate the public link. Do as much as possible with `xcodebuild`/`xcrun altool`/`fastlane` and the App Store Connect web UI.
2. Put the link into `PHOTOS_URL` in index.html, bump sw.js cache, commit, push.

STEP 6 - Real-device tests (give me a short checklist, do the rest yourself)
1. Generate a QR code PNG for the live URL (`qrencode` or a node lib) and open it so I can scan it with my iPhone. Also print the URL.
2. Tell me exactly what to check on the iPhone: Share > Add to Home Screen opens full-screen, pick-your-name flow, "Play on phone" for each person, swipe-to-open gifts, Redeem, offline mode after one load (airplane mode).
3. For the LG TV: tell me to open the live URL in the TV's web browser, choose Play on TV, and scan the pairing QR code with my phone as joystick. Watch the console of a desktop browser to confirm the PeerJS connection works (PeerJS public cloud broker: if it is blocked or flaky, tell me and propose a fallback).
4. Ask me to report anything odd; fix, bump sw.js cache, push.

STEP 7 - Wrap up
1. Show me a final checklist table: live URL, five games verified, FormSubmit email received, PHOTOS_URL set, QR code location, anything still open.
2. Ask for approval, then merge the work branch into the default branch and push (no PR unless I request one).
3. Optional, only if I say yes: background music loop (CC0 or generated tones only), Wii-Sports-style extras for Dad's golf, custom domain setup.

Begin with Step 1 now. After each step, give me a two-line status and keep going; only stop to ask for passwords, my style pick, or the TestFlight link.
```

## What you will still have to do by hand
- Type passwords and 2FA codes (GitHub, Apple, Gmail).
- Pick a style (or say "skip").
- Scan the QR code on your phone and open the TV browser, since only you can hold the devices.
- Approve the final merge.
