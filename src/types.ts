export interface PricePoint {
  time: string;
  price: number;
  open?: number;
  high?: number;
  low?: number;
  close?: number;
  volume: number;
  sma20?: number;
  sma50?: number;
  rsi?: number;
}

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  changeAmount: number;
  volume: string;
  rawVolume: number;
  marketCap: string;
  peRatio: number;
  high52: number;
  low52: number;
  category: string;
  sector: string;
  description: string;
  chartData: PricePoint[];
  isVolatile?: boolean;
}

export interface IndexItem {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  badgeValue: string;
  badgeBgClass: string;
  subTitle?: string;
}

export type MarketRegion = 'US' | 'Europe' | 'Asia' | 'Crypto' | 'Global';
export type ViewMode = 'Dashboard' | 'Heatmap' | 'Tape' | 'Calendar';

export interface MacroTicker {
  symbol: string;
  name: string;
  price: string;
  change: number;
  category: 'crypto' | 'fx' | 'commodity' | 'rates';
}

export interface OrderTapeItem {
  id: string;
  time: string;
  symbol: string;
  price: number;
  size: number;
  side: 'BUY' | 'SELL';
  venue: string;
}

export interface CalendarEvent {
  id: string;
  time: string;
  event: string;
  country: string;
  impact: 'HIGH' | 'MED' | 'LOW';
  actual: string;
  forecast: string;
  previous: string;
}

export interface PaperTrade {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  shares: number;
  entryPrice: number;
  currentPrice: number;
  timestamp: string;
  pnl: number;
  pnlPercent: number;
}
