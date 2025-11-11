import React from 'react';
import { Wrench, ChevronDown, ChevronRight, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

export function ToolCall({ toolCall }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { name, input, output, status } = toolCall;

  const statusConfig = {
    pending: {
      icon: Loader2,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950',
      label: 'Running',
      iconClass: 'animate-spin',
    },
    success: {
      icon: CheckCircle2,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950',
      label: 'Success',
      iconClass: '',
    },
    error: {
      icon: XCircle,
      color: 'text-red-500',
      bgColor: 'bg-red-50 dark:bg-red-950',
      label: 'Error',
      iconClass: '',
    },
  };

  const config = statusConfig[status] || statusConfig.pending;
  const StatusIcon = config.icon;

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="my-3">
      <div className={`rounded-lg border ${config.bgColor} border-zinc-200 dark:border-zinc-800`}>
        <CollapsibleTrigger className="flex items-center justify-between w-full p-3 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            <span className="font-medium text-sm">Tool: {name}</span>
            <Badge variant="outline" className="text-xs">
              <StatusIcon className={`w-3 h-3 mr-1 ${config.color} ${config.iconClass}`} />
              {config.label}
            </Badge>
          </div>
          {isOpen ? (
            <ChevronDown className="w-4 h-4 text-zinc-500" />
          ) : (
            <ChevronRight className="w-4 h-4 text-zinc-500" />
          )}
        </CollapsibleTrigger>

        <CollapsibleContent>
          <div className="px-3 pb-3 space-y-3 text-sm">
            {input && (
              <div>
                <div className="font-medium text-zinc-700 dark:text-zinc-300 mb-1">Input:</div>
                <pre className="bg-zinc-100 dark:bg-zinc-900 p-2 rounded text-xs overflow-x-auto">
                  {typeof input === 'string' ? input : JSON.stringify(input, null, 2)}
                </pre>
              </div>
            )}

            {output && (
              <div>
                <div className="font-medium text-zinc-700 dark:text-zinc-300 mb-1">Output:</div>
                <pre className="bg-zinc-100 dark:bg-zinc-900 p-2 rounded text-xs overflow-x-auto max-h-40">
                  {typeof output === 'string' ? output : JSON.stringify(output, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}
