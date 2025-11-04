import { NextResponse } from 'next/server';
import { agentMemory } from '../../agents/memory';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const personId = searchParams.get('personId');

  const bookings = personId
    ? agentMemory.getBookingsForPerson(personId)
    : agentMemory.getAllBookings();

  return NextResponse.json(bookings);
}

export async function POST(request: Request) {
  const booking = await request.json();
  agentMemory.createBooking(booking);
  return NextResponse.json({ success: true, booking });
}
