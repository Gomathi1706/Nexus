/**
 * File: script.js
 * Component: User Interface Controller
 * Purpose: Manages all DOM manipulations, event listeners, and UI state updates.
 * Approach: Object-Oriented ES6 Class architecture suitable for enterprise codebases.
 */

class ChatbotInterface {
    /**
     * Initializes the chat interface components and binds interactions.
     */
    constructor() {
        // Query Selector Caching (Optimizes performance by grabbing DOM elements once)
        this.chatMessages = document.getElementById('chatMessages');
        this.userInput = document.getElementById('userInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.clearChatBtn = document.getElementById('clearChatBtn');
        
        // Setup Application State
        this.initializeEventListeners();
        this.triggerOnboardingMessage();
    }

    /**
     * Binds all interactions onto the DOM elements.
     */
    initializeEventListeners() {
        // 1. Submit by clicking Send Arrow
        this.sendBtn.addEventListener('click', () => this.processUserSubmission());

        // 2. Submit by pressing Enter Key
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.processUserSubmission();
            }
        });

        // 3. Monitor input length to toggle Send Button active state
        this.userInput.addEventListener('input', () => this.toggleInputUIState());

        // 4. Feature: Clear Chat History gracefully
        this.clearChatBtn.addEventListener('click', () => this.clearChatHistory());

        // 5. Global Event Delegation for dynamic Suggestion Chips clicks
        this.chatMessages.addEventListener('click', (e) => {
            // Find if clicked element is a suggestion chip
            if (e.target && e.target.classList.contains('chip')) {
                const queryText = e.target.getAttribute('data-query') || e.target.textContent;
                this.userInput.value = queryText;
                // Instantly submit the query
                this.processUserSubmission(); 
            }
        });
    }

    /**
     * Sends the very first initial welcome message populated with chips
     */
    triggerOnboardingMessage() {
        // We delay the first message slightly to make UI load feel natural
        setTimeout(() => {
            this.pushMessageToDOM('bot', BOT_RESPONSES.onboarding());
        }, 300);
    }

    /**
     * Toggles visual attributes of the send button depending on validation.
     */
    toggleInputUIState() {
        if (this.userInput.value.trim() !== '') {
            this.sendBtn.disabled = false;
        } else {
            this.sendBtn.disabled = true;
        }
    }

    /**
     * Core DOM injector for generic message blocks
     * @param {string} senderRole - Either 'user' or 'bot'
     * @param {string} markupData - The rich inner HTML to display
     */
    pushMessageToDOM(senderRole, markupData) {
        // Instantiate the Element
        const messageContainerRow = document.createElement('div');
        messageContainerRow.classList.add('message', senderRole);
        
        // Grab timestamp immediately formatting as [HH:MM AM/PM]
        const displayTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        // Apply HTML skeleton
        messageContainerRow.innerHTML = `
            <div class="message-content">${markupData}</div>
            <div class="message-timestamp">${displayTime}</div>
        `;

        // Inject and scroll
        this.chatMessages.appendChild(messageContainerRow);
        this.forceScrollToBottom();
    }

    /**
     * Injects a temporary message letting the human know the AI is processing.
     * @returns {string} Unique ID for the temporary element
     */
    triggerVisualTypingIndicator() {
        const tempId = 'typing-indicator-' + Date.now();
        const placeholderDiv = document.createElement('div');
        
        placeholderDiv.classList.add('message', 'bot');
        placeholderDiv.id = tempId;
        
        // Animated authentic bouncing typing dots
        placeholderDiv.innerHTML = `
            <div class="message-content" style="padding: 14px 20px;">
                <div class="typing-indicator">
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                </div>
            </div>
        `;
        
        this.chatMessages.appendChild(placeholderDiv);
        this.forceScrollToBottom();
        
        return tempId;
    }

    /**
     * Removes the visual typing placeholder smoothly.
     * @param {string} elementId - The ID of the loading div.
     */
    removeVisualTypingIndicator(elementId) {
        const placeholder = document.getElementById(elementId);
        if (placeholder) {
            placeholder.remove();
        }
    }

    /**
     * Clears local UI session.
     */
    clearChatHistory() {
        // Erase logs safely
        this.chatMessages.innerHTML = '';
        // Restart cleanly
        this.triggerOnboardingMessage();
    }

    /**
     * Resets viewport securely to ensure new messages are not hidden below the fold.
     */
    forceScrollToBottom() {
        this.chatMessages.scrollTo({
            top: this.chatMessages.scrollHeight,
            behavior: 'smooth'
        });
    }

    /**
     * Aggregator function orchestrating the full interaction workflow lifecycle.
     */
    processUserSubmission() {
        // Validation Checks
        const queryText = this.userInput.value.trim();
        if (queryText === '') return;

        // 1. Process local UI for human's prompt
        this.pushMessageToDOM('user', queryText);
        this.userInput.value = '';
        this.toggleInputUIState(); // disable the button again
        
        // Lock controls to prevent API request spam during resolution
        this.userInput.disabled = true;

        // 2. Fetch business logic execution (Via responses.js Controller)
        const loadingUUID = this.triggerVisualTypingIndicator();
        const resolvedResponseMarkup = getBotResponse(queryText); 
        
        // Artificial network latency simulating authentic human typing speed based on character count
        const baseLatency = 400; // API network ping overhead
        const typingSpeed = resolvedResponseMarkup.length * 5; // 5ms per character simulated
        const computeDelay = Math.min(Math.max(baseLatency + typingSpeed, 750), 2200); 

        // 3. Resolve execution back to Screen
        setTimeout(() => {
            this.removeVisualTypingIndicator(loadingUUID);
            this.pushMessageToDOM('bot', resolvedResponseMarkup);
            
            // Re-Enable lock state safely
            this.userInput.disabled = false;
            this.userInput.focus();
        }, computeDelay);
    }
}

// System Boot Sequence
document.addEventListener('DOMContentLoaded', () => {
    // Initiate and hold in memory
    window.ApplicationController = new ChatbotInterface();
});
