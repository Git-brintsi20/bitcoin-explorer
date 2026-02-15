import { fetchBlockByHash, fetchBlockTransactions } from '@/lib/api';
import { Block, Transaction } from '@/lib/types';
import Link from 'next/link';
import { truncateHash, formatTimestamp, formatBytes, satsToBTC } from '@/lib/utils';
import CopyButton from '@/components/CopyButton';

interface PageProps {
  params: Promise<{ blockHash: string }>;
}

export default async function BlockPage({ params }: PageProps) {
  const { blockHash } = await params;
  const block: Block = await fetchBlockByHash(blockHash);
  const transactions: Transaction[] = await fetchBlockTransactions(blockHash, 0);

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Block #{block.height.toLocaleString()}
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
              Block Information
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Block Hash</p>
                <div className="flex items-center gap-2">
                  <p className="font-mono text-sm break-all text-gray-900 dark:text-white">
                    {block.id}
                  </p>
                  <CopyButton text={block.id} />
                </div>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Previous Block</p>
                <Link
                  href={`/block/${block.previousblockhash}`}
                  className="font-mono text-sm text-blue-600 hover:underline break-all"
                >
                  {truncateHash(block.previousblockhash, 16, 16)}
                </Link>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Merkle Root</p>
                <p className="font-mono text-sm break-all text-gray-900 dark:text-white">
                  {truncateHash(block.merkle_root, 16, 16)}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Timestamp</p>
                <p className="text-gray-900 dark:text-white">
                  {formatTimestamp(block.timestamp)}
                </p>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
              Block Details
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">Height</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {block.height.toLocaleString()}
                </p>
              </div>
              
              <div className="flex justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">Transactions</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {block.tx_count}
                </p>
              </div>
              
              <div className="flex justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">Size</p>
                <p className="text-gray-900 dark:text-white">{formatBytes(block.size)}</p>
              </div>
              
              <div className="flex justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">Weight</p>
                <p className="text-gray-900 dark:text-white">
                  {block.weight.toLocaleString()} WU
                </p>
              </div>
              
              <div className="flex justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">Difficulty</p>
                <p className="text-gray-900 dark:text-white">
                  {block.difficulty.toLocaleString()}
                </p>
              </div>
              
              <div className="flex justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">Nonce</p>
                <p className="text-gray-900 dark:text-white">{block.nonce}</p>
              </div>
              
              <div className="flex justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">Version</p>
                <p className="text-gray-900 dark:text-white">{block.version}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Transactions ({transactions.length})
        </h2>
        <div className="space-y-4">
          {transactions.slice(0, 20).map((tx) => (
            <Link
              key={tx.txid}
              href={`/tx/${tx.txid}`}
              className="block border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-mono text-sm text-blue-600 dark:text-blue-400 mb-2">
                    {truncateHash(tx.txid, 12, 12)}
                  </p>
                  <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span>{tx.vin.length} Inputs</span>
                    <span>{tx.vout.length} Outputs</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Output</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {satsToBTC(tx.vout.reduce((sum, out) => sum + out.value, 0))} BTC
                  </p>
                </div>
              </div>
            </Link>
          ))}
          
          {block.tx_count > 20 && (
            <p className="text-center text-gray-600 dark:text-gray-400 py-4">
              Showing first 20 of {block.tx_count} transactions
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
