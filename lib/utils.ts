// Utility functions

import { formatDistanceToNow } from 'date-fns';

export function truncateHash(hash: string, start: number = 8, end: number = 8): string {
  if (hash.length <= start + end) return hash;
  return `${hash.slice(0, start)}...${hash.slice(-end)}`;
}

export function satsToBTC(sats: number): string {
  return (sats / 100000000).toFixed(8);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function relativeTime(timestamp: number): string {
  return formatDistanceToNow(new Date(timestamp * 1000), { addSuffix: true });
}

export function formatTimestamp(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleString();
}

export function calculateFeeRate(fee: number, size: number): number {
  return Math.round(fee / size);
}

export async function getBTCPrice(): Promise<number> {
  try {
    const response = await fetch('https://api.coinbase.com/v2/exchange-rates?currency=BTC');
    const data = await response.json();
    return parseFloat(data.data.rates.USD);
  } catch {
    return 0;
  }
}

export function copyToClipboard(text: string): void {
  navigator.clipboard.writeText(text);
}
