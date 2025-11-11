import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ChatArea } from '@/components/ChatArea';
import { InputArea } from '@/components/InputArea';

const App = () => {
  const [conversations, setConversations] = useState([
    { id: 1, title: 'Getting Started', createdAt: new Date() },
  ]);

  const [activeConversation, setActiveConversation] = useState(1);
  const [messages, setMessages] = useState({
    1: [
      {
        id: 1,
        role: 'agent',
        content: 'Hello! I\'m your AI assistant. How can I help you today?\n\nI can help with:\n- Answering questions\n- Writing code\n- Analysis and research\n- Creative tasks\n\nFeel free to ask me anything!',
        timestamp: new Date(Date.now() - 300000),
        thinking: {
          steps: ['Greeting user', 'Showing capabilities', 'Waiting for input']
        },
      },
    ],
  });

  const [inputText, setInputText] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [attachments, setAttachments] = useState([]);

  // Memoize sorted conversations
  const sortedConversations = useMemo(() => {
    return [...conversations].sort((a, b) => b.createdAt - a.createdAt);
  }, [conversations]);

  // Memoize active messages
  const activeMessages = useMemo(() => {
    return messages[activeConversation] || [];
  }, [messages, activeConversation]);

  // Toggle dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Simulate agent response with streaming, thinking, and tool calls
  const send_message_to_backend = async (messageText, files) => {
    // Simulating API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Simulate occasional network error
    if (Math.random() < 0.05) {
      throw new Error('Network error. Please check your connection.');
    }

    // Generate thinking steps
    const thinkingSteps = [
      'Analyzing your question',
      'Searching knowledge base',
      'Formulating response',
    ];

    // Simulate tool call (30% chance)
    const shouldUseTool = Math.random() > 0.7;
    const toolCalls = shouldUseTool ? [
      {
        name: 'web_search',
        input: { query: messageText.substring(0, 50) },
        output: { results: 'Found relevant information...' },
        status: 'success',
      },
    ] : [];

    // Generate response
    const responses = [
      `Great question about "${messageText.substring(0, 30)}..."\n\nHere's what I found:\n\n1. **Key Point**: This is an important concept\n2. **Example**: Let me show you\n\n\`\`\`javascript\nconst example = () => {\n  console.log('Hello World');\n};\n\`\`\`\n\nWould you like me to explain more?`,
      `I understand you're asking about ${messageText.substring(0, 20)}.\n\n**Analysis:**\n- This is a complex topic\n- Multiple approaches are available\n- Best practices suggest...\n\nLet me know if you need clarification!`,
      `Interesting question! Here's my take:\n\n### Overview\nBased on your query, I recommend the following approach.\n\n### Implementation\n\`\`\`python\ndef solution():\n    return "Solved!"\n\`\`\`\n\nFeel free to ask follow-up questions!`,
    ];

    const response = responses[Math.floor(Math.random() * responses.length)];

    return {
      content: response,
      thinking: { steps: thinkingSteps },
      toolCalls: toolCalls,
    };
  };

  // Create new conversation
  const createNewConversation = () => {
    const newId = Math.max(...conversations.map(c => c.id)) + 1;
    const newConversation = {
      id: newId,
      title: 'New Conversation',
      createdAt: new Date(),
    };

    setConversations([newConversation, ...conversations]);
    setMessages(prev => ({ ...prev, [newId]: [] }));
    setActiveConversation(newId);
  };

  // Handle sending a message
  const handleSendMessage = async () => {
    if (!inputText.trim() && attachments.length === 0) return;
    if (isLoading) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputText || '(file attached)',
      timestamp: new Date(),
      attachments: attachments.map(file => ({
        type: file.type.startsWith('image/') ? 'image' : 'file',
        name: file.name,
        size: file.size,
        url: URL.createObjectURL(file),
      })),
    };

    // Add user message
    setMessages(prev => ({
      ...prev,
      [activeConversation]: [...(prev[activeConversation] || []), userMessage],
    }));

    const currentInput = inputText;
    const currentFiles = [...attachments];
    setInputText('');
    setAttachments([]);
    setIsLoading(true);
    setError(null);

    try {
      // Get agent response
      const agentData = await send_message_to_backend(currentInput, currentFiles);

      const agentMessage = {
        id: Date.now() + 1,
        role: 'agent',
        content: agentData.content,
        timestamp: new Date(),
        thinking: agentData.thinking,
        toolCalls: agentData.toolCalls,
        streaming: false,
        feedback: null,
      };

      setMessages(prev => ({
        ...prev,
        [activeConversation]: [...(prev[activeConversation] || []), agentMessage],
      }));

      // Update conversation title if it's the first message
      if (messages[activeConversation]?.length === 0) {
        setConversations(prev =>
          prev.map(conv =>
            conv.id === activeConversation
              ? { ...conv, title: currentInput.substring(0, 30) + (currentInput.length > 30 ? '...' : '') }
              : conv
          )
        );
      }
    } catch (err) {
      setError(err.message || 'Failed to send message. Please try again.');
      console.error('API Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Copy message to clipboard
  const copyMessage = useCallback(async (text) => {
    await navigator.clipboard.writeText(text);
  }, []);

  // Edit message (re-send with edited content)
  const editMessage = useCallback((message) => {
    setInputText(message.content);
    // TODO: Implement proper edit functionality that removes subsequent messages
  }, []);

  // Regenerate agent response
  const regenerateMessage = useCallback(async (message) => {
    // Find the previous user message
    const currentMessages = messages[activeConversation] || [];
    const messageIndex = currentMessages.findIndex(m => m.id === message.id);
    if (messageIndex <= 0) return;

    const previousUserMessage = currentMessages[messageIndex - 1];
    if (previousUserMessage.role !== 'user') return;

    setIsLoading(true);
    setError(null);

    try {
      // Remove old agent message
      setMessages(prev => ({
        ...prev,
        [activeConversation]: prev[activeConversation].filter(m => m.id !== message.id),
      }));

      // Get new agent response
      const agentData = await send_message_to_backend(previousUserMessage.content);

      const newAgentMessage = {
        id: Date.now(),
        role: 'agent',
        content: agentData.content,
        timestamp: new Date(),
        thinking: agentData.thinking,
        toolCalls: agentData.toolCalls,
        streaming: false,
        feedback: null,
      };

      setMessages(prev => ({
        ...prev,
        [activeConversation]: [...prev[activeConversation], newAgentMessage],
      }));
    } catch (err) {
      setError(err.message || 'Failed to regenerate response.');
    } finally {
      setIsLoading(false);
    }
  }, [activeConversation, messages]);

  // Handle feedback
  const handleFeedback = useCallback((messageId, feedbackType) => {
    setMessages(prev => ({
      ...prev,
      [activeConversation]: prev[activeConversation].map(msg =>
        msg.id === messageId
          ? { ...msg, feedback: msg.feedback === feedbackType ? null : feedbackType }
          : msg
      ),
    }));
  }, [activeConversation]);

  // Delete conversation
  const deleteConversation = useCallback((conversationId) => {
    if (conversations.length <= 1) return;

    setConversations(prev => prev.filter(conv => conv.id !== conversationId));
    setMessages(prev => {
      const newMessages = { ...prev };
      delete newMessages[conversationId];
      return newMessages;
    });

    if (activeConversation === conversationId) {
      setActiveConversation(conversations[0].id);
    }
  }, [conversations, activeConversation]);

  // Export conversation
  const exportConversation = useCallback((conversationId) => {
    const conversation = conversations.find(conv => conv.id === conversationId);
    const conversationMessages = messages[conversationId] || [];

    const data = {
      title: conversation.title,
      createdAt: conversation.createdAt,
      messages: conversationMessages,
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `conversation-${conversationId}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [conversations, messages]);

  // Handle file attachment
  const handleFileAttach = useCallback((files) => {
    setAttachments(prev => [...prev, ...Array.from(files)]);
  }, []);

  // Remove attachment
  const handleRemoveAttachment = useCallback((index) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  }, []);

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      {/* Sidebar */}
      {isSidebarOpen && (
        <Sidebar
          conversations={sortedConversations}
          activeConversation={activeConversation}
          isDarkMode={isDarkMode}
          onNewConversation={createNewConversation}
          onSelectConversation={setActiveConversation}
          onExportConversation={exportConversation}
          onDeleteConversation={deleteConversation}
          onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        />
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <ChatArea
          messages={activeMessages}
          isLoading={isLoading}
          error={error}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onCopyMessage={copyMessage}
          onEditMessage={editMessage}
          onRegenerateMessage={regenerateMessage}
          onFeedback={handleFeedback}
        />

        <InputArea
          value={inputText}
          onChange={setInputText}
          onSend={handleSendMessage}
          isLoading={isLoading}
          attachments={attachments}
          onFileAttach={handleFileAttach}
          onRemoveAttachment={handleRemoveAttachment}
        />
      </div>
    </div>
  );
};

export default App;
