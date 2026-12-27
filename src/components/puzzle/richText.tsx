import React from 'react';

/** 본문/힌트/해설의 **강조**, `코드`, *보조* 표기를 볼드/배지로 렌더링 */
export function renderRichText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} style={{ color: '#7b221e', fontWeight: 700 }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <span
          key={i}
          style={{
            padding: '1px 6px',
            borderRadius: 5,
            background: 'rgba(122, 88, 31, 0.16)',
            border: '1px solid rgba(122, 88, 31, 0.35)',
            fontWeight: 700,
            color: '#26180d',
          }}
        >
          {part.slice(1, -1)}
        </span>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={i} style={{ fontStyle: 'normal', color: 'var(--ink-muted)', fontSize: '0.94em' }}>
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}
