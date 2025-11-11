# Agent Chatbot

A modern, feature-rich chat interface built with React and shadcn/ui, designed specifically for AI agents with tool calling, thinking process visualization, and multi-modal support.

## Features

- 🎨 **Modern UI** - Built with shadcn/ui and Tailwind CSS
- 💬 **Rich Messages** - Markdown rendering with syntax-highlighted code blocks
- 🔧 **Tool Calling** - Visualize agent tool usage with collapsible panels
- 🧠 **Thinking Process** - Show agent reasoning steps
- 📎 **File Upload** - Support for images and documents
- 🌓 **Dark Mode** - Full dark mode support
- ♻️ **Regenerate** - Regenerate agent responses
- 👍👎 **Feedback** - Like/dislike responses
- ✏️ **Edit & Copy** - Edit user messages and copy responses
- 💾 **Export** - Export conversations as JSON
- 📱 **Responsive** - Works on desktop, tablet, and mobile

## Tech Stack

- **React 18** - UI framework
- **Vite 4** - Build tool and dev server
- **shadcn/ui** - Beautiful, accessible UI components
- **Tailwind CSS** - Utility-first CSS framework
- **react-markdown** - Markdown rendering
- **react-syntax-highlighter** - Code syntax highlighting
- **Lucide React** - Icon library

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/lihan0705/agent_chatbot.git
cd agent_chatbot

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
chatbox/
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── chat/               # Chat-specific components
│   │   ├── ChatMessage.jsx
│   │   ├── CodeBlock.jsx
│   │   ├── MessageContent.jsx
│   │   ├── MessageActions.jsx
│   │   ├── ToolCall.jsx
│   │   └── ThinkingProcess.jsx
│   ├── ChatArea.jsx
│   ├── InputArea.jsx
│   └── Sidebar.jsx
├── App.jsx                 # Main application component
├── main.jsx               # Application entry point
└── index.css              # Global styles
```

## Usage

### Connecting to Your Agent Backend

The app currently uses simulated responses. To connect to your real agent backend, update the `send_message_to_backend` function in `App.jsx`:

```javascript
const send_message_to_backend = async (messageText, files) => {
  const response = await fetch('YOUR_AGENT_API_URL', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: messageText,
      files: files,
      // Add other required fields
    })
  });

  const data = await response.json();

  return {
    content: data.response,
    thinking: data.thinking,      // Optional: { steps: [...] }
    toolCalls: data.toolCalls,    // Optional: [{ name, input, output, status }]
  };
};
```

### Message Data Structure

```javascript
{
  id: number,
  role: 'user' | 'agent',
  content: string,
  timestamp: Date,

  // Agent-specific fields
  thinking?: {
    steps: string[]
  },
  toolCalls?: [{
    name: string,
    input: any,
    output: any,
    status: 'pending' | 'success' | 'error'
  }],
  attachments?: [{
    type: 'image' | 'file',
    name: string,
    size: number,
    url: string
  }],
  feedback?: 'positive' | 'negative' | null
}
```

## Customization

### Theme Colors

Edit `tailwind.config.js` and `index.css` to customize the color scheme.

### Supported File Types

Edit the `accept` attribute in `InputArea.jsx` to change supported file types:

```javascript
accept="image/*,.pdf,.doc,.docx,.txt,.json,.csv"
```

## Screenshots

### Light Mode
Clean, modern interface with full markdown and code highlighting support.

### Dark Mode
Easy on the eyes with comprehensive dark mode support.

### Tool Calling
Visualize agent tool usage with expandable panels showing inputs and outputs.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- Built with [shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
- Inspired by modern chat interfaces
