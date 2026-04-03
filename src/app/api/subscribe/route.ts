import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { email } = await request.json();

  // Validate the email
  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    return NextResponse.json({ message: 'Invalid email address' }, { status: 400 });
  }

  // Here you would typically save the email to your database or send it to a service
  // For demonstration, we'll just return a success message
  return NextResponse.json({ message: 'Subscription successful!' }, { status: 200 });
}