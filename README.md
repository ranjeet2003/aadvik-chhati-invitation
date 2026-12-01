# Aadvik's Chhathi Sanskar — digital invitation

A mobile-first invitation page: opening curtain, blessings header, ceremony details with maps and calendar buttons, photo gallery, blessings wall, background music and WhatsApp contact/share.

## Files

```
index.html            page structure (+ WhatsApp preview tags at the top)
style.css             all styling
script.js             CONFIG at the top — edit your details there
assets/music.mp3      ← add soft instrumental music (optional)
assets/photos/        ← add hero-baby.jpg, parents-baby.jpg, gallery-1/2/3.jpg
```

## Before sending

1. **script.js → `CONFIG`**: fill in everything in `[square brackets]`: venue name, address, grandparents' names and Subodh's phone number. Check the date and times. If anything is still missing, the browser console lists it.
2. **Photos & music**: drop them into `assets/` (see `assets/photos/README.txt`). Until a photo is added, a decorative placeholder shows in its place. Until the music file is added, the music button stays in its "off" state.
3. **index.html → `og:` tags** (top of the file): WhatsApp builds the link preview from these, so update the date text there too. Once the site is online, set `og:image` to the full `https://…/assets/photos/hero-baby.jpg` address.

## Putting it online (free)

Guests open it from WhatsApp, so it needs a web address:

- **Netlify Drop**: go to app.netlify.com/drop and drag this whole folder onto the page. You get a link right away.
- **GitHub Pages**: push the folder to a repository and turn on Pages in its settings.

Then put that link in `CONFIG.share.url` and in `og:image`, and upload the folder again.

## Good to know

- **Blessings** are saved in each guest's own browser (`localStorage`), so a guest sees their own blessings plus the pre-loaded family ones, but not other guests' messages. That's why every blessing also has a **"Send to family" WhatsApp button**: it delivers the message to Subodh's phone.
- **Add to Calendar** opens Google Calendar in a new tab with the event already filled in (title, time, venue, directions); the guest just taps **Save**. The reminder is whatever default notification the guest has set in Google Calendar.
- Music only starts after the guest taps "Open Invitation". Phones block sound that plays before a tap.
