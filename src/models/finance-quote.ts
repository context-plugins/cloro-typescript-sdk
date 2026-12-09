import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyStatSchema, type KeyStat } from "./key-stat.js";

/**
 * The quote of Google's market summary, on queries for a stock, a fund, an index, a future or a
 * crypto currency (e.g. "aapl stock", "bitcoin price"). Values are text as Google shows them, in
 * the language of the SERP, and the field is omitted from `result` when the SERP has no market
 * summary.
 */
export type FinanceQuote = {
  /** Name of the instrument as shown (e.g. "Apple Inc", "DAX Performance Index", "Bitcoin") */
  name?: string;
  /** Ticker symbol (e.g. "AAPL", "DAX", "BTC") */
  symbol?: string;
  /**
   * Exchange of the ticker, as Google Finance names it (e.g. "NASDAQ", "INDEXDB"). Absent on a
   * crypto quote
   */
  exchange?: string;
  /** Price as shown (e.g. "348.22", "26.544,21") */
  price: string;
  /** Currency of the price (e.g. "USD", "EUR", "GBX"). Absent on an index */
  currency?: string;
  /** Change today as shown, with its sign (e.g. "+4.23", "−121,83") */
  change?: string;
  /**
   * Change today in percent as shown, without a sign (e.g. "1.23%", "0,75 %"). The sign is in
   * `change`
   */
  changePercent?: string;
  /**
   * Date and time Google shows under the price. When the market is closed, this is the time of
   * Google's latest after-hours or pre-market quote, so it can be later than the close that `price`
   * shows
   */
  timestamp?: string;
  /**
   * The key stats under the chart, in page order. The stats depend on the instrument: a stock has
   * its market cap, P/E ratio and dividend, an index its previous close, a future its volume and
   * open interest. On mobile, a stock or a fund has its 52-week high and low as one range (e.g.
   * "243.42 - 355.91"). A crypto quote has no key stats.
   */
  keyStats?: KeyStat[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const financeQuoteSchema: Schema<FinanceQuote> = s.object<FinanceQuote>(
  {
    name: s.optional(s.string()),
    symbol: s.optional(s.string()),
    exchange: s.optional(s.string()),
    price: s.string(),
    currency: s.optional(s.string()),
    change: s.optional(s.string()),
    changePercent: s.optional(s.string()),
    timestamp: s.optional(s.string()),
    keyStats: s.optional(s.array(s.lazy(() => keyStatSchema))),
  },
  { additionalProperties: s.json() },
);
