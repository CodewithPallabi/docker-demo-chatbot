const messagesDiv = document.getElementById('messages');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');

// Helper function to append a message to the chat display
function appendMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    
    if (sender === 'user') {
        messageDiv.classList.add('user-message');
        messageDiv.textContent = 'You: ' + text;
    } else {
        messageDiv.classList.add('bot-message');
        messageDiv.textContent = 'Bot: ' + text;
    }
    
    messagesDiv.appendChild(messageDiv);
    
    // Auto-scroll the chatbox to show the latest message
    const chatContainer = document.getElementById('chat-container');
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Function to send message to the Python FastAPI backend
async function sendMessage() {
    const text = messageInput.value.trim();
    if (!text) return; // Do nothing if the input is empty

    // 1. Display the user's message immediately on the screen
    appendMessage(text, 'user');
    messageInput.value = ''; // Clear the input box

    try {
        // 2. Send a POST request to our FastAPI backend server running on port 8000
        const response = await fetch('http://localhost:8000/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: text }) // Convert JavaScript object to JSON string
        });

        // If the server returns an error status (like 400, 502, 500)
        if (!response.ok) {
            // Attempt to extract the JSON error message detail from FastAPI
            let errorMsg = 'Server error';
            try {
                const errorData = await response.json();
                if (errorData && errorData.detail) {
                    errorMsg = errorData.detail;
                }
            } catch (e) {
                errorMsg = `HTTP Error ${response.status}`;
            }
            throw new Error(errorMsg);
        }

        // 3. Extract the JSON payload returned by the server
        const data = await response.json();
        
        // 4. Display the bot's reply on the screen
        appendMessage(data.reply, 'bot');

    } catch (error) {
        console.error('Error contacting backend:', error);
        appendMessage(`Error: ${error.message}`, 'bot');
    }
}

// Event listener: Send message when user clicks the "Send" button
sendButton.addEventListener('click', sendMessage);

// Event listener: Send message when user presses the "Enter" key inside the input box
messageInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
});
