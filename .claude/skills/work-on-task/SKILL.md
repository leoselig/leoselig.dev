---
name: work-on-task
description: >-
  How to work on anything in the leoselig.dev repo: a GitHub issue, a request from the chat, a copy
  change, a bug, a redesign. Use at the start of every task here, also for small ones, and whenever
  Leo names an issue, asks for a change to the site or its design, or says the design changed. Covers
  the branch, the checks and the PR, and above all keeping the design in step: the live canvas, its
  committed copy in design/ and the site itself.
---

# Work on a task (leoselig.dev)

The site is Leo's freelance page: Next.js, content in `data/*.yaml`, design in `design/`. The repo is **public**: nothing goes in that may not be read by anyone.

## 1. Before the first change

1. **Get the task.** An issue: `gh issue view <n> --comments`. A request in the chat is enough by itself; don't open an issue or comment on one unless Leo asks.
2. **Branch from GitHub's `main`**: `git fetch origin && git switch -c <short-name> origin/main`. If the checkout has uncommitted work that isn't yours, leave it alone and use `git worktree add ../leoselig.dev-<short-name> -b <short-name> origin/main`.
3. **Ask the design question** (next section) before writing code, not after.

## 2. Does this touch the design?

It does if a visitor would see a difference (layout, type, color, copy, a new section or state), or if Leo reworked the design itself. Then the canvas, `design/` and the site all change **in the same PR**.

| What happened                                       | Do this                                                                                      |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Leo changed the canvas by hand                      | Bring it into `design/` first (3a), then build it                                            |
| The task asks for a new or different look           | Design first: change `design/`, update the canvas (3b), show Leo, then build it              |
| The code had to differ from the design              | Change the design to what was built (3b) and say so in the PR. Don't leave the design behind |
| Only the copy changed                               | Same: the copy in `design/` and on the canvas follows, in both languages                     |
| Nothing visible changed (dependencies, CI, tooling) | Leave the design alone                                                                       |

Before the new homepage is built, the live site and the design differ on purpose. `design/README.md` › Status says where things stand. Update it whenever a direction is picked, built or dropped.

## 3. Keep the canvas and `design/` the same

The canvas is <https://claude.ai/artifact/4Ssw8G5kPLXasM6ptvMJ81>, slug `1be8661f-f607-4e1f-ae41-b5e7d0d9358a`. `design/project/<file>` is `project/<file>` there. The tools are those of the `claude-artifacts` MCP server. If it isn't connected, say so in the summary and in the PR: the design is then only half updated.

**Always compare first.** `list_files` gives a `sha256` per file; hold it against:

```sh
(cd design && find project -type f ! -name support.js | sort | xargs shasum -a 256)
```

A difference you didn't make is Leo's edit on the canvas. It wins: take it over, never overwrite it.

**3a. Canvas → repo.** `read_file` with `paths` for the files that differ, copy each to `design/project/`, look at `git diff`, commit.

**3b. Repo → canvas.**

1. Edit in `design/project/`. The page files (`Main`, `TwoDoors`, `Departures`) hold the copy; the `*DesktopDe` and `*Mobile*` files only import them.
2. Look at every frame that changed, in both languages and at 1440 and 390 px (section 4).
3. If a page got taller or shorter, correct `h` in `canvas.json`, plus `$preview` and `hint-size` in that frame's file. No frame may cover the one below it.
4. `publish_files` with the slug, `base_version` from `list_files` or `get_artifact`, `mode: "patch"`, and only the files that changed, each `as` `project/<file>`. **Never send `support.js`**: the canvas has its own.
5. A new picture: `upload_asset`, then name both addresses in the stylesheet, as the portraits do (`/_blob/<id>` for the canvas, `assets/…` for the repo).
6. Compare the hashes again. They match, or you aren't done.

Don't remove a direction from the canvas or from `design/` without asking Leo, also once another one was picked.

## 4. Checks

- **Design files**: `python3 -m http.server 8765 --bind 127.0.0.1 -d design/project`, then with `agent-browser` (your own `--session`, never a Chrome MCP) `set viewport 1440 900` or `390 900`, `open http://127.0.0.1:8765/<file>.dc.html`, `screenshot --full <file>`. Wait for `document.fonts.ready` first, or the picture shows fallback fonts. Check the language switch, the opened stories, and that nothing runs past the right edge. Stop the server and close the session afterwards.
- **The site**: `npm run eslint-check`, `npm run prettier-check`, `npm run typescript-ci`, `npm run next-build` (what CI runs, `.github/workflows/build.yml`). A visible change is also looked at in the running site (`npm run dev`), next to its frame.

## 5. Content rules

- **Never invent** clients, numbers, claims or quotes. What's missing is a `[placeholder]`, except a quote: one that isn't approved is left out.
- **A quote goes in only once its author approved the wording**, in both languages. Before that it isn't in the repo at all, also not marked as a draft: the repo is public. Which ones are approved: `design/README.md` › Content that isn't final. A newly approved one goes where the stylesheet keeps a place for it; update that list.
- **At most four quotes on the homepage**, scattered, each next to what it backs up.
- **No projects, no client details, no availability, no VAT.** The full list of what Leo decided: `design/README.md` › Status.
- **Every text exists in German and English.** German runs longer, so check it first at 390 px.
- **Voice**: direct, opinionated, dry, positive. Short sentences, no buzzwords. Headings and labels say plainly what's there: no metaphors, no wordplay. AI is how the work gets finished, told with confidence and never defensively.
- **The opinions show one at a time**, never all five at once, and never look like a client's quote. The stack line names areas, not tools, and stays one line. No skill grid, no logo wall, no progress bars.
- **Clients** are the names in `design/README.md` › Status, packed together and ending in "and more": no years, no timeline, no logos. The page should read as a busy freelancer, not a CV.
- **Type sizes and surfaces** follow the rules at the top of the direction's stylesheet (for C: five sizes; paper, ink and white, each with one meaning). A new size or a new kind of box needs a reason, or it doesn't go in.
- **The rate** stays one plain line at text size. It appears once per engagement; change both together.

## 6. Finish

1. Read your own diff. Commit with what changed and why; an issue goes in the body as `Closes #<n>`.
2. Push the branch and open a PR against `main`. If the design changed, the PR says what changed there and links the canvas. Merging is Leo's call.
3. Tell Leo in a few lines: what changed, the PR as a link, whether the canvas and `design/` match, and what waits for Leo.
