import { NextResponse } from 'next/server';
import { agentMemory } from '../../agents/memory';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const from = searchParams.get('from') || undefined;
  const to = searchParams.get('to') || undefined;

  const flights = from || to ? agentMemory.searchFlights(from, to) : agentMemory.getAllFlights();
  return NextResponse.json(flights);
}
