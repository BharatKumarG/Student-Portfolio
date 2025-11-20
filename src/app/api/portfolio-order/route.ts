import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message, plan } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Send confirmation to customer
    // 4. Create a task in your project management system

    // For demo purposes, we'll just log and return success
    console.log('Portfolio order received:', {
      name,
      email,
      phone,
      message,
      plan,
      timestamp: new Date().toISOString()
    });

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({
      success: true,
      message: 'Thank you for your order! We will contact you within 24 hours.',
      orderId: `ORD-${Date.now()}`
    });

  } catch (error) {
    console.error('Portfolio order error:', error);
    return NextResponse.json(
      { error: 'Failed to process your order. Please try again.' },
      { status: 500 }
    );
  }
}