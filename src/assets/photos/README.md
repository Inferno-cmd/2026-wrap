# Your photos go here

Name each file after the place it should appear. Drop it in this folder and the page picks it up
(restart `npm run dev` if it was already running).

| File name | Where it appears | Good shape |
| --- | --- | --- |
| `hero.jpg` | Behind the title at the top | wide, at least 2000px across |
| `dream-1.jpg` `dream-2.jpg` `dream-3.jpg` | Chapter 2, a fan of prints | landscape, about 1200px across |
| `business-1.jpg` `business-2.jpg` `business-3.jpg` | Chapter 3, a fan of prints | landscape, about 1200px across |
| `fun-1.jpg` | Chapter 7, wide banner | wide, at least 1600px across |
| `fun-2.jpg` `fun-3.jpg` | Chapter 7, a pair of prints | landscape, about 1200px across |
| `next-1.jpg` | Chapter 9, beside the heading | wide, about 1400px across |

- You can use one, two or three prints per fan. Missing ones are skipped.
- `.jpg`, `.jpeg`, `.png`, `.webp` and `.avif` all work. Keep each file under about 500 KB for a fast page.
- To describe a photo for screen readers, edit `src/data/photos.js`.
- Slots without a photo show placeholder art labelled with the file name to add. Before you publish the site, set `showPlaceholders` to `false` in `src/data/photos.js` to hide any that are still empty.
