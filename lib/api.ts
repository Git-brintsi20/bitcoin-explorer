// Blockstream API client
import { Block, Transaction, AddressInfo, UTXO, MempoolInfo, FeeEstimates } from './types';

const API_BASE = 'https://blockstream.info/testnet/api';

export async function fetchLatestBlocks(): Promise<Block[]> {
  const response = await fetch(`${API_BASE}/blocks`, {
    next: { revalidate: 60 }
  });
  if (!response.ok) throw new Error('Failed to fetch blocks');
  return response.json();
}

export async function fetchBlockByHash(hash: string): Promise<Block> {
  const response = await fetch(`${API_BASE}/block/${hash}`, {
    next: { revalidate: 60 }
  });
  if (!response.ok) throw new Error('Failed to fetch block');
  return response.json();
}

export async function fetchBlockTransactions(
  hash: string,
  startIndex: number = 0
): Promise<Transaction[]> {
  const response = await fetch(
    `${API_BASE}/block/${hash}/txs/${startIndex}`,
    { next: { revalidate: 60 } }
  );
  if (!response.ok) throw new Error('Failed to fetch transactions');
  return response.json();
}

export async function fetchTransaction(txid: string): Promise<Transaction> {
  const response = await fetch(`${API_BASE}/tx/${txid}`, {
    next: { revalidate: 60 }
  });
  if (!response.ok) throw new Error('Failed to fetch transaction');
  return response.json();
}

export async function fetchAddressInfo(address: string): Promise<AddressInfo> {
  const response = await fetch(`${API_BASE}/address/${address}`, {
    cache: 'no-store'
  });
  if (!response.ok) throw new Error('Failed to fetch address info');
  return response.json();
}

export async function fetchAddressTransactions(address: string): Promise<Transaction[]> {
  const response = await fetch(`${API_BASE}/address/${address}/txs`, {
    cache: 'no-store'
  });
  if (!response.ok) throw new Error('Failed to fetch address transactions');
  return response.json();
}

export async function fetchAddressUTXOs(address: string): Promise<UTXO[]> {
  const response = await fetch(`${API_BASE}/address/${address}/utxo`, {
    cache: 'no-store'
  });
  if (!response.ok) throw new Error('Failed to fetch address UTXOs');
  return response.json();
}

export async function fetchMempoolInfo(): Promise<MempoolInfo> {
  const response = await fetch(`${API_BASE}/mempool`, {
    cache: 'no-store'
  });
  if (!response.ok) throw new Error('Failed to fetch mempool info');
  return response.json();
}

export async function fetchMempoolRecent(): Promise<Transaction[]> {
  const response = await fetch(`${API_BASE}/mempool/recent`, {
    cache: 'no-store'
  });
  if (!response.ok) throw new Error('Failed to fetch recent mempool transactions');
  return response.json();
}

export async function fetchFeeEstimates(): Promise<FeeEstimates> {
  const response = await fetch(`${API_BASE}/fee-estimates`, {
    cache: 'no-store'
  });
  if (!response.ok) throw new Error('Failed to fetch fee estimates');
  return response.json();
}
