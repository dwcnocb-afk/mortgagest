// Vercel Serverless Function — forwards demo submissions to Airtable.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const webhookUrl = process.env.AIRTABLE_WEBHOOK_URL;
  if (!webhookUrl) return res.status(503).json({ error: 'Demo storage is not configured yet.' });
  try {
    const body = req.body || {};
    const { Name, Email, Phone, LoanPurpose, PropertyState } = body;
    if (!Name || !Email || !Phone || !LoanPurpose || !PropertyState) {
      return res.status(400).json({ error: 'Please complete the required demo fields.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(Email))) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    const airtableRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!airtableRes.ok) {
      const errText = await airtableRes.text().catch(() => '');
      console.error('Airtable webhook error:', airtableRes.status, errText.slice(0, 500));
      return res.status(502).json({ error: 'Failed to save the demo submission.' });
    }
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('submit-lead proxy error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
