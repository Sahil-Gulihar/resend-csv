/**
 * "Booking Link" template — clean & professional, visually appealing with emojis,
 * clear spacing, and a booking link.
 *
 * Expected CSV columns:
 *   email, owner_name, restaurant_name, competitor_name, neighborhood,
 *   cuisine_type, dish, sender_name, booking_link
 */
function getEmailContent(data) {
  const ownerName = data.owner_name || 'there';
  const restaurantName = data.restaurant_name || 'your restaurant';
  const competitorName = data.competitor_name || 'a competitor';
  const neighborhood = data.neighborhood || 'your neighborhood';
  const cuisineType = data.cuisine_type || 'food';
  const dish = data.dish || 'signature dish';
  const senderName = data.sender_name || 'Sahil';
  const bookingLink = data.booking_link || process.env.BOOKING_LINK || 'YOUR_BOOKING_LINK_HERE';

  const subject = `Quick observation about ${restaurantName}’s visibility in Berlin`;

  const html = `
    <p>Hey ${ownerName},</p>

    <p>I was looking for ${cuisineType} in ${neighborhood} earlier today and noticed something interesting.</p>

    <p><strong>${competitorName}</strong> is currently showing up way ahead of you on Google and ChatGPT. Even though your reviews are better, they’re likely grabbing the customers who just click the first thing they see.</p>

    <p>I run distribution.studio. We help restaurants win back those rankings and get cited by AI tools like Perplexity and ChatGPT.</p>

    <p><strong>Why this is different from a typical agency:</strong><br>
    🚀 <strong>Results:</strong> 10-15% increase in visibility starting from month two.<br>
    💰 <strong>Cost:</strong> 90% cheaper than any marketing agency in Berlin.<br>
    🛠️ <strong>Effort:</strong> We do the heavy lifting; you focus on the kitchen.</p>

    <p>I’ve put together a quick "visibility report" showing exactly where ${competitorName} is beating you.</p>
    
    <p><strong>Reply "yes" and I'll send over the report and my calendar link.</strong></p>

    <p>Best,<br>
    ${senderName}</p>

    <p><strong>P.S.</strong> I saw the photo of your ${dish} on Instagram — looks incredible. Would love to help more people find their way to it!</p>
  `;

  return { subject, html };
}

module.exports = { getEmailContent };
