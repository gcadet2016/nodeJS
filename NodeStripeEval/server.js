const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

if (!process.env.STRIPE_SECRET_KEY) {
    console.warn('[WARN] STRIPE_SECRET_KEY non défini dans les variables d\'environnement. Les requêtes /charge échoueront.');
}
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_missing');

app.use(express.json()); // Parse JSON bodies
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files (index.html, css, js)

// Helper: sanitize and validate amount provided by client
function normalizeAmount(raw) {
    if (raw === undefined || raw === null || raw === '') return null;
    if (typeof raw === 'string') raw = raw.replace(',', '.').trim();
    const num = Number(raw);
    if (!Number.isFinite(num) || num <= 0) return null;
    // Convert euros to cents if looks like euros (e.g. 20 or 20.00). Assume already cents if integer >= 50 and divisible by 1 and raw looked integer? Simplicity: treat as euros unless explicitly flagged.
    // Better: expect client sends cents. We'll accept both: if num < 1000 assume euros else treat as cents.
    return num < 1000 ? Math.round(num * 100) : Math.round(num);
}

app.post('/charge', async (req, res) => {
    const { token, amount } = req.body;
    if (!token) {
        return res.status(400).json({ success: false, message: 'Token manquant.' });
    }
    const normalizedAmount = normalizeAmount(amount);
    if (!normalizedAmount) {
        return res.status(400).json({ success: false, message: 'Montant invalide.' });
    }
    if (normalizedAmount < 50) { // Stripe minimum (~0.50€ dans beaucoup de devises)
        return res.status(400).json({ success: false, message: 'Montant trop faible (minimum 0,50€).' });
    }
    try {
        const charge = await stripe.charges.create({
            amount: normalizedAmount,
            currency: 'eur',
            source: token,
            description: `Charge démo (${(normalizedAmount/100).toFixed(2)} €)`,
        });
        res.json({ success: true, charge });
    } catch (error) {
        console.error('[Stripe error]', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

app.get('/', (_req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});


