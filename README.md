# Garden Notes

My garden journal and planner for Amesbury, MA (Zone 6a). It has Today, Seeds, Calendar, Log, Yard, Water and Guides tabs.

It's set up the same way as the Hubbardston Ice Fishing Derby site:
- **GitHub Pages** serves the files in this folder.
- **Firebase** handles Google sign-in, saving progress (Firestore) and, optionally, photos (Storage). It loads from Google's servers, using SDK 10.12.2, the same version as the derby site.

This repo is public, so anyone can read the page code (the seed plan and guide text). Your logs, progress and photos are not in the repo. They sit in Firestore, and only the emails listed in the rules can read or change them.

## Features borrowed from the derby and Family Recipes sites
- **Phone app:** `manifest.json`, the icons and `sw.js` let you install it to your home screen. It opens with weak signal in the yard.
- **Live sync:** When anyone signed in saves, the other phones update within seconds.
- **Easy edits:** Seeds, reminders and guides live in `data.js`. Edit it on GitHub (pencil icon) and copy an existing line to add one, the same way as `recipes.js`.
- **Sharing:** Public-ready guides have a Share button with a direct link (`#guides/g-rain`), and links show a preview card using `og-image.jpg`. The preview links assume the repo is named `garden-notes`. If yours is different, update the `og:` lines in `index.html`.
- **Updating the offline copy:** After a big change, bump `garden-shell-v1` to `-v2` in `sw.js` so phones pick up the new copy.

## Files
| File | What it is |
|---|---|
| `index.html` | The app |
| `data.js` | Seeds, reminders, questions and guides. **Edit this one for content** |
| `manifest.json`, `sw.js`, icons, `og-image.jpg` | Phone app, offline copy, link previews |
| `fb.js` | Firebase connection: sign-in, load and save, photos |
| `firebase-config.js` | **Fill in** your new Firebase project's web config |
| `firestore.rules`, `storage.rules` | Who can read and write. **Put your email(s) in both** |

## Setup (one time)
1. **New Firebase project.** Create one just for the garden, separate from the derby's. Go to [console.firebase.google.com](https://console.firebase.google.com) and choose Add project.
2. **Web app config.** In Project settings, then Your apps, add a Web app. Copy its config into `firebase-config.js`.
3. **Google sign-in.** In Authentication, then Sign-in method, enable Google. Under Settings, then Authorized domains, add `j24richards.github.io`, plus your custom domain if you use one.
4. **Database.** In Firestore Database, choose Create database in production mode, US location. Open the Rules tab, paste in `firestore.rules` with your email filled in, and publish.
5. **Turn on GitHub Pages.** In this repo's Settings, then Pages, deploy from the `main` branch, `/ (root)`. The site goes live at `https://j24richards.github.io/<repo-name>/`.
6. **Custom domain (optional).** Add a `CNAME` file like the derby site has, and point the DNS at GitHub.
7. **Move your data.** On the old Claude page, open Guides and tap Copy backup. On the new site, sign in, then use Guides, then Restore.

## Photos (optional, later)
Cloud Storage for Firebase needs the pay-as-you-go Blaze plan. It still has a no-cost usage level, but you need a card on file.
1. Set a budget alert.
2. In Storage, choose Get started, then paste in `storage.rules`.
3. Set `photosEnabled = true` in `firebase-config.js`.

## Adding family members
Everyone listed shares one garden (`gardens/main`). Add their Google email to the list in both rules files, like this:
`request.auth.token.email in ['j24richards@gmail.com','them@gmail.com']`
Then paste the file into Firebase console > Firestore Database > Rules and click Publish. Do the same for Storage rules if photos are on.
