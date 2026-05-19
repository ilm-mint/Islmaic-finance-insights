import { Hono } from "hono";

type Bindings = {
  DB: D1Database;
  RESEND_API_KEY: string;
};

const app = new Hono<{ Bindings: Bindings }>();

// Email validation function
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

app.post('/api/subscribe', async (c) => {
  console.log('🔥 /api/subscribe endpoint hit');

  try {
    const { email }: { email: string } = await c.req.json();
    console.log('📧 Incoming email:', email);

    // Validate email
    if (!email || typeof email !== 'string') {
      console.log('❌ Email validation failed: missing or not string');
      return c.json({ success: false, message: 'Email is required' }, 400);
    }

    if (!isValidEmail(email)) {
      console.log('❌ Email validation failed: invalid format');
      return c.json({ success: false, message: 'Invalid email format' }, 400);
    }

    // Check environment bindings
    console.log('🔑 Checking RESEND_API_KEY exists:', !!c.env.RESEND_API_KEY);
    if (!c.env.RESEND_API_KEY) {
      console.error('❌ RESEND_API_KEY is missing');
      return c.json({ success: false, message: 'Missing Resend API key' }, 500);
    }

    console.log('🗄️ Checking DB binding exists:', !!c.env.DB);
    if (!c.env.DB) {
      console.error('❌ DB binding is missing');
      return c.json({ success: false, message: 'Database binding missing' }, 500);
    }

    const db = c.env.DB;

    // Check if email already exists
    console.log('🔍 Checking for existing email in database...');
    const existing = await db.prepare(
      'SELECT id FROM subscribers WHERE email = ?'
    ).bind(email).first();

    if (existing) {
      console.log('❌ Duplicate email found');
      return c.json({ success: false, message: 'Email already subscribed' }, 400);
    }

    console.log('✅ Email not found, proceeding with subscription');

    // Insert new subscriber
    console.log('💾 Inserting new subscriber into database...');
    await db.prepare(
      'INSERT INTO subscribers (email) VALUES (?)'
    ).bind(email).run();
    console.log('✅ Subscriber inserted successfully');

    // Send confirmation email
    console.log('📤 Sending confirmation email via Resend...');
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${c.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Islamic Finance Insight <onboarding@resend.dev>',
        to: [email],
        subject: "You're Subscribed!",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #0f766e;">Welcome to Islamic Finance Insight!</h1>
            <p>Thank you for subscribing to our newsletter. You'll receive updates on:</p>
            <ul>
              <li>Policy developments in Islamic banking</li>
              <li>Research briefs and analysis</li>
              <li>Financial inclusion initiatives in India</li>
            </ul>
            <p>Stay informed about the future of Islamic finance in India.</p>
            <p>Best regards,<br>The Islamic Finance Insight Team</p>
          </div>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      console.error('❌ Email sending failed:', errorText);
      return c.json({ success: false, message: 'Email sending failed' }, 500);
    }

    console.log('✅ Email sent successfully');
    return c.json({ success: true, message: 'Successfully subscribed!' });

  } catch (error) {
    console.error('💥 Subscription error caught:', error);
    console.error('Error details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      name: error instanceof Error ? error.name : 'Unknown'
    });
    return c.json({ success: false, message: 'Something went wrong' }, 500);
  }
});

export default app;
