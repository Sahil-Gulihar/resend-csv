/**
 * Generates the email HTML based on the provided row data.
 * @param {Object} data - The parsed row from the CSV (e.g., { email, name, company })
 * @returns {Object} An object containing the subject and the html content.
 */
function getEmailContent(data) {
  // You can customize the subject using the row data
  const subject = `Welcome to our platform, ${data.name || 'Friend'}!`;
  
  // Customize the HTML body using the row data
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #000;">Hello ${data.name || 'there'},</h2>
      <p>We noticed you are from <strong>${data.company || 'a great company'}</strong> and we are thrilled to connect with you.</p>
      <p>This is a bulk email sent via our custom Resend wrapper. It allows you to customize the content for each recipient based on the CSV data.</p>
      <br />
      <p>Best regards,</p>
      <p><strong>Your Team</strong></p>
    </div>
  `;

  return { subject, html };
}

module.exports = { getEmailContent };
