# 🚀 Portable Chatbot Widget

**One file, any website, infinite possibilities!**

A completely portable, customizable chatbot widget that can be integrated into any website with just a few lines of code. No external dependencies, pure vanilla JavaScript, and works perfectly on all devices.

## ✨ Features

- 🎯 **Portable**: Single JavaScript file, works anywhere
- 🤖 **Flexible**: Any avatar type, any position, any theme
- 📱 **Responsive**: Works perfectly on all devices
- 🎨 **Customizable**: Colors, messages, behaviors
- 🚀 **No Dependencies**: Pure vanilla JavaScript
- 💼 **Professional**: Clean API, easy to integrate

## 🚀 Quick Start

### 1. Download the Widget
Download `chatbot-widget.js` from this repository.

### 2. Add to Your Website
```html
<!-- Add this to your website -->
<script src="chatbot-widget.js"></script>
<script>
  new ChatbotWidget({
    avatarType: 'robot',
    position: 'bottom-right'
  });
</script>
```

### 3. That's It!
Your chatbot is now live on your website! 🎉

## 🤖 Avatar Types

Choose from various pre-built avatar types:

- **🤖 Assistant** - Default AI helper
- **⚙️ Robot** - Mechanical assistant
- **👽 Alien** - Extraterrestrial helper
- **🥷 Ninja** - Stealthy assistant
- **🛒 Shopping** - E-commerce helper
- **✍️ Writer** - Content creation assistant
- **🎨 Custom** - Use your own image

## 📱 Position Options

Place your chatbot anywhere on the screen:

- `bottom-right` (default)
- `bottom-left`
- `top-right`
- `top-left`
- `center-right`
- `center-left`

## 🎨 Configuration Options

```javascript
new ChatbotWidget({
  // Avatar Configuration
  avatarType: 'assistant',           // Type of avatar
  avatarName: 'AI Assistant',        // Name of the bot
  avatarImage: 'avatar.gif',         // Image URL
  avatarColor: '#00ffee',            // Theme color
  
  // Position Configuration
  position: 'bottom-right',          // Screen position
  offsetX: 20,                       // Horizontal offset
  offsetY: 20,                       // Vertical offset
  
  // Theme Configuration
  theme: 'dark',                     // Theme style
  customCSS: null,                   // Custom CSS
  
  // Functionality
  apiEndpoint: null,                 // AI API endpoint
  welcomeMessage: 'Hello!',          // Welcome message
  placeholderText: 'Type...',        // Input placeholder
  
  // Callbacks
  onMessage: null,                   // Message handler
  onOpen: null,                      // Open handler
  onClose: null,                     // Close handler
  
  // Advanced Options
  autoOpen: false,                   // Auto-open chat
  typingSpeed: 50,                   // Typing speed
  bubbleTimeout: 8000                // Bubble timeout
});
```

## 🔧 API Methods

Control your chatbot programmatically:

```javascript
const chatbot = new ChatbotWidget({...});

// Open/Close chat
chatbot.open();
chatbot.close();

// Send message
chatbot.sendMessage('Hello!');

// Update configuration
chatbot.updateConfig({
  avatarColor: '#ff0000',
  welcomeMessage: 'New message!'
});

// Check status
if (chatbot.isChatOpen()) {
  console.log('Chat is open!');
}

// Remove widget
chatbot.destroy();
```

## 📚 Examples

### Basic Robot Bot
```javascript
new ChatbotWidget({
  avatarType: 'robot',
  position: 'bottom-right',
  avatarColor: '#ff6b6b'
});
```

### E-commerce Shopping Assistant
```javascript
new ChatbotWidget({
  avatarType: 'shopping',
  avatarName: 'Shopping Assistant',
  welcomeMessage: 'Hi! I can help you find products! 🛒',
  avatarColor: '#22c55e',
  position: 'bottom-left'
});
```

### Blog Writing Helper
```javascript
new ChatbotWidget({
  avatarType: 'writer',
  avatarName: 'Writing Assistant',
  welcomeMessage: 'Hello! Ask me about writing tips! ✍️',
  avatarColor: '#3b82f6',
  position: 'center-right'
});
```

### Portfolio Ninja
```javascript
new ChatbotWidget({
  avatarType: 'ninja',
  avatarName: 'Portfolio Ninja',
  welcomeMessage: 'Yo! I\'m your portfolio ninja! 🥷',
  avatarColor: '#000000',
  position: 'top-right'
});
```

### Custom Avatar
```javascript
new ChatbotWidget({
  avatarType: 'custom',
  avatarImage: 'your-avatar.gif',
  avatarName: 'Custom Bot',
  avatarColor: '#ff6b6b',
  welcomeMessage: 'Hello from my custom bot! 🚀'
});
```

## 🌟 Advanced Usage

### Multiple Chatbots
```javascript
// Create multiple chatbots on the same page
const shoppingBot = new ChatbotWidget({
  avatarType: 'shopping',
  position: 'bottom-right'
});

const supportBot = new ChatbotWidget({
  avatarType: 'assistant',
  position: 'bottom-left'
});
```

### Dynamic Updates
```javascript
const chatbot = new ChatbotWidget({...});

// Update based on user actions
document.getElementById('theme-toggle').addEventListener('click', function() {
  chatbot.updateConfig({
    avatarColor: this.dataset.color,
    theme: this.dataset.theme
  });
});
```

### Custom Message Handler
```javascript
new ChatbotWidget({
  onMessage: function(message, chatbot) {
    // Handle user messages
    console.log('User said:', message);
    
    // Send to your AI API
    fetch('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ message: message })
    })
    .then(response => response.json())
    .then(data => {
      // Create custom response
      chatbot.createResponseBubble(data.response);
    });
  }
});
```

## 📱 Mobile Optimization

The widget is fully responsive and optimized for mobile devices:

- Touch-friendly interactions
- Responsive sizing
- Mobile-optimized animations
- Proper viewport handling

## 🔒 Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

## 🚀 Performance

- **Lightweight**: ~15KB minified
- **Fast**: No external dependencies
- **Efficient**: Minimal DOM manipulation
- **Optimized**: Smooth animations and transitions

## 📁 File Structure

```
chatbot-generator/
├── chatbot-widget.js    # Main widget file
├── demo.html            # Demo and documentation
└── README.md            # This file
```

## 🎯 Use Cases

- **E-commerce**: Product recommendations, customer support
- **Blogs**: Content assistance, writing tips
- **Portfolios**: Project explanations, contact info
- **Business**: Lead generation, customer service
- **Education**: Learning assistance, FAQ handling
- **Entertainment**: Interactive experiences, games

## 💡 Pro Tips

1. **Multiple Bots**: Create different chatbots for different purposes
2. **Dynamic Updates**: Change avatar, color, or position based on user actions
3. **Integration**: Connect with real AI APIs for intelligent responses
4. **Analytics**: Track user interactions with the chatbot
5. **Localization**: Support multiple languages with custom messages
6. **Accessibility**: Add ARIA labels and keyboard navigation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you need help or have questions:

1. Check the demo file for examples
2. Review the configuration options
3. Open an issue on GitHub
4. Contact the maintainer

## 🚀 Future Roadmap

- [ ] Real AI integration examples
- [ ] More avatar types
- [ ] Advanced theming system
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] Accessibility improvements
- [ ] Performance optimizations

---

**Made with ❤️ for the web community**

*One file, any website, infinite possibilities!* 🚀✨

