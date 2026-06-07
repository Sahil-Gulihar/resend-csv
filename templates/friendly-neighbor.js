/**
 * "Friendly Neighbor" template — warm opener that compliments the restaurant
 * first, then frames distribution.studio as a low-cost AI marketing manager.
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

  const subject = `Quick tip for ${restaurantName} 🍕`;

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
      <p>Hi ${ownerName},</p>

      <p>I love what you guys are doing at ${restaurantName}, but I noticed something when searching for a place to eat in ${neighborhood} today.</p>

      <p>${competitorName} is showing up much higher on Google and in new AI tools like ChatGPT. They're basically "stealing" customers who should be finding you first.</p>

      <p>I help local spots fix this using <a href="https://distribution.studio">distribution.studio</a>. It's like having a high-end marketing agency, but it's run by AI, so it costs 90% less.</p>

      <ul>
        <li><strong>The Result:</strong> Most spots see 10-15% more bookings by their second month.</li>
        <li><strong>The Work:</strong> We handle all the "internet stuff" so you can stay in the kitchen.</li>
      </ul>

      <p>If you want to see how we can get you more tables than ${competitorName}, just reply to this email!</p>

      <p>Best,<br />${senderName}</p>
    </div>
  `;

  return { subject, html };
}

module.exports = { getEmailContent };
