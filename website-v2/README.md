# How to update the DreamsCatalyst website

Hi Mika! This folder is your whole website. There is nothing to install and no
special software. Every page is one plain file that you (or your Hermes helper)
can open, change and save.

---

## 1. Where everything lives

| What you see on the website | The file to change |
|---|---|
| English home page | `index.html` |
| An English page, for example "About Us" | `about-us/index.html` |
| The Korean version of a page | the same name inside the `ko` folder, for example `ko/about-us/index.html` |
| The Japanese version | inside the `ja` folder |
| The Chinese version | inside the `zh` folder |
| Colours and fonts for every page | `css/style.css` |
| The menu button (opens and closes the menu) | `js/site.js` (you should never need to touch this) |

The page folders are:

| Folder | Page |
|---|---|
| (top level) `index.html` | Home |
| `esl` | ESL |
| `esl-tours-and-field-trips` | ESL - Tours & Field Trips |
| `esl-professional-services` | ESL - Professional Services |
| `women-centered-coaching` | Women-Centered Coaching |
| `esl-corporate-partners` | ESL - Corporate Partners |
| `esl-immigration-partners` | ESL - Immigration Partners |
| `esl-faqs` | ESL - FAQs |
| `custom-tutoring-coaching` | Custom Tutoring/Coaching |
| `about-us` | About Us |
| `true-north-ai` | True North AI |
| `real-estate` | Real Estate (hidden: not in the menu) |
| `esl-misc-expat-services` | Expat Services (hidden: not in the menu) |
| `esl-special-services` | Special Services (hidden: not in the menu) |

There are 14 pages in each of the 4 languages, so 56 pages in all.

---

## 2. The easiest way: ask your Hermes helper

You can simply tell your helper what you want, in your own words. For example:

- "On the About Us page, change the sentence that starts with *A Stanford Alum* to: ..."
- "Change my phone number to (408) 555-1234 on every page, in all four languages."
- "Add a new question to the FAQ page: *Do you offer gift cards?* Answer: *Yes ...*.
  Please add it in Korean, Japanese and Chinese too."
- "Change my Saturday hours to 10 am to 2 pm on every page."
- "Make the teal colour a little darker."

Good habits:

- **Say which page** and, if you can, **copy a few words** that are already there,
  so the helper finds the right spot.
- **Say "on every page"** for things that repeat (phone, email, hours, the menu,
  the footer). Each page has its own copy of these.
- **Say "in all four languages"** when you change words, so the Korean, Japanese
  and Chinese pages stay in step with the English one.
- Ask the helper to **show you the page before it publishes**.

---

## 3. If you want to change words yourself

1. Open the page file in a plain text editor (TextEdit works: choose
   *Format > Make Plain Text*, or use the free app "Visual Studio Code").
2. Use *Find* (⌘F) to search for a few words you can see on the website.
3. Change only the words between the `>` and `<` marks. For example, in

   `<h3>My Background</h3>`

   change `My Background` and leave `<h3>` and `</h3>` alone.
4. Save the file.

Each part of a page is labelled with a line like `<!-- ===== Section 3 ===== -->`
so you can see where one part ends and the next begins.

**Pictures:** each picture is a line that starts with `<img src="...">`. To use a
new picture, put the picture file in an `images` folder here and change the part
inside `src="..."` to its name (for example `src="/images/my-photo.jpg"`), or ask
your helper to do it.

---

## 4. Seeing your change before it goes live

Double-click `index.html` (at the top of this folder) and the website opens in
your web browser, straight from your Mac. Everything works there: the menu, the
buttons, the language switcher and the links between pages. Nobody else can see
it, so this is the safe place to check a change before publishing.

---

## 5. Putting your change on the live website

The website is published from GitHub. When the changed files are saved
("committed") to GitHub, Cloudflare updates www.dreamscatalyst.com by itself,
usually within a few minutes. Your Hermes helper can do this for you: just say
"publish my changes".

If something ever looks wrong after publishing, tell your helper
"undo my last change on GitHub", and the site goes back to how it was.

---

## 6. Things to know

- **Contact:** the site has no contact form any more (the old one depended on
  GoDaddy). Every page has an **Email Mika** button and your phone number instead.
  Emails go to `mika@dreamscatalyst.com` (the Real Estate page uses
  `mika@metisre.com`).
- **Pictures** are still stored on GoDaddy's picture server (addresses that start
  with `img1.wsimg.com`). They work today. If you ever fully close the GoDaddy
  account, ask your helper to "copy all the pictures into this folder", so they
  keep working.
- **Old page addresses** (from the GoDaddy site) automatically forward to the new
  ones. That list is in the file `_redirects`. You don't need to change it.
- **Hidden pages** (Real Estate, Expat Services, Special Services) exist but are
  not in the menu, the same as before. The Special Services page still only has
  GoDaddy's sample wording, so either write real text for it or ignore it.
- **Copyright year** is at the bottom of every page ("Copyright © 2026").
  Ask your helper to update it on every page each January.
