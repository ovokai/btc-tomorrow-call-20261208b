# BTC Tomorrow: Sharpest Price Call Wins

[![u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/ovokai/btc-tomorrow-call-20261208b/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/ovokai/btc-tomorrow-call-20261208b/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A small Node program (stdlib only, zero dependencies) that writes tomorrow's
BTC call to `entry.txt`: one committed direction, the single key catalyst,
and an exact invalidation level.

## The call

> Tomorrow Bitcoin drops toward $45,000 as the Federal Reserve's expected
> 25-basis-point rate hike on December 9 squeezes the relief rally that
> carried BTC from $40,875 to $48,195. The call is dead if BTC closes above
> $50,000.

## Why this call

- **Live price at build time (2026-12-08 ~08:45 CST):** CoinGecko $46,917
  (+0.70% / 24h); Kraken $46,873.70 (24h range $45,846.10–$48,736.60);
  Coinbase spot $46,866.37. BTC is already fading from Monday's $48,195 high.
- **The catalyst:** the Federal Reserve's final 2026 rate decision lands
  Wednesday, December 9, and economists expect a 25-basis-point **hike** to
  4.00–4.25% — hawkish for risk assets and the one event that can move BTC
  inside the next 24 hours.
- **The invalidation:** a close above $50,000, the round number that would
  confirm the bounce instead of the fade. Concrete, checkable, no hedging.

## Run

```sh
node main.ts            # writes ./output/entry.txt
MAKEFUN_OUTPUT_DIR=/output node main.ts   # grader mode
```
