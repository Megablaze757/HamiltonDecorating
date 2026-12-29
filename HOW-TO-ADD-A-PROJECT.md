# How to add a project

Two steps on github.com. The page, its card on the Projects page and its sitemap entry are made for you.

First pick a short name for the job, lower case with dashes, for example `bexhill-front-door`. Use exactly the same name in both steps.

## 1. Add the photos

1. On your computer, make a folder with that name and put the photos in it:
   - **Before and after:** name them `before.jpg` and `after.jpg`. They show side by side. For more than one pair use `1-before.jpg`, `1-after.jpg`, `2-before.jpg`, `2-after.jpg`.
   - **Other photos:** name them `1.jpg`, `2.jpg` and so on. With ten or more, start at `01.jpg`.

   The main photo on the Projects page is your first "after" photo, or the first ordinary photo if there is no pair.
2. On GitHub open `assets/img/projects`, choose **Add file > Upload files**, and drag the whole folder in.
3. Press **Commit changes**.

Send the photos through WhatsApp first and save those copies. That makes them smaller, so the page loads quickly, and removes the hidden GPS location of the customer's home. It also turns iPhone HEIC photos into JPGs, which the website needs.

## 2. Add the job details

1. On GitHub open `_projects`, choose **Add file > Create new file**.
2. Name it after the job, ending in `.md`, for example `bexhill-front-door.md`.
3. Paste this in and change the words. Keep the quote marks and the `---` lines.

```
---
title: "Front door in deep green"
service: "Exterior Painting"
town: "Bexhill-on-Sea"
date: 2027-04-12
summary: "One or two sentences about the job. This shows on Google and on the Projects page."
---

Write about the job here. What did the customer want, what did you do, and which colours or papers did you use?

Leave an empty line between paragraphs.
```

4. Press **Commit changes**. The page is live in a minute or two at `hamiltondecorating.co.uk/projects/bexhill-front-door/`.

`date` is optional. Do not use double quote marks inside the title or summary.

If the service or town matches one of these exactly, the page links to it. Anything else still works, without a link.

- **Services:** Interior Painting, Exterior Painting, Wallpaper Hanging, Wall Panelling, Cabinet Refinishing, Commercial Decorating, School Decorating, Landlord Decorating, Timber Repairs, Door Hanging, Skirting & Architrave Fitting
- **Towns:** Hastings, Bexhill-on-Sea, Eastbourne, Rye, Battle, Polegate, Tunbridge Wells

To remove a project, delete its file in `_projects`.
Ask the customer before posting photos of their home, and leave out names, house numbers and addresses.
