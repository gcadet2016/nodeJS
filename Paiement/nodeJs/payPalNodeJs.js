const express = require('express');
const app = express();
const port = 3000;
const paypal = require('@paypal/checkout-server-sdk');

// PayPal environment setup
let environment = new paypal.core.SandboxEnvironment(process.env.PAYPAL_CLIENT_ID, process.env.PAYPAL_CLIENT_SECRET);
let client = new paypal.core.PayPalHttpClient(environment);
// Middleware to parse JSON bodies
app.use(express.json());

// Endpoint to handle payment processing
app.post('/capture-payment', async (req, res) => {
    let orderID = req.body.orderID; // Get the order ID from the request body
    
    let request = new paypal.orders.OrdersCaptureRequest(orderID);
    request.requestBody({});

    client.execute(request).then((response) => {
        res.json({ details: response.request });
    }).catch((err) => {
        res.status(500).json({ error: err.message });
    });
});

// Start the server
// app.listen(port, () => {
//     console.log(`Server running at http://localhost:${port}`);
// });