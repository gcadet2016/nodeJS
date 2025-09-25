document.addEventListener("DOMContentLoaded", async () => {
    const stripe = Stripe("pk_test_51N7j_REDACTED_9H0I"); // Remplacez par votre clé publique Stripe
    const elements = stripe.elements();
    const style = { base: { color: "#32325d", fontFamily: 'Arial, sans-serif', fontSmoothing: "antialiased", fontSize: "16px", "::placeholder": { color: "#64748b" } }, invalid: { color: "#dc2626", iconColor: "#dc2626" } }; 

    const cardElement = elements.create("card", { style });
    cardElement.mount("#card-element");

    const displayError = document.getElementById("error-message");
    cardElement.addEventListener("change", ({ error }) => {
        displayError.textContent = error ? error.message : "";
    });

    const form = document.getElementById("payment-form");
    const submitBtn = document.getElementById("submit");
    // Optional: create amount input if not present
    let amountInput = document.getElementById("amount");
    if (!amountInput) {
        const row = document.createElement('div');
        row.className = 'amount-row';

        const label = document.createElement('label');
        label.setAttribute('for', 'amount');
        label.className = 'form-label';
        label.textContent = 'Montant (€)';
        // inputBox générée dynamiquement pour un éventuelle internationnalisation (fr -> €, en -> $, notation décimale etc...)
        amountInput = document.createElement('input');
        amountInput.type = 'text';
        amountInput.inputMode = 'decimal';
        amountInput.id = 'amount';
        amountInput.value = '20,00';
        amountInput.placeholder = 'Ex: 20,00';
        amountInput.setAttribute('aria-label', 'Montant en euros');
        amountInput.autocomplete = 'off';

        row.appendChild(label);
        row.appendChild(amountInput);
        form.insertBefore(row, submitBtn);
    }

    // Helper to parse a fr style number (e.g. 20,50) -> canonical string with dot
    function parseFrNumber(str) {
        if (!str) return null;
        const cleaned = str.replace(/\s/g, '').replace(',', '.');
        const num = Number(cleaned);
        return Number.isFinite(num) ? num : null;
    }

    function formatFr(num) {
        return new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);
    }

    function syncButtonLabel() {
        const val = parseFrNumber(amountInput.value);
        if (val && val > 0) {
            submitBtn.textContent = `Payer ${formatFr(val)} €`;
        } else {
            submitBtn.textContent = 'Payer';
        }
    }

    amountInput.addEventListener('blur', () => {
        const val = parseFrNumber(amountInput.value);
        if (val && val > 0) {
            amountInput.value = formatFr(val);
        }
        syncButtonLabel();
    });

    amountInput.addEventListener('input', () => {
        // Do not format during typing except button label
        syncButtonLabel();
    });

    // Initial label sync
    syncButtonLabel();

    async function handleSubmit(e) {
        e.preventDefault();
        submitBtn.disabled = true;
        submitBtn.textContent = 'Traitement…';
        displayError.textContent = '';
        try {
            const { token, error } = await stripe.createToken(cardElement);
            if (error) {
                displayError.textContent = error.message;
                return;
            }
            const parsed = parseFrNumber(amountInput.value);
            if (!parsed || parsed <= 0) {
                displayError.textContent = 'Montant invalide.';
                return;
            }
            const rawAmount = parsed.toString();
            const response = await fetch('/charge', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token: token.id, amount: rawAmount })
            });
            const result = await response.json();
            if (result.success) {
                submitBtn.textContent = 'Paiement réussi ✔';
                submitBtn.disabled = true;
                form.reset();
                setTimeout(()=>{
                    submitBtn.textContent = 'Payer';
                    submitBtn.disabled = false;
                }, 3000);
            } else {
                displayError.textContent = result.message || 'Erreur de paiement.';
            }
        } catch (err) {
            displayError.textContent = err.message;
        } finally {
            if (!submitBtn.disabled || submitBtn.textContent !== 'Paiement réussi ✔') {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Payer';
            }
        }
    }

    form.addEventListener('submit', handleSubmit);
});