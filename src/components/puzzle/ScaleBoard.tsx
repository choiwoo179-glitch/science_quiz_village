import React, { useState } from 'react';
import { RotateCcw, Scale } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';

interface ScaleBoardProps {
  selectedBolt: number | null;
  onSelectBolt: (boltNum: number) => void;
}

const LIGHT_BOLT = 5;
const ALL_BOLTS = [1, 2, 3, 4, 5, 6, 7, 8];

/** SVG 내부에서 재사용 가능한 3D 황동 육각 볼트 그래픽 */
const BoltGlyph: React.FC<{ num: number; highlighted?: boolean }> = ({ num, highlighted = false }) => (
  <g>
    <rect
      x="15"
      y="22"
      width="14"
      height="17"
      rx="3"
      fill="url(#scaleBoltShaft)"
      stroke="#2b1a0c"
      strokeWidth="1.8"
    />
    <line x1="15" y1="27" x2="29" y2="25" stroke="#5c3a0d" strokeWidth="1.4" />
    <line x1="15" y1="31" x2="29" y2="29" stroke="#5c3a0d" strokeWidth="1.4" />
    <line x1="15" y1="35" x2="29" y2="33" stroke="#5c3a0d" strokeWidth="1.4" />
    <polygon
      points="22,3 38,11 38,22 22,27 6,22 6,11"
      fill={highlighted ? 'url(#scaleBoltHeadHi)' : 'url(#scaleBoltHead)'}
      stroke={highlighted ? '#8f2c27' : '#2b1a0c'}
      strokeWidth={highlighted ? '2.5' : '1.9'}
    />
    <polygon points="22,5.5 34.5,11.5 22,17 9.5,11.5" fill="rgba(255,248,220,0.45)" />
    <text x="22" y="19.5" textAnchor="middle" fill="#1f1207" fontSize="12.5" fontWeight="800" fontFamily="monospace">
      {num}
    </text>
  </g>
);

/** 단독 HTML 버튼용 황동 육각 볼트 아이콘 */
const BrassBoltIcon: React.FC<{ num: number; size?: number; highlighted?: boolean }> = ({
  num,
  size = 38,
  highlighted = false,
}) => (
  <svg width={size} height={size} viewBox="0 0 44 44" style={{ display: 'block', flexShrink: 0 }}>
    <defs>
      <linearGradient id={`boltHead-${num}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={highlighted ? '#fff4be' : '#f5d47a'} />
        <stop offset="55%" stopColor={highlighted ? '#d49a2a' : '#c28c30'} />
        <stop offset="100%" stopColor="#6e4a12" />
      </linearGradient>
      <linearGradient id={`boltShaft-${num}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#8a601b" />
        <stop offset="45%" stopColor="#e8c36b" />
        <stop offset="100%" stopColor="#66430f" />
      </linearGradient>
    </defs>
    <rect x="15" y="22" width="14" height="17" rx="3" fill={`url(#boltShaft-${num})`} stroke="#2b1a0c" strokeWidth="1.8" />
    <line x1="15" y1="27" x2="29" y2="25" stroke="#5c3a0d" strokeWidth="1.4" />
    <line x1="15" y1="31" x2="29" y2="29" stroke="#5c3a0d" strokeWidth="1.4" />
    <line x1="15" y1="35" x2="29" y2="33" stroke="#5c3a0d" strokeWidth="1.4" />
    <polygon
      points="22,3 38,11 38,22 22,27 6,22 6,11"
      fill={`url(#boltHead-${num})`}
      stroke={highlighted ? '#8f2c27' : '#2b1a0c'}
      strokeWidth={highlighted ? '2.5' : '1.9'}
    />
    <polygon points="22,5.5 34.5,11.5 22,17 9.5,11.5" fill="rgba(255,248,220,0.45)" />
    <text x="22" y="19.5" textAnchor="middle" fill="#1f1207" fontSize="12.5" fontWeight="800" fontFamily="monospace">
      {num}
    </text>
  </svg>
);

/**
 * No.016 오토 영감의 8개 황동 볼트 — 실시간 기울기 애니메이션 양팔저울 + 3D 볼트 모형
 * - 왼쪽/오른쪽 접시를 직접 클릭하거나 하단 접시 선택 버튼으로 올릴 접시를 자유롭게 선택
 * - 보관함 볼트를 클릭하면 선택한 접시에 즉시 올라감 (드래그 앤 드롭도 동시 지원!)
 * - 접시 위에 올라간 볼트를 클릭하면 보관함으로 내려놓음
 */
export const ScaleBoard: React.FC<ScaleBoardProps> = ({ selectedBolt, onSelectBolt }) => {
  const [targetPan, setTargetPan] = useState<'left' | 'right'>('left');
  const [leftPan, setLeftPan] = useState<number[]>([]);
  const [rightPan, setRightPan] = useState<number[]>([]);
  const [weighCount, setWeighCount] = useState(0);
  // tilt: -1 (왼쪽이 무거워 내려감 / 오른쪽 가벼움), 0 (평형), +1 (오른쪽이 무거워 내려감 / 왼쪽 가벼움)
  const [tilt, setTilt] = useState<-1 | 0 | 1>(0);
  const [measured, setMeasured] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const selectPan = (pan: 'left' | 'right') => {
    soundEngine.playPuzzleTap(pan === 'left' ? 1 : 2);
    setTargetPan(pan);
  };

  /** 보관함의 볼트를 지정된 접시(기본: 현재 선택된 targetPan)에 올리기 */
  const placeBoltOnPan = (b: number, pan: 'left' | 'right') => {
    soundEngine.playPuzzleTap(pan === 'left' ? 2 : 3);
    setMeasured(false);
    setTilt(0);
    setLeftPan((p) => (pan === 'left' ? (p.includes(b) ? p : [...p, b]) : p.filter((x) => x !== b)));
    setRightPan((p) => (pan === 'right' ? (p.includes(b) ? p : [...p, b]) : p.filter((x) => x !== b)));
  };

  /** 접시 위에 올라간 볼트를 클릭해 보관함으로 내리기 */
  const removeBoltToTray = (b: number, e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playPuzzleTap(0);
    setMeasured(false);
    setTilt(0);
    setLeftPan((p) => p.filter((x) => x !== b));
    setRightPan((p) => p.filter((x) => x !== b));
  };

  const doWeigh = () => {
    if (weighCount >= 2 || (leftPan.length === 0 && rightPan.length === 0)) return;
    soundEngine.playDiscover();
    const lw = leftPan.reduce((s, b) => s + (b === LIGHT_BOLT ? 9 : 10), 0);
    const rw = rightPan.reduce((s, b) => s + (b === LIGHT_BOLT ? 9 : 10), 0);
    const nextCnt = weighCount + 1;
    setWeighCount(nextCnt);
    setMeasured(true);

    if (lw === rw) {
      setTilt(0);
      setHistory((h) => [
        ...h,
        `${nextCnt}차: [${leftPan.join(',')}] = [${rightPan.join(',')}] → 평형 (올리지 않은 볼트를 확인하세요!)`,
      ]);
    } else if (lw < rw) {
      setTilt(1);
      setHistory((h) => [
        ...h,
        `${nextCnt}차: [${leftPan.join(',')}] ▲ 가벼움 < [${rightPan.join(',')}] ▼ 무거움`,
      ]);
    } else {
      setTilt(-1);
      setHistory((h) => [
        ...h,
        `${nextCnt}차: [${leftPan.join(',')}] ▼ 무거움 > [${rightPan.join(',')}] ▲ 가벼움`,
      ]);
    }
  };

  const clearPans = () => {
    soundEngine.playPuzzleTap(0);
    setLeftPan([]);
    setRightPan([]);
    setTilt(0);
    setMeasured(false);
  };

  const handleScaleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const boltNum = Number(e.dataTransfer.getData('text/plain'));
    if (!ALL_BOLTS.includes(boltNum)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pan: 'left' | 'right' = e.clientX - rect.left < rect.width / 2 ? 'left' : 'right';
    setTargetPan(pan);
    placeBoltOnPan(boltNum, pan);
  };

  const beamAngle = tilt * 11;
  const leftDropY = tilt === -1 ? 22 : tilt === 1 ? -22 : 0;
  const rightDropY = tilt === 1 ? 22 : tilt === -1 ? -22 : 0;
  const leftShiftX = tilt !== 0 ? 2 : 0;
  const rightShiftX = tilt !== 0 ? -2 : 0;

  const trayBolts = ALL_BOLTS.filter((b) => !leftPan.includes(b) && !rightPan.includes(b));

  /** 접시 위에 볼트를 1~2줄로 배치 (접시 앞쪽 z-order에 그려져 클릭 영역이 가려지지 않음) */
  const renderPanBolts = (bolts: number[], centerX: number, panTopY: number) => {
    const scale = bolts.length > 4 ? 0.62 : 0.72;
    const stepX = bolts.length > 4 ? 26 : 30;
    const perRow = Math.min(4, bolts.length);
    return bolts.map((b, i) => {
      const row = Math.floor(i / 4);
      const rowCount = row === 0 ? perRow : bolts.length - 4;
      const col = i % 4;
      const bx = centerX - ((rowCount - 1) * stepX) / 2 + col * stepX - 22 * scale;
      const by = panTopY - 38 * scale - row * 24;
      return (
        <g
          key={b}
          transform={`translate(${bx}, ${by}) scale(${scale})`}
          onClick={(e) => removeBoltToTray(b, e)}
          style={{ cursor: 'pointer' }}
        >
          <title>#{b} 볼트 (클릭해 보관함으로 내리기)</title>
          <BoltGlyph num={b} highlighted={selectedBolt === b} />
        </g>
      );
    });
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
      {/* 시각적 양팔저울 본체 (좌/우 접시 직접 클릭 + 드래그 앤 드롭 지원) */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleScaleDrop}
        style={{
          position: 'relative',
          width: '100%',
          borderRadius: 12,
          border: '2px solid var(--brass-dark)',
          background: 'radial-gradient(circle at 50% 24%, #fffaf0 0%, #e7d2a4 100%)',
          overflow: 'hidden',
          boxShadow: 'inset 0 0 22px rgba(122, 88, 31, 0.2)',
        }}
      >
        {/* 측정 횟수 & 상태 배지 */}
        <div
          style={{
            position: 'absolute',
            top: 7,
            left: 9,
            right: 9,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 5,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              padding: '3px 10px',
              borderRadius: 999,
              background: 'rgba(42,27,18,0.9)',
              color: '#ffe08a',
              fontSize: '0.82rem',
              fontWeight: 700,
            }}
          >
            ⚖️ 남은 측정: {2 - weighCount} / 2회
          </span>
          {measured && (
            <span
              style={{
                padding: '3px 10px',
                borderRadius: 999,
                background: tilt === 0 ? '#2d6a5c' : '#8f2c27',
                color: '#faf3e0',
                fontSize: '0.82rem',
                fontWeight: 700,
              }}
            >
              {tilt === 0 ? '평형 (무게 같음)' : tilt === 1 ? '◀ 왼쪽이 가벼움!' : '오른쪽이 가벼움! ▶'}
            </span>
          )}
        </div>

        {/* SVG 저울 */}
        <svg viewBox="0 0 440 228" width="100%" style={{ display: 'block', maxHeight: 214 }}>
          <defs>
            <linearGradient id="brassPillar" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7a541a" />
              <stop offset="45%" stopColor="#f2d17c" />
              <stop offset="100%" stopColor="#6b4713" />
            </linearGradient>
            <linearGradient id="scaleBoltHead" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5d47a" />
              <stop offset="55%" stopColor="#c28c30" />
              <stop offset="100%" stopColor="#6e4a12" />
            </linearGradient>
            <linearGradient id="scaleBoltHeadHi" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff4be" />
              <stop offset="55%" stopColor="#d49a2a" />
              <stop offset="100%" stopColor="#8f2c27" />
            </linearGradient>
            <linearGradient id="scaleBoltShaft" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8a601b" />
              <stop offset="45%" stopColor="#e8c36b" />
              <stop offset="100%" stopColor="#66430f" />
            </linearGradient>
          </defs>

          {/* 중앙 눈금 아치 */}
          <path d="M196 104 Q220 112 244 104" fill="none" stroke="#8c6936" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="220" y1="100" x2="220" y2="112" stroke="#8f2c27" strokeWidth="2" />

          {/* 마호가니 받침대 */}
          <path d="M144 214 L162 192 L278 192 L296 214 Z" fill="#4a2e1b" stroke="#1f1207" strokeWidth="2.4" />
          <rect x="134" y="211" width="172" height="10" rx="4" fill="#2e1b0f" stroke="#1f1207" strokeWidth="2" />

          {/* 중앙 황동 기둥 */}
          <rect x="213" y="54" width="14" height="140" rx="4" fill="url(#brassPillar)" stroke="#2b1a0c" strokeWidth="2" />
          <circle cx="220" cy="48" r="10.5" fill="#e7c678" stroke="#2b1a0c" strokeWidth="2.2" />

          {/* 회전하는 저울대 (Beam) */}
          <g
            style={{
              transform: `rotate(${beamAngle}deg)`,
              transformOrigin: '220px 58px',
              transition: 'transform 0.55s cubic-bezier(0.22, 1.28, 0.36, 1)',
            }}
          >
            <rect x="86" y="53" width="268" height="10" rx="5" fill="url(#brassPillar)" stroke="#2b1a0c" strokeWidth="2" />
            <polygon points="220,63 215,96 220,104 225,96" fill="#8f2c27" stroke="#2b1a0c" strokeWidth="1.4" />
            <circle cx="96" cy="58" r="5.5" fill="#fff2c4" stroke="#2b1a0c" strokeWidth="1.8" />
            <circle cx="344" cy="58" r="5.5" fill="#fff2c4" stroke="#2b1a0c" strokeWidth="1.8" />
          </g>

          {/* 왼쪽 접시 (클릭해 올릴 접시로 선택 가능!) */}
          <g
            onClick={() => selectPan('left')}
            style={{
              transform: `translate(${leftShiftX}px, ${leftDropY}px)`,
              transition: 'transform 0.55s cubic-bezier(0.22, 1.28, 0.36, 1)',
              cursor: 'pointer',
            }}
          >
            {/* 클릭·드롭 강조 영역 */}
            <rect
              x="20"
              y="84"
              width="152"
              height="100"
              rx="12"
              fill={targetPan === 'left' ? 'rgba(45, 106, 92, 0.14)' : 'transparent'}
              stroke={targetPan === 'left' ? '#2d6a5c' : 'rgba(122, 88, 31, 0.28)'}
              strokeWidth={targetPan === 'left' ? '2.4' : '1.3'}
              strokeDasharray="6 4"
            />
            <line x1="96" y1="62" x2="40" y2="144" stroke="#7a581f" strokeWidth="2.1" />
            <line x1="96" y1="62" x2="152" y2="144" stroke="#7a581f" strokeWidth="2.1" />
            <path d="M30 144 Q96 172 162 144 Z" fill="url(#brassPillar)" stroke="#2b1a0c" strokeWidth="2.2" />
            {/* 접시 위 볼트를 접시 위에 그려 클릭 방해 없음 */}
            {renderPanBolts(leftPan, 96, 146)}
            <text
              x="96"
              y="177"
              textAnchor="middle"
              fill={targetPan === 'left' ? '#1c5446' : '#4a311e'}
              fontSize="11.5"
              fontWeight="800"
            >
              {targetPan === 'left' ? `★ 왼쪽 접시 (${leftPan.length}개)` : `왼쪽 접시 (${leftPan.length}개)`}
            </text>
          </g>

          {/* 오른쪽 접시 (클릭해 올릴 접시로 선택 가능!) */}
          <g
            onClick={() => selectPan('right')}
            style={{
              transform: `translate(${rightShiftX}px, ${rightDropY}px)`,
              transition: 'transform 0.55s cubic-bezier(0.22, 1.28, 0.36, 1)',
              cursor: 'pointer',
            }}
          >
            {/* 클릭·드롭 강조 영역 */}
            <rect
              x="268"
              y="84"
              width="152"
              height="100"
              rx="12"
              fill={targetPan === 'right' ? 'rgba(45, 106, 92, 0.14)' : 'transparent'}
              stroke={targetPan === 'right' ? '#2d6a5c' : 'rgba(122, 88, 31, 0.28)'}
              strokeWidth={targetPan === 'right' ? '2.4' : '1.3'}
              strokeDasharray="6 4"
            />
            <line x1="344" y1="62" x2="288" y2="144" stroke="#7a581f" strokeWidth="2.1" />
            <line x1="344" y1="62" x2="400" y2="144" stroke="#7a581f" strokeWidth="2.1" />
            <path d="M278 144 Q344 172 410 144 Z" fill="url(#brassPillar)" stroke="#2b1a0c" strokeWidth="2.2" />
            {renderPanBolts(rightPan, 344, 146)}
            <text
              x="344"
              y="177"
              textAnchor="middle"
              fill={targetPan === 'right' ? '#1c5446' : '#4a311e'}
              fontSize="11.5"
              fontWeight="800"
            >
              {targetPan === 'right' ? `★ 오른쪽 접시 (${rightPan.length}개)` : `오른쪽 접시 (${rightPan.length}개)`}
            </text>
          </g>
        </svg>
      </div>

      {/* 올릴 접시 선택 토글 바 (직관적 좌/우 전환!) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <button
          onClick={() => selectPan('left')}
          style={{
            padding: '7px 10px',
            borderRadius: 9,
            cursor: 'pointer',
            fontFamily: 'var(--font-serif)',
            fontWeight: 800,
            fontSize: '0.92rem',
            border: targetPan === 'left' ? '2.5px solid #2d6a5c' : '1.5px solid var(--brass-dark)',
            background:
              targetPan === 'left'
                ? 'linear-gradient(180deg, #dff5ec 0%, #a9deca 100%)'
                : 'rgba(255, 250, 236, 0.78)',
            color: targetPan === 'left' ? '#174237' : 'var(--ink-body)',
          }}
        >
          ◀ 왼쪽 접시에 올리기 {targetPan === 'left' ? '●' : ''}
        </button>
        <button
          onClick={() => selectPan('right')}
          style={{
            padding: '7px 10px',
            borderRadius: 9,
            cursor: 'pointer',
            fontFamily: 'var(--font-serif)',
            fontWeight: 800,
            fontSize: '0.92rem',
            border: targetPan === 'right' ? '2.5px solid #2d6a5c' : '1.5px solid var(--brass-dark)',
            background:
              targetPan === 'right'
                ? 'linear-gradient(180deg, #dff5ec 0%, #a9deca 100%)'
                : 'rgba(255, 250, 236, 0.78)',
            color: targetPan === 'right' ? '#174237' : 'var(--ink-body)',
          }}
        >
          {targetPan === 'right' ? '● ' : ''}오른쪽 접시에 올리기 ▶
        </button>
      </div>

      {/* 나무 볼트 트레이 (클릭 시 선택한 접시에 올리기 / 드래그도 가능) */}
      <div
        style={{
          padding: '8px 10px',
          borderRadius: 10,
          background: 'linear-gradient(180deg, #4b311f 0%, #311f13 100%)',
          border: '1.5px solid var(--brass)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap', flex: 1 }}>
          <span style={{ fontSize: '0.82rem', color: '#f2d89b', marginRight: 4, fontWeight: 700 }}>
            볼트 클릭 → {targetPan === 'left' ? '왼쪽 접시' : '오른쪽 접시'}:
          </span>
          {trayBolts.length === 0 ? (
            <span style={{ fontSize: '0.8rem', color: '#cdb892' }}>접시 위 볼트를 누르면 내려옵니다</span>
          ) : (
            trayBolts.map((b) => (
              <button
                key={b}
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', String(b))}
                onClick={() => placeBoltOnPan(b, targetPan)}
                title={`#${b} 볼트를 ${targetPan === 'left' ? '왼쪽' : '오른쪽'} 접시에 올리기 (드래그 가능)`}
                style={{ border: 'none', background: 'transparent', padding: 1, cursor: 'grab' }}
              >
                <BrassBoltIcon num={b} size={34} highlighted={selectedBolt === b} />
              </button>
            ))
          )}
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            className="btn-brass"
            style={{ padding: '7px 12px', fontSize: '0.9rem' }}
            disabled={weighCount >= 2 || (leftPan.length === 0 && rightPan.length === 0)}
            onClick={doWeigh}
          >
            <Scale size={14} /> 저울 재기
          </button>
          <button className="btn-wood" style={{ padding: '7px 10px', fontSize: '0.86rem' }} onClick={clearPans}>
            <RotateCcw size={13} /> 비우기
          </button>
        </div>
      </div>

      {/* 측정 기록 메모 */}
      {history.length > 0 && (
        <div
          style={{
            padding: '6px 10px',
            borderRadius: 8,
            background: 'rgba(122, 88, 31, 0.14)',
            border: '1px solid rgba(122, 88, 31, 0.3)',
            fontSize: '0.84rem',
            fontWeight: 700,
            color: 'var(--ink-body)',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          {history.map((line, i) => (
            <div key={i}>• {line}</div>
          ))}
          {weighCount >= 2 && (
            <div style={{ color: '#8f2c27', fontSize: '0.8rem', marginTop: 2 }}>
              ※ 2회 측정을 모두 사용했습니다. 아래에서 불량 볼트를 지목하거나 [초기화]로 처음부터 다시 잴 수 있습니다.
            </div>
          )}
        </div>
      )}

      {/* 최종 불량 볼트 지목 바 */}
      <div style={{ textAlign: 'center', paddingTop: 2 }}>
        <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--ink-dark)', marginBottom: 5 }}>
          🔍 가장 가벼운 불량 볼트 지목 {selectedBolt ? `(선택됨: #${selectedBolt})` : ''}:
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
          {ALL_BOLTS.map((b) => {
            const active = selectedBolt === b;
            return (
              <button
                key={b}
                onClick={() => {
                  soundEngine.playPuzzleTap(4);
                  onSelectBolt(b);
                }}
                style={{
                  padding: '5px 10px',
                  borderRadius: 8,
                  border: active ? '2.5px solid #8f2c27' : '1.5px solid var(--brass-dark)',
                  background: active ? '#8f2c27' : '#fffaf0',
                  color: active ? '#faf3e0' : 'var(--ink-dark)',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                }}
              >
                #{b}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
