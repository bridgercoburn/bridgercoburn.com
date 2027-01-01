# Photos for bridgercoburn.com

Every picture on the site is a named slot. To fill one, save a photo with the slot's name
(any of .jpg, .png, .webp) into `src/assets/photos/` and publish. Bigger than the listed size is fine.
The size is the smallest that still looks sharp, and the shape is what matters most: the site crops to it.

## Single photos

| Have it | File name | Size (px) | What to shoot |
|---|---|---|---|
| yes | `hero` | 2400 × 1500 | You, full-width and sharp: at a desk, on court, or a clean outdoor portrait with space to one side for text. Landscape. |
| yes | `portrait` | 1200 × 1500 | Head and shoulders, plain background. Portrait. |
|  | `break-work` | 2400 × 1350 | You working: laptop, call, whiteboard. Full-width. Landscape. |
|  | `break-court` | 2400 × 1350 | Coaching or a wide court shot. Full-width. Landscape. |
|  | `project-northridge` | 1600 × 1000 | Screenshot of northridgetennis.com. I can fill this in. |
| yes | `project-exilebrands` | 1600 × 1000 | Filled with a screenshot. |
| yes | `project-exileracketsports` | 1600 × 1000 | Filled with a screenshot. |
| yes | `project-prove` | 1600 × 1000 | Filled with a screenshot. |

## Skills scroller

Each skill on the home page is a tall card that opens its own page. Drop in one photo per card.

| File name | Size (px) | What to use |
|---|---|---|
| `skill-content-creation` | 1200 × 1500 | A frame from a video, or you filming. Portrait. |
| `skill-web-design` | 1200 × 1500 | A site you built, on a phone or laptop. Portrait. |
| `skill-graphic-design` | 1200 × 1500 | A banner or graphic you designed. Portrait. |
| `skill-photography` | 1200 × 1500 | Your best photo. Portrait. |
| `skill-social-media` | 1200 × 1500 | A screenshot of a post or account you run. Portrait. |

## Examples on each skill page

Each skill page has an Examples gallery. Name the files `skill-<name>-1`, `skill-<name>-2` and so on
(for example `skill-photography-1.jpg`). Add as many as you like; they show in number order and open full screen
when clicked. Any landscape size works; 1600 × 1200 is ideal.

To add or rename a skill, edit `showcase` in `src/data/experience.json`.

## Blog posts

A post's picture is `blog-<file name of the post>`, 1600 × 1000, landscape. Optional.
