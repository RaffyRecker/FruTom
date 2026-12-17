// Vercel Serverless Function: registra suscriptores en Brevo.
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Método no permitido.' });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  if (!apiKey || !Number.isInteger(listId) || listId <= 0) {
    return res.status(503).json({ message: 'El servicio de suscripción todavía no está configurado.' });
  }

  const email = String(req.body?.email || '').trim().toLowerCase();
  const website = String(req.body?.website || '').trim(); // campo señuelo anti-spam
  if (website) return res.status(200).json({ message: '¡Gracias por suscribirte!' });
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'Introduce un correo electrónico válido.' });
  }

  try {
    const response = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json'
      },
      body: JSON.stringify({ email, listIds: [listId], updateEnabled: true })
    });

    if (response.status === 201 || response.status === 204) {
      return res.status(200).json({ message: '¡Gracias! Tu correo quedó registrado en FruTom.' });
    }

    const details = await response.json().catch(() => ({}));
    // Brevo puede responder 400 cuando el contacto ya existe; no exponer detalles internos.
    if (response.status === 400 && /already exists|ya existe/i.test(String(details.message || ''))) {
      return res.status(200).json({ message: 'Este correo ya está registrado. ¡Gracias!' });
    }

    console.error('Brevo subscription error:', response.status, details.code || details.message || 'unknown');
    return res.status(502).json({ message: 'No pudimos completar la suscripción. Inténtalo más tarde.' });
  } catch (error) {
    console.error('Brevo request failed:', error.message);
    return res.status(502).json({ message: 'No pudimos conectar con el servicio. Inténtalo más tarde.' });
  }
};
