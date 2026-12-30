# Ten-Forward: recipes and Cook mode

A small, private recipe app for iPhone, iPad and Mac. The whole app is
`index.html`; there is no server. Colors come from photos of the Ten Forward
set in *Star Trek: The Next Generation*; the layout follows NinjaBudget. The font
is Plus Jakarta Sans, kept in `fonts/` with its license.

## What it does

- **Recipes** with a photo, ingredients, steps and notes, plus search.
- **Paste a recipe:** in a new recipe, paste the whole text and the app sorts it
  into name, ingredients, steps and notes for you to check before saving.
- **Cook mode** shows large text, lets you tick off ingredients and steps
  (the next one scrolls into place; side by side, each column scrolls on its
  own), lists ingredients in the order the steps use them, and
  keeps the screen on. The label under the recipe name says whether the screen
  is actually being held on.
- **Adjustable ingredient:** in the editor, turn on "Adjust this in Cook mode"
  for one ingredient, usually the meat. In Cook mode, change its weight and the
  other amounts rescale. The saved recipe doesn't change. A range such as
  4-5 lb counts as its midpoint.
- **Sync** between devices through GitHub, encrypted, behind one passphrase.
- **Backup** to a file, and restore from it.
- **Works offline** once it has been opened online. Edits sync later.

## Where it lives

GitHub Pages serves the app from this repo's `master` branch at
**https://jsnitkov.github.io/ten-forward/**. Pushing to `master` redeploys it.

- **iPhone or iPad:** open that address in Safari, then Share, Add to Home Screen.
- **Mac:** open it in Safari, then File, Add to Dock. In Chrome, use the install
  button in the address bar.

Always open it from that icon, so each device keeps one copy of the recipes.

## How sync works

Encrypted recipes are stored in a separate public repo,
`jsnitkov/ten-forward-data`:

- `vault.json` holds the recipe text and the GitHub token used for saving.
- `photos/` holds one encrypted file per photo.

Everything is encrypted on the device (AES-256-GCM, with a key derived from the
passphrase by PBKDF2-SHA-256, 1,000,000 rounds). If two devices change the same
recipe, the newest edit wins.

**First-time setup, on one device only:**

1. [Create a fine-grained token](https://github.com/settings/personal-access-tokens/new)
   limited to `jsnitkov/ten-forward-data`, with Contents set to "Read and
   write" and nothing else.
2. In Ten-Forward, paste the token and choose a passphrase. Save the passphrase
   in a password manager.

Every other device needs only the passphrase.

**Good to know:**

- The files are public, so the passphrase is the only protection. Use a long
  random one. It can't be recovered or changed in the app.
- Git keeps history, so old encrypted versions stay in the repo.
- When the token expires, recipes still load but saving stops. Create a new
  token and use Menu, Replace GitHub token. Other devices pick it up.
- A signed-in device keeps an unencrypted copy for offline use. "Sign out of
  this device" removes it.
- Backup files are not encrypted. The `backups/` folder here is git-ignored.

## Cook mode notes

- Keeping the screen on needs HTTPS and iOS 16.4 or later, or iOS 18.4 or later
  for the home-screen app.
- Amounts and times written inside names and steps don't rescale, and neither
  do amounts that aren't numbers ("a pinch").

## Running it on a Mac for development

```bash
python3 -m http.server 8010 --bind 127.0.0.1
```

Then open http://localhost:8010. It talks to the real recipe repo if you sign in.

`version.json` is filled in by GitHub Pages when it deploys. Anywhere else the
menu says "local copy".
