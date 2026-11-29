import { ArrowLeft, Maximize2, Minimize2 } from 'lucide-react';
import { useState } from 'react';
import type { ToolCategory, ToolItem } from '../types/tool';

interface ToolRunnerViewProps {
  tool: ToolItem;
  category?: ToolCategory;
  onBack: () => void;
}

export function ToolRunnerView({ tool, category, onBack }: ToolRunnerViewProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={
        expanded ? 'fixed inset-0 z-50 flex flex-col bg-[#F2EBE6]' : 'mx-auto max-w-6xl px-6 py-6'
      }
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-4 border border-[#d7c3ae] bg-[#E8D9C5] px-5 py-3.5 ${
          expanded ? 'border-x-0 border-t-0' : 'rounded-t-xl'
        }`}
      >
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#d7c3ae] bg-[#F2EBE6] px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#3E2723] hover:bg-[#FBF6F1]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>До каталогу</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#6D4C41]">
              <span className="truncate">{category?.title ?? 'Інструмент'}</span>
              <span aria-hidden="true">·</span>
              <span className="shrink-0">{tool.topicLabel}</span>
            </div>
            <h1 className="truncate text-base font-bold text-[#3E2723] sm:text-lg">{tool.title}</h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#A0522D] px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#F2EBE6] hover:bg-[#7f3f20]"
          >
            {expanded ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Згорнути</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>На весь екран</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div
        className={`border border-t-0 border-[#d7c3ae] bg-white ${
          expanded ? 'flex-1' : 'overflow-hidden rounded-b-xl'
        }`}
      >
        {tool.htmlSrc ? (
          <iframe
            title={tool.title}
            src={tool.htmlSrc}
            allowFullScreen
            className={`w-full border-0 bg-[#F2EBE6] ${expanded ? 'h-full' : 'h-[76vh] min-h-[580px]'}`}
          />
        ) : (
          <iframe
            title={tool.title}
            srcDoc={tool.htmlContent ?? ''}
            sandbox="allow-scripts allow-forms allow-modals"
            allowFullScreen
            className={`w-full border-0 bg-[#F2EBE6] ${expanded ? 'h-full' : 'h-[76vh] min-h-[580px]'}`}
          />
        )}
      </div>
    </div>
  );
}
