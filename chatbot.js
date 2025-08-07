// Chatbot toggle
const chatbotTrigger = document.querySelector('.chatbot-trigger');
const chatbotWidget = document.querySelector('.chatbot-widget');
const closeChat = document.querySelector('.close-chat');

chatbotTrigger.addEventListener('click', () => {
    chatbotWidget.classList.toggle('active');
});

closeChat.addEventListener('click', () => {
    chatbotWidget.classList.remove('active');
});

// Chatbot functionality
const chatMessages = document.querySelector('.chatbot-messages');
const chatInput = document.querySelector('.chatbot-input input');
const sendButton = document.querySelector('.send-message');

// Predefined bot responses
const botResponses = {
    greeting: "Hello! I'm ByteBubble Assistant. How can I help you today?",
    services: "We offer hardware repair, software troubleshooting, network setup, and data recovery services.",
    pricing: "Our prices start from 150 depending on the service. You can check our pricing page for details.",
    contact: "You can reach us at support@bytebubble.tech or call +233559600885.",
    default: "I'm sorry, I didn't understand that. Could you rephrase your question? If not contact my Boss on +233559600885 or nanayawsunday2@gmail.com"
};

// Send message function
function sendMessage() {
    const message = chatInput.value.trim();
    if (message === '') return;
    
    // Add user message to chat
    addMessage(message, 'user');
    chatInput.value = '';
    
    // Simulate bot typing
    setTimeout(() => {
        const botResponse = generateBotResponse(message);
        addMessage(botResponse, 'bot');
        
        // If it's a complex query, send email
        if (shouldSendEmail(message)) {
            sendEmailToSupport(message);
            addMessage("I've forwarded your query to our support team. They'll get back to you shortly.", 'bot');
        }
    }, 1000);
}

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('chatbot-message', sender);
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Generate bot response
function generateBotResponse(message) {
    message = message.toLowerCase();
    
    if (message.includes('hi') || message.includes('hello')) {
        return botResponses.greeting;
    } else if (message.includes('service') || message.includes('offer')) {
        return botResponses.services;
    } else if (message.includes('price') || message.includes('cost')) {
        return botResponses.pricing;
    } else if (message.includes('contact') || message.includes('reach')) {
        return botResponses.contact;
    } else {
        return botResponses.default;
    }
}

// Check if message should trigger email
function shouldSendEmail(message) {
    const complexKeywords = ['complex', 'difficult', 'urgent', 'emergency', 'not working', 'broken'];
    return complexKeywords.some(keyword => message.toLowerCase().includes(keyword));
}

// Send email to support
function sendEmailToSupport(message) {
   const sendEmailToSupport = 'nanayawsunday2@gmail.com'; 
    // In a real implementation, you would send this to your backend
    fetch('/api/send-email', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            message: message,
            timestamp: new Date().toISOString()
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Email sent:', data);
    })
    .catch(error => {
        console.error('Error sending email:', error);
    });
}

// Event listeners
sendButton.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Initial bot message
addMessage(botResponses.greeting, 'bot');