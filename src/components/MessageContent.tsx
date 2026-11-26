import type { ReactNode } from 'react';

interface MessageContentProps {
  text: string;
}

function renderInlineFormatting(line: string, keyPrefix: string): ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={`${keyPrefix}-i-${idx}`} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={`${keyPrefix}-t-${idx}`}>{part}</span>;
  });
}

export function MessageContent({ text }: MessageContentProps) {
  const blocks = text.split(/\n{2,}/);

  return (
    <div className="space-y-2.5 text-[15px] leading-relaxed">
      {blocks.map((block, blockIndex) => {
        const lines = block
          .split('\n')
          .map((l) => l.trimEnd())
          .filter((l) => l.length > 0);

        const isBulletList =
          lines.length > 0 && lines.every((l) => /^[-•*]\s+/.test(l.trimStart()));

        if (isBulletList) {
          return (
            <ul key={`b-${blockIndex}`} className="space-y-1.5 pl-4 list-disc marker:text-[#8B644B]">
              {lines.map((line, lineIndex) => {
                const cleaned = line.trimStart().replace(/^[-•*]\s+/, '');
                return (
                  <li key={`li-${blockIndex}-${lineIndex}`}>
                    {renderInlineFormatting(cleaned, `${blockIndex}-${lineIndex}`)}
                  </li>
                );
              })}
            </ul>
          );
        }

        // Mixed block: render lines with optional bullets inside
        return (
          <div key={`p-${blockIndex}`} className="space-y-1.5">
            {lines.map((line, lineIndex) => {
              const trimmed = line.trimStart();
              if (/^[-•*]\s+/.test(trimmed)) {
                const cleaned = trimmed.replace(/^[-•*]\s+/, '');
                return (
                  <div key={`l-${blockIndex}-${lineIndex}`} className="flex items-start gap-2 pl-1">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B644B]" />
                    <span>{renderInlineFormatting(cleaned, `${blockIndex}-${lineIndex}`)}</span>
                  </div>
                );
              }
              return (
                <p key={`l-${blockIndex}-${lineIndex}`}>
                  {renderInlineFormatting(line, `${blockIndex}-${lineIndex}`)}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
