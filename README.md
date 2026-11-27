# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/dineroqu/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/dineroqu/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon — a static Black Friday deal finder with 39 real deals checked on 27 November 2026 across 6 stores, searchable and filterable by category, store and discount, with an honest verdict on every deal (new all-time low, strong cut, or routine sale). Runs in a browser from static files with no network requests, on desktop and phone.

## Deals

39 deals checked on 27 November 2026, across 6 stores: Amazon, Best Buy, Walmart, Target, Newegg, and Google Store.

- **TVs — 8 deals:** LG B6E 55" OLED ($699.99, was $1,399.99), LG B6 65" OLED ($999.99, was $1,999.99), Sony BRAVIA 6 65" OLED ($1,198, was $1,999.99), Samsung S90H 65" OLED ($1,397.99, was $2,699.99), LG C6 65" OLED evo ($1,399.99, was $2,699.99), TCL 65" 4K Fire TV ($229.99, was $469.99), Hisense H5R1 65" 4K Roku TV ($228, was $398), Hisense U7 75" Mini-LED ($997.99, was $1,999.99).
- **Audio — 6 deals:** Apple AirPods Pro 3 ($149, was $249), AirPods Max 2 ($419, was $549), Beats 360 ($249, was $349), Beats Studio Pro ($99, was $299), Beats Solo 4 ($79.99, was $199.99), Sony WH-1000XM5 ($169, was $398).
- **Computers & Tablets — 8 deals:** MacBook Air 13" M5 ($1,049, was $1,299), MacBook Neo 256GB ($599.99, was $699), MacBook Pro 14" M6 ($1,749, was $1,999), HP OmniBook 5 14" OLED ($449.99, was $799.99), Samsung Galaxy S26 FE ($499.99, was $699.99), Samsung 9100 Pro 2TB SSD ($349.99, was $679.97), Gigabyte Z890 Aorus Master motherboard ($289.99, was $499.99), Kindle Paperwhite ($129.99, was $199.99).
- **Gaming — 5 deals:** Nintendo Switch 2 + Mario Kart World bundle ($499.99, was $549.99), PS5 DualSense controller ($54.99, was $74.99), Xbox Wireless Controller ($42.99, was $64.99), Donkey Kong Bananza ($49.99, was $69.99), Samsung P9 microSD Express 256GB ($44.99, was $79.99).
- **Home — 7 deals:** Dyson V9 Motorbar vacuum ($270, was $600), iRobot Roomba 105 vacuum/mop ($169, was $320), Ring Battery Doorbell 2K ($39.99, was $99.99), eufy Omni C28 robot vacuum ($379.99, was $799.99), Crock-Pot 7-Quart slow cooker ($35, was $80), Nespresso Vertuo Next ($123, was $189), Google Home Speaker ($79.99, was $100).
- **Wearables — 5 deals:** Apple Watch Series 12 42mm ($329, was $399), Apple Watch SE 3 40mm ($179, was $249), Apple AirTag 2 ($18, was $29), Google Pixel Watch 5 41mm ($300, was $400), Oura Ring 5 ($299, was $399).

**Verdicts:** 11 new all-time lows, 26 strong deals, and 2 routine sales. The new lows are the Sony BRAVIA 6 and LG C6 TVs, AirPods Pro 3 and Beats 360, the MacBook Pro M6, the Ring doorbell, eufy Omni C28 and Google Home Speaker, plus the Apple Watch Series 12, AirTag 2, and Oura Ring 5. The two routine sales — MacBook Neo (14% off) and the Switch 2 bundle (9% off) — are still real cuts, just modest ones.

**Methodology:** every price was read on 27 November 2026 from the named store's own listing or from a deals roundup that names the store and the price (each deal records its source in `app/deals.js`), with the store's list price shown next to the sale price. Links point at the store's search for the exact product, so they always open a matching product at that store. Prices change fast during Black Friday — confirm the price at checkout before buying.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=tvfbjxfd&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
