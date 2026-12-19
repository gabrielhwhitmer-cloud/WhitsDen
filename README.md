# Whit's Den (whitsden.com)

Static site for Whit's Den: The Denfire (poems), Whits Kits (stories), The Den Files, Contact, Terms, Privacy.

- `content/` source text (poems, stories, legal pages)
- `assets/`, `fonts/` art and self-hosted fonts
- `style.css`, `site.js`, `build.py` styling and generator
- `dist/` the built site that Cloudflare serves (`wrangler.jsonc`)

Edit text in `content/`, then run `python3 build.py` and commit `dist/` too.
Old Google Sites addresses redirect through `dist/_redirects`.
