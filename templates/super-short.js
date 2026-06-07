/**
 * "Super Short" template — for busy owners. Gets straight to the competitor
 * observation, the offer, and the reply-for-an-audit ask in three lines.
 *
 * Expected CSV columns:
 *   email, owner_name, restaurant_name, competitor_name, neighborhood,
 *   sender_name
 */
function getEmailContent(data) {
  const ownerName = data.owner_name || 'there';
  const restaurantName = data.restaurant_name || 'your restaurant';
  const competitorName = data.competitor_name || 'a nearby competitor';
  const neighborhood = data.neighborhood || 'your neighborhood';
  const senderName = data.sender_name || 'Sahil';

  const subject = `More tables for ${restaurantName}?`;

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
      <p>Hi ${ownerName},</p>

      <p>I noticed ${competitorName} is currently winning the Google game in ${neighborhood}.</p>

      <p>I can help you beat them and bring in 10-15% more customers by next month — at 90% less cost than a marketing agency.</p>

      <p>We use a smart AI tool called <a href="https://distribution.studio">distribution.studio</a> to handle your online presence automatically. No tech skills needed on your end.</p>

      <p>Reply if you'd like to see the "visibility audit" I ran for your site!</p>

      <p>Best,<br />${senderName}</p>
    </div>
  `;

  return { subject, html };
}

module.exports = { getEmailContent };
