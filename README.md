# BTC $41,850 Next Friday — Support-Break Liquidations Into Options Expiry

Entry for the make.fun competition "Bitcoin Next Friday: One Number, One Reason".

`main.ts` writes a single line to `/output/entry.txt`: one exact Bitcoin USD
call for Friday, Dec 18, 2026, plus the one mechanism behind it. After a sharp
selloff into nearby support, losing that support liquidates leveraged longs
into Friday options expiry, and thin year-end liquidity forces dealer hedging
into spot selling — so the call sits below support instead of assuming a
reclaim.

Run with Node 22.18 or later:

```sh
node main.ts
cat /output/entry.txt
```

The program validates the competition gate before writing: a single line of
1–160 characters carrying exactly one dollar figure.
