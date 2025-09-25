const express = require('express');
const app = express();
const port = 3000;
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
app.use(express.json());    // Middleware to parse JSON bodies


app.post('/charge', async (req, res) => {
    const { token } = req.body;
    try {
        const charge = await stripe.charges.create({
            amount: 2000, // Amount in cents
            currency: 'eur',
            source: token,
            description: 'Example charge',
        });
        res.json({ success: true, charge });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
});


