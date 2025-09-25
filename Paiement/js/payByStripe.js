document.addEventListener("DOMContentLoaded", async () => {
    const stripe = Stripe("pk_test_51N7j_REDACTED_9H0I"); // Remplacez par votre clé publique Stripe
    const elements = stripe.elements();
    var style = { base: { color: "#32325d", fontFamily: 'Arial, sans-serif', fontSmoothing: "antialiased", fontSize: "16px", "::placeholder": { color: "#32325d" } }, invalid: { color: "#fa755a", iconColor: "#fa755a" } }; 
    
    var cardElement = elements.create("card", { style: style });
    cardElement.mount("#card-element");

    cardElement.addEventListener("change", ({ error }) => {
        const displayError = document.getElementById("error-message");
        if (error) {
            displayError.textContent = error.message;
        } else {
            displayError.textContent = "";
        }
    });

    var form = document.getElementById("payment-form");
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const { token, error } = await stripe.createToken(cardElement);
        if (error) {
            const errorElement = document.getElementById("error-message");
            errorElement.textContent = error.message;
        } else {
            // Envoyer le token au serveur
            const response = await fetch("/charge", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token: token.id }),
            });
            const result = await response.json();
            if (result.success) {
                alert("Payment successful!");
            } else {
                alert("Payment failed: " + result.message);
            }
        }
    });
});