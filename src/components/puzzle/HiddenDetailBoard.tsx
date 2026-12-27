import React, { useState } from 'react';
import { CheckCircle2, Search, Sparkles } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { SwitchPuzzle } from '../../types/game';

/* =========================================================================
   1. No.004 광장 그림 속 숨은 모순 찾기 (빛과 그림자 정밀 관찰 퍼즐)
   - 왼쪽 하늘에 태양이 떠 있는데, 5개 물체 중 '가로등'만 그림자가 왼쪽(태양 쪽!)으로 향함!
   ========================================================================= */
const PLAZA_ITEMS = [
  { id: 'tower', label: 'A. 시계탑', cx: 128, cy: 112 },
  { id: 'fountain', label: 'B. 분수대', cx: 214, cy: 194 },
  { id: 'lamp', label: 'C. 광장 가로등', cx: 304, cy: 148 },
  { id: 'bench', label: 'D. 나무 벤치', cx: 138, cy: 232 },
  { id: 'tree', label: 'E. 자작나무', cx: 376, cy: 162 },
];

export const HiddenContradictionBoard: React.FC<{
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ selectedId, onSelect }) => {
  const chosen = PLAZA_ITEMS.find((i) => i.id === selectedId);

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
      <div style={{ textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: '0.96rem', fontWeight: 700, color: 'var(--ink-body)' }}>
        그림을 꼼꼼히 관찰하고, <strong style={{ color: '#8f2c27' }}>자연의 원리에 어긋나는 모순된 곳</strong>을 직접 클릭하세요!
      </div>

      <div
        style={{
          width: '100%',
          borderRadius: 12,
          border: '2px solid var(--brass-dark)',
          overflow: 'hidden',
          background: '#efe0be',
          boxShadow: 'inset 0 0 18px rgba(62,42,26,0.2)',
        }}
      >
        <svg viewBox="0 0 440 264" width="100%" style={{ display: 'block', maxHeight: 270 }}>
          <defs>
            <linearGradient id="plazaSky" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbe39b" />
              <stop offset="48%" stopColor="#c7dfea" />
              <stop offset="100%" stopColor="#8fb4c7" />
            </linearGradient>
            <linearGradient id="plazaGround" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d9c69e" />
              <stop offset="100%" stopColor="#b59d70" />
            </linearGradient>
          </defs>

          {/* 하늘 & 지평선 & 돌바닥 광장 */}
          <rect x="0" y="0" width="440" height="156" fill="url(#plazaSky)" />
          <rect x="0" y="156" width="440" height="108" fill="url(#plazaGround)" />
          <line x1="0" y1="156" x2="440" y2="156" stroke="#806944" strokeWidth="2" />

          {/* 왼쪽 위 밝은 태양 (광원 위치!) */}
          <circle cx="48" cy="44" r="24" fill="#ffd452" stroke="#d48d1e" strokeWidth="2.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="48"
              y1="10"
              x2="48"
              y2="16"
              stroke="#e69e22"
              strokeWidth="3"
              strokeLinecap="round"
              transform={`rotate(${deg} 48 44)`}
            />
          ))}
          {/* 부드러운 햇살 방향 */}
          <polygon points="62,62 128,170 96,170" fill="rgba(255, 232, 138, 0.18)" />
          <polygon points="72,50 220,164 176,164" fill="rgba(255, 232, 138, 0.14)" />

          {/* A. 시계탑 (그림자 오른쪽 → 정상) */}
          <g
            onClick={() => {
              soundEngine.playPuzzleTap(1);
              onSelect('tower');
            }}
            style={{ cursor: 'pointer' }}
          >
            {/* 그림자: 오른쪽으로 길게 */}
            <polygon points="154,174 226,184 216,192 104,174" fill="rgba(45, 34, 22, 0.34)" />
            {/* 시계탑 몸체 */}
            <rect x="104" y="64" width="50" height="110" fill="#c7ae82" stroke="#3e2a1a" strokeWidth="2.2" />
            <polygon points="98,66 129,26 160,66" fill="#634028" stroke="#26180d" strokeWidth="2.2" />
            <circle cx="129" cy="96" r="15" fill="#faf3e0" stroke="#3e2a1a" strokeWidth="2" />
            <line x1="129" y1="96" x2="129" y2="85" stroke="#26180d" strokeWidth="2" />
            <line x1="129" y1="96" x2="138" y2="96" stroke="#8f2c27" strokeWidth="2" />
            <rect x="119" y="138" width="20" height="36" rx="10" fill="#4a301d" />
            <text x="129" y="128" textAnchor="middle" fill="#26180d" fontSize="11" fontWeight="800">A</text>
          </g>

          {/* B. 광장 분수대 (그림자 오른쪽 → 정상) */}
          <g
            onClick={() => {
              soundEngine.playPuzzleTap(2);
              onSelect('fountain');
            }}
            style={{ cursor: 'pointer' }}
          >
            <ellipse cx="242" cy="212" rx="34" ry="8" fill="rgba(45, 34, 22, 0.34)" />
            <ellipse cx="212" cy="206" rx="32" ry="11" fill="#bfb59f" stroke="#3e2a1a" strokeWidth="2" />
            <rect x="205" y="176" width="14" height="30" fill="#d4cab4" stroke="#3e2a1a" strokeWidth="1.8" />
            <ellipse cx="212" cy="176" rx="16" ry="5" fill="#ded6c3" stroke="#3e2a1a" strokeWidth="1.8" />
            <text x="212" y="198" textAnchor="middle" fill="#26180d" fontSize="11" fontWeight="800">B</text>
          </g>

          {/* C. 광장 가로등 (★ 모순: 태양이 왼쪽인데 그림자가 왼쪽으로 뻗어 있음!!) */}
          <g
            onClick={() => {
              soundEngine.playPuzzleTap(3);
              onSelect('lamp');
            }}
            style={{ cursor: 'pointer' }}
          >
            <rect x="250" y="92" width="76" height="122" fill="transparent" />
            {/* 모순된 왼쪽 방향 그림자! */}
            <polygon points="304,196 250,206 254,212 308,200" fill="rgba(45, 34, 22, 0.42)" />
            <ellipse cx="251" cy="209" rx="9" ry="4" fill="rgba(45, 34, 22, 0.42)" />
            {/* 가로등 기둥 & 등불 */}
            <rect x="301" y="114" width="6" height="84" fill="#2e2a28" stroke="#141110" strokeWidth="1.4" />
            <path d="M294 198 L314 198 L309 190 L299 190 Z" fill="#3a3532" />
            <polygon points="295,114 313,114 316,96 292,96" fill="#ffe999" stroke="#26180d" strokeWidth="1.8" />
            <polygon points="291,96 304,86 317,96" fill="#2e2a28" />
            <text x="304" y="160" textAnchor="middle" fill="#26180d" fontSize="11" fontWeight="800" stroke="#faf3e0" strokeWidth="2.5" paintOrder="stroke">C</text>
          </g>

          {/* D. 나무 벤치 (그림자 오른쪽 → 정상) */}
          <g
            onClick={() => {
              soundEngine.playPuzzleTap(4);
              onSelect('bench');
            }}
            style={{ cursor: 'pointer' }}
          >
            <polygon points="104,244 176,244 202,253 128,253" fill="rgba(45, 34, 22, 0.34)" />
            <rect x="104" y="218" width="70" height="12" rx="2" fill="#8f582c" stroke="#26180d" strokeWidth="1.8" />
            <rect x="100" y="232" width="78" height="7" rx="2" fill="#a86d3b" stroke="#26180d" strokeWidth="1.8" />
            <line x1="112" y1="239" x2="112" y2="246" stroke="#26180d" strokeWidth="3.5" />
            <line x1="166" y1="239" x2="166" y2="246" stroke="#26180d" strokeWidth="3.5" />
            <text x="139" y="227" textAnchor="middle" fill="#faf3e0" fontSize="10.5" fontWeight="800">D</text>
          </g>

          {/* E. 광장 자작나무 (그림자 오른쪽 → 정상) */}
          <g
            onClick={() => {
              soundEngine.playPuzzleTap(5);
              onSelect('tree');
            }}
            style={{ cursor: 'pointer' }}
          >
            <ellipse cx="406" cy="212" rx="30" ry="9" fill="rgba(45, 34, 22, 0.34)" />
            <rect x="371" y="156" width="11" height="54" fill="#ede4d3" stroke="#3e2a1a" strokeWidth="1.8" />
            <line x1="373" y1="170" x2="379" y2="170" stroke="#3e2a1a" strokeWidth="1.5" />
            <line x1="375" y1="186" x2="381" y2="186" stroke="#3e2a1a" strokeWidth="1.5" />
            <circle cx="376" cy="138" r="24" fill="#7c9661" stroke="#2e4022" strokeWidth="2" />
            <circle cx="362" cy="148" r="16" fill="#6d8754" stroke="#2e4022" strokeWidth="1.8" />
            <circle cx="391" cy="148" r="16" fill="#89a36c" stroke="#2e4022" strokeWidth="1.8" />
            <text x="376" y="143" textAnchor="middle" fill="#faf3e0" fontSize="11.5" fontWeight="800">E</text>
          </g>

          {/* 선택된 오브젝트 돋보기 타겟 링 */}
          {chosen && (
            <g pointerEvents="none">
              <circle
                cx={chosen.cx}
                cy={chosen.cy}
                r="26"
                fill="rgba(184, 42, 35, 0.14)"
                stroke="#b82a23"
                strokeWidth="3.2"
                strokeDasharray="6 3"
              />
            </g>
          )}
        </svg>
      </div>

      {/* 하단 빠른 선택/확인 표시 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
        {PLAZA_ITEMS.map((item) => {
          const active = selectedId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                soundEngine.playPuzzleTap(2);
                onSelect(item.id);
              }}
              style={{
                padding: '5px 10px',
                borderRadius: 8,
                cursor: 'pointer',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: '0.88rem',
                border: active ? '2.5px solid #8f2c27' : '1.5px solid var(--brass-dark)',
                background: active ? '#8f2c27' : '#fffaf0',
                color: active ? '#faf3e0' : 'var(--ink-dark)',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================================
   2. No.027 일기장 삽화 속 숨은 태양 문양 7개 찾기 (고난도 숨은그림찾기)
   ========================================================================= */
export const HIDDEN_SUNS = [
  { id: 'dome', label: '온실 지붕 꼭대기', cx: 118, cy: 52, r: 14 },
  { id: 'tree', label: '자작나무 잎 속', cx: 60, cy: 148, r: 14 },
  { id: 'pot', label: '토분 화분 옆면', cx: 151, cy: 195, r: 13 },
  { id: 'cup', label: '찻잔 무늬', cx: 300, cy: 116, r: 14 },
  { id: 'ink', label: '잉크병 유리 각인', cx: 255, cy: 193, r: 13 },
  { id: 'lens', label: '돋보기 렌즈 안', cx: 364, cy: 186, r: 16 },
  { id: 'seal', label: '밀랍 봉인 각인', cx: 220, cy: 230, r: 14 },
];

const SubtleSunGlyph: React.FC<{ cx: number; cy: number; scale?: number; stroke: string; fill: string }> = ({
  cx,
  cy,
  scale = 1,
  stroke,
  fill,
}) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
    <circle r="5.5" fill={fill} stroke={stroke} strokeWidth="1.2" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <line
        key={deg}
        x1="0"
        y1="-7.5"
        x2="0"
        y2="-10.5"
        stroke={stroke}
        strokeWidth="1.3"
        strokeLinecap="round"
        transform={`rotate(${deg})`}
      />
    ))}
  </g>
);

export const HiddenSunsBoard: React.FC<{
  foundIds: string[];
  onToggleFound: (id: string) => void;
}> = ({ foundIds, onToggleFound }) => {
  const [missTip, setMissTip] = useState<string>('');
  const allFound = foundIds.length === HIDDEN_SUNS.length;

  const handleFind = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (foundIds.includes(id)) return;
    soundEngine.playCoinFound();
    setMissTip('');
    onToggleFound(id);
  };

  const handleMiss = () => {
    soundEngine.playPuzzleTap(0);
    setMissTip('여기에는 태양 문양이 보이지 않습니다. 지붕·나무·찻잔·도구·봉인 주변을 꼼꼼히 살펴보세요!');
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '0.94rem',
            fontWeight: 700,
            color: allFound ? '#2d6a5c' : 'var(--ink-body)',
          }}
        >
          {allFound
            ? '✨ 숨은 태양 문양 7개를 모두 찾았습니다! [해답 제출!]을 누르세요!'
            : '일기장 그림 곳곳에 위장된 ☀ 태양 문양 7곳을 찾아 직접 클릭하세요!'}
        </span>
        <span
          style={{
            padding: '3px 10px',
            borderRadius: 999,
            background: allFound ? '#2d6a5c' : '#3e291a',
            color: '#ffe08a',
            fontSize: '0.84rem',
            fontWeight: 800,
          }}
        >
          <Search size={13} style={{ verticalAlign: -2, marginRight: 4 }} />
          발견: {foundIds.length} / {HIDDEN_SUNS.length}
        </span>
      </div>

      {/* 펼쳐진 일기장 정밀 삽화 SVG */}
      <div
        style={{
          width: '100%',
          borderRadius: 12,
          border: '2px solid var(--brass-dark)',
          overflow: 'hidden',
          background: '#3d2617',
          padding: 6,
        }}
      >
        <svg viewBox="0 0 440 264" width="100%" style={{ display: 'block', maxHeight: 264, cursor: 'crosshair' }} onClick={handleMiss}>
          {/* 가죽 표지 & 펼쳐진 양피지 2페이지 */}
          <rect x="8" y="8" width="424" height="248" rx="10" fill="#59351e" stroke="#26140a" strokeWidth="2.5" />
          <path d="M22 18 L216 22 L216 244 L22 240 Z" fill="#f7ebd0" stroke="#9e7b47" strokeWidth="1.6" />
          <path d="M418 18 L224 22 L224 244 L418 240 Z" fill="#f5e6c4" stroke="#9e7b47" strokeWidth="1.6" />
          {/* 중앙 책등 접힘선 */}
          <line x1="220" y1="20" x2="220" y2="244" stroke="#856336" strokeWidth="3" />

          {/* ====== 왼쪽 페이지: 옛 유리온실 & 자작나무 스케치 ====== */}
          <rect x="34" y="30" width="168" height="196" rx="4" fill="#efe0ba" stroke="#a68652" strokeWidth="1.2" />
          {/* 유리온실 아치 돔 */}
          <path d="M56 176 L56 108 A62 56 0 0 1 180 108 L180 176 Z" fill="#dfeae6" stroke="#5c4a35" strokeWidth="2" />
          <line x1="88" y1="68" x2="88" y2="176" stroke="#7d6b54" strokeWidth="1.2" />
          <line x1="118" y1="54" x2="118" y2="176" stroke="#7d6b54" strokeWidth="1.2" />
          <line x1="148" y1="68" x2="148" y2="176" stroke="#7d6b54" strokeWidth="1.2" />
          <line x1="56" y1="120" x2="180" y2="120" stroke="#7d6b54" strokeWidth="1.2" />
          {/* 장식용 꼭대기(숨은 태양 #1: dome — 은은한 저대비 위장) */}
          <SubtleSunGlyph cx={118} cy={52} scale={0.76} stroke="#9c804e" fill="#ebd69e" />

          {/* 온실 앞 자작나무 & 화분 */}
          <rect x="57" y="160" width="7" height="50" fill="#e6dcc8" stroke="#5c4a35" strokeWidth="1.3" />
          <circle cx="60" cy="148" r="21" fill="#c7b86f" stroke="#6e6330" strokeWidth="1.5" />
          <circle cx="48" cy="156" r="12" fill="#b8a85e" />
          <circle cx="72" cy="158" r="12" fill="#d4c479" />
          {/* 숨은 태양 #2: tree 잎사귀 속 */}
          <SubtleSunGlyph cx={60} cy={148} scale={0.72} stroke="#8c7a38" fill="#d1c073" />

          {/* 화분 & 돌길 */}
          <polygon points="134,206 140,184 162,184 168,206" fill="#a8623d" stroke="#4a2b18" strokeWidth="1.4" />
          {/* 숨은 태양 #3: 토분 화분 옆면 음각 */}
          <SubtleSunGlyph cx={151} cy={195} scale={0.62} stroke="#6e3a1f" fill="#b8734d" />
          <ellipse cx="151" cy="176" rx="14" ry="8" fill="#82995c" stroke="#3f5228" strokeWidth="1.2" />
          <path d="M98 224 Q112 200 122 178" fill="none" stroke="#9e8762" strokeWidth="10" strokeDasharray="6 4" />

          {/* ====== 오른쪽 페이지: 일기 문장 줄 + 찻잔 + 돋보기 + 잉크병 ====== */}
          {/* 필기 장식선 */}
          {[44, 58, 72].map((y) => (
            <line key={y} x1="242" y1={y} x2="396" y2={y} stroke="#b89f72" strokeWidth="1.5" strokeDasharray="18 5 10 4" />
          ))}

          {/* 도자기 찻잔 & 받침 */}
          <ellipse cx="300" cy="134" rx="34" ry="9" fill="#e6d6b5" stroke="#6e5332" strokeWidth="1.6" />
          <path d="M276 96 L282 132 Q300 139 318 132 L324 96 Z" fill="#fbf4e2" stroke="#6e5332" strokeWidth="1.8" />
          <path d="M323 102 C338 102, 338 122, 320 124" fill="none" stroke="#6e5332" strokeWidth="3.5" />
          {/* 숨은 태양 #4: 찻잔 문양 */}
          <SubtleSunGlyph cx={300} cy={116} scale={0.72} stroke="#c2a366" fill="#f5e6bd" />

          {/* 잉크병 & 깃펜 */}
          <rect x="242" y="176" width="26" height="32" rx="4" fill="#3a4c5e" stroke="#1f2833" strokeWidth="1.6" />
          {/* 숨은 태양 #5: 잉크병 유리 양각 */}
          <SubtleSunGlyph cx={255} cy={193} scale={0.62} stroke="#627d96" fill="#465c70" />
          <rect x="248" y="168" width="14" height="8" rx="2" fill="#7a581f" />
          <path d="M256 170 Q278 132 292 146 Q272 158 258 172 Z" fill="#e8dcb8" stroke="#5c462c" strokeWidth="1.3" />

          {/* 황동 돋보기 */}
          <line x1="378" y1="202" x2="404" y2="230" stroke="#5c381c" strokeWidth="8" strokeLinecap="round" />
          <circle cx="364" cy="186" r="24" fill="#dcebf0" stroke="#9e7429" strokeWidth="4" />
          {/* 숨은 태양 #6: 돋보기 렌즈 반사 */}
          <SubtleSunGlyph cx={364} cy={186} scale={0.82} stroke="#a6bec9" fill="#d3e5ec" />

          {/* 중앙 리본 책갈피 & 붉은 밀랍 봉인 */}
          <path d="M214 22 L226 22 L226 238 L220 228 L214 238 Z" fill="#99322b" stroke="#4f1612" strokeWidth="1.2" />
          <circle cx="220" cy="230" r="14" fill="#a8332c" stroke="#591713" strokeWidth="1.6" />
          {/* 숨은 태양 #7: 밀랍 봉인 각인 */}
          <SubtleSunGlyph cx={220} cy={230} scale={0.72} stroke="#c96f63" fill="#b33d36" />

          {/* 클릭 히트존 & 발견 표시 링 */}
          {HIDDEN_SUNS.map((s) => {
            const found = foundIds.includes(s.id);
            return (
              <g
                key={s.id}
                role="button"
                aria-label={`숨은 태양: ${s.label}`}
                data-sun-id={s.id}
                onClick={(e) => handleFind(s.id, e)}
                style={{ cursor: 'pointer' }}
              >
                <circle cx={s.cx} cy={s.cy} r={s.r + 4} fill="transparent" />
                {found && (
                  <>
                    <circle
                      cx={s.cx}
                      cy={s.cy}
                      r={s.r}
                      fill="rgba(255, 224, 112, 0.28)"
                      stroke="#2d6a5c"
                      strokeWidth="3"
                    />
                    <circle cx={s.cx} cy={s.cy} r={s.r + 3} fill="none" stroke="#ffe08a" strokeWidth="1.5" strokeDasharray="4 3" />
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {missTip ? (
        <div style={{ fontSize: '0.84rem', color: '#8f2c27', fontWeight: 700, textAlign: 'center' }}>{missTip}</div>
      ) : (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
          {HIDDEN_SUNS.map((s, idx) => {
            const found = foundIds.includes(s.id);
            return (
              <span
                key={s.id}
                style={{
                  padding: '3px 9px',
                  borderRadius: 999,
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  background: found ? '#dff5ec' : 'rgba(62,42,26,0.1)',
                  border: found ? '1.5px solid #2d6a5c' : '1px dashed rgba(122,88,31,0.45)',
                  color: found ? '#1c5446' : 'var(--ink-muted)',
                }}
              >
                {found ? `☀ ${s.label}` : `☀ 문양 ${idx + 1} (?)`}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* =========================================================================
   3. No.039 최종 추리: 3개의 결정적 증거 결합판
   ========================================================================= */
export const DeductionBoard: React.FC<{
  puzzle: SwitchPuzzle;
  selectedIds: string[];
  onToggleCard: (id: string) => void;
}> = ({ puzzle, selectedIds, onToggleCard }) => {
  const cards = puzzle.deductionCards ?? [];
  const full = selectedIds.length === 3;

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 11 }}>
      <div
        style={{
          textAlign: 'center',
          fontFamily: 'var(--font-serif)',
          fontSize: '0.96rem',
          fontWeight: 700,
          color: full ? '#2d6a5c' : 'var(--ink-body)',
        }}
      >
        {full
          ? '✨ 결정적 증거 3개가 결합되었습니다! [해답 제출!]로 진실을 선언하세요!'
          : `${puzzle.instruction} (${selectedIds.length} / 3 선택)`}
      </div>

      {/* 상단 황동 진실 결합 슬롯 3칸 */}
      <div
        style={{
          padding: 10,
          borderRadius: 12,
          background: 'linear-gradient(180deg, #3c2516 0%, #24160e 100%)',
          border: '2px solid var(--brass)',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8,
        }}
      >
        {[0, 1, 2].map((slotIdx) => {
          const cardId = selectedIds[slotIdx];
          const card = cards.find((c) => c.id === cardId);
          return (
            <button
              key={slotIdx}
              onClick={() => card && onToggleCard(card.id)}
              style={{
                minHeight: 82,
                padding: '8px 6px',
                borderRadius: 9,
                cursor: card ? 'pointer' : 'default',
                border: card ? '2px solid #ffe08a' : '2px dashed rgba(231,198,120,0.45)',
                background: card ? 'linear-gradient(180deg, #2d6a5c 0%, #1d4a3f 100%)' : 'rgba(255,250,236,0.06)',
                color: '#faf3e0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
              }}
            >
              {card ? (
                <>
                  <span style={{ fontSize: '1.3rem' }}>{card.icon}</span>
                  <strong style={{ fontSize: '0.84rem', textAlign: 'center', lineHeight: 1.25 }}>{card.title}</strong>
                </>
              ) : (
                <>
                  <Sparkles size={16} color="#c29540" />
                  <span style={{ fontSize: '0.8rem', color: '#d4be92' }}>결정적 증거 {slotIdx + 1}</span>
                </>
              )}
            </button>
          );
        })}
      </div>

      {/* 하단 6장 증거 카드 트레이 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
        {cards.map((card) => {
          const active = selectedIds.includes(card.id);
          const disabled = !active && selectedIds.length >= 3;
          return (
            <button
              key={card.id}
              disabled={disabled}
              onClick={() => onToggleCard(card.id)}
              style={{
                padding: '9px 11px',
                borderRadius: 10,
                cursor: disabled ? 'not-allowed' : 'pointer',
                textAlign: 'left',
                border: active ? '2.5px solid #2d6a5c' : '1.5px solid var(--brass-dark)',
                background: active ? '#dff5ec' : 'rgba(255,250,236,0.86)',
                opacity: disabled ? 0.5 : 1,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 8,
              }}
            >
              <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>{card.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
                  <strong style={{ fontSize: '0.92rem', color: 'var(--ink-dark)' }}>{card.title}</strong>
                  {active && <CheckCircle2 size={16} color="#2d6a5c" style={{ flexShrink: 0 }} />}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: 2 }}>{card.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
