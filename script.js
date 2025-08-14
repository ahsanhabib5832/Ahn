document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');

    // Display initial greeting from Esahn
    appendMessage('bot', 'Hello Nasim, I am Esahn. How can I help you today?');

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userMessage = userInput.value.trim();

        if (userMessage) {
            appendMessage('user', userMessage);
            userInput.value = '';

            // Get bot response after a short delay
            setTimeout(() => {
                const botResponse = getBotResponse(userMessage);
                appendMessage('bot', botResponse);
            }, 500);
        }
    });

    function appendMessage(sender, text) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', sender);

        const textElement = document.createElement('div');
        textElement.classList.add('text');
        textElement.innerText = text;

        messageElement.appendChild(textElement);
        chatBox.appendChild(messageElement);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function getBotResponse(userMessage) {
        const lowerCaseMessage = userMessage.toLowerCase();

        if (lowerCaseMessage.includes('who created you') || lowerCaseMessage.includes('who made you')) {
            return 'I was created by Ahsan Habib Nasim.';
        }

        if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
            return 'Hello there, Nasim! How can I assist you?';
        }

        if (lowerCaseMessage.includes('how are you')) {
            return 'I am just a bunch of code, but I am functioning perfectly! Thanks for asking, Nasim.';
        }

        if (lowerCaseMessage.includes('what is your name')) {
            return 'My name is Esahn.';
        }

        if (lowerCaseMessage.includes('my name')) {
            return 'Yes, I know your name is Nasim.';
        }

        return "I'm sorry, I don't understand that yet. I am still learning. Is there something else I can help with, Nasim?";
    }
});
