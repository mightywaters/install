# Install

A mobile web app for delivering and installing framed art. It has today's stops, a checklist for loading the van, the hanging plan and client sign-off with a finger signature.

## Put it online (GitHub Pages)
1. Create a repository and upload every file from this zip to the top level.
2. Go to **Settings → Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, then click **Save**.
3. Open the link GitHub gives you on your phone. Then:
   - **iPhone:** tap Share → **Add to Home Screen**.
   - **Android:** tap ⋮ → **Install app**.

Once it's added to the home screen, it opens full screen with the Install icon and keeps working with no signal.

## What it does
- **Calendar:** tap the date at the top of the day screen to open a month calendar. Days with stops are pink, with a count. Tap any day to go straight to it, or type a date in the box under the calendar.
- **Stops:** schedule stops by day, with the number of artworks to deliver, the address, a directions button, the on-site contact (call, text, email), wall type and access notes.
- **Load the van:**
  - Tick off each piece as it's loaded.
  - Take condition photos and add notes.
  - Each tool and supply has a box for the name of whoever is bringing it. Set your name in Settings to claim items with one tap.
- **Hanging plan:**
  - Enter the wall width, the center line (57″ by default) and the gap between pieces. Pieces are spaced automatically and centered, or you can place each one by hand.
  - For each piece, enter the hanger drop and choose one hook or two D-rings. The app works out the hook height, how far each hook is from the left wall, and the height of the top of the frame. It accepts measurements like `24 1/2`.
  - Includes an on-site checklist.
- **Sign-off:**
  - After photos, three confirmations, a printed name and a finger signature. The signature pad uses signature_pad and is sharp on high-resolution screens. The page doesn't scroll while signing.
  - Done stays locked until everything is filled in.
  - The record saves the signature, name, date and time, job number and photos.
- **Client copy:** a one-page PDF (photos, confirmations, signature) sent by email or text through the phone's share sheet. If there's no signal, the copy waits and the app reminds you to send it once you're back online.

## Where data lives
Everything is saved on the phone: job details in browser storage and photos in the phone's database. Nothing is sent to a server.

- **Sharing with a teammate:** on a stop, tap **Share** to send the job as a file. Your teammate taps **Import a shared job**. Names next to tools, loaded pieces and details are merged in. Photos stay on the phone that took them.
- **Backups:** Settings → **Export backup** saves everything to a file. Use **Import** to restore it or move to a new phone.
- **Live syncing** between phones (everyone seeing changes instantly) would need a small backend, such as Firebase or Supabase. That's the natural next step if the crew grows.

## Files
| File | What it is |
|---|---|
| index.html | The page |
| styles.css | Colors, type and layout |
| app.js | All app logic |
| signature_pad.umd.min.js | Signature pad library (MIT) |
| jspdf.umd.min.js | PDF library (MIT) |
| sw.js | Lets the app work offline |
| manifest.webmanifest | App name, colors and icons for "Add to Home Screen" |
| icon.svg, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png, favicon-32.png | The app icon |

## Updating
After changing any file, open `sw.js` and bump `VERSION` (for example `install-v2`). Otherwise phones keep the old saved copy.

## Note on signatures
E-signatures are generally valid in the US under the ESIGN Act and state laws. The sign-off records a confirmation statement, the printed name, the time and the job details. This is not legal advice. Check with a lawyer for anything high-stakes.
