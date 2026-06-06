require('dotenv').config();
const fs = require('fs');
const csv = require('csv-parser');
const { Resend } = require('resend');
const { getEmailContent } = require('./template');

// Initialize Resend with your API key
const resend = new Resend(process.env.RESEND_API_KEY);
const fromEmail = process.env.FROM_EMAIL;

// Get the CSV file path from command line arguments or use default
const CSV_FILE_PATH = process.argv[2] || './sample.csv';
// A small delay between requests to avoid hitting rate limits too quickly
const BATCH_DELAY_MS = 500; 

async function sendEmail(row) {
  if (!row.email) {
    console.warn('⚠️ Skipping row due to missing email address:', row);
    return;
  }

  // Get dynamic content from the template
  const { subject, html } = getEmailContent(row);

  try {
    const response = await resend.emails.send({
      from: fromEmail,
      to: row.email,
      subject: subject,
      html: html,
    });

    // Check for Resend API errors inside the response object
    if (response.error) {
      console.error(`❌ Failed to send email to ${row.email}:`, response.error);
    } else {
      console.log(`✅ Sent email to ${row.email} (ID: ${response.data.id})`);
    }
  } catch (error) {
    console.error(`❌ Exception sending email to ${row.email}:`, error);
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
