import React from 'react';
import { soundEngine } from '../../../audio/soundEngine';

/* ---------------- No.019 자외선 광분해 실험 챔버 ---------------- */
export const UvLabContraption: React.FC<{
  onSet: Set<string>;
  onToggle: (id: string) => void;
}> = ({ onSet, onToggle }) => {
  const heat = onSet.has('heat');
  const wind = onSet.has('wind');
  const uv = onSet.has('uv');
  const ice = onSet.has('ice');

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        style={{
          width: '100%',
          borderRadius: 12,
          border: '2px solid var(--brass-dark)',
          background: uv
            ? 'linear-gradient(180deg, #2d2045 0%, #3d2c4a 100%)'
            : 'linear-gradient(180deg, #2b231d 0%, #3e3127 100%)',
          padding: 8,
          transition: 'background 0.35s ease',
        }}
      >
        <svg viewBox="0 0 420 178" width="100%" height="168" style={{ display: 'block' }}>
          {/* 상단 자외선 집광 램프 */}
          <rect x="168" y="6" width="84" height="20" rx="6" fill="#4a3120" stroke="#e7c678" strokeWidth="2" />
          <ellipse cx="210" cy="26" rx="28" ry="6" fill={uv ? '#c89bff' : '#554d46'} />
          {uv && <polygon points="184,28 236,28 274,140 146,140" fill="rgba(186, 130, 255, 0.34)" />}

          {/* 왼쪽 송풍기 팬 */}
          <circle cx="56" cy="88" r="24" fill="#3a281c" stroke="#c29540" strokeWidth="2.5" />
          <g
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              animation: wind ? 'spinSlow 0.65s linear infinite' : 'none',
            }}
          >
            <line x1="56" y1="68" x2="56" y2="108" stroke="#e7c678" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="36" y1="88" x2="76" y2="88" stroke="#e7c678" strokeWidth="4.5" strokeLinecap="round" />
          </g>
          <circle cx="56" cy="88" r="5" fill="#faf3e0" stroke="#2b1a0c" strokeWidth="1.5" />
          {wind && (
            <g stroke="#a5d8e8" strokeWidth="2.4" fill="none" strokeDasharray="5 4">
              <path d="M88 76 Q116 70 142 78" />
              <path d="M88 90 Q116 84 142 92" />
              <path d="M88 104 Q116 98 142 106" />
            </g>
          )}

          {/* 오른쪽 얼음 냉각기 */}
          <rect
            x="336"
            y="60"
            width="54"
            height="58"
            rx="8"
            fill={ice ? '#5a9ec2' : '#4a3d35'}
            stroke="#c29540"
            strokeWidth="2"
          />
          <text x="363" y="96" textAnchor="middle" fill="#faf3e0" fontSize="22">
            {ice ? '❄️' : '🧊'}
          </text>
          {ice && (
            <text x="363" y="132" textAnchor="middle" fill="#b4e4fa" fontSize="10" fontWeight="700">
              0°C 냉각
            </text>
          )}

          {/* 중앙 유리 비커 & 호박 수지 시료 */}
          <rect
            x="160"
            y="62"
            width="100"
            height="78"
            rx="8"
            fill="rgba(225, 240, 248, 0.22)"
            stroke="#e5eef2"
            strokeWidth="2.6"
          />
          <rect
            x="178"
            y={uv ? 114 : 92}
            width="64"
            height={uv ? 22 : 44}
            rx={uv ? 12 : 6}
            fill={uv ? '#ffcf66' : '#d68a24'}
            stroke="#fff0ba"
            strokeWidth="2"
            style={{ transition: 'all 0.4s ease' }}
          />
          <text x="210" y={uv ? 129 : 118} textAnchor="middle" fill="#2b1707" fontSize="11" fontWeight="700">
            {uv ? '✨ 광분해 중!' : '호박 수지'}
          </text>

          {/* 하단 가열 열판 */}
          <rect x="148" y="142" width="124" height="18" rx="5" fill="#3a281c" stroke="#c29540" strokeWidth="2" />
          <rect x="164" y="146" width="92" height="8" rx="4" fill={heat ? '#ff5938' : '#5e4b40'} />
          {heat && (
            <text x="210" y="173" textAnchor="middle" fill="#ff9e80" fontSize="10.5" fontWeight="700">
              🔥 80°C 가열 중
            </text>
          )}
        </svg>
      </div>

      {/* 실험 제어 레버 버튼 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
        {[
          { id: 'heat', label: '🔥 열판 (가열)', desc: '80°C로 데우기' },
          { id: 'wind', label: '💨 송풍기 (바람)', desc: '강한 바람 불기' },
          { id: 'uv', label: '☀️ 자외선 집광 램프', desc: '강한 태양광(자외선)' },
          { id: 'ice', label: '❄️ 얼음 냉각기', desc: '0°C로 식히기' },
        ].map((sw) => {
          const isOn = onSet.has(sw.id);
          return (
            <button
              key={sw.id}
              onClick={() => onToggle(sw.id)}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                cursor: 'pointer',
                textAlign: 'left',
                border: isOn ? '2.5px solid #2d6a5c' : '1.5px solid var(--brass-dark)',
                background: isOn ? '#dff5ec' : 'rgba(255,250,236,0.85)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '1rem', color: 'var(--ink-dark)' }}>{sw.label}</strong>
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: 999,
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    background: isOn ? '#2d6a5c' : '#6e543d',
                    color: '#faf3e0',
                  }}
                >
                  {isOn ? 'ON' : 'OFF'}
                </span>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: 2 }}>{sw.desc}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- No.023 유리온실 광합성 챔버 ---------------- */
export const PhotosynthesisContraption: React.FC<{
  onSet: Set<string>;
  onToggle: (id: string) => void;
}> = ({ onSet, onToggle }) => {
  const light = onSet.has('light');
  const curtain = onSet.has('curtain');
  const water = onSet.has('water');
  const co2 = onSet.has('co2');
  const o2 = onSet.has('o2');
  const n2 = onSet.has('n2');
  const sunlit = light && !curtain;
  const thriving = sunlit && water && co2 && !o2 && !n2;

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        style={{
          borderRadius: 12,
          border: '2px solid var(--brass-dark)',
          background: sunlit
            ? 'linear-gradient(180deg, #c6e6f2 0%, #e7f0d3 100%)'
            : 'linear-gradient(180deg, #3c4246 0%, #575248 100%)',
          padding: 6,
          transition: 'background 0.4s ease',
        }}
      >
        <svg viewBox="0 0 420 152" width="100%" height="144" style={{ display: 'block' }}>
          <path
            d="M90 138 L90 74 A120 62 0 0 1 330 74 L330 138 Z"
            fill="rgba(255,255,255,0.22)"
            stroke="#5c4632"
            strokeWidth="3"
          />
          {sunlit && (
            <g fill="rgba(255, 224, 112, 0.38)">
              <polygon points="155,14 200,14 235,126 165,126" />
              <polygon points="225,14 265,14 285,126 235,126" />
            </g>
          )}
          {curtain && <rect x="92" y="14" width="236" height="62" rx="8" fill="rgba(24, 18, 16, 0.88)" />}

          <polygon points="184,136 192,108 228,108 236,136" fill="#9e5332" stroke="#26180d" strokeWidth="2" />
          <line x1="210" y1="108" x2="210" y2="62" stroke="#5c3d28" strokeWidth="5" strokeLinecap="round" />
          <ellipse
            cx="192"
            cy="76"
            rx="18"
            ry="11"
            transform="rotate(-24 192 76)"
            fill={sunlit && water && co2 ? '#d9a426' : '#7a8a56'}
            stroke="#26180d"
            strokeWidth="1.8"
          />
          <ellipse
            cx="228"
            cy="72"
            rx="18"
            ry="11"
            transform="rotate(24 228 72)"
            fill={sunlit && water && co2 ? '#e6b83c' : '#7a8a56'}
            stroke="#26180d"
            strokeWidth="1.8"
          />
          <ellipse
            cx="210"
            cy="54"
            rx="15"
            ry="11"
            fill={sunlit && water && co2 ? '#f2cc52' : '#859660'}
            stroke="#26180d"
            strokeWidth="1.8"
          />
          {thriving && (
            <text x="210" y="34" textAnchor="middle" fill="#8f5d14" fontSize="12" fontWeight="800">
              ✨ 황금빛 광합성 활성!
            </text>
          )}

          {water && (
            <g fill="#4ca6d8">
              <circle cx="152" cy="96" r="4" />
              <circle cx="166" cy="108" r="4.5" />
              <circle cx="180" cy="116" r="4" />
            </g>
          )}

          <g fontSize="11" fontWeight="700">
            {co2 && <text x="268" y="70" fill="#1f4e43">CO₂ 유입 ◀</text>}
            {o2 && <text x="268" y="90" fill="#8f2c27">O₂ 주입 ◀</text>}
            {n2 && <text x="268" y="110" fill="#4c5c75">N₂ 주입 ◀</text>}
          </g>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7 }}>
        {[
          { id: 'light', label: '☀️ 햇빛 창' },
          { id: 'water', label: '💧 물 공급' },
          { id: 'co2', label: '🌫️ CO₂ 유입' },
          { id: 'o2', label: '🫧 O₂ 주입' },
          { id: 'n2', label: '🧪 N₂ 가스' },
          { id: 'curtain', label: '🌑 암막 커튼' },
        ].map((sw) => {
          const isOn = onSet.has(sw.id);
          return (
            <button
              key={sw.id}
              onClick={() => onToggle(sw.id)}
              style={{
                padding: '9px 8px',
                borderRadius: 9,
                cursor: 'pointer',
                border: isOn ? '2.5px solid #2d6a5c' : '1.5px solid var(--brass-dark)',
                background: isOn ? '#dff5ec' : 'rgba(255,250,236,0.85)',
                fontWeight: 700,
                fontSize: '0.92rem',
                color: 'var(--ink-dark)',
              }}
            >
              {sw.label}
              <div style={{ fontSize: '0.76rem', color: isOn ? '#2d6a5c' : 'var(--ink-muted)', marginTop: 2 }}>
                {isOn ? '● ON' : '○ OFF'}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- No.013 꿀병 뚜껑 열팽창 직접 실험대 ---------------- */
export const JarLabContraption: React.FC<{
  value: { tool: 'hot' | 'ice'; part: 'lid' | 'body'; tested: boolean } | null;
  onChange: (nextVal: { tool: 'hot' | 'ice'; part: 'lid' | 'body'; tested: boolean }, ready: boolean) => void;
}> = ({ value, onChange }) => {
  const tool = value?.tool ?? 'hot';
  const part = value?.part ?? 'lid';
  const tested = value?.tested ?? false;
  const popped = tested && tool === 'hot' && part === 'lid';

  const select = (nextTool: 'hot' | 'ice', nextPart: 'lid' | 'body') => {
    soundEngine.playPuzzleTap(1);
    onChange({ tool: nextTool, part: nextPart, tested: false }, false);
  };

  const runTest = () => {
    const ok = tool === 'hot' && part === 'lid';
    if (ok) soundEngine.playDiscover();
    else soundEngine.playPuzzleTap(0);
    onChange({ tool, part, tested: true }, true);
  };

  const statusText = !tested
    ? '온도 도구(뜨거운 물 / 얼음물)와 적용 부위(황동 뚜껑 / 유리병 몸통)를 고른 뒤 [실험해 보기]를 누르세요!'
    : popped
    ? '✨ 퐁! 금속 뚜껑이 유리보다 크게 열팽창해 틈이 생기며 열렸습니다! [해답 제출!]을 누르세요!'
    : tool === 'hot' && part === 'body'
    ? '⚠️ 유리병 입구만 팽창해 황동 뚜껑에 오히려 더 꽉 끼어 버렸습니다!'
    : tool === 'ice' && part === 'lid'
    ? '⚠️ 황동 뚜껑이 유리보다 더 크게 수축해 더욱 단단히 조여졌습니다!'
    : '⚠️ 차가운 얼음물에 병만 담가서는 뚜껑과의 틈이 충분치 않습니다!';

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        style={{
          textAlign: 'center',
          fontFamily: 'var(--font-serif)',
          fontSize: '0.94rem',
          fontWeight: 700,
          color: popped ? '#2d6a5c' : tested ? '#8f2c27' : 'var(--ink-body)',
        }}
      >
        {statusText}
      </div>

      <div
        style={{
          borderRadius: 12,
          border: '2px solid var(--brass-dark)',
          background: 'radial-gradient(circle at 50% 25%, #fff9eb 0%, #e5cfa2 100%)',
          padding: 8,
        }}
      >
        <svg viewBox="0 0 380 166" width="100%" height="156" style={{ display: 'block' }}>
          <rect x="20" y="144" width="340" height="14" rx="4" fill="#6b4426" stroke="#2b190c" strokeWidth="2" />

          {tested && part === 'lid' && (
            <ellipse
              cx="190"
              cy="46"
              rx="66"
              ry="24"
              fill={tool === 'hot' ? 'rgba(255, 112, 56, 0.28)' : 'rgba(92, 184, 232, 0.3)'}
            />
          )}
          {tested && part === 'body' && (
            <ellipse
              cx="190"
              cy="104"
              rx="68"
              ry="44"
              fill={tool === 'hot' ? 'rgba(255, 112, 56, 0.28)' : 'rgba(92, 184, 232, 0.3)'}
            />
          )}

          <g onClick={() => select(tool, 'body')} style={{ cursor: 'pointer' }}>
            <path
              d="M152 56 L152 68 Q134 78 134 98 L134 132 Q134 144 148 144 L232 144 Q246 144 246 132 L246 98 Q246 78 228 68 L228 56 Z"
              fill="rgba(255, 250, 235, 0.72)"
              stroke={part === 'body' ? '#2d6a5c' : '#4a311e'}
              strokeWidth={part === 'body' ? '3.5' : '2.4'}
            />
            <path
              d="M140 88 L240 88 L240 132 Q240 139 232 139 L148 139 Q140 139 140 132 Z"
              fill="#e3a024"
              opacity="0.88"
            />
            <ellipse cx="190" cy="88" rx="50" ry="6" fill="#ffd269" />
            <text x="190" y="120" textAnchor="middle" fill="#4a2806" fontSize="12" fontWeight="800">
              유리병 몸통 {part === 'body' ? '★' : ''}
            </text>
          </g>

          <g
            onClick={() => select(tool, 'lid')}
            style={{
              cursor: 'pointer',
              transform: popped ? 'translateY(-14px) scaleX(1.09)' : tested && tool === 'ice' && part === 'lid' ? 'scaleX(0.95)' : 'none',
              transformOrigin: '190px 44px',
              transition: 'transform 0.45s cubic-bezier(0.22, 1.3, 0.36, 1)',
            }}
          >
            <rect
              x="144"
              y="32"
              width="92"
              height="26"
              rx="6"
              style={{ fill: '#d6a23e' }}
              stroke={part === 'lid' ? '#2d6a5c' : '#3b240c'}
              strokeWidth={part === 'lid' ? '3.5' : '2.4'}
            />
            <line x1="154" y1="36" x2="154" y2="54" stroke="#855a16" strokeWidth="2" />
            <line x1="172" y1="36" x2="172" y2="54" stroke="#855a16" strokeWidth="2" />
            <line x1="208" y1="36" x2="208" y2="54" stroke="#855a16" strokeWidth="2" />
            <line x1="226" y1="36" x2="226" y2="54" stroke="#855a16" strokeWidth="2" />
            <text x="190" y="25" textAnchor="middle" fill={part === 'lid' ? '#1c5446' : '#3e2a1a'} fontSize="11.5" fontWeight="800">
              황동 뚜껑 {part === 'lid' ? '★' : ''}
            </text>
          </g>

          <text x="58" y="88" textAnchor="middle" fill="#8f2c27" fontSize="12" fontWeight="800">
            선택 도구:
          </text>
          <text x="58" y="108" textAnchor="middle" fill="#26180d" fontSize="13.5" fontWeight="800">
            {tool === 'hot' ? '🔥 뜨거운 물' : '🧊 얼음물'}
          </text>
          <text x="322" y="88" textAnchor="middle" fill="#2d6a5c" fontSize="12" fontWeight="800">
            적용 부위:
          </text>
          <text x="322" y="108" textAnchor="middle" fill="#26180d" fontSize="13.5" fontWeight="800">
            {part === 'lid' ? '황동 뚜껑' : '유리병 몸통'}
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <button className={`btn-wood ${tool === 'hot' ? 'active' : ''}`} onClick={() => select('hot', part)}>
          🔥 뜨거운 물
        </button>
        <button className={`btn-wood ${tool === 'ice' ? 'active' : ''}`} onClick={() => select('ice', part)}>
          🧊 차가운 얼음물
        </button>
        <button className={`btn-wood ${part === 'lid' ? 'active' : ''}`} onClick={() => select(tool, 'lid')}>
          🎯 황동 뚜껑에 적용
        </button>
        <button className={`btn-wood ${part === 'body' ? 'active' : ''}`} onClick={() => select(tool, 'body')}>
          🎯 유리병 몸통에 적용
        </button>
      </div>

      <button className="btn-brass" style={{ width: '100%' }} onClick={runTest}>
        🧪 선택한 조건으로 열팽창 실험하기!
      </button>
    </div>
  );
};
