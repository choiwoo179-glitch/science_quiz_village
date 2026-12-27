import React from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import { DialPuzzle } from '../../../types/game';

/* ---------------- No.005 황동 기어열 & No.038 연속 풍압 다이얼 ---------------- */
export const DialBoard: React.FC<{
  puzzle: DialPuzzle;
  value: unknown;
  onChange: (nextVal: unknown, ready: boolean) => void;
}> = ({ puzzle, value, onChange }) => {
  if (puzzle.mode === 'gears') {
    const state =
      value && typeof value === 'object' && 'dir' in (value as object)
        ? (value as { dir: 'cw' | 'ccw'; turns: number })
        : { dir: 'cw' as const, turns: 1 };

    const setVal = (dir: 'cw' | 'ccw', turns: number) => {
      soundEngine.playPuzzleTap(turns);
      onChange({ dir, turns }, true);
    };

    const gears = [
      { x: 54, r: 30, label: 'A', t: 24, spin: 'spinSlow' },
      { x: 106, r: 20, label: 'B', t: 12, spin: 'spinSlowRev' },
      { x: 154, r: 26, label: 'C', t: 18, spin: 'spinSlow' },
      { x: 200, r: 18, label: 'D', t: 9, spin: 'spinSlowRev' },
      { x: 247, r: 27, label: 'E', t: 16, spin: state.dir === 'cw' ? 'spinSlow' : 'spinSlowRev' },
    ];

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
        <div style={{ textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: '1rem', color: 'var(--ink-body)' }}>
          {puzzle.instruction}
        </div>
        <div
          style={{
            width: '100%',
            borderRadius: 12,
            border: '2px solid var(--brass-dark)',
            background: '#281910',
            padding: 8,
          }}
        >
          <svg viewBox="0 0 304 128" width="100%" height="122" style={{ display: 'block' }}>
            {gears.map((g) => (
              <g key={g.label} transform={`translate(${g.x}, 54)`}>
                <g
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    animation: `${g.spin} ${g.t * 0.25}s linear infinite`,
                  }}
                >
                  <circle
                    r={g.r}
                    fill={g.label === 'E' ? '#e7c678' : '#b88635'}
                    stroke="#26180d"
                    strokeWidth="3.5"
                    strokeDasharray="6 3"
                  />
                  <line x1={-g.r + 5} y1="0" x2={g.r - 5} y2="0" stroke="#4a2e16" strokeWidth="2.6" />
                  <line x1="0" y1={-g.r + 5} x2="0" y2={g.r - 5} stroke="#4a2e16" strokeWidth="2.6" />
                </g>
                <circle r={12.5} fill="#faf3e0" stroke="#26180d" strokeWidth="2" />
                <text y="4" textAnchor="middle" fill="#1f1207" fontSize="11.5" fontWeight="800">
                  {g.label}
                </text>
                <text y="52" textAnchor="middle" fill="#ffe08a" fontSize="10.5" fontWeight="700">
                  {g.t}톱니
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            className={`btn-wood ${state.dir === 'cw' ? 'active' : ''}`}
            onClick={() => setVal('cw', state.turns)}
          >
            ↻ 시계 방향
          </button>
          <button
            className={`btn-wood ${state.dir === 'ccw' ? 'active' : ''}`}
            onClick={() => setVal('ccw', state.turns)}
          >
            ↺ 반시계 방향
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <button
            className="btn-wood"
            onClick={() => setVal(state.dir, Math.max(1, state.turns - 1))}
            style={{ width: 48, height: 48, fontSize: '1.4rem' }}
          >
            −
          </button>
          <div
            style={{
              minWidth: 146,
              padding: '10px 18px',
              borderRadius: 12,
              background: '#fffaf0',
              border: '2px solid var(--brass-dark)',
              textAlign: 'center',
              fontFamily: 'var(--font-display)',
              fontSize: '1.6rem',
              fontWeight: 700,
              color: 'var(--ink-dark)',
            }}
          >
            {state.turns} 바퀴
          </div>
          <button
            className="btn-wood"
            onClick={() => setVal(state.dir, Math.min(8, state.turns + 1))}
            style={{ width: 48, height: 48, fontSize: '1.4rem' }}
          >
            +
          </button>
        </div>
      </div>
    );
  }

  if (puzzle.mode === 'pressure') {
    const min = puzzle.pressureRange?.min ?? 1000;
    const max = puzzle.pressureRange?.max ?? 1020;
    const initial = puzzle.pressureRange?.initial ?? 1018;
    const current = typeof value === 'number' ? value : initial;

    const needleAngle = ((current - min) / (max - min)) * 140 - 70;
    const okLeft = current < 1015;
    const okRight = current > 1010;
    const bothGood = okLeft && okRight;

    const setPressure = (next: number) => {
      const clamped = Math.max(min, Math.min(max, next));
      soundEngine.playPuzzleTap(clamped > 1010 && clamped < 1015 ? 4 : 1);
      onChange(clamped, true);
    };

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 11, alignItems: 'center' }}>
        <div
          style={{
            textAlign: 'center',
            fontFamily: 'var(--font-serif)',
            fontSize: '0.96rem',
            fontWeight: 700,
            color: bothGood ? '#2d6a5c' : 'var(--ink-body)',
          }}
        >
          {bothGood
            ? `✨ ${current} hPa — 매연이 역류 없이 하늘로 배출됩니다! [해답 제출!]을 누르세요!`
            : puzzle.instruction}
        </div>

        <div
          style={{
            width: '100%',
            borderRadius: 12,
            border: '2px solid var(--brass-dark)',
            background: '#24170f',
            padding: 8,
          }}
        >
          <svg viewBox="0 0 420 158" width="100%" height="150" style={{ display: 'block' }}>
            <rect x="14" y="64" width="94" height="72" rx="8" fill="#4f3321" stroke="#c29540" strokeWidth="2" />
            <text x="61" y="94" textAnchor="middle" fill="#f7dea0" fontSize="11.5" fontWeight="700">
              보일러실
            </text>
            <text x="61" y="116" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">
              1015 hPa
            </text>

            <rect x="312" y="64" width="94" height="72" rx="8" fill="#3a596e" stroke="#c29540" strokeWidth="2" />
            <text x="359" y="94" textAnchor="middle" fill="#dcecf5" fontSize="11.5" fontWeight="700">
              바깥 상공
            </text>
            <text x="359" y="116" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">
              1010 hPa
            </text>

            <rect x="108" y="88" width="44" height="24" fill="#382519" stroke="#9e7634" strokeWidth="1.5" />
            <rect x="268" y="88" width="44" height="24" fill="#382519" stroke="#9e7634" strokeWidth="1.5" />
            <text x="130" y="105" textAnchor="middle" fill={okLeft ? '#7fe0c3' : '#ff8a80'} fontSize="15" fontWeight="800">
              {okLeft ? '→' : current > 1015 ? '←' : '×'}
            </text>
            <text x="290" y="105" textAnchor="middle" fill={okRight ? '#7fe0c3' : '#ff8a80'} fontSize="15" fontWeight="800">
              {okRight ? '→' : current < 1010 ? '←' : '×'}
            </text>
            <text x="130" y="132" textAnchor="middle" fill={okLeft ? '#7fe0c3' : '#ff8a80'} fontSize="10" fontWeight="700">
              {okLeft ? '빨려 들어옴' : current === 1015 ? '정지' : '공장 역류!'}
            </text>
            <text x="290" y="132" textAnchor="middle" fill={okRight ? '#7fe0c3' : '#ff8a80'} fontSize="10" fontWeight="700">
              {okRight ? '하늘로 배출' : current === 1010 ? '정지' : '외기 역류!'}
            </text>

            <circle cx="210" cy="84" r="56" fill="#faf3e0" stroke={bothGood ? '#42b89a' : '#d7ab54'} strokeWidth="5" />
            <circle cx="210" cy="84" r="48" fill="none" stroke="#7a581f" strokeWidth="1.5" strokeDasharray="3 4" />
            <text x="172" y="100" fill="#6e543d" fontSize="8.5" fontWeight="700">1000</text>
            <text x="210" y="45" textAnchor="middle" fill="#6e543d" fontSize="9.5" fontWeight="700">정화실 압력계</text>
            <text x="248" y="100" textAnchor="end" fill="#6e543d" fontSize="8.5" fontWeight="700">1020</text>
            <g
              style={{
                transform: `rotate(${needleAngle}deg)`,
                transformOrigin: '210px 84px',
                transition: 'transform 0.25s cubic-bezier(0.22, 1.25, 0.36, 1)',
              }}
            >
              <polygon points="210,38 206,86 214,86" fill="#8f2c27" />
            </g>
            <circle cx="210" cy="84" r="7" fill="#3e2a1a" stroke="#e7c678" strokeWidth="2" />
            <text x="210" y="118" textAnchor="middle" fill="#26180d" fontSize="13.5" fontWeight="800">
              {current} hPa
            </text>
          </svg>
        </div>

        <div
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: 12,
            background: 'rgba(62,42,26,0.1)',
            border: '1.5px solid var(--brass-dark)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              className="btn-wood"
              style={{ padding: '7px 13px', fontSize: '1.08rem' }}
              disabled={current <= min}
              onClick={() => setPressure(current - 1)}
            >
              −1
            </button>
            <input
              type="range"
              aria-label="정화실 기압 조절"
              min={min}
              max={max}
              step={1}
              value={current}
              onChange={(e) => setPressure(Number(e.target.value))}
              style={{ flex: 1, accentColor: '#8f2c27', cursor: 'pointer', height: 8 }}
            />
            <button
              className="btn-wood"
              style={{ padding: '7px 13px', fontSize: '1.08rem' }}
              disabled={current >= max}
              onClick={() => setPressure(current + 1)}
            >
              +1
            </button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
            <span>{min} hPa (저기압)</span>
            <strong style={{ color: bothGood ? '#2d6a5c' : 'var(--ink-dark)', fontSize: '0.94rem' }}>
              현재 설정: {current} hPa
            </strong>
            <span>{max} hPa (고기압)</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
