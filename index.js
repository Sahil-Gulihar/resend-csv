require('dotenv').config();
const fs = require('fs');
const csv = require('csv-parser');
const { Resend } = require('resend');
const { getTemplate, templates } = require('./templates');

// Initialize Resend with your API key
const resend = new Resend(process.env.RESEND_API_KEY);
const fromEmail = process.env.FROM_EMAIL;

// Get the CSV file path and template name from command line arguments or use defaults
const CSV_FILE_PATH = process.argv[2] || './sample.csv';
const TEMPLATE_NAME = process.argv[3] || process.env.TEMPLATE_NAME;
const sendAll = TEMPLATE_NAME === 'all';

// A small delay between requests to avoid hitting rate limits too quickly
const BATCH_DELAY_MS = 500; 

async function sendEmail(row) {
  if (!row.email) {
    console.warn('⚠️ Skipping row due to missing email address:', row);
    return;
  }

  const templatesToSend = sendAll ? Object.keys(templates) : [TEMPLATE_NAME];

  for (const templateName of templatesToSend) {
    const { getEmailContent } = getTemplate(templateName);
    const { subject, html } = getEmailContent(row);
    const subjectPrefix = sendAll ? `[TEST: ${templateName}] ` : '';

    try {
      const response = await resend.emails.send({
        from: fromEmail,
        to: row.email,
        subject: subjectPrefix + subject,
        html: html,
      });

      // Check for Resend API errors inside the response object
      if (response.error) {
        console.error(`❌ Failed to send template "${templateName}" to ${row.email}:`, response.error);
      } else {
        console.log(`✅ Sent template "${templateName}" to ${row.email} (ID: ${response.data.id})`);
      }
    } catch (error) {
      console.error(`❌ Exception sending template "${templateName}" to ${row.email}:`, error);
    }

    if (sendAll && templatesToSend.indexOf(templateName) < templatesToSend.length - 1) {
      await sleep(BATCH_DELAY_MS);
    }
  }
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function processCSV() {
  // Validate environment variables
  if (!process.env.RESEND_API_KEY || !process.env.FROM_EMAIL) {
    console.error('❌ Error: Please set RESEND_API_KEY and FROM_EMAIL in your .env file.');
    console.error('Copy .env.example to .env and fill in your details.');
    process.exit(1);
  }

  // Validate CSV file exists
  if (!fs.existsSync(CSV_FILE_PATH)) {
    console.error(`❌ Error: CSV file not found at path: ${CSV_FILE_PATH}`);
    process.exit(1);
  }

  const results = [];

  console.log(`Using template: ${TEMPLATE_NAME || 'default'} (available: ${Object.keys(templates).join(', ')})`);
  console.log(`Reading CSV file: ${CSV_FILE_PATH}...`);
  
  // Read and parse the CSV
  fs.createReadStream(CSV_FILE_PATH)
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', async () => {
      console.log(`Found ${results.length} rows. Starting to send emails...\n`);
      
      for (let i = 0; i < results.length; i++) {
        await sendEmail(results[i]);
        
        // Wait a bit before sending the next one
        if (i < results.length - 1) {
          await sleep(BATCH_DELAY_MS);
        }
      }
      
      console.log('\n🎉 Finished processing all rows.');
    });
}

// Run the script
processCSV();
