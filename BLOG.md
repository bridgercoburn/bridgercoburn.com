# Adding a blog post

This repository is public, so a post only goes in after Bridger has said yes to its exact words.

1. `npm install` once, then `npm run post -- "The title"`. It makes the file in `src/content/blog/` and picks the next
   Tuesday or Friday that has no post yet.
   For a Sunday post about automating with Claude, use `npm run post -- --sunday "The title"`. Any other date works too: change `date`.
2. Write the post under the second `---`. Plain paragraphs. `## Heading`, `> quote`, lists and links work.
3. Fill in `description`: one or two sentences, 20 to 200 characters. It shows in the list, on Google and when the link is shared.
4. Want a picture? Save it as `src/assets/photos/blog-<file name>.jpg`, 1600 × 1000 or bigger. It shows in the list, on top
   of the post and in link previews. No picture is fine too: link previews then show a card with the title, made by the build
   (`src/lib/share-card.ts`, at `/blog/<file name>.jpg`).
5. Take out the `draft: true` line.
6. Check it: `npm run preview-posts` builds everything into `dist-preview/`, including posts still waiting for their day.
   The build stops if a line is missing or there's an em dash.
7. Open a pull request. It merges by itself once the build passes.

The post stays hidden until its `date`, then goes up that morning by itself (`.github/workflows/publish-posts.yml`,
about 8:30 in Denver). A post dated today or earlier goes up as soon as it merges. To hold one back, put `draft: true` in again.

The Blog link, the home page section and the feed (`/rss.xml`) appear with the first post.

The link to share is `https://bridgercoburn.com/blog/<file name>/`. Don't rename a file once its link has been shared.

House rules for this site: no employer names, and nothing in a post that only belongs on Bridger's other sites.
