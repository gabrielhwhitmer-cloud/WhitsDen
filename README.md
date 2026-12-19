# Whit's Den (whitsden.com)

Static site for Whit's Den: The Denfire (poems), Whits Kits (stories), The Den Files, Contact, Terms, Privacy.

- `content/` source text (poems, stories, legal pages)
- `assets/`, `fonts/` art and self-hosted fonts
- `style.css`, `site.js`, `build.py` styling and generator
- `dist/` the built site that Cloudflare serves (`wrangler.jsonc`)

Edit text in `content/`, then run `./build_all.sh` and commit `dist/` too.
Old Google Sites addresses redirect through `dist/_redirects`.

Before opening a pull request, run `./build_all.sh`, `npm --prefix apps/den-files run lint`, and `python3 ops/check_links.py`. The validation workflow builds from source, checks local links and confirms that committed deployment output matches the build. The original third-party photos are hosted in `assets/photos/` (source URLs are recorded there).
