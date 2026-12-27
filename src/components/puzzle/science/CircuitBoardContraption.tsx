import React from 'react';

/* ---------------- No.037 병렬 전기 회로도 (도면 위 직접 클릭!) ---------------- */
export const CircuitBoardContraption: React.FC<{
  onSet: Set<string>;
  onToggle: (id: string) => void;
}> = ({ onSet, onToggle }) => {
  const s1 = onSet.has('S1');
  const s2 = onSet.has('S2');
  const s3 = onSet.has('S3');
  const s4 = onSet.has('S4');

  const shorted = s4 && s3;
  const fanARunning = s4 && s1 && !s3;
  const fanBRunning = s4 && s2 && !s3;

  const renderKnifeSwitch = (
    id: string,
    x: number,
    y: number,
    isOn: boolean,
    label: string,
    danger = false
  ) => (
    <g
      onClick={() => onToggle(id)}
      style={{ cursor: 'pointer' }}
      role="button"
      aria-label={`${label} ${isOn ? 'ON' : 'OFF'}`}
    >
      <rect
        x={x - 36}
        y={y - 18}
        width="72"
        height="36"
        rx="8"
        fill={isOn ? (danger ? '#7b221e' : '#244e43') : '#3a261a'}
        stroke={isOn ? '#ffe08a' : '#9c7842'}
        strokeWidth="2.2"
      />
      <circle cx={x - 18} cy={y + 4} r="4" fill="#e7c678" />
      <circle cx={x + 18} cy={y + 4} r="4" fill="#e7c678" />
      <line
        x1={x - 18}
        y1={y + 4}
        x2={x + 18}
        y2={isOn ? y + 4 : y - 9}
        stroke={isOn ? '#ffe08a' : '#c9a66b'}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <text
        x={x}
        y={y - 23}
        textAnchor="middle"
        fill={danger ? '#ff8a80' : '#f7dea0'}
        fontSize="11.5"
        fontWeight="700"
      >
        {label} ({isOn ? 'ON' : 'OFF'})
      </text>
    </g>
  );

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div
        style={{
          textAlign: 'center',
          fontSize: '0.96rem',
          fontWeight: 700,
          color: shorted ? '#8f2c27' : fanARunning && fanBRunning ? '#2d6a5c' : 'var(--ink-body)',
        }}
      >
        {shorted
          ? '⚠️ 경고: S3 직결 우회선이 닫혀 합선(단락)이 발생했습니다!'
          : fanARunning && fanBRunning
          ? '✨ 팬 A·B 모두 독립 병렬 가동 중! [해답 제출!]을 누르세요!'
          : '회로도 위의 칼날 스위치(S1~S4)를 직접 클릭해 연결하세요!'}
      </div>
      <div style={{ borderRadius: 12, border: '2px solid var(--brass)', background: '#21150e', padding: 8 }}>
        <svg viewBox="0 0 440 258" width="100%" style={{ display: 'block', maxHeight: 248 }}>
          <path
            d="M54 224 L54 50 L392 50 L392 224 L54 224"
            fill="none"
            stroke={shorted ? '#ff5252' : s4 ? '#e0aa42' : '#634f3e'}
            strokeWidth="4.2"
          />
          <line
            x1="54"
            y1="114"
            x2="392"
            y2="114"
            stroke={fanBRunning ? '#7fe0c3' : '#634f3e'}
            strokeWidth="4"
          />
          <line
            x1="54"
            y1="170"
            x2="392"
            y2="170"
            stroke={shorted ? '#ff5252' : '#573d36'}
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />

          <rect x="24" y="138" width="60" height="48" rx="8" fill="#4a3120" stroke="#e7c678" strokeWidth="2.4" />
          <text x="54" y="159" textAnchor="middle" fill="#ffe08a" fontSize="11.5" fontWeight="700">
            전원
          </text>
          <text x="54" y="177" textAnchor="middle" fill="#faf3e0" fontSize="12.5" fontWeight="700">
            + / −
          </text>

          <g transform="translate(310, 50)">
            <circle r="21" fill="#2b1b12" stroke={fanARunning ? '#7fe0c3' : '#9c7d4e'} strokeWidth="3" />
            <g
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'center',
                animation: fanARunning ? 'spinSlow 0.75s linear infinite' : 'none',
              }}
            >
              <line x1="0" y1="-14" x2="0" y2="14" stroke="#ffe08a" strokeWidth="4" strokeLinecap="round" />
              <line x1="-14" y1="0" x2="14" y2="0" stroke="#ffe08a" strokeWidth="4" strokeLinecap="round" />
            </g>
            <circle r="4.5" fill="#faf3e0" />
            <text y="-26" textAnchor="middle" fill="#faf3e0" fontSize="11.5" fontWeight="700">
              팬 A {fanARunning ? '●' : ''}
            </text>
          </g>

          <g transform="translate(310, 114)">
            <circle r="21" fill="#2b1b12" stroke={fanBRunning ? '#7fe0c3' : '#9c7d4e'} strokeWidth="3" />
            <g
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'center',
                animation: fanBRunning ? 'spinSlow 0.75s linear infinite' : 'none',
              }}
            >
              <line x1="0" y1="-14" x2="0" y2="14" stroke="#ffe08a" strokeWidth="4" strokeLinecap="round" />
              <line x1="-14" y1="0" x2="14" y2="0" stroke="#ffe08a" strokeWidth="4" strokeLinecap="round" />
            </g>
            <circle r="4.5" fill="#faf3e0" />
            <text y="-26" textAnchor="middle" fill="#faf3e0" fontSize="11.5" fontWeight="700">
              팬 B {fanBRunning ? '●' : ''}
            </text>
          </g>

          {renderKnifeSwitch('S1', 175, 50, s1, 'S1 팬A')}
          {renderKnifeSwitch('S2', 175, 114, s2, 'S2 팬B')}
          {renderKnifeSwitch('S3', 222, 170, s3, 'S3 우회선', true)}
          {renderKnifeSwitch('S4', 222, 224, s4, 'S4 메인전원')}
        </svg>
      </div>
    </div>
  );
};
