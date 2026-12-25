# Design

The design of leoselig.dev lives in two places that always say the same thing:

- **The canvas**, where it is looked at and edited: <https://claude.ai/artifact/4Ssw8G5kPLXasM6ptvMJ81> (private to Leo).
- **`project/`**, the committed copy, file for file.

How to keep them in step is in the skill [`work-on-task`](../.claude/skills/work-on-task/SKILL.md).

## Status

2026-12-21, after Leo's first round of comments: **C Departures is the favorite.** It has a new color (green, with coral and blue next to it to compare). B has the same content changes. A is on hold: it's built on case studies, and there won't be any, so its page still has the old content. 2026-12-22, second round, all on C: the train wordplay came out of the copy; the clients are one packed block of freelance clients; five type sizes and three surfaces with one meaning each (the rules are at the top of `departures.css`); teal is a fourth color to compare. B got the same client list. Third round, also on C: the offers are A and B, the bar says who and where, the opinions take turns, the stack line names areas, and the clients are Leo's list. B got the same content, but still shows all five opinions. 2026-12-25: Leo took out every quote but Daniel Moritz's, in all three directions, and picked teal for C. He also approved the week one and outcome lines of both offers (B has them too) and the first opinion. The line under C's opener is now "For founders and teams.", since the bar already says "Product Engineer". C is built into the site: English at `/`, German at `/de`, copy in `data/home.yaml`, styles in `common/home/Home.module.css` (a port of `departures.css`). The language switch there is two links, one page per language. The imprint at `/imprint` has no frame of its own: it is the bar, the line and the legal text at C's sizes. After a look at the preview, Leo asked for rows that line up across both offers at any width (now a subgrid, in the design and the site) and to try one accent color: yellow, coral and pink are on the canvas to compare.

### What Leo decided about the content

This goes for every direction and overrides the original brief:

- **No projects and no details about clients.** No case studies, no "whole story", no numbers per project.
- **Clients read as a busy freelancer, not a CV.** Leo's list: Theapolis, TIKI SHARE, culture4life, Reiner AI, neXenio, wonder.me, advalyze, then "and more". Names only, packed together, in no order by date: no years, no timeline, no logos.
- **No availability anywhere**, also not in the bar at the top. Only a way to get in touch.
- **The rate is understated**: one plain line at text size. No VAT, the visitors are businesses.
- **The opener is "Building products end-to-end."**
- **Only approved quotes go on the page**, each next to what it backs up. For now that's Daniel Moritz's, next to the opinions. A draft quote doesn't go into the repo at all, also not marked as a draft.
- **The site is English at `/` and German at `/de`.**
- **Labels are plain words.** No metaphors or wordplay in headings and labels.
- **The bar says who and where**: "Leo Selig, Product Engineer, Berlin Area".
- **One opinion at a time.** All five at once read like bragging. They take turns, a new one about every 15 seconds, with calm movement, and they never look like a client's quote.
- **The stack line names areas, not tools**: "Full stack, native applications, DevOps, DX Engineering".

## Directions

|                            | A Redline                                       | B Two doors                                                 | C Departures                                         |
| -------------------------- | ----------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------- |
| **What leads**             | The decisions                                   | The visitor's side                                          | The facts                                            |
| **Idea**                   | What got cut is struck, what got built is heavy | The opener splits into founders and teams, so does the page | Paper, ink, one line from start to end; plain labels |
| **Worth the rate?**        | The cases come before the rate row              | The rate is one line, then the clients                      | The rate is one row, then the clients                |
| **Fits the team?**         | The team card says who it's for                 | The right half is about nothing else                        | Offer B says who it's for                            |
| **Right for the stage?**   | Two cards, one line each on who it's for        | Answered first: pick a door                                 | Offer A or B: who it's for, week one, the outcome    |
| **Quotes are**             | Comments in the margin                          | Speech bubbles                                              | The only white on the page, all alike                |
| **How the voice comes in** | The strikes are blunt                           | Big, warm type and two loud inks                            | The opinions and the look; the labels stay plain     |
| **Section order**          | Cases, engagements, opinions                    | Engagements side by side, clients, opinions                 | Engagements, clients, opinions                       |
| **Trade-off**              | Needs case studies, so it's on hold             | Loudest; on a phone teams come after founders               | Without wordplay, the wit rests on the opinions      |
| **Type**                   | Archivo, using its width axis                   | Caprasimo, Instrument Sans                                  | Fira Sans, Fira Sans Condensed                       |
| **Colors**                 | `#F4F6F8` `#14161B` `#CF1526`                   | `#FFC4D9` `#0B3B2E`                                         | `#6BC7BE` `#072725`                                  |

## Files

| File                                   | What                                                                                                           |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `Main.dc.html`, `redline.css`          | A, the page itself                                                                                             |
| `TwoDoors.dc.html`, `two-doors.css`    | B, the page itself                                                                                             |
| `Departures.dc.html`, `departures.css` | C, the page itself                                                                                             |
| `*DesktopDe`, `*MobileEn`, `*MobileDe` | The same page in another language or width. They import it and hold no copy                                    |
| `DeparturesAccent*`                    | `Departures` with another accent, to compare. They go once Leo has picked one                                  |
| `canvas.json`                          | Where the frames sit on the canvas, their sizes, the notes next to them                                        |
| `assets/`                              | The portraits. B and C come from `public/profile-photo-black-white-contrast.svg`; C takes on the page's colors |
| `support.js`                           | Local preview only. The canvas has its own, so this one never goes up                                          |

Each page holds both languages: `<span lang="en">` next to `<span lang="de">`. Colors and fonts are variables at the top of each stylesheet.

To look at it locally:

```sh
python3 -m http.server 8765 --bind 127.0.0.1 -d design/project
# then http://127.0.0.1:8765/Main.dc.html
```

## Content that isn't final

- **`[…]` is a placeholder**. Only A still has them: it's on hold, so its page still has the old content.
- **Quotes**: only Daniel Moritz's is approved, final in both languages. Another one goes in once its author has approved the wording, in both languages, and not before. The stylesheets keep a place for them: in C one under each offer and a loud one after the clients.
- **Written for the design, not given**: section headings, the closing line, and the German for everything that only existed in English.
- **The client names** are Leo's list. wonder.me is my short form for Wonder Technologies.
- **The first opinion** ("Most things can be good enough for now…") is my rewording of the brief's line, which Leo found unclear. He picked it over the other versions.
