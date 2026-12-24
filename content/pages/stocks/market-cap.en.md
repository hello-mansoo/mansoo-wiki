---
{
  "title": "Market capitalization (market cap)",
  "summary": "Share price × number of shares: the price the market puts on the shareholders' whole piece right now."
}
---
## Why bother?

Company A's stock is 30,000 won; company B's is 300,000 won. Is B ten times bigger?

You can't tell. A share price is **the price of one slice**, and how many slices a company is cut into differs from company to company. To compare company sizes, or to set whole-company numbers such as profit or equity against the price, you need "slice price × number of slices": the market cap.

## Names first

- **Market capitalization**: share price × shares outstanding. The price the market puts on the shareholders' whole piece right now.
- **Shares outstanding**: the number of shares the company has issued and shareholders hold.
- **Treasury stock**: the company's own shares that it bought back and holds. They carry no votes or dividends, so ratios often leave them out.
- **Stock split**: cutting each share into several. Only the slices get smaller; the company stays the same.
- **Rights offering (seasoned equity offering)**: selling new shares to bring cash into the company.

Think of **the price of a whole pizza**. The price of one slice (the share price) says nothing about the pizza's size. Slice price × number of slices gives the price of the whole pizza.

## Step by step

Every valuation page in this wiki uses **Gana Electronics, a made-up example company** (not a real one). It starts at a price of 30,000 won with 10 million shares outstanding (no treasury stock), so its market cap is 30,000 × 10 million = **300 billion won**.

The picture draws a rectangle with **height = price and width = share count**, so its area is the market cap. Let's apply three events in turn.

::: sketch
```json
{"caption": "Gana Electronics (made-up): market cap as the area of a height (price) × width (shares) rectangle", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Start", "add": [{"id": "ax", "type": "line", "x": 40, "y": 340, "x2": 380, "y2": 340, "tone": "gray"}, {"id": "ay", "type": "line", "x": 40, "y": 340, "x2": 40, "y2": 60, "tone": "gray"}, {"id": "ylab", "type": "text", "x": 48, "y": 44, "label": "height = price", "size": 18}, {"id": "xlab", "type": "text", "x": 40, "y": 370, "label": "width = shares", "size": 18}, {"id": "rect", "type": "box", "x": 40, "y": 121.8, "w": 60, "h": 218.2, "tone": "blue", "fill": "hachure"}, {"id": "l1", "type": "text", "x": 400, "y": 110, "label": "price 30,000 won", "size": 21}, {"id": "l2", "type": "text", "x": 400, "y": 150, "label": "× 10 m shares", "size": 21}, {"id": "l3", "type": "text", "x": 400, "y": 196, "label": "= 300 bn won", "tone": "blue", "size": 26}], "note": "Gana Electronics trades at 30,000 won with 10 million shares. Draw a rectangle with the price as its height and the share count as its width, and ==its area is the market cap, 300 bn won==.", "guess": {"ask": "The price rises 10%. Market cap?", "choices": ["300 bn", "330 bn", "360 bn"], "answer": ["330 bn"]}}, {"title": "Price +10%", "add": [{"id": "rect", "type": "box", "x": 40, "y": 100, "w": 60, "h": 240, "tone": "red", "fill": "hachure"}, {"id": "l1", "type": "text", "x": 400, "y": 110, "label": "price 33,000 won", "tone": "red", "size": 21}, {"id": "l3", "type": "text", "x": 400, "y": 196, "label": "= 330 bn won", "tone": "red", "size": 26}], "note": "The price rises 10% to 33,000. The share count is unchanged, so the rectangle only grows upward and the market cap is up **10%**, to 330 bn won.", "guess": {"ask": "Each share is split into 5. Market cap?", "choices": ["×5", "unchanged", "÷5"], "answer": ["unchanged"]}}, {"title": "Split 1 share into 5", "add": [{"id": "ghost", "type": "box", "x": 40, "y": 100, "w": 60, "h": 240, "tone": "gray"}, {"id": "rect", "type": "box", "x": 40, "y": 292, "w": 300, "h": 48, "tone": "red", "fill": "hachure"}, {"id": "l1", "type": "text", "x": 400, "y": 110, "label": "price 6,600 won", "tone": "red", "size": 21}, {"id": "l2", "type": "text", "x": 400, "y": 150, "label": "× 50 m shares", "tone": "red", "size": 21}, {"id": "l3", "type": "text", "x": 400, "y": 196, "label": "= 330 bn won", "tone": "blue", "size": 26}, {"id": "l4", "type": "text", "x": 400, "y": 244, "label": "same area", "tone": "blue", "size": 21}], "note": "Each share is split into five (a stock split). The price drops to 6,600 and the count rises to 50 million. The rectangle is now lower and wider than the gray outline (before the split), but ==its area is still 330 bn won==.", "guess": {"ask": "5 m new shares sold at 6,600. Cash raised?", "choices": ["3.3 bn", "33 bn", "330 bn"], "answer": ["33 bn"]}}, {"title": "5 m new shares", "remove": ["ghost"], "add": [{"id": "rect", "type": "box", "x": 40, "y": 292, "w": 300, "h": 48, "tone": "blue", "fill": "hachure"}, {"id": "newr", "type": "box", "x": 340, "y": 292, "w": 30, "h": 48, "tone": "red", "fill": "solid"}, {"id": "l1", "type": "text", "x": 400, "y": 110, "label": "price 6,600 won", "size": 21}, {"id": "l2", "type": "text", "x": 400, "y": 150, "label": "× 55 m shares", "tone": "red", "size": 21}, {"id": "l3", "type": "text", "x": 400, "y": 196, "label": "= 363 bn won", "tone": "red", "size": 26}, {"id": "l4", "type": "text", "x": 400, "y": 244, "label": "red slice =", "tone": "red", "size": 21}, {"id": "l5", "type": "text", "x": 400, "y": 280, "label": "33 bn won of cash", "tone": "red", "size": 21}], "note": "The company sells 5 million new shares at 6,600. The red slice is the **33 bn won of cash** that comes in, so the market cap is 363 bn. The extra is money the new shareholders paid; the old shareholders' piece did not grow."}]}
```
:::

Red marks what this event changed. In the split, watch the rectangle change shape completely while its area stays the same.

```python
EOK = 100_000_000  # 100 million won (one "eok")

def mcap(price, shares):
    return price * shares / EOK  # in units of 100 million won

price, shares = 30_000, 10_000_000
print("1) start      :", price, "won x", shares, "shares =", mcap(price, shares), "x 100m won")

price = price * 110 // 100                      # price up 10%
print("2) price +10% :", price, "won x", shares, "shares =", mcap(price, shares), "x 100m won")

price, shares = price // 5, shares * 5          # split each share into 5
print("3) 5-for-1    :", price, "won x", shares, "shares =", mcap(price, shares), "x 100m won")

new = 5_000_000                                 # sell 5 million new shares at the market price
cash_in = price * new / EOK
shares += new
print("4) new shares :", price, "won x", shares, "shares =", mcap(price, shares), "x 100m won (cash in", cash_in, "x 100m won)")
```

Output

```text
1) start      : 30000 won x 10000000 shares = 3000.0 x 100m won
2) price +10% : 33000 won x 10000000 shares = 3300.0 x 100m won
3) 5-for-1    : 6600 won x 50000000 shares = 3300.0 x 100m won
4) new shares : 6600 won x 55000000 shares = 3630.0 x 100m won (cash in 330.0 x 100m won)
```

## Why it works

1. One shareholder's piece is "my shares ÷ all shares".
2. So the price of the whole piece is "price of one share × all shares".
3. A split multiplies both the top (my shares) and the bottom (all shares) by the same number, so nobody's piece changes. Neither does the market cap.
4. The 33 billion won added by the new shares is money the new shareholders paid in; the existing shareholders' piece didn't grow.
5. Market cap puts **whole-company numbers and the price in the same units**. That is why market cap ÷ net income is the P/E ratio and market cap ÷ equity is the P/B ratio.

::: assume
"A split doesn't change value" assumes the split carries no news. Fama, Fisher, Jensen and Roll (1969) collected US stock splits and reported that prices rose on average over the many months before a split, with no further drift up or down after it. Pointing out that splits very often came with substantial dividend increases, they read the market's reaction as a response to that good news, not to the number of slices. There is another explanation: a lower price per share makes it easier for small investors to buy, so trading picks up, and that can move the price.
:::

## Where it breaks

- **It isn't the value of the whole company.** Market cap counts only the shareholders' piece. Buying a heavily indebted company outright means paying its debts too, so takeover prices use enterprise value (EV).
- **Which share count?** Whether treasury stock is included, or preferred shares added, changes the number. Check the source's definition before comparing.
- **It isn't the book value.** Market cap is a market price; equity on the financial statements is an accounting figure. Their ratio is the P/B ratio.
- **It isn't what you could actually sell for.** If a major shareholder dumped the whole stake at once, the price would fall. Market cap is only "based on the last trade price, right now".

::: fold
**If you know JavaScript**

The share price is the value of one array element; market cap is a total like `price * arr.length`. Split the elements into more of them (a split) and the total stays the same; push new elements (new shares) and the total grows, while the old elements' share of it stays the same.
:::

## Check yourself

::: check
Which is bigger by market cap: a company at 80,000 won with 6 million shares, or one at 12,000 won with 50 million shares?

The first is 480 billion won, the second 600 billion. A price more than six times higher still makes a smaller whole when the share count is far smaller.
:::

::: check
After a split the price looks cheap. Does that alone raise the market cap? Say why in your own words.

The split itself doesn't. The price becomes 1/5 and the share count 5 times as large, so the product is the same. Trading may pick up after a split and move the price, but that comes from trading, not from the split.
:::

::: check
Rebuild it without looking: Gana Electronics, at 6,600 won a share, sells 5 million new shares at the market price. What are the market cap and the cash raised?

Market cap is 6,600 × 55 million = 363 billion won; cash raised is 6,600 × 5 million = 33 billion won.
:::
