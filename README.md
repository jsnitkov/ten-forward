# Ten-Forward: recipes and Cook mode

A small, private recipe app in a single file (`index.html`), built the same way
as Hoth. No accounts and no cloud. Recipes and photos are saved only in the
browser storage of the device you add them on.

## What it does

- **Recipes** with a photo, ingredients, steps and notes, plus search.
- **Cook mode** shows large text, lets you tick off ingredients and steps, and
  keeps the iPhone or iPad screen on. The label under the recipe name says
  whether the screen is actually being held on.
- **Adjustable ingredient:** in the editor, turn on "Adjust this in Cook mode"
  for one ingredient, usually the meat. In Cook mode, change its weight and the
  other amounts rescale. The saved recipe doesn't change.
- **Backup:** export everything, photos included, to one file, and restore it
  later or on another device. Restoring replaces what's on that device.

## Where it lives

GitHub Pages serves the app from this repo's `master` branch at
**https://jsnitkov.github.io/ten-forward/**. Pushing to `master` redeploys it.
The repo holds only the app's code, never your recipes or photos.

To install it on an iPhone or iPad, open that address in Safari, then tap
**Share**, **Add to Home Screen**, **Add**. Always open it from that icon so
your recipes stay in one place.

## Good to know

- **Keeping the screen on needs HTTPS** and iOS 16.4 or later. For the
  home-screen app, use iOS 18.4 or later. It doesn't work from a plain
  `http://` address on your network.
- Amounts and times written inside the step text don't rescale, and neither do
  amounts that aren't numbers ("a pinch").
- Each device keeps its own recipes. Use Backup to copy them across.
- Deleting the app or clearing Safari's website data deletes the recipes, so
  export a backup now and then.

## Running it on a Mac

```bash
python3 -m http.server 8010 --bind 127.0.0.1
```

Then open http://localhost:8010.

`version.json` is filled in by GitHub Pages when it deploys. Anywhere else the
Backup screen says "local copy".
