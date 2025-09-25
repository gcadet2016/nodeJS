const { on } = require("events");

paypal.Buttons({
    createOrder: function(data, actions) {
        return actions.order.create({
            purchase_units: [{
                amount: {
                    value: '0.01'
                }
            }]
        });
    },
    onApprove: function(data, actions) {
        return actions.order.capture().then(function(details) {
            alert('Transaction completed by ' + details.payer.name.given_name);
            // Optionally, you can send the transaction details to your server for further processing
            // fetch('/your-server-endpoint', {
            //     method: 'post',
            //     headers: {
            //         'content-type': 'application/json'
            //     },
            //     body: JSON.stringify({
            //         orderID: data.orderID
            //     })
            // });

            // Action after payement sucess (e.g., udate database, send email, etc.)

            // Action after payment success (e.g., redirect to a thank you page)
            window.location.href = "thankYou.html"; // Change to your desired page
        });
    },
    onCancel: function (data) {
        alert('Transaction was cancelled.');
    },
    onError: function(err) {
        console.error('An error occurred during the transaction', err);
        alert('An error occurred during the transaction. Please try again.');
    }
}).render('#paypal-button-container');
