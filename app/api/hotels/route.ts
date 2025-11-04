import { NextResponse } from 'next/server';
import { agentMemory } from '../../agents/memory';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const location = searchParams.get('location') || undefined;

  const hotels = agentMemory.searchHotels(location);
  return NextResponse.json(hotels);
}
