import { fetchTransaction } from '@/lib/api';
import { Transaction } from '@/lib/types';
import Link from 'next/link';
import { truncateHash, formatTimestamp, formatBytes, satsToBTC, calculateFeeRate } from '@/lib/utils';
import CopyButton from '@/components/CopyButton';

interface PageProps {
  params: Promise<{ txid: string }>;
}

export default async function TransactionPage({ params }: PageProps) {
  const { txid } = await params;
  const tx: Transaction = await fetchTransaction(txid);
  
  const totalInput = tx.vin.reduce((sum, input) => 
    sum + (input.prevout?.value || 0), 0
  );
  const totalOutput = tx.vout.reduce((sum, output) => sum + output.value, 0);
  const fee = tx.fee || (totalInput - totalOutput);
  const feeRate = calculateFeeRate(fee, tx.size);

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Transaction Details
        </h1>
        
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Transaction ID</p>
            <div className="flex items-center gap-2">
              <p className="font-mono text-sm break-all text-gray-900 dark:text-white">
                {tx.txid}
              </p>
              <CopyButton text={tx.txid} />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
              <p className="text-lg font-semibold mt-1">
                {tx.status.confirmed ? (
                  <span className="text-green-600 dark:text-green-400">✓ Confirmed</span>
                ) : (
                  <span className="text-yellow-600 dark:text-yellow-400">Unconfirmed</span>
                )}
              </p>
            </div>
            
            {tx.status.block_height && (
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">Block Height</p>
                <Link
                  href={`/block/${tx.status.block_hash}`}
                  className="text-lg font-semibold text-blue-600 hover:underline mt-1 block"
                >
                  {tx.status.block_height.toLocaleString()}
                </Link>
              </div>
            )}
            
            {tx.status.block_time && (
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">Timestamp</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
                  {formatTimestamp(tx.status.block_time)}
                </p>
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Size</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {formatBytes(tx.size)}
              </p>
            </div>
            
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Weight</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {tx.weight.toLocaleString()} WU
              </p>
            </div>
            
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Fee</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {satsToBTC(fee)} BTC
              </p>
            </div>
            
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Fee Rate</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {feeRate} sat/vB
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Inputs ({tx.vin.length})
          </h2>
          <div className="space-y-3">
            {tx.vin.map((input, idx) => (
              <div
                key={idx}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-3"
              >
                {input.is_coinbase ? (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Coinbase (Newly Generated Coins)
                  </p>
                ) : (
                  <>
                    <Link
                      href={`/tx/${input.txid}`}
                      className="font-mono text-xs text-blue-600 hover:underline break-all"
                    >
                      {truncateHash(input.txid, 10, 10)}:{input.vout}
                    </Link>
                    {input.prevout?.scriptpubkey_address && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {truncateHash(input.prevout.scriptpubkey_address, 12, 12)}
                      </p>
                    )}
                    {input.prevout && (
                      <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
                        {satsToBTC(input.prevout.value)} BTC
                      </p>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Outputs ({tx.vout.length})
          </h2>
          <div className="space-y-3">
            {tx.vout.map((output, idx) => (
              <div
                key={idx}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-3"
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs text-gray-500">Output #{idx}</span>
                  <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">
                    {output.scriptpubkey_type}
                  </span>
                </div>
                {output.scriptpubkey_address && (
                  <p className="font-mono text-sm text-gray-600 dark:text-gray-400 break-all">
                    {truncateHash(output.scriptpubkey_address, 12, 12)}
                  </p>
                )}
                <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
                  {satsToBTC(output.value)} BTC
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
