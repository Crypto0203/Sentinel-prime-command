/**
 * SENTINEL PRIME - MACRO & COMMODITIES TICKER TRACKER
 */

import { MACRO_MARKET_TICKERS } from '../data/mockIntelData.js';

export class MarketTrackerController {
  constructor(trackContainerId) {
    this.track = document.getElementById(trackContainerId);
    this.tickers = [...MACRO_MARKET_TICKERS];
    this.init();
  }

  init() {
    this.render();
  }

  render() {
    if (!this.track) return;

    // Double the array to create an infinite seamless marquee loop
    const fullList = [...this.tickers, ...this.tickers];

    this.track.innerHTML = fullList.map(item => `
      <div class="ticker-item">
        <span class="ticker-symbol">${item.symbol}</span>
        <span class="ticker-price">${item.price}</span>
        <span class="ticker-delta ${item.positive ? 'positive' : 'negative'}">${item.delta}</span>
      </div>
    `).join('');
  }
}
