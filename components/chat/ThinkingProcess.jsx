import React from 'react';
import { Brain, ChevronDown, ChevronRight } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

export function ThinkingProcess({ thinking }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { steps } = thinking;

  if (!steps || steps.length === 0) return null;

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="my-3">
      <div className="rounded-lg border border-purple-200 dark:border-purple-900 bg-purple-50 dark:bg-purple-950">
        <CollapsibleTrigger className="flex items-center justify-between w-full p-3 hover:bg-purple-100 dark:hover:bg-purple-900 transition-colors">
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span className="font-medium text-sm text-purple-900 dark:text-purple-100">
              Thinking Process
            </span>
            <span className="text-xs text-purple-600 dark:text-purple-400">
              {steps.length} step{steps.length > 1 ? 's' : ''}
            </span>
          </div>
          {isOpen ? (
            <ChevronDown className="w-4 h-4 text-purple-600" />
          ) : (
            <ChevronRight className="w-4 h-4 text-purple-600" />
          )}
        </CollapsibleTrigger>

        <CollapsibleContent>
          <div className="px-3 pb-3">
            <ol className="space-y-2 text-sm">
              {steps.map((step, index) => (
                <li key={index} className="flex gap-2">
                  <span className="font-mono text-purple-600 dark:text-purple-400 font-medium min-w-[1.5rem]">
                    {index + 1}.
                  </span>
                  <span className="text-purple-900 dark:text-purple-100">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}
