require('dotenv').config();
const { Resend } = require('resend');
const { templates } = require('./templates');

// Initialize Resend with API key
const resend = new Resend(process.env.RESEND_API_KEY);
const fromEmail = process.env.FROM_EMAIL;

// Use the email passed as an argument, or default to FROM_EMAIL so you can inspect it in your own inbox
const targetEmail = process.argv[2] || fromEmail;
const BATCH_DELAY_MS = 1000; // Delay between sends

const mockData = {
  email: targetEmail,
  name: 'Test Recipient',
  company: 'Gourmet Bistro Group',
  owner_name: 'Alex Owner',
  restaurant_name: 'Bella Italia',
  competitor_name: 'Pizzeria Romana',
  neighborhood: 'Kreuzberg',
  cuisine_type: 'Italian sourdough pizza',
  dish: 'Margherita Pizza',
  sender_name: 'Sahil (Test)'
};

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runTest() {
  if (!process.env.RESEND_API_KEY || !process.env.FROM_EMAIL) {
    console.error('❌ Error: Please set RESEND_API_KEY and FROM_EMAIL in your .env file.');
    process.exit(1);
  }

  const templateNames = Object.keys(templates);
  console.log(`🚀 Starting test of all templates. Sending to: ${targetEmail}`);
  console.log(`Templates to test: ${templateNames.join(', ')}\n`);

  for (let i = 0; i < templateNames.length; i++) {
    const templateName = templateNames[i];
    const template = templates[templateName];
    
    console.log(`📦 Preparing template: "${templateName}"...`);
    const { subject, html } = template.getEmailContent(mockData);

    try {
      const response = await resend.emails.send({
        from: fromEmail,
        to: targetEmail,
        subject: `[TEST: ${templateName}] ${subject}`,
        html: html,
      });

      if (response.error) {
        console.error(`❌ Failed to send template "${templateName}":`, response.error);
      } else {
        console.log(`✅ Sent template "${templateName}" successfully! (ID: ${response.data.id})`);
      }
    } catch (error) {
      console.error(`❌ Exception sending template "${templateName}":`, error);
    }

    if (i < templateNames.length - 1) {
      console.log(`Waiting ${BATCH_DELAY_MS}ms before next template...`);
      await sleep(BATCH_DELAY_MS);
    }
  }

  console.log('\n🎉 Finished testing all templates!');
}

runTest();
