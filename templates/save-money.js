/**
 * "Save Money" template — opens with a cost-pain question (agency fees / no
 * time), then positions distribution.studio as a 1/10th-the-price AI alternative.
 *
 * Expected CSV columns:
 *   email, owner_name, competitor_name, sender_name
 */
function getEmailContent(data) {
  const ownerName = data.owner_name || 'there';
  const competitorName = data.competitor_name || 'a nearby competitor';
  const senderName = data.sender_name || 'Sahil';

  const subject = `Stop overpaying for marketing (and beat ${competitorName})`;

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
      <p>Hi ${ownerName},</p>

      <p>Are you paying an agency for SEO or ads? Or maybe you just don't have the time to deal with it?</p>

      <p>I'm helping Berlin restaurants use a new tool called <a href="https://distribution.studio">distribution.studio</a>. It's an "AI Marketing Manager" that does everything an agency does, but for 1/10th of the price.</p>

      <p><strong>The bottom line:</strong></p>
      <ul>
        <li><strong>Beat the competition:</strong> We'll make sure you show up before ${competitorName} when people search for food.</li>
        <li><strong>More customers:</strong> Expect a 10-15% boost in guests by month two.</li>
        <li><strong>Save big:</strong> You save 90% compared to hiring a human marketer.</li>
      </ul>

      <p>Interested? Just hit reply and I'll send over a 2-minute "visibility check" for your restaurant.</p>

      <p>Cheers,<br />${senderName}</p>
    </div>
  `;

  return { subject, html };
}

module.exports = { getEmailContent };
