# Receipt Desk

Split a dollar bill down to the last cent.

Commit dates show a synthetic demo history. They do not record actual development times.

## Run locally

Open `index.html` in a modern browser. No build or network connection required.

## Using Receipt Desk

Choose a preset or edit the fields. Reset restores the opening example. Copy results uses the browser clipboard when available.

Tax and tip both use the subtotal and round separately to cents. Assign one additional cent to each guest in the extra cent group.

## Browser checks

With Node.js and Chrome installed, run `npm install --no-save playwright-core` then `node check.mjs`. Checks cover the initial calculation, manual edits, presets, reset, labels and narrow screens.
