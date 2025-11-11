import React, { useRef, useEffect } from 'react';
import { Menu, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from './chat/ChatMessage';

export function ChatArea({
  messages,
  isLoading,
  error,
  onToggleSidebar,
  onCopyMessage,
  onEditMessage,
  onRegenerateMessage,
  onFeedback,
}) {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          className="lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </Button>

        <div className="flex-1 text-center">
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            Chat Assistant
          </h1>
        </div>

        <div className="w-10"></div> {/* Spacer for alignment */}
      </div>

      {/* Error Message */}
      {error && (
        <div className="mx-4 mt-4">
          <div className="max-w-3xl mx-auto p-3 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded-lg flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        </div>
      )}

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4">
        <div className="max-w-3xl mx-auto">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-20 text-center">
              <div className="text-4xl mb-4">💬</div>
              <h2 className="text-2xl font-semibold mb-2 text-zinc-900 dark:text-zinc-100">
                Start a conversation
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400">
                Send a message to begin chatting with the agent.
              </p>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  onCopy={onCopyMessage}
                  onEdit={onEditMessage}
                  onRegenerate={onRegenerateMessage}
                  onFeedback={onFeedback}
                />
              ))}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
