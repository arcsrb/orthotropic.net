# orthotropic.net

A static site. It has a home page, About, Articles and Contact. Articles are text files in `src/articles`. Every change on GitHub rebuilds and publishes the site.

## Publish it for the first time

1. On GitHub, create a **public** repository, for example `orthotropic`. The free plan only publishes from public ones.
2. Upload everything in this folder, including the hidden `.github` folder. On a Mac, press Cmd+Shift+. in Finder to show it. The branch must be called `main`.
3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. On the same page, enter `orthotropic.net` under **Custom domain** and save. Do this before changing anything at GoDaddy.
5. In GoDaddy, open the DNS records for the domain. Remove the existing `A` record for `@` and the `CNAME` for `www`, along with any domain forwarding. Leave `MX`, `TXT` and `NS` records alone. Then add:

   | Type | Name | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | YOUR-GITHUB-USERNAME.github.io |

6. In the **Actions** tab, open **Publish site** and choose **Run workflow**.
7. When GitHub offers it, tick **Enforce HTTPS** in **Settings > Pages**. DNS and HTTPS can each take up to 24 hours.

GitHub also recommends verifying the domain, under **Pages** in your account settings.

## Add an article

In `src/articles`, choose **Add file > Create new file** and name it `short-title.md`. The file name becomes the address. Start from `templates/article.md`:

```
---
title: The title
date: 2027-01-10
summary: One sentence, shown in the list. Optional.
---
The article starts here.
```

- `draft: true` keeps an article off the site. Remove the line to publish.
- For a photo, upload it to `src/images`, then write `![What it shows](/images/photo.jpg "Caption")`. The published copy is resized and its location data removed.

## Fill in About and Contact

Edit `src/pages/about.md` and `src/pages/contact.md`. Type below the second `---` line and leave the lines above it alone.

## Change the email or X account

Edit `email` and `x` in `src/_data/site.json`. The footer and the Contact page both update.

## Change the fonts

In `src/_data/site.json`, set `headingFont` and `textFont` to any of these names. All are included, free to use, and licensed under the SIL Open Font License (`src/assets/fonts/licences`).

- Headings: Inter Tight, Barlow, Archivo, Hanken Grotesk, Schibsted Grotesk, Instrument Sans, Libre Franklin, IBM Plex Sans, Overpass
- Text: Source Serif 4, Newsreader, Literata, or any heading font

## Change the colours

In `src/_data/site.json`, set `palette` to `Navy`, `Navy Heather`, `Spruce`, `Peat` or `Granite`. The colours themselves are in `src/_data/palettes.json`, where you can edit them or add a palette of your own.

## Staying unnamed

The site carries no name, but a public repository shows your GitHub username, your commit history, drafts and original photos. Use a username that does not identify you, turn on **Keep my email addresses private** in GitHub's email settings, and remove location data from photos before uploading them.

## Preview on a computer

With Node.js installed, run `npm ci`, then `npm start`. Drafts are included in the preview.
