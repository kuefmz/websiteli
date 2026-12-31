# Websiteli design

Read this before changing how the site looks or sounds.

## The offer
"You run your business. We do the computer stuff." Three things, always in this order: we build your website and get you seen (marketing belongs here, not in a fourth offer; promise only the account setup, the rest is by agreement), we look after your computer stuff (IT partner), we teach AI your boring jobs. All offer wording lives in `src/content/simple.ts`, once per language. A five-year-old should understand it. The technical names follow under "Grown-ups call it", for buyers and search engines.

## Voice
Short sentences. Say what happens. No tech words outside "Grown-ups call it". No invented customers, numbers or quotes. Prices are promised in writing, never shown on the site. The one exception is the fixed-price chatbot offer at `/en/chatbot/` and `/de/chatbot/` (wording in `src/content/chatbotOffer.ts`, price and Stripe link in `src/config/chatbotOffer.ts`).

## Where the look comes from
- **Logo** (unchanged): fat round black strokes and a red four-point spark. Buttons are the stroke, list bullets are the spark. `websiteli-mark.png` is the same artwork, cropped for the header.
- **A pad of sticky notes**: yellow opens and closes pages; blue is websites, pink is IT, green is AI.
- **Red** `#ff1720` only crosses things out, underlines links and marks bullets. Small red text uses `#d3101a` for contrast.
- **Type**: Gabarito for everything; Shantell Sans only for things written by hand (the note, step numbers, crossed-out names). Both OFL, served from `public/fonts`.
- **Signature**: the list of annoyances on the homepage. Tick one, it is crossed out and answered. "Send us this list" puts the ticked items in the contact form.

## Refusals
- No dark mode: the logo's W is black and disappears on dark.
- No gradients, glass, glow or icon tiles.
- No small capitals above headings.

## Files
`src/styles/site.css` holds the tokens and the look. `src/styles/global.css` is the older base underneath it.
