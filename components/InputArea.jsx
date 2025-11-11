import React, { useRef, useEffect } from 'react';
import { Send, Loader2, Paperclip, X, File } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export function InputArea({
  value,
  onChange,
  onSend,
  isLoading,
  attachments = [],
  onFileAttach,
  onRemoveAttachment,
}) {
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if ((value.trim() || attachments.length > 0) && !isLoading) {
        onSend();
      }
    }
  };

  const handleSend = () => {
    if ((value.trim() || attachments.length > 0) && !isLoading) {
      onSend();
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileAttach(files);
    }
    e.target.value = '';
  };

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      const newHeight = Math.min(textarea.scrollHeight, 200);
      textarea.style.height = `${newHeight}px`;
    }
  }, [value]);

  return (
    <div className="flex-shrink-0 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
      <div className="max-w-3xl mx-auto">
        {/* Attachments Preview - Compact */}
        {attachments.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {attachments.map((file, index) => (
              <div
                key={index}
                className="relative group flex items-center gap-2 px-2 py-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-md border border-zinc-200 dark:border-zinc-700 max-w-[200px]"
              >
                <File className="w-4 h-4 text-zinc-600 dark:text-zinc-400 flex-shrink-0" />
                <span className="text-xs truncate flex-1">{file.name}</span>
                <button
                  onClick={() => onRemoveAttachment(index)}
                  className="flex-shrink-0 text-zinc-500 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Input Container */}
        <div className="flex items-end gap-2">
          {/* File Upload Button */}
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            accept="image/*,.pdf,.doc,.docx,.txt,.json,.csv"
          />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="flex-shrink-0 h-10 w-10 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <Paperclip className="w-5 h-5" />
          </Button>

          {/* Text Input Wrapper */}
          <div className="flex-1 min-w-0 relative rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 focus-within:ring-2 focus-within:ring-blue-500 dark:focus-within:ring-blue-400 focus-within:border-transparent transition-shadow">
            <Textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message..."
              disabled={isLoading}
              className="w-full min-h-[44px] max-h-[200px] resize-none border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400"
              rows={1}
            />
          </div>

          {/* Send Button */}
          <Button
            type="button"
            onClick={handleSend}
            disabled={(!value.trim() && attachments.length === 0) || isLoading}
            size="icon"
            className="flex-shrink-0 h-10 w-10"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </Button>
        </div>

        {/* Footer Text */}
        <p className="mt-2 text-center text-xs text-zinc-500 dark:text-zinc-400">
          Agent can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
}
