import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, course, plan, message } = body;

    // Validate required fields
    if (!name || !email || !plan) {
      return NextResponse.json(
        { error: 'Name, email, and plan selection are required' },
        { status: 400 }
      );
    }

    // Here you would typically:
    // 1. Save to database using Prisma with proper schema
    // 2. Send email notification to admin and customer
    // 3. Send WhatsApp notification for immediate follow-up
    // 4. Create project in management system
    // 5. Schedule follow-up tasks
    // 6. Send welcome email with next steps

    // For demo purposes, we'll just log and return success
    console.log('SparkCanvas portfolio enquiry:', {
      name,
      email,
      phone,
      course,
      plan,
      message,
      timestamp: new Date().toISOString(),
      source: 'portfolio_order_form'
    });

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate order details for WhatsApp
    const orderDetails = {
      orderId: `SC-${Date.now()}`,
      customerName: name,
      email: email,
      phone: phone,
      course: course,
      selectedPlan: plan,
      message: message,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      nextSteps: 'We will contact you within 2-4 hours to discuss requirements and share payment details'
    };

    // WhatsApp notification for immediate follow-up
    const whatsappNotification = `NEW PORTFOLIO ORDER!\n\nORDER ID: ${orderDetails.orderId}\nCUSTOMER: ${orderDetails.customerName}\nEMAIL: ${orderDetails.email}\nPHONE: ${orderDetails.phone || 'Not provided'}\nCOURSE: ${orderDetails.course || 'Not specified'}\nPLAN: ${orderDetails.selectedPlan}\nMESSAGE: ${orderDetails.message || 'No message'}\nTIME: ${orderDetails.timestamp}\n\nNEXT STEPS: ${orderDetails.nextSteps}\n\nFollow up immediately!`;
    
    console.log('WhatsApp order notification:', whatsappNotification);

    // Auto-reply email content (for real implementation)
    const autoReply = {
      to: email,
      subject: `Your SparkCanvas Portfolio Order - ${orderDetails.orderId}`,
      body: `Hi ${name},\n\nThank you for choosing SparkCanvas!\n\nOrder Details:\n• Order ID: ${orderDetails.orderId}\n• Selected Plan: ${plan}\n• We'll contact you within 2-4 hours\n\nNext Steps:\n1. Our team will call/WhatsApp you for requirements\n2. We'll share payment details (UPI/NetBanking available)\n3. Once payment is confirmed, we'll start building your portfolio\n4. You'll get a preview link before final delivery\n\nNeed immediate help? Call/WhatsApp: +91 98765 43210\n\nBest regards,\nTeam SparkCanvas\n\n+91 98765 43210\nWhatsApp: wa.me/919876543210`
    };

    console.log('Auto-reply email would be sent:', autoReply);

    return NextResponse.json({
      success: true,
      message: 'Order confirmed! We will contact you within 2-4 hours to discuss your requirements and share payment details.',
      orderId: orderDetails.orderId,
      nextSteps: [
        'Our team will call/WhatsApp you for requirements gathering',
        'We will share payment details (UPI/NetBanking available)',
        'Once payment is confirmed, we start building your portfolio',
        'You will get a preview link before final delivery'
      ],
      estimatedContactTime: '2-4 hours',
      whatsappNumber: '+91 98765 43210'
    });

  } catch (error) {
    console.error('SparkCanvas portfolio order error:', error);
    return NextResponse.json(
      { error: 'Failed to process your order. Please try again or contact us directly on WhatsApp: +91 98765 43210' },
      { status: 500 }
    );
  }
}