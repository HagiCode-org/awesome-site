# Awesome Site

[![last commit](https://img.shields.io/github/last-commit/HagiCode-org/awesome-site)](https://github.com/HagiCode-org/awesome-site/commits/main)
[![website](https://img.shields.io/website?url=https%3A%2F%2Fawesome.hagicode.com&label=website)](https://awesome.hagicode.com)

**Less searching. More discovering.** Awesome Site gathers community-curated open-source "awesome" collections in one place, so you can pick a topic, read in your language, and follow each entry back to its source.

Part of the [HagiCode](https://hagicode.com/) ecosystem. HagiCode is an AI workbench for project development: it works with the Agent CLIs and models you already use, reads the repository first, sets the scope, and then executes with a trail you can review. Install it from the [installation guide](https://docs.hagicode.com/en-US/installation/) or see the [product overview](https://docs.hagicode.com/en-US/product-overview/).

## Highlights

- **75 hosted collections** across topics, each with its own page and a topic-based browser on the home page.
- **10 reading languages**: English plus `zh-CN`, `zh-Hant`, `fr-FR`, `de-DE`, `es-ES`, `ja-JP`, `ko-KR`, `pt-BR`, and `ru-RU`, all with full translated editions, search, and RSS feeds.
- **Close to the source.** Hosted editions are reviewed mirrors of pinned upstream READMEs, with provenance and license links. Repositories that are not hosted open on GitHub.
- **Safe outbound links.** Links to untrusted sites show a localized confirmation with the exact destination before you leave.
- **Static and fast.** Built with Astro, Starlight, and Hagilight, and deployed as a plain static site.

## How to use

1. Open [awesome.hagicode.com](https://awesome.hagicode.com).
2. Choose a topic from the topic browser on the home page, or search for a collection.
3. Open a collection and read it. Use the language switcher to read it in any of the ten languages.
4. Follow the link to the original source repository. Links to untrusted sites ask you to confirm the destination first.
5. Subscribe to the RSS feed of your language to follow updates.

## Development

Requires Node.js 24+, Git with submodule support, and pnpm, which is pinned in `package.json` (run `corepack enable` once).

```bash
git submodule update --init --recursive    # initializes data/ (awesome-site-data)
pnpm install
pnpm run dev                               # http://localhost:36265
SITE_URL=http://localhost:36265 pnpm run build
SITE_URL=http://localhost:36265 pnpm test  # run after a build
pnpm run content:check                     # validate the collection data
```

`SITE_URL` (an absolute HTTP(S) URL) is required for `check`, `build`, `test` and `preview`. `dev` defaults it to `http://localhost:36265`.

## Repository layout

- `src/`: Astro and Starlight source (components, content collections, the content plugin)
- `data/`: the `awesome-site-data` submodule with the collection data; read-only from this repository
- `scripts/`: the `content:*` pipeline and the publish-time checks
- `test/`: `node --test` suites
- `.github/workflows/`: CI and the GitHub Pages publish workflow
