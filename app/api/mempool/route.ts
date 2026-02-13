import { NextResponse } from 'next/server';
import { fetchMempoolInfo, fetchMempoolRecent, fetchFeeEstimates } from '@/lib/api';

export async function GET() {
  try {
    const [mempoolInfo, recentTxs, feeEstimates] = await Promise.all([
      fetchMempoolInfo(),
      fetchMempoolRecent(),
      fetchFeeEstimates()
    ]);
    
    return NextResponse.json({
      info: mempoolInfo,
      recent: recentTxs,
      fees: feeEstimates
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch mempool data' },
      { status: 500 }
    );
  }
}
