document.getElementById('support-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const service = document.getElementById('service').value;
    const issue = document.getElementById('issue').value;
    
    // Determine price based on service
    let price = 5000; // Default price in kobo (₦5000)
    switch(service) {
        case 'hardware':
            price = 35000; // ₦10,000
            break;
        case 'software':
            price = 40000; // ₦5,000
            break;
        case 'network':
            price = 55000; // ₦8,000
            break;
        case 'data':
            price = 35000; // ₦15,000
            break;
    }
    
    const handler = PaystackPop.setup({
        key: 'pk_live_da0e6a6f0b74f54da0445eb336ee7d3bedae61e9',   
        email:email,
        amount: price,
        currency: 'GHS',
        ref: 'BB' + Math.floor(Math.random() * 1000000000 + 1),
        firstname: name.split(' ')[0],
        metadata: {
            service: service,
            issue: issue
        },
        callback: function(response) {
            // Payment successful
            alert('Payment complete! Reference: ' + response.reference);
            // Here you would typically send the booking details to your server
            sendBookingToServer(name, email, service, issue, response.reference);
        },
        onClose: function() {
            // Payment window closed
            alert('Payment window closed');
        }
    });
    
    handler.openIframe();
});

function sendBookingToServer(name, email, service, issue, reference) {
    // In a real implementation, you would send this data to your backend
    fetch('/api/bookings', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: name,
            email: email,
            service: service,
            issue: issue,
            payment_reference: reference,
            status: 'paid'
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Booking saved:', data);
    })
    .catch(error => {
        console.error('Error saving booking:', error);
    });
}