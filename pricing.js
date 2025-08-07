document.querySelectorAll('.pricing-button').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        const plan = button.closest('.pricing-card').querySelector('.pricing-title').textContent;
        const price = button.closest('.pricing-card').querySelector('.pricing-price').textContent;
        
        const handler = PaystackPop.setup({
            key: 'pk_live_da0e6a6f0b74f54da0445eb336ee7d3bedae61e9', // Replace with your Paystack Ghana public key
            email: 'nanayawsunday2@gmail.com', // Get from form input
            amount: convertToPesewas(price), // Convert GHS to pesewas
            currency: 'GHS', // Explicitly set currency to Ghana Cedis
            ref: 'BB-' + Math.floor(Math.random() * 1000000000 + 1),
            metadata: {
                plan: plan
            },
            callback: function(response) {
                // Redirect on successful payment
                window.location.href = 'payment-success.html?reference=' + response.reference;
            },
            onClose: function() {
                alert('Payment window closed.'); // Optional: Notify user
            }
        });
        
        handler.openIframe();
    });
});

function convertToPesewas(priceStr) {
    // Converts "GHS 50.00" to 5000 (pesewas)
    return parseInt(priceStr.replace(/[^\d]/g, '')) * 100;
}