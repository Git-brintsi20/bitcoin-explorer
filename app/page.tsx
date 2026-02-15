import LatestBlocks from '@/components/LatestBlocks';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-4">Bitcoin Blockchain Explorer</h1>
        <p className="text-lg opacity-90">
          Explore Bitcoin testnet blocks, transactions, and network statistics in real-time
        </p>
        <div className="flex gap-4 mt-6">
          <Link
            href="/mempool"
            className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            View Mempool
          </Link>
          <Link
            href="/address"
            className="px-6 py-3 bg-blue-800 text-white rounded-lg font-semibold hover:bg-blue-900 transition-colors"
          >
            Lookup Address
          </Link>
        </div>
      </div>
      
      <LatestBlocks />

    </div>
  );
}
