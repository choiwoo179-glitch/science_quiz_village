import React, { useRef, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { countMoved, fitsMatch, MATCH_LAYOUTS, Match } from './matchsticks';

type Props = {
  id: string;
  matches: Match[];
  onChange: (next: Match[], ready: boolean) => void;
};

function pointer(event: React.PointerEvent<SVGElement>) {
  const svg = event.currentTarget.ownerSVGElement!;
  return new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM()!.inverse());
}

export function MatchstickBoard({ id, matches, onChange }: Props) {
  const layout = MATCH_LAYOUTS[id];
  const [picked, setPicked] = useState<number | null>(null);
  const drag = useRef<{
    index: number;
    pointerId: number;
    start: DOMPoint;
    original: Match;
    rotating: boolean;
    moved: boolean;
  } | null>(null);
  const moved = countMoved(layout, matches);

  const place = (index: number, match: Match) => {
    const next = matches.slice();
    next[index] = match;
    onChange(next, countMoved(layout, next) === layout.moves);
  };

  const begin = (event: React.PointerEvent<SVGGElement>, index: number) => {
    if (drag.current || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      index,
      pointerId: event.pointerId,
      start: pointer(event),
      original: matches[index],
      rotating: (event.target as SVGElement).hasAttribute('data-tip'),
      moved: false,
    };
  };

  const move = (event: React.PointerEvent<SVGGElement>) => {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    const point = pointer(event);
    const { start, original } = active;
    const dx = point.x - start.x;
    const dy = point.y - start.y;
    if (!active.moved && Math.hypot(dx, dy) < 0.025) return;
    active.moved = true;
    setPicked(null);

    const direction = (p: DOMPoint) => Math.atan2(p.y - original.y, p.x - original.x);
    const angle = active.rotating
      ? original.angle + (direction(point) - direction(start)) * 180 / Math.PI
      : original.angle;
    const rad = angle * Math.PI / 180;
    const limitX = layout.width / 2 - 0.5 * Math.abs(Math.cos(rad)) - 0.08;
    const limitY = layout.height / 2 - 0.5 * Math.abs(Math.sin(rad)) - 0.08;
    const x = active.rotating ? original.x : original.x + dx;
    const y = active.rotating ? original.y : original.y + dy;
    place(active.index, {
      x: Math.max(-limitX, Math.min(limitX, x)),
      y: Math.max(-limitY, Math.min(limitY, y)),
      angle,
    });
  };

  const finish = (event: React.PointerEvent<SVGGElement>) => {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    drag.current = null;
    if (event.type === 'pointercancel') {
      place(active.index, active.original);
    } else if (active.moved) {
      soundEngine.playPuzzleTap(2);
    } else if (layout.slots) {
      setPicked(picked === active.index ? null : active.index);
    }
  };

  const draw = (selected: boolean) => (
    <g pointerEvents="none">
      <rect x="-0.48" y="-0.049" width="0.96" height="0.098" rx="0.022"
        fill={selected ? '#fff6b8' : '#ebc88b'} stroke="#6e491c" strokeWidth="0.014" />
      <path d="M-.45 -.023 H.4" stroke="#fff4cf" strokeWidth="0.014" />
      <ellipse cx="0.43" rx="0.075" ry="0.068" fill="#d34825" stroke="#622119" strokeWidth="0.015" />
      <circle cx="0.45" cy="-0.022" r="0.019" fill="#ffbc80" />
    </g>
  );
  const transform = (match: Match) => `translate(${match.x} ${match.y}) rotate(${match.angle})`;

  return (
    <div style={{ width: '100%', display: 'grid', justifyItems: 'center', gap: 10 }}>
      <div style={{ fontWeight: 700, textAlign: 'center', color: 'var(--ink-body)' }}>
        {layout.slots ? '성냥을 끌거나 선택 후 빈 점선을 누르세요.' : '몸통을 끌어 이동하고 양끝을 끌어 회전하세요.'}
      </div>
      <svg
        viewBox={`${-layout.width / 2} ${-layout.height / 2} ${layout.width} ${layout.height}`}
        width="100%"
        aria-label="성냥개비 조작판"
        style={{
          maxWidth: layout.width * 100,
          touchAction: 'none',
          borderRadius: 14,
          border: '2px solid var(--brass)',
          background: 'linear-gradient(145deg, #3d2b1d, #22140d)',
          boxShadow: 'inset 0 0 24px rgba(0,0,0,0.55)',
        }}
      >
        {layout.slots?.map((slot, i) => (
          <rect key={i} transform={transform(slot)} x="-0.48" y="-0.07" width="0.96" height="0.14" rx="0.04"
            fill={picked === null ? '#ffffff12' : '#ffe08a40'} stroke="#d9b784" strokeWidth="0.018"
            strokeDasharray="0.06 0.04" style={{ cursor: picked === null ? 'default' : 'pointer' }}
            onClick={() => {
              if (picked === null || matches.some((match) => fitsMatch(match, slot))) return;
              place(picked, slot);
              setPicked(null);
              soundEngine.playPuzzleTap(4);
            }}
          />
        ))}
        {layout.fixed?.map((match, i) => <g key={i} transform={transform(match)}>{draw(false)}</g>)}
        {matches.map((match, i) => (
          <g
            key={i}
            data-match={i}
            transform={transform(match)}
            onPointerDown={(event) => begin(event, i)}
            onPointerMove={move}
            onPointerUp={finish}
            onPointerCancel={finish}
            onLostPointerCapture={finish}
            tabIndex={0}
            style={{ outline: 'none' }}
            aria-label={`성냥개비 ${i + 1}`}
            onKeyDown={(event) => {
              const dx = Number(event.key === 'ArrowRight') - Number(event.key === 'ArrowLeft');
              const dy = Number(event.key === 'ArrowDown') - Number(event.key === 'ArrowUp');
              if (!dx && !dy) return;
              event.preventDefault();
              setPicked(null);
              place(i, event.shiftKey
                ? { ...match, angle: match.angle + (dx || dy) * 5 }
                : { ...match, x: match.x + dx * 0.05, y: match.y + dy * 0.05 });
            }}
          >
            {draw(picked === i || !fitsMatch(match, layout.initial[i]))}
            <rect x="-0.31" y="-0.12" width="0.62" height="0.24" fill="transparent" style={{ cursor: 'move' }} />
            {[-0.38, 0.38].map((x) => (
              <ellipse key={x} data-tip="" cx={x} rx="0.14" ry="0.085" fill="transparent"
                style={{ cursor: 'grab' }} className="match-tip" />
            ))}
          </g>
        ))}
        <style>{`
          [data-match]:focus-visible > rect { stroke: #ffdf70; stroke-width: 0.025; }
          .match-tip:hover { fill: #ffdf7050; stroke: #ffdf70; stroke-width: 0.018; }
        `}</style>
      </svg>
      <div style={{ fontWeight: 700, color: moved > layout.moves ? 'var(--crimson)' : 'var(--ink-body)' }}>
        {picked !== null ? '빈 점선 자리를 누르세요.' : `옮긴 성냥 ${moved} / ${layout.moves}개`}
        {moved > layout.moves && ' · 초과한 성냥을 되돌리거나 초기화하세요.'}
      </div>
    </div>
  );
}
