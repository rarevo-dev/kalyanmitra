# KalyanMithra — Elegant edition (demo)

A second design of the KalyanMithra website: warm cream, cocoa-rose and soft-gold colours, serif headings,
framed photos and curved hero sections. It uses the same content as the original site (kept separately in
`marrge-matrimony`).

- Home page has **no profile cards**. Profiles live on `/profiles` (with filters) and `/profiles/[id]`.
- Pages: Home, About, Profiles, Stories, Journal (+ articles), Assist, Contact.
- Sample data only: no backend, login or payments yet.

## Run

```
npm install
npm run dev
```

Open http://localhost:3002, or from another device on the same WiFi: http://<this-computer-ip>:3002

Photos: the couple's own images in `public/images/`, plus free Unsplash photos in `public/images/hd/` (see CREDITS.md there).
