import { NextResponse } from 'next/server';
import { fetchLatestBlocks } from '@/lib/api';

export async function GET() {
  try {
    const blocks = await fetchLatestBlocks();
    return NextResponse.json(blocks);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch blocks' },
      { status: 500 }
    );
  }
}
