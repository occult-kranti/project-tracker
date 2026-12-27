# How Claude sets this up in someone's own account

1. Take these files from this folder, as they are: `index.html`, `style.css`, `app.js`, `logos.js`, `projects.json`, `fill.md`. Leave out `local.js` and take its script line out of `index.html`, because it is only for use outside Claude. The `?v=` endings on file names in `index.html` are only version marks, so drop them too.
2. Publish them together as one private artifact named "Project manager", in the account of the person who asked.
3. Let the page keep data, for its owner only: `{"db": {"rules": [{"path": "marks", "read": "owner", "write": "owner"}]}}`. Add `"sample": {}`, `"dictation": {}` and `"tts": {}` beside `db`, so that Donna can answer, listen and read aloud on that person's own Claude plan. She asks them first.
4. Give the person the link. Then follow `fill.md`, if they asked you to fill it.

Nothing here needs a password, a key or a payment.
