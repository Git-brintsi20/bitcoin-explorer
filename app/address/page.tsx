'use client';

import { useState } from 'react';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import { satsToBTC, truncateHash, relativeTime } from '@/lib/utils';
import { Transaction, UTXO, Vout } from '@/lib/types';
import CopyButton from '@/components/CopyButton';

interface AddressData {
  address: string;
  chain_stats: {
    funded_txo_count: number;
    funded_txo_sum: number;
    spent_txo_count: number;
    spent_txo_sum: number;
    tx_count: number;
  };
  mempool_stats: {
    funded_txo_count: number;
    funded_txo_sum: number;
    spent_txo_count: number;
    spent_txo_sum: number;
    tx_count: number;
  };
}

export default function AddressPage() {
  const [address, setAddress] = useState('');
  const [data, setData] = useState<AddressData | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [utxos, setUtxos] = useState<UTXO[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) return;

    setLoading(true);
    setError(null);

    try {
      const [addressData, txData, utxoData] = await Promise.all([
        fetch(`https://blockstream.info/testnet/api/address/${address}`).then(r => r.json()),
        fetch(`https://blockstream.info/testnet/api/address/${address}/txs`).then(r => r.json()),
        fetch(`https://blockstream.info/testnet/api/address/${address}/utxo`).then(r => r.json()),
      ]);

      setData(addressData);
      setTransactions(txData);
      setUtxos(utxoData);
    } catch (err) {
      setError('Failed to fetch address data. Please check the address and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalReceived = data ? data.chain_stats.funded_txo_sum + data.mempool_stats.funded_txo_sum : 0;
  const totalSent = data ? data.chain_stats.spent_txo_sum + data.mempool_stats.spent_txo_sum : 0;
  const balance = totalReceived - totalSent;

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-lg shadow-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-4">Address Lookup</h1>
        <p className="text-lg opacity-90 mb-6">
          Search for any Bitcoin testnet address to view its balance, transactions, and UTXOs
        </p>
        
        <form onSubmit={handleSearch} className="flex gap-4">
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter Bitcoin testnet address..."
            className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
          />
          <button
            type="submit"
            disabled={loading || !address}
            className="px-8 py-3 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-red-800 dark:text-red-200">
          {error}
        </div>
      )}

      {data && (
        <>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Address</p>
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-sm break-all text-gray-900 dark:text-white">
                      {data.address}
                    </p>
                    <CopyButton text={data.address} />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Current Balance</p>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
                      {satsToBTC(balance)} BTC
                    </p>
                  </div>
                  
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Received</p>
                    <p className="text-xl font-bold text-green-600 dark:text-green-400 mt-1">
                      {satsToBTC(totalReceived)} BTC
                    </p>
                  </div>
                  
                  <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Sent</p>
                    <p className="text-xl font-bold text-red-600 dark:text-red-400 mt-1">
                      {satsToBTC(totalSent)} BTC
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Transactions</p>
                    <p className="text-xl font-bold text-purple-600 dark:text-purple-400 mt-1">
                      {data.chain_stats.tx_count + data.mempool_stats.tx_count}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <QRCodeSVG value={data.address} size={160} />
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">QR Code</p>
              </div>
            </div>
          </div>

          {utxos.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Unspent Outputs ({utxos.length})
              </h2>
              <div className="space-y-3">
                {utxos.map((utxo, idx) => (
                  <div
                    key={idx}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <Link
                          href={`/tx/${utxo.txid}`}
                          className="font-mono text-sm text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          {truncateHash(utxo.txid, 12, 12)}:{utxo.vout}
                        </Link>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {utxo.status.confirmed ? (
                            <span className="text-green-600">
                              ✓ {utxo.status.confirmations || 0} confirmations
                            </span>
                          ) : (
                            <span className="text-yellow-600">Unconfirmed</span>
                          )}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                          {satsToBTC(utxo.value)} BTC
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Transaction History
            </h2>
            <div className="space-y-3">
              {transactions.slice(0, 20).map((tx) => {
                const isReceiving = tx.vout.some((out: Vout) => 
                  out.scriptpubkey_address === data.address
                );
                const value = tx.vout
                  .filter((out: Vout) => out.scriptpubkey_address === data.address)
                  .reduce((sum: number, out: Vout) => sum + out.value, 0);

                return (
                  <Link
                    key={tx.txid}
                    href={`/tx/${tx.txid}`}
                    className="block border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-mono text-sm text-blue-600 dark:text-blue-400">
                          {truncateHash(tx.txid, 12, 12)}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {tx.status.block_time && relativeTime(tx.status.block_time)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p
                          className={`text-lg font-bold ${
                            isReceiving
                              ? 'text-green-600 dark:text-green-400'
                              : 'text-red-600 dark:text-red-400'
                          }`}
                        >
                          {isReceiving ? '+' : '-'}{satsToBTC(value)} BTC
                        </p>
                        <p className="text-xs text-gray-500">
                          {tx.status.confirmed ? (
                            `${tx.status.confirmations || 0} confirmations`
                          ) : (
                            'Unconfirmed'
                          )}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
              
              {transactions.length > 20 && (
                <p className="text-center text-gray-600 dark:text-gray-400 py-4">
                  Showing first 20 of {transactions.length} transactions
                </p>
              )}
            </div>
          </div>
        </>
      )}

      {!data && !loading && (
        <div className="text-center py-12 text-gray-600 dark:text-gray-400">
          Enter a Bitcoin testnet address above to view its details
        </div>
      )}
    </div>
  );
}
