import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  try {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !key) {
      return res.status(500).json({ error: 'Server misconfigured: missing Supabase env vars' });
    }

    const supabase = createClient(url, key);

    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    const { name, email, message, website } = req.body || {};

    // Honeypot
    if (website) return res.status(200).json({ ok: true });

    const n = String(name || '').trim();
    const e = String(email || '').trim();
    const m = String(message || '').trim();

    if (!n || !e || !m) return res.status(400).json({ error: 'Missing fields' });
    if (!/^\S+@\S+\.\S+$/.test(e)) return res.status(400).json({ error: 'Invalid email' });

    const { error } = await supabase
      .from('contact_messages')
      .insert([{ name: n, email: e, message: m }]);

    if (error) return res.status(500).json({ error: error.message });

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: String(err?.message || err) });
  }
}
