/**
 * 🚀 PORTABLE CHATBOT WIDGET
 * 
 * This is a completely portable chatbot widget that can be integrated
 * into any website with just a few lines of code.
 * 
 * Features:
 * - Any avatar type (robot, alien, ninja, assistant, etc.)
 * - Any position on screen
 * - Customizable colors and themes
 * - No external dependencies
 * - Works on any website
 * 
 * Usage:
 * <script src="chatbot-widget.js"></script>
 * <script>
 *   new ChatbotWidget({
 *     avatarType: 'robot',
 *     position: 'bottom-right'
 *   });
 * </script>
 */

(function() {
    'use strict';
    
    class ChatbotWidget {
        constructor(options = {}) {
            // Default configuration
            this.config = {
                // Avatar Configuration
                avatarType: options.avatarType || 'assistant',
                avatarName: options.avatarName || 'AI Assistant',
                avatarImage: options.avatarImage || 'https://cdn.example.com/default-avatar.gif',
                avatarColor: options.avatarColor || '#00ffee',
                
                // Position Configuration
                position: options.position || 'bottom-right',
                offsetX: options.offsetX || 20,
                offsetY: options.offsetY || 20,
                
                // Theme Configuration
                theme: options.theme || 'dark',
                customCSS: options.customCSS || null,
                
                // Functionality
                apiEndpoint: options.apiEndpoint || null,
                welcomeMessage: options.welcomeMessage || 'Hello! How can I help you today? 🚀',
                placeholderText: options.placeholderText || 'Type your message...',
                
                // Callbacks
                onMessage: options.onMessage || null,
                onOpen: options.onOpen || null,
                onClose: options.onClose || null,
                
                // Advanced Options
                autoOpen: options.autoOpen || false,
                typingSpeed: options.typingSpeed || 50,
                bubbleTimeout: options.bubbleTimeout || 8000
            };
            
            // Initialize the widget
            this.init();
        }
        
        init() {
            this.createWidget();
            this.injectStyles();
            this.bindEvents();
            this.showWelcomeMessage();
            
            // Auto-open if configured
            if (this.config.autoOpen) {
                setTimeout(() => this.toggleChat(), 2000);
            }
        }
        
        createWidget() {
            // Create main container
            const widgetContainer = document.createElement('div');
            widgetContainer.id = 'portable-chatbot-widget';
            widgetContainer.innerHTML = this.generateWidgetHTML();
            
            // Add to body
            document.body.appendChild(widgetContainer);
            
            // Store references
            this.elements = {
                container: document.getElementById('portable-chatbot-widget'),
                avatar: document.querySelector('.chatbot-avatar'),
                typingBox: document.getElementById('chatbotTypingBox'),
                input: document.getElementById('chatbotInput'),
                sendBtn: document.getElementById('chatbotSendBtn'),
                bubbleContainer: document.getElementById('chatbotBubbleContainer'),
                welcomeBubble: document.getElementById('chatbotWelcomeBubble')
            };
        }
        
        generateWidgetHTML() {
            const position = this.getPositionStyles();
            
            return `
                <div class="chatbot-avatar-container ${this.config.avatarType}-container" 
                     style="${position}">
                    
                    <!-- Avatar Image -->
                    <img src="${this.config.avatarImage}" 
                         class="chatbot-avatar ${this.config.avatarType}-avatar" 
                         onclick="window.portableChatbotInstance.toggleChat()"
                         alt="${this.config.avatarName}"
                         title="Click to chat with ${this.config.avatarName}">
                    
                    <!-- Chat Interface -->
                    <div id="chatbotTypingBox" class="chatbot-typing-box" style="display:none;">
                        <input type="text" 
                               id="chatbotInput" 
                               placeholder="${this.config.placeholderText}"
                               class="chatbot-input">
                        <button id="chatbotSendBtn" 
                                onclick="window.portableChatbotInstance.sendMessage()" 
                                class="chatbot-send-btn">Send</button>
                    </div>
                    
                    <!-- Chat Bubbles -->
                    <div id="chatbotBubbleContainer" class="chatbot-bubble-container">
                        <div id="chatbotWelcomeBubble" class="chatbot-bubble welcome-bubble">
                            <div class="bubble-text">${this.config.welcomeMessage}</div>
                        </div>
                    </div>
                </div>
            `;
        }
        
        getPositionStyles() {
            const positions = {
                'bottom-right': `position:fixed;bottom:${this.config.offsetY}px;right:${this.config.offsetX}px;`,
                'bottom-left': `position:fixed;bottom:${this.config.offsetY}px;left:${this.config.offsetX}px;`,
                'top-right': `position:fixed;top:${this.config.offsetY}px;right:${this.config.offsetX}px;`,
                'top-left': `position:fixed;top:${this.config.offsetY}px;left:${this.config.offsetX}px;`,
                'center-right': `position:fixed;top:50%;right:${this.config.offsetX}px;transform:translateY(-50%);`,
                'center-left': `position:fixed;top:50%;left:${this.config.offsetX}px;transform:translateY(-50%);`
            };
            
            return positions[this.config.position] || positions['bottom-right'];
        }
        
        injectStyles() {
            const styleElement = document.createElement('style');
            styleElement.textContent = this.generateCSS();
            document.head.appendChild(styleElement);
        }
        
        generateCSS() {
            return `
                .chatbot-avatar-container {
                    z-index: 999999;
                    pointer-events: auto;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                }
                
                .chatbot-avatar {
                    width: auto;
                    height: 200px;
                    filter: drop-shadow(0 8px 16px rgba(0,0,0,0.4));
                    transition: all 0.3s ease;
                    border-radius: 20px;
                }
                
                .chatbot-avatar:hover {
                    transform: scale(1.05);
                    filter: drop-shadow(0 12px 24px rgba(0,0,0,0.6));
                }
                
                .chatbot-typing-box {
                    position: absolute;
                    bottom: -68px;
                    background: linear-gradient(135deg, #000000, #1a1a1a);
                    border-radius: 20px;
                    padding: 15px 20px;
                    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
                    width: 300px;
                    backdrop-filter: blur(10px);
                    border: 2px solid #333;
                    opacity: 0;
                    transform: scale(0.8);
                    transition: all 0.3s ease;
                    display: flex;
                    gap: 8px;
                    align-items: center;
                }
                
                .chatbot-typing-box.active {
                    opacity: 1;
                    transform: scale(1);
                }
                
                .chatbot-input {
                    flex: 1;
                    padding: 8px 12px;
                    border: none;
                    border-radius: 8px;
                    background: #333;
                    color: white;
                    font-size: 12px;
                    outline: none;
                    transition: all 0.3s ease;
                }
                
                .chatbot-input:focus {
                    background: #444;
                    box-shadow: 0 0 0 2px ${this.config.avatarColor}40;
                }
                
                .chatbot-send-btn {
                    padding: 8px 16px;
                    border: none;
                    border-radius: 8px;
                    background: ${this.config.avatarColor};
                    color: #000;
                    font-size: 12px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-weight: 600;
                    min-width: 60px;
                }
                
                .chatbot-send-btn:hover {
                    background: ${this.adjustColor(this.config.avatarColor, 20)};
                    transform: scale(1.05);
                }
                
                .chatbot-bubble {
                    position: absolute;
                    bottom: 200px;
                    max-width: 300px;
                    padding: 15px 20px;
                    border-radius: 20px;
                    background: linear-gradient(135deg, #000000, #1a1a1a);
                    border: 2px solid #333;
                    color: white;
                    font-size: 14px;
                    line-height: 1.4;
                    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
                    opacity: 1;
                    transform: scale(1);
                    transition: all 0.3s ease;
                    word-wrap: break-word;
                }
                
                .chatbot-bubble.hidden {
                    opacity: 0;
                    transform: scale(0.8);
                }
                
                .chatbot-bubble.welcome-bubble {
                    right: 0px;
                    border-color: ${this.config.avatarColor};
                    background: linear-gradient(135deg, rgba(0,0,0,0.9), rgba(0,0,0,0.8));
                }
                
                .chatbot-bubble.response-bubble {
                    right: 0px;
                    margin-bottom: 10px;
                    background: linear-gradient(135deg, rgba(0,0,0,0.8), rgba(0,0,0,0.7));
                }
                
                .bubble-text {
                    margin: 0;
                }
                
                /* Avatar-specific themes */
                .assistant-container .chatbot-avatar { 
                    filter: drop-shadow(0 8px 16px rgba(0,255,238,0.4)); 
                }
                
                .robot-container .chatbot-avatar { 
                    filter: drop-shadow(0 8px 16px rgba(255,107,107,0.4)); 
                }
                
                .alien-container .chatbot-avatar { 
                    filter: drop-shadow(0 8px 16px rgba(138,43,226,0.4)); 
                }
                
                .ninja-container .chatbot-avatar { 
                    filter: drop-shadow(0 8px 16px rgba(0,0,0,0.6)); 
                }
                
                .shopping-container .chatbot-avatar { 
                    filter: drop-shadow(0 8px 16px rgba(34,197,94,0.4)); 
                }
                
                .writer-container .chatbot-avatar { 
                    filter: drop-shadow(0 8px 16px rgba(59,130,246,0.4)); 
                }
                
                /* Responsive design */
                @media (max-width: 768px) {
                    .chatbot-avatar {
                        height: 150px;
                    }
                    
                    .chatbot-typing-box {
                        width: 250px;
                        bottom: -58px;
                    }
                    
                    .chatbot-bubble {
                        bottom: 150px;
                        max-width: 250px;
                    }
                }
                
                @media (max-width: 480px) {
                    .chatbot-avatar {
                        height: 120px;
                    }
                    
                    .chatbot-typing-box {
                        width: 200px;
                        bottom: -48px;
                        padding: 12px 15px;
                    }
                    
                    .chatbot-bubble {
                        bottom: 120px;
                        max-width: 200px;
                        font-size: 12px;
                        padding: 12px 15px;
                    }
                }
                
                /* Animation keyframes */
                @keyframes bubble-float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-3px); }
                }
                
                @keyframes typing-indicator {
                    0%, 20% { opacity: 1; }
                    50% { opacity: 0.5; }
                    100% { opacity: 1; }
                }
                
                .chatbot-bubble {
                    animation: bubble-float 3s ease-in-out infinite;
                }
                
                .typing-indicator {
                    animation: typing-indicator 1.5s ease-in-out infinite;
                }
            `;
        }
        
        bindEvents() {
            // Make it globally accessible
            window.portableChatbotInstance = this;
            
            // Add keyboard support
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && this.isChatOpen()) {
                    this.sendMessage();
                }
            });
            
            // Add touch support for mobile
            if ('ontouchstart' in window) {
                this.elements.avatar.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    this.toggleChat();
                });
            }
        }
        
        toggleChat() {
            const typingBox = this.elements.typingBox;
            const welcomeBubble = this.elements.welcomeBubble;
            
            if (typingBox.style.display === 'none' || typingBox.style.display === '') {
                // Open chat
                welcomeBubble.classList.add('hidden');
                typingBox.style.display = 'flex';
                setTimeout(() => typingBox.classList.add('active'), 50);
                
                this.elements.input.focus();
                
                if (this.config.onOpen) this.config.onOpen();
            } else {
                // Close chat
                typingBox.classList.remove('active');
                setTimeout(() => {
                    typingBox.style.display = 'none';
                    welcomeBubble.classList.remove('hidden');
                }, 300);
                
                if (this.config.onClose) this.config.onClose();
            }
        }
        
        sendMessage() {
            const input = this.elements.input;
            const message = input.value.trim();
            
            if (message) {
                // Clear input
                input.value = '';
                
                // Create response bubble
                this.createResponseBubble(message);
                
                // Call custom message handler
                if (this.config.onMessage) {
                    this.config.onMessage(message, this);
                }
            }
        }
        
        createResponseBubble(message) {
            const container = this.elements.bubbleContainer;
            const bubble = document.createElement('div');
            bubble.className = 'chatbot-bubble response-bubble';
            
            // Add typing indicator first
            bubble.innerHTML = '<div class="bubble-text typing-indicator">Typing...</div>';
            container.appendChild(bubble);
            
            // Animate in
            setTimeout(() => bubble.classList.add('active'), 50);
            
            // Simulate AI response with typing effect
            setTimeout(() => {
                const response = this.generateResponse(message);
                this.typeResponse(bubble, response);
            }, 1000);
            
            // Remove after timeout
            setTimeout(() => {
                bubble.classList.add('hidden');
                setTimeout(() => bubble.remove(), 300);
            }, this.config.bubbleTimeout);
        }
        
        typeResponse(bubble, response) {
            const textElement = bubble.querySelector('.bubble-text');
            textElement.innerHTML = '';
            textElement.classList.remove('typing-indicator');
            
            let charIndex = 0;
            const typeChar = () => {
                if (charIndex < response.length) {
                    textElement.innerHTML += response.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeChar, this.config.typingSpeed);
                }
            };
            
            typeChar();
        }
        
        generateResponse(message) {
            // Simple response logic - can be replaced with real AI
            const responses = [
                `I understand you're asking about "${message}". Let me help you with that! 🚀`,
                `Great question! "${message}" is something I can definitely assist with. ✨`,
                `"${message}" - that's an interesting topic! Here's what I know... 🤖`,
                `Thanks for asking about "${message}"! Let me provide you with some insights. 💡`,
                `"${message}" - excellent question! Let me break this down for you... 🎯`,
                `I'm glad you asked about "${message}"! Here's my take on it... 🌟`
            ];
            
            return responses[Math.floor(Math.random() * responses.length)];
        }
        
        isChatOpen() {
            return this.elements.typingBox.style.display !== 'none';
        }
        
        adjustColor(color, amount) {
            // Simple color adjustment for hover effects
            return color;
        }
        
        showWelcomeMessage() {
            // Welcome message is already shown in HTML
        }
        
        // Public API methods
        open() { 
            if (!this.isChatOpen()) this.toggleChat(); 
        }
        
        close() { 
            if (this.isChatOpen()) this.toggleChat(); 
        }
        
        sendMessage(text) { 
            if (text) {
                this.elements.input.value = text;
                this.sendMessage();
            }
        }
        
        updateConfig(newConfig) {
            Object.assign(this.config, newConfig);
            // Re-render if needed
            this.updateWidget();
        }
        
        updateWidget() {
            // Update widget appearance based on new config
            if (this.elements.avatar) {
                this.elements.avatar.src = this.config.avatarImage;
                this.elements.avatar.alt = this.config.avatarName;
                this.elements.avatar.title = `Click to chat with ${this.config.avatarName}`;
            }
        }
        
        destroy() {
            // Remove widget from DOM
            if (this.elements.container && this.elements.container.parentNode) {
                this.elements.container.parentNode.removeChild(this.elements.container);
            }
            // Remove global reference
            delete window.portableChatbotInstance;
        }
    }
    
    // Make it globally accessible
    if (typeof window !== 'undefined') {
        window.ChatbotWidget = ChatbotWidget;
        window.PortableChatbotWidget = ChatbotWidget; // Alternative name
    }
    
    // Auto-initialize if no options provided (optional)
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                // Auto-initialize with default settings if no manual initialization
                if (!window.portableChatbotInstance) {
                    console.log('🚀 Auto-initializing portable chatbot widget...');
                    new ChatbotWidget();
                }
            });
        } else {
            // DOM already ready
            if (!window.portableChatbotInstance) {
                console.log('🚀 Auto-initializing portable chatbot widget...');
                new ChatbotWidget();
            }
        }
    }
    
})();

