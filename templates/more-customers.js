/**
 * "More Customers" template (v2) — shorter, outcome-focused, avoids jargon
 * like "SEO"/"AEO", pitches a free "visibility report" as the low-friction ask.
 *
 * Expected CSV columns:
 *   email, owner_name, restaurant_name, competitor_name, neighborhood,
 *   cuisine_type, dish, sender_name
 */
function getEmailContent(data) {
  const ownerName = data.owner_name || 'there';
  const competitorName = data.competitor_name || 'a nearby competitor';
  const neighborhood = data.neighborhood || 'your neighborhood';
  const cuisineType = data.cuisine_type || 'food';
  const dish = data.dish || 'signature dish';
  const senderName = data.sender_name || 'Sahil';

  const subject = `Quick question about your Google ranking in ${neighborhood}`;

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
      <p>Hey ${ownerName},</p>

      <p>I was looking for ${cuisineType} in ${neighborhood} earlier today and noticed that <strong>${competitorName}</strong> is currently popping up way ahead of you on Google and ChatGPT.</p>

      <p>It's a bit of a shame because your reviews are actually better, but they're likely grabbing the customers who just click the first thing they see.</p>

      <p>I run <a href="https://distribution.studio">distribution.studio</a>. We've found a way to fix this visibility gap without the "big agency" price tag.</p>

      <p><strong>Here is the short version:</strong></p>
      <ul>
        <li><strong>More Customers:</strong> Most of our clients see a 10-15% increase in foot traffic/bookings by the second month.</li>
        <li><strong>90% Cheaper:</strong> We use AI to do the work that agencies charge thousands for, so we're about 90% less expensive.</li>
        <li><strong>No Tech-Speak:</strong> We just make sure when people in Berlin search for food, they find you first.</li>
      </ul>

      <p>If you'd like to see the quick "visibility report" I put together for your restaurant, just reply to this email and I'll send it over.</p>

      <p>Best,<br />${senderName}</p>

      <p style="font-size: 0.9em; color: #666;">P.S. I saw the photo of your ${dish} on Instagram — looks incredible. Would love to help more people find their way to it!</p>
    </div>
  `;

  return { subject, html };
}

module.exports = { getEmailContent };
