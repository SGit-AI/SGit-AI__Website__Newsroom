# My public key

This site says one thing: this is my public key. Whoever reads it can send me something that only I can open.

## Put it online with GitHub Pages

1. Make a new public repository, and add these files.
2. In Settings, Pages, choose "Deploy from a branch", and your main branch.
3. Your key is at `https://<name>.github.io/<repository>/`. Is the repository called `<name>.github.io`, or do you use your own domain? Then it is at the domain alone.

A program looks for the file in two places: `/.well-known/send-card.json` for a domain alone, and `send-card.json` in the folder for an address with a folder. Both are here.

## When you have a new key

Add it to the list in both files. Leave the old one there, with `"status": "ended"`. So the people who know the old one see that it was you.

## Never put here

The private half of a key, its backup, or its eight words. There is only the public half in these files.

Apache 2.0. Change it as you like.
