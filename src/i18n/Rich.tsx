import { Fragment } from 'react';

/**
 * Renders a translated string with lightweight emphasis markup:
 *   **bold**  → medium-weight highlighted text
 *   `mono`    → monospace text
 */
export function Rich({ text, strongClass = 'font-medium text-slate-800' }: { text: string; strongClass?: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <span key={i} className={strongClass}>
              {part.slice(2, -2)}
            </span>
          );
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <span key={i} className="font-mono font-medium text-slate-800">
              {part.slice(1, -1)}
            </span>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
