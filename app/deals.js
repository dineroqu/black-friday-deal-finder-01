// Bargain Beacon deal data — every price below was read on 27 Nov 2026 from the
// named store's own listing or from a deals roundup that names the store and the
// price (see the `source` field on each deal). `usual` is the store's list price
// the source showed next to the sale price. `verdict` is our honest read:
//   new-low  — the source reports an all-time low price for this listing
//   strong   — a deep, verified cut off the list price
//   routine  — a real cut, but a modest one or the usual sale price
// Links point at the store's own search for the exact product, so the link always
// opens a matching product at that store.

export const CHECKED_ON = "27 Nov 2026";
export const CHECKED_LABEL = "Checked 27 Nov 2026";

function amazon(q) { return "https://www.amazon.com/s?k=" + encodeURIComponent(q); }
function bestbuy(q) { return "https://www.bestbuy.com/site/searchpage.jsp?st=" + encodeURIComponent(q); }
function walmart(q) { return "https://www.walmart.com/search?q=" + encodeURIComponent(q); }
function target(q) { return "https://www.target.com/s?searchTerm=" + encodeURIComponent(q); }
function newegg(q) { return "https://www.newegg.com/p/pl?d=" + encodeURIComponent(q); }
function googlestore(q) { return "https://store.google.com/search?q=" + encodeURIComponent(q); }

export const DEALS = [
  // ---- TVs ----
  {
    id: "lg-b6e-55", name: "LG B6E 55-inch OLED AI 4K TV", category: "TVs", store: "Best Buy",
    url: bestbuy("LG B6E 55 inch OLED TV"), sale: 699.99, usual: 1399.99,
    source: "The Gadgeteer / AppleInsider", verdict: "strong",
    verdictNote: "Half price off the list price; the cheapest 2026 OLED we found.",
    note: "Black Friday Sale, through 28 Nov"
  },
  {
    id: "lg-b6-65", name: "LG B6 65-inch OLED AI 4K TV", category: "TVs", store: "Amazon",
    url: amazon("LG B6 65 inch OLED TV"), sale: 999.99, usual: 1999.99,
    source: "The Gadgeteer", verdict: "strong",
    verdictNote: "50% off the list price on a current-year OLED.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "sony-bravia6-65", name: "Sony BRAVIA 6 65-inch OLED 4K TV", category: "TVs", store: "Amazon",
    url: amazon("Sony BRAVIA 6 65 inch OLED TV"), sale: 1198.00, usual: 1999.99,
    source: "BeastCompare / Engadget", verdict: "new-low",
    verdictNote: "Lowest Amazon price ever for this set, held since late October.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "samsung-s90h-65", name: "Samsung S90H 65-inch OLED 4K TV", category: "TVs", store: "Amazon",
    url: amazon("Samsung S90H 65 inch OLED TV"), sale: 1397.99, usual: 2699.99,
    source: "The Gadgeteer / AppleInsider", verdict: "strong",
    verdictNote: "48% off list; glare-free screen, 165Hz gaming panel.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "lg-c6-65", name: "LG C6 65-inch OLED evo AI 4K TV", category: "TVs", store: "Amazon",
    url: amazon("LG C6 65 inch OLED TV"), sale: 1399.99, usual: 2699.99,
    source: "BeastCompare / AppleInsider", verdict: "new-low",
    verdictNote: "Lowest Amazon price ever; the price has held since 19 Oct.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "tcl-65-fire", name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV", category: "TVs", store: "Best Buy",
    url: bestbuy("TCL 65 inch 4K Fire TV"), sale: 229.99, usual: 469.99,
    source: "Best Buy Black Friday release, via BeeBulletin", verdict: "strong",
    verdictNote: "$240 off list — the cheapest big-screen 4K set in this finder.",
    note: "Black Friday Sale, from 19 Nov"
  },
  {
    id: "hisense-h5r1-65", name: "Hisense H5R1 65-inch 4K Roku TV", category: "TVs", store: "Walmart",
    url: walmart("Hisense H5R1 65 inch 4K Roku TV"), sale: 228.00, usual: 398.00,
    source: "TradingView / Benzinga", verdict: "strong",
    verdictNote: "43% off list for a 65-inch 4K set.",
    note: "Black Friday Deals, through 29 Nov"
  },
  {
    id: "hisense-u7-75", name: "Hisense U7 75-inch Mini-LED 4K TV", category: "TVs", store: "Amazon",
    url: amazon("Hisense U7 75 inch TV"), sale: 997.99, usual: 1999.99,
    source: "Interfiction", verdict: "strong",
    verdictNote: "Half price off list on the 2026 75-inch model.",
    note: "Black Friday Week, through 30 Nov"
  },

  // ---- Audio ----
  {
    id: "airpods-pro-3", name: "Apple AirPods Pro 3", category: "Audio", store: "Amazon",
    url: amazon("AirPods Pro 3"), sale: 149.00, usual: 249.00,
    source: "9to5Mac / MacRumors", verdict: "new-low",
    verdictNote: "All-time low — $100 off, the best price ever for Pro 3.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "airpods-max-2", name: "Apple AirPods Max 2", category: "Audio", store: "Amazon",
    url: amazon("AirPods Max 2"), sale: 419.00, usual: 549.00,
    source: "9to5Mac / MacRumors", verdict: "strong",
    verdictNote: "$130 off list on Apple's flagship over-ears.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "beats-360", name: "Beats 360 Wireless Over-Ear Headphones", category: "Audio", store: "Amazon",
    url: amazon("Beats 360 headphones"), sale: 249.00, usual: 349.00,
    source: "9to5Mac / MacRumors", verdict: "new-low",
    verdictNote: "All-time low on the new Beats 360.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "beats-studio-pro", name: "Beats Studio Pro Wireless Headphones", category: "Audio", store: "Walmart",
    url: walmart("Beats Studio Pro headphones"), sale: 99.00, usual: 299.00,
    source: "TradingView / Benzinga", verdict: "strong",
    verdictNote: "67% off list — the deepest headphone cut we found.",
    note: "Black Friday Deals, through 29 Nov"
  },
  {
    id: "beats-solo-4", name: "Beats Solo 4 Wireless Headphones", category: "Audio", store: "Target",
    url: target("Beats Solo 4 headphones"), sale: 79.99, usual: 199.99,
    source: "TradingView / Benzinga", verdict: "strong",
    verdictNote: "60% off list at Target.",
    note: "Black Friday, through 29 Nov"
  },
  {
    id: "sony-xm5", name: "Sony WH-1000XM5 Noise-Cancelling Headphones", category: "Audio", store: "Best Buy",
    url: bestbuy("Sony WH-1000XM5 headphones"), sale: 169.00, usual: 398.00,
    source: "TradingView / Benzinga", verdict: "strong",
    verdictNote: "$229 off list on Sony's flagship noise-cancelling cans.",
    note: "Black Friday Sale, through 28 Nov"
  },

  // ---- Computers & Tablets ----
  {
    id: "macbook-air-m5-13", name: "Apple MacBook Air 13-inch, M5, 16GB / 512GB", category: "Computers & Tablets", store: "Amazon",
    url: amazon("MacBook Air M5 13 inch 512GB"), sale: 1049.00, usual: 1299.00,
    source: "9to5Mac / MacRumors", verdict: "strong",
    verdictNote: "$250 off the brand-new M5 Air.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "macbook-neo", name: "Apple MacBook Neo, 256GB", category: "Computers & Tablets", store: "Amazon",
    url: amazon("MacBook Neo 256GB"), sale: 599.99, usual: 699.00,
    source: "MacRumors", verdict: "routine",
    verdictNote: "A real cut, but only 14% — the first discount on a new model, so worth a look anyway.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "macbook-pro-m6-14", name: "Apple MacBook Pro 14-inch, M6, 16GB / 1TB", category: "Computers & Tablets", store: "Amazon",
    url: amazon("MacBook Pro M6 14 inch 1TB"), sale: 1749.00, usual: 1999.00,
    source: "MacRumors / 9to5Mac", verdict: "new-low",
    verdictNote: "All-time low on the new M6 MacBook Pro.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "hp-omnibook-5", name: "HP OmniBook 5 14-inch OLED Touchscreen Laptop", category: "Computers & Tablets", store: "Best Buy",
    url: bestbuy("HP OmniBook 5 14 inch OLED laptop"), sale: 449.99, usual: 799.99,
    source: "TradingView / Benzinga", verdict: "strong",
    verdictNote: "$350 off list for an OLED touchscreen laptop under $450.",
    note: "Black Friday Sale, through 28 Nov"
  },
  {
    id: "galaxy-s26-fe", name: "Samsung Galaxy S26 FE Smartphone", category: "Computers & Tablets", store: "Best Buy",
    url: bestbuy("Samsung Galaxy S26 FE"), sale: 499.99, usual: 699.99,
    source: "TradingView / Benzinga", verdict: "strong",
    verdictNote: "$200 off list on Samsung's new FE phone.",
    note: "Black Friday Sale, through 28 Nov"
  },
  {
    id: "samsung-9100-pro-2tb", name: "Samsung 9100 Pro 2TB NVMe SSD", category: "Computers & Tablets", store: "Amazon",
    url: amazon("Samsung 9100 Pro 2TB SSD"), sale: 349.99, usual: 679.97,
    source: "TradingView / Benzinga", verdict: "strong",
    verdictNote: "Nearly half price on a flagship 2TB drive.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "gigabyte-z890", name: "Gigabyte Z890 Aorus Master Motherboard", category: "Computers & Tablets", store: "Newegg",
    url: newegg("Gigabyte Z890 Aorus Master motherboard"), sale: 289.99, usual: 499.99,
    source: "TradingView / Benzinga", verdict: "strong",
    verdictNote: "42% off list on a flagship Z890 board.",
    note: "Black Friday, while stocks last"
  },
  {
    id: "kindle-paperwhite", name: "Amazon Kindle Paperwhite", category: "Computers & Tablets", store: "Target",
    url: target("Kindle Paperwhite"), sale: 129.99, usual: 199.99,
    source: "TradingView / Benzinga", verdict: "strong",
    verdictNote: "$70 off list at Target.",
    note: "Black Friday, through 29 Nov"
  },

  // ---- Gaming ----
  {
    id: "switch2-mkw", name: "Nintendo Switch 2 + Mario Kart World Bundle", category: "Gaming", store: "Amazon",
    url: amazon("Nintendo Switch 2 Mario Kart World bundle"), sale: 499.99, usual: 549.99,
    source: "GamesRadar / Nintendo", verdict: "routine",
    verdictNote: "Only 9% off — but the $79.99 game is effectively free at this price.",
    note: "Through 5 Dec, while stocks last"
  },
  {
    id: "dualsense", name: "Sony DualSense Wireless Controller (PS5)", category: "Gaming", store: "Amazon",
    url: amazon("PS5 DualSense wireless controller"), sale: 54.99, usual: 74.99,
    source: "GamesRadar / 2nd Shift", verdict: "strong",
    verdictNote: "$20 off — the usual Black Friday price for this controller.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "xbox-controller", name: "Xbox Wireless Controller", category: "Gaming", store: "Amazon",
    url: amazon("Xbox Wireless Controller"), sale: 42.99, usual: 64.99,
    source: "2nd Shift", verdict: "strong",
    verdictNote: "34% off list — the cheapest official Xbox pad we found.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "donkey-kong-bananza", name: "Donkey Kong Bananza (Nintendo Switch 2)", category: "Gaming", store: "Amazon",
    url: amazon("Donkey Kong Bananza Switch 2"), sale: 49.99, usual: 69.99,
    source: "GamesRadar", verdict: "strong",
    verdictNote: "$20 off Nintendo's new Switch 2 platformer.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "samsung-p9-microsd", name: "Samsung P9 microSD Express Card 256GB (Switch 2)", category: "Gaming", store: "Amazon",
    url: amazon("Samsung P9 microSD Express 256GB"), sale: 44.99, usual: 79.99,
    source: "2nd Shift", verdict: "strong",
    verdictNote: "44% off — fast storage made for the Switch 2.",
    note: "Black Friday Week, through 30 Nov"
  },

  // ---- Home ----
  {
    id: "dyson-v9", name: "Dyson V9 Motorbar Cordless Vacuum", category: "Home", store: "Walmart",
    url: walmart("Dyson V9 Motorbar cordless vacuum"), sale: 270.00, usual: 600.00,
    source: "Yahoo Shopping / PEOPLE", verdict: "strong",
    verdictNote: "55% off list — the biggest home-goods markdown we found.",
    note: "Black Friday Deals, through 29 Nov"
  },
  {
    id: "roomba-105", name: "iRobot Roomba 105 Robot Vacuum / Mop Combo", category: "Home", store: "Amazon",
    url: amazon("iRobot Roomba 105 robot vacuum mop"), sale: 169.00, usual: 320.00,
    source: "Yahoo Shopping", verdict: "strong",
    verdictNote: "47% off list on a vacuum-and-mop combo.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "ring-doorbell-2k", name: "Ring Battery Doorbell 2K (newest model)", category: "Home", store: "Amazon",
    url: amazon("Ring Battery Doorbell 2K"), sale: 39.99, usual: 99.99,
    source: "Product Bible / Yahoo Shopping", verdict: "new-low",
    verdictNote: "Lowest price ever for the newest Ring doorbell — 60% off.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "eufy-omni-c28", name: "eufy Omni C28 Robot Vacuum", category: "Home", store: "Amazon",
    url: amazon("eufy Omni C28 robot vacuum"), sale: 379.99, usual: 799.99,
    source: "Product Bible", verdict: "new-low",
    verdictNote: "Lowest Amazon price ever — $50 under its Prime Day price.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "crock-pot-7qt", name: "Crock-Pot 7-Quart Manual Slow Cooker", category: "Home", store: "Walmart",
    url: walmart("Crock-Pot 7 quart slow cooker"), sale: 35.00, usual: 80.00,
    source: "Yahoo Shopping", verdict: "strong",
    verdictNote: "56% off — the lowest price the editors could find online.",
    note: "Black Friday Deals, through 29 Nov"
  },
  {
    id: "nespresso-vertuo-next", name: "Nespresso Vertuo Next Coffee & Espresso Maker", category: "Home", store: "Amazon",
    url: amazon("Nespresso Vertuo Next"), sale: 123.00, usual: 189.00,
    source: "Product Bible", verdict: "strong",
    verdictNote: "35% off list on Nespresso's single-serve maker.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "google-home-speaker", name: "Google Home Speaker", category: "Home", store: "Best Buy",
    url: bestbuy("Google Home Speaker"), sale: 79.99, usual: 100.00,
    source: "9to5Google", verdict: "new-low",
    verdictNote: "Best price ever for the new Google Home Speaker.",
    note: "Black Friday Sale, through 28 Nov"
  },

  // ---- Wearables ----
  {
    id: "apple-watch-12", name: "Apple Watch Series 12 GPS, 42mm", category: "Wearables", store: "Amazon",
    url: amazon("Apple Watch Series 12 42mm"), sale: 329.00, usual: 399.00,
    source: "9to5Mac", verdict: "new-low",
    verdictNote: "Lowest price ever on this Series 12 config.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "apple-watch-se3", name: "Apple Watch SE 3, 40mm", category: "Wearables", store: "Amazon",
    url: amazon("Apple Watch SE 3 40mm"), sale: 179.00, usual: 249.00,
    source: "9to5Mac / MacRumors", verdict: "strong",
    verdictNote: "$70 off list — the cheapest current Apple Watch.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "airtag-2", name: "Apple AirTag 2 (1-pack)", category: "Wearables", store: "Amazon",
    url: amazon("AirTag 2"), sale: 18.00, usual: 29.00,
    source: "MacRumors / 9to5Mac", verdict: "new-low",
    verdictNote: "All-time low — 38% off the new AirTag 2.",
    note: "Black Friday Week, through 30 Nov"
  },
  {
    id: "pixel-watch-5", name: "Google Pixel Watch 5, 41mm", category: "Wearables", store: "Google Store",
    url: googlestore("Pixel Watch 5"), sale: 300.00, usual: 400.00,
    source: "9to5Google", verdict: "strong",
    verdictNote: "$100 off list on the 41mm Pixel Watch 5.",
    note: "Black Friday, while stocks last"
  },
  {
    id: "oura-ring-5", name: "Oura Ring 5", category: "Wearables", store: "Amazon",
    url: amazon("Oura Ring 5"), sale: 299.00, usual: 399.00,
    source: "Product Bible", verdict: "new-low",
    verdictNote: "Lowest Amazon price since its May launch.",
    note: "Black Friday Week, through 30 Nov"
  }
];

export const CATEGORIES = ["All", ...new Set(DEALS.map((d) => d.category))];
export const STORES = ["All", ...new Set(DEALS.map((d) => d.store))];

export const VERDICT_LABEL = {
  "new-low": "New low",
  strong: "Strong deal",
  routine: "Routine sale"
};
