'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { truncateHash, formatBytes, satsToBTC } from '@/lib/utils';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface MempoolTransaction {
  txid: string;
  fee: number;
  size: number;
}

interface MempoolData {
  info: {
    count: number;
    vsize: number;
    total_fee: number;
    fee_histogram: [number, number][];
  };
  recent: MempoolTransaction[];
  fees: Record<string, number>;
}

export default function MempoolPage() {
  const [data, setData] = useState<MempoolData | null>(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'fee' | 'time' | 'size'>('fee');

  const fetchData = async () => {
    try {
      const response = await fetch('/api/mempool');
      if (!response.ok) throw new Error('Failed to fetch mempool data');
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
        <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
      </div>
    );
  }

  if (!data) return null;

  const chartData = {
    labels: data.info.fee_histogram.slice(0, 10).map(([fee]) => `${fee} sat/vB`),
    datasets: [
      {
        label: 'Transactions',
        data: data.info.fee_histogram.slice(0, 10).map(([, count]) => count),
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Fee Distribution',
      },
    },
  };

  const sortedTransactions = [...data.recent].sort((a, b) => {
    if (sortBy === 'fee') {
      const feeA = a.fee / a.size;
      const feeB = b.fee / b.size;
      return feeB - feeA;
    }
    if (sortBy === 'size') return b.size - a.size;
    return 0; // time is default order
  });

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg shadow-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-4">Mempool Monitor</h1>
        <p className="text-lg opacity-90">
          View unconfirmed transactions waiting to be included in the next block
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Transactions</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
            {data.info.count.toLocaleString()}
          </p>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Size</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
            {formatBytes(data.info.vsize)}
          </p>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Fees</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
            {satsToBTC(data.info.total_fee)} BTC
          </p>
        </div>
      </div>
      
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Fee Recommendations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border-2 border-green-500 rounded-lg p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">High Priority (Next Block)</p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">
              {Math.round(data.fees['1'] || 0)} sat/vB
            </p>
          </div>
          
          <div className="border-2 border-yellow-500 rounded-lg p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">Medium (~3 Blocks)</p>
            <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-2">
              {Math.round(data.fees['3'] || 0)} sat/vB
            </p>
          </div>
          
          <div className="border-2 border-blue-500 rounded-lg p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">Low (~6 Blocks)</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">
              {Math.round(data.fees['6'] || 0)} sat/vB
            </p>
          </div>
        </div>
      </div>
      
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Fee Distribution
        </h2>
        <div className="h-64">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>
      
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Recent Transactions ({data.recent.length})
          </h2>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'fee' | 'time' | 'size')}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="fee">Sort by Fee Rate</option>
            <option value="time">Sort by Time</option>
            <option value="size">Sort by Size</option>
          </select>
        </div>
        
        <div className="space-y-3">
          {sortedTransactions.slice(0, 50).map((tx) => {
            const feeRate = Math.round(tx.fee / tx.size);
            const feeColor = feeRate > 10 ? 'text-green-600' : feeRate > 5 ? 'text-yellow-600' : 'text-red-600';
            
            return (
              <Link
                key={tx.txid}
                href={`/tx/${tx.txid}`}
                className="block border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    <p className="font-mono text-sm text-blue-600 dark:text-blue-400">
                      {truncateHash(tx.txid, 12, 12)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Size: {formatBytes(tx.size)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${feeColor}`}>
                      {feeRate} sat/vB
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Fee: {satsToBTC(tx.fee)} BTC
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
