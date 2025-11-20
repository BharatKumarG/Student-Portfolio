import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, course, plan, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Here you would typically:
    // 1. Save to database using Prisma
    // 2. Send email notification using nodemailer or resend
    // 3. Send WhatsApp notification using Twilio or similar
    // 4. Add to CRM system
    // 5. Send auto-reply to customer
    // 6. Create task in project management system

    // For demo purposes, we'll just log and return success
    console.log('SparkCanvas contact form submission:', {
      name,
      email,
      phone,
      course,
      plan,
      message,
      timestamp: new Date().toISOString()
    });

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Send WhatsApp notification (in real implementation)
    const whatsappMessage = `NEW PORTFOLIO REQUEST!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nCourse: ${course || 'Not specified'}\nPlan: ${plan || 'Not selected'}\nMessage: ${message}\n\nTime: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`;
    
    console.log('WhatsApp notification would be sent:', whatsappMessage);

    return NextResponse.json({
      success: true,
      message: 'Thank you! We will contact you within a few hours.',
      enquiryId: `SC-${Date.now()}`
    });

  } catch (error) {
    console.error('SparkCanvas contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send your message. Please try again or contact us on WhatsApp.' },
      { status: 500 }
    );
  }
}