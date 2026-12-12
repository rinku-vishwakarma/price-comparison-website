# Price Comparison Website

A price comparison website by **Rinku Vishwakarma**, B.Tech (Data Science + AI) student at Shri Ramswaroop Memorial University, Barabanki.

Search any product by name or model and compare deals across authorised sellers like Amazon, Flipkart, Croma, Vijay Sales and Reliance Digital. Deals are ranked by price **and** rating together, so the best value deal comes first — not just the cheapest one.

## Features

- **Search Product** — type a product name or model (for example `Redmi 20000mAh power bank`), or a category like `sunscreen` to see the best rated options, ranked #1, #2, #3
- **Link judging** — paste an Amazon/Flipkart product link and the site tells you which store it is from and what the best deal for that product looks like, so you can judge your link's price
- **Customer budget** — add your budget and only deals within it are shown, with "Within budget" badges; if nothing fits, the cheapest deal is shown clearly as over budget
- **Top 5 Phones** — pick a budget (₹10,000 to ₹1,00,000, or your own) and a use case (camera, gaming, overall, battery) to get the 5 best phones with ratings and reasons
- **AI Assistant** — ask questions like "gaming phone under 20000" and get an answer with a button that runs the right search; every result also has an AI analysis of the deals
- **Dark / light theme** and **English / Hindi** language switch, both remembered
- **Previous searches** — your last 3 searches, saved in the browser

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS

No backend and no API key needed — everything runs in the browser.

## How to Run

```bash
npm install
npm run dev
```

Then open the local address Vite prints (usually http://localhost:5173).

To make a production build:

```bash
npm run build
```

## About the Data

Prices and ratings in `src/data.ts` are **sample data** kept in the project so the site works anywhere without a server. They are realistic examples, not live prices — always confirm the final price on the store's own page before buying. If a product is not in the sample data, the site gives you direct search links for Amazon, Flipkart, Croma, Reliance Digital and Vijay Sales instead.

Next step planned: connect a live price API so deals update on their own.

## Author

**Rinku Vishwakarma**
B.Tech, Data Science + AI
Shri Ramswaroop Memorial University (SRMU), Barabanki
