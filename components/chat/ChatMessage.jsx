import React from 'react';
import { User, Bot, FileIcon, Download } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MessageContent } from './MessageContent';
import { MessageActions } from './MessageActions';
import { ToolCall } from './ToolCall';
import { ThinkingProcess } from './ThinkingProcess';

export function ChatMessage({
  message,
  onCopy,
  onEdit,
  onRegenerate,
  onFeedback
}) {
  const isUser = message.role === 'user';
  const isAgent = message.role === 'agent';

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`flex gap-3 mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex gap-3 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <Avatar className="w-8 h-8 shrink-0">
          <AvatarFallback className={isUser ? 'bg-zinc-500 dark:bg-zinc-600' : 'bg-purple-600'}>
            {isUser ? (
              <User className="w-4 h-4 text-white" />
            ) : (
              <Bot className="w-4 h-4 text-white" />
            )}
          </AvatarFallback>
        </Avatar>

        {/* Message Card */}
        <div className="flex flex-col gap-1 flex-1">
          {/* Header */}
          <div className={`flex items-center gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {isUser ? 'You' : 'Agent'}
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {formatTime(message.timestamp)}
            </span>
          </div>

          {/* Message Content Card */}
          <Card className={`p-4 ${
            isUser
              ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border-zinc-200 dark:border-zinc-700'
              : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800'
          }`}>
            {/* Thinking Process (Agent only) */}
            {isAgent && message.thinking && (
              <ThinkingProcess thinking={message.thinking} />
            )}

            {/* Tool Calls (Agent only) */}
            {isAgent && message.toolCalls && message.toolCalls.length > 0 && (
              <div className="space-y-2">
                {message.toolCalls.map((toolCall, index) => (
                  <ToolCall key={index} toolCall={toolCall} />
                ))}
              </div>
            )}

            {/* Attachments */}
            {message.attachments && message.attachments.length > 0 && (
              <div className="mb-3 space-y-2">
                {message.attachments.map((attachment, index) => (
                  <div key={index}>
                    {attachment.type === 'image' ? (
                      <img
                        src={attachment.url}
                        alt={attachment.name}
                        className="max-w-full rounded-lg border border-zinc-200 dark:border-zinc-700"
                        style={{ maxHeight: '400px' }}
                      />
                    ) : (
                      <div className="flex items-center gap-2 p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700">
                        <FileIcon className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                        <span className="flex-1 text-sm truncate">{attachment.name}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="h-7 px-2"
                        >
                          <a href={attachment.url} download={attachment.name}>
                            <Download className="w-4 h-4" />
                          </a>
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Main Content */}
            <div className={isUser ? 'text-zinc-900 dark:text-zinc-100' : ''}>
              <MessageContent
                content={message.content}
                streaming={message.streaming}
              />
            </div>

            {/* Actions */}
            <MessageActions
              message={message}
              onCopy={onCopy}
              onEdit={isUser ? onEdit : undefined}
              onRegenerate={isAgent ? onRegenerate : undefined}
              onFeedback={isAgent ? onFeedback : undefined}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}
