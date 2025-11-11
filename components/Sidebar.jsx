import React from 'react';
import { Plus, Download, Trash2, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

export function Sidebar({
  conversations,
  activeConversation,
  isDarkMode,
  onNewConversation,
  onSelectConversation,
  onExportConversation,
  onDeleteConversation,
  onToggleDarkMode,
}) {
  return (
    <div className="w-64 border-r border-zinc-200 dark:border-zinc-800 flex flex-col h-full bg-zinc-50 dark:bg-zinc-950">
      {/* New Chat Button */}
      <div className="p-3">
        <Button onClick={onNewConversation} className="w-full" size="lg">
          <Plus className="w-4 h-4 mr-2" />
          New Chat
        </Button>
      </div>

      <Separator />

      {/* Conversations List */}
      <ScrollArea className="flex-1 px-2">
        <div className="space-y-1 py-2">
          <div className="px-3 py-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Conversations
          </div>
          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`group relative flex items-center gap-2 p-3 rounded-lg cursor-pointer transition-colors ${
                activeConversation === conversation.id
                  ? 'bg-zinc-200 dark:bg-zinc-800'
                  : 'hover:bg-zinc-100 dark:hover:bg-zinc-900'
              }`}
              onClick={() => onSelectConversation(conversation.id)}
            >
              <div className="flex-1 min-w-0">
                <div className="truncate font-medium text-sm">{conversation.title}</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  {new Date(conversation.createdAt).toLocaleDateString()}
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onExportConversation(conversation.id);
                  }}
                  className="h-7 w-7 p-0"
                >
                  <Download className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteConversation(conversation.id);
                  }}
                  className="h-7 w-7 p-0 hover:text-red-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <Separator />

      {/* Settings */}
      <div className="p-4">
        <Button
          variant="outline"
          size="sm"
          onClick={onToggleDarkMode}
          className="w-full"
        >
          {isDarkMode ? (
            <>
              <Sun className="w-4 h-4 mr-2" />
              Light Mode
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 mr-2" />
              Dark Mode
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
