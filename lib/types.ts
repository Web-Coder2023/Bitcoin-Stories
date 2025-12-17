export interface BitcoinPrice {
  usd: number;
  usd_24h_change: number;
}

export interface BitcoinData {
  bitcoin: {
    usd: number;
    usd_24h_change: number;
  };
}
