import { NextResponse } from 'next/server';
import { agentMemory } from '../../agents/memory';

export async function GET() {
  const people = agentMemory.getAllBusinessPeople();
  return NextResponse.json(people);
}

export async function POST(request: Request) {
  const person = await request.json();
  agentMemory.addBusinessPerson(person);
  return NextResponse.json({ success: true, person });
}
