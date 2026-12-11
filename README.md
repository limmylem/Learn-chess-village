# Pawn to King

A pixel-art chess school that takes a complete beginner to **2000 rapid** and a **2300 puzzle rating** (the Lichess puzzle scale). Ten villages, each a chess club, with:

- **School:** 86 hands-on lessons, from how the pieces move to calculation, prophylaxis and rook endgames. Every lesson is played on the board.
- **Puzzle Tower:** 40,506 rated puzzles from the Lichess database (CC0), each checked move by move. Rated mode, themes, sprints and exams. Puzzles you miss come back in a spaced-repetition mistakes deck.
- **Arena:** rapid games against bots from 250 to 2250, with a rapid rating, clocks, and a champion to beat in each village.
- **Game review:** finds inaccuracies, mistakes and blunders, explains them, adds them to your deck, and lets you try the better move.
- **Library:** an opening repertoire trainer with spaced repetition. **Endgame Garden:** endgame drills against the engine.
- **Elder's Hall:** an exam and the champion open the road to the next village. A placement test lets stronger players skip ahead.
- **No daily limits.** Learn as much as you like, every day. A "Next" button always picks the best thing to do.

The chess engine (rules, search, bots, analysis) is written from scratch in `game/chess.js` and runs in a Web Worker.

The game in `game/` runs on its own (as a Claude artifact, or from any static file server). The rest of this repository is the website, where players try the first two villages free, then pay **$10 once** for the rest.

## The website

**What it costs you:** only the domain, about $10 a year. Everything else is free:

- **Cloudflare Pages** hosts the site and runs the licence check on its free plan.
- **Lemon Squeezy** has no monthly fee. It keeps about 5% + 50¢ of each sale and handles card payments, VAT and sales tax worldwide. You receive about $9 per sale.

```
game/                   the game itself (the version that runs as a Claude artifact)
public/                 the website
  index.html            landing page
  play/                 the game (index.html, chess.js, course.js, board.js, app.js, puzzles/, config.js, platform.js)
  privacy.html, terms.html, credits.html, imprint.html
functions/api/license.js  checks licence keys with Lemon Squeezy
wrangler.toml           Cloudflare settings (your store and product IDs go here)
update-game.sh          copies the game from game/ into public/play, adapted for the website
test/                   tests
```

## 1. Lemon Squeezy (selling)

1. Sign up at lemonsqueezy.com and create a store. To get paid, finish the identity check and add your payout details.
2. Create a product named **Pawn to King**:
   - set the price to **$10** as a **single payment**;
   - turn on **Generate license keys**;
   - set the activation limit to **3** (devices per buyer);
   - set keys to **never expire**.
3. Note three things:
   - **Store ID:** Settings → Stores. It is the number next to your store.
   - **Product ID:** the number in the product page's address, or use "Copy ID".
   - **Checkout link:** the product's **Share** button.
4. Optional: in the product's confirmation email, add a line such as "Enter your licence key in the game when you leave the second village".

> I couldn't open Lemon Squeezy's documentation from here, so this setup follows their official JavaScript library (v4). If any screen looks different, the parts that matter are the store ID, the product ID, the checkout link and licence keys being turned on.

## 2. Put your details in

- **`public/play/config.js`:** your checkout link. You can also change how many villages are free (`free: 2` means Pawnbrook and Knightsford, up to about 600).
- **`wrangler.toml`:** your `LS_STORE_ID` and `LS_PRODUCT_ID`.
- **`privacy.html`, `terms.html`, `imprint.html`, `credits.html`:** replace every `[YOUR NAME]`, `[YOUR EMAIL]`, `[YOUR ADDRESS]`, `[DATE]` and `[YEAR]`. In `terms.html`, check that the refund period (`[14]` days) and device limit (`[3]`) match what you chose.

## 3. Put it online (Cloudflare, free)

You need Node.js (nodejs.org, the LTS version) on your computer. In this folder, run:

```bash
npm install
```

```bash
npx wrangler login
```

```bash
npx wrangler pages project create pawn-to-king --production-branch main
```

```bash
npm run deploy
```

Wrangler prints the site's address, which looks like `https://pawn-to-king.pages.dev`. Run `npm run deploy` again whenever you change something.

## 4. Your domain

The cheapest place is Cloudflare itself (Dashboard → Domain Registration). It sells at cost, about $10 a year for a `.com`. Then go to Workers & Pages → pawn-to-king → **Custom domains** → add your domain. Cloudflare sets everything up, including HTTPS.

## 5. Test a purchase before going live

1. In Lemon Squeezy, switch on **Test mode**.
2. In `wrangler.toml`, remove the `#` in front of `ALLOW_TEST_KEYS = "1"`, then run `npm run deploy`.
3. Buy the game on your site with the test card `4242 4242 4242 4242` (any future date, any CVC). Copy the licence key from the email or order page.
4. Open the map, travel to the third village, and enter the key. The road should open.
5. Put the `#` back in front of `ALLOW_TEST_KEYS`, turn test mode off, and run `npm run deploy`.

## Good to know

- **No accounts.** Progress is saved in the player's browser. The backup file (Passport → Save backup / Load backup) moves it to another device. The licence key works on up to 3 devices; to free a device, deactivate it in Lemon Squeezy (Orders → the order → License key).
- **Refunds:** refunding an order in Lemon Squeezy disables the key. The game re-checks the key about once a week and locks the paid villages again.
- **The unlock happens in the browser,** so someone who knows web development could get around it. That is normal for small one-time-purchase web games. The key check stops casual key sharing, and the price is low enough that most people simply pay.
- **Puzzles:** from the Lichess puzzle database, which is public domain (CC0). Selling a game that uses them is fine; the credits page thanks Lichess anyway, and each puzzle links to its Lichess page.
- **Ratings:** the bot ratings are our own estimates, tuned with bot-vs-bot matches, not official ratings. Puzzle ratings come straight from Lichess, so the puzzle rating is close to what a player would have there.
- **Font:** Pixelify Sans is hosted on your own site instead of loaded from Google, so no visitor data goes to Google.

## Updating the game

The game's source is in `game/`. After changing it, run:

```bash
./update-game.sh game
```

Then run `npm run deploy`.

## Tests

```bash
npm test
```

runs the licence-check tests (Lemon Squeezy is faked) and checks every lesson, opening line and endgame against the chess rules. `node test/content.mjs --engine` also asks the engine whether each lesson task's answer is the best move.

```bash
node test/browser.mjs
```

checks the engine, the trial, the paywall, a wrong key, a good key, a refund and a phone visit in a real browser. It needs Playwright: `npm i -D playwright && npx playwright install chromium`.

```bash
npm run dev
```

runs the site on your computer at http://localhost:8788.
