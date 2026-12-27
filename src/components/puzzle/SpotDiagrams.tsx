import React from 'react';
import { SpotPuzzle } from '../../types/game';

interface SpotDiagramProps {
  diagramKey: SpotPuzzle['diagramKey'];
}

/**
 * 도면 지점 클릭(`spot`) 퍼즐 6종 전용 배경 SVG
 */
export const SpotDiagram: React.FC<SpotDiagramProps> = ({ diagramKey }) => {
  if (diagramKey === 'map') {
    return (
      <svg viewBox="0 0 400 250" width="100%" height="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <text x="24" y="28" fill="#5c3d28" fontSize="13" fontWeight="700">N ↑</text>
        <path
          d="M0 218 Q110 185, 200 206 T400 198 L400 250 L0 250 Z"
          fill="rgba(76, 122, 138, 0.34)"
          stroke="#4c7a8a"
          strokeWidth="2"
        />
        <line x1="88" y1="130" x2="312" y2="130" stroke="rgba(122, 88, 31, 0.38)" strokeWidth="1.8" strokeDasharray="5 4" />
        <line x1="200" y1="45" x2="200" y2="205" stroke="rgba(122, 88, 31, 0.25)" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
    );
  }

  if (diagramKey === 'dam_pressure') {
    return (
      <svg viewBox="0 0 400 250" width="100%" height="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {/* A: 넓고 얕음 (폭 20m, 깊이 4m) */}
        <rect x="20" y="55" width="145" height="45" fill="rgba(69, 134, 168, 0.45)" stroke="#3e2a1a" strokeWidth="2.5" />
        <text x="92" y="45" textAnchor="middle" fill="#26180d" fontSize="12" fontWeight="700">A: 폭 20m · 깊이 4m</text>

        {/* B: 중간 폭, 깊이 6m */}
        <rect x="205" y="38" width="110" height="68" fill="rgba(69, 134, 168, 0.55)" stroke="#3e2a1a" strokeWidth="2.5" />
        <text x="260" y="28" textAnchor="middle" fill="#26180d" fontSize="12" fontWeight="700">B: 폭 12m · 깊이 6m</text>

        {/* C: 좁지만 깊이 8m (최대 수압!) */}
        <rect x="52" y="130" width="46" height="96" fill="rgba(46, 108, 148, 0.72)" stroke="#3e2a1a" strokeWidth="2.5" />
        <text x="75" y="122" textAnchor="middle" fill="#26180d" fontSize="12" fontWeight="700">C: 폭 3m · 깊이 8m</text>

        {/* D: 계단형 폭 15m, 깊이 5m */}
        <polygon points="205,155 345,155 345,190 295,190 295,215 205,215" fill="rgba(69, 134, 168, 0.5)" stroke="#3e2a1a" strokeWidth="2.5" />
        <text x="275" y="146" textAnchor="middle" fill="#26180d" fontSize="12" fontWeight="700">D: 계단형 · 깊이 5m</text>
      </svg>
    );
  }

  if (diagramKey === 'density_cylinder') {
    return (
      <svg viewBox="0 0 400 250" width="100%" height="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {/* 눈금실린더 외곽 */}
        <rect x="115" y="22" width="170" height="206" rx="6" fill="rgba(255,255,255,0.45)" stroke="#3e2a1a" strokeWidth="3" />
        {/* 1층: 식용유 (0.9) */}
        <rect x="118" y="48" width="164" height="56" fill="rgba(235, 198, 76, 0.58)" />
        <text x="128" y="79" fill="#5c3d10" fontSize="12" fontWeight="700">식용유 (0.9 g/cm³)</text>
        {/* 2층: 물 (1.0) */}
        <rect x="118" y="104" width="164" height="58" fill="rgba(105, 178, 222, 0.5)" />
        <text x="128" y="136" fill="#1b4965" fontSize="12" fontWeight="700">물 (1.0 g/cm³)</text>
        {/* 3층: 진한 소금물 (1.2) */}
        <rect x="118" y="162" width="164" height="63" fill="rgba(48, 108, 152, 0.65)" />
        <text x="128" y="196" fill="#faf3e0" fontSize="12" fontWeight="700">진한 소금물 (1.2 g/cm³)</text>
        {/* 시료 정보 */}
        <text x="14" y="95" fill="#26180d" fontSize="12" fontWeight="700">호박 수지 시료</text>
        <text x="14" y="114" fill="#8f2c27" fontSize="12" fontWeight="700">질량: 22 g</text>
        <text x="14" y="133" fill="#8f2c27" fontSize="12" fontWeight="700">부피: 20 cm³</text>
      </svg>
    );
  }

  if (diagramKey === 'forest_grid') {
    return (
      <svg viewBox="0 0 400 250" width="100%" height="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <text x="18" y="24" fill="#5c3d28" fontSize="12" fontWeight="700">북(N) ↑</text>
        {/* 5x5 숲 격자 (x: 80..320, y: 20..230 -> cell 48x42) */}
        {[0, 1, 2, 3, 4].map((r) =>
          [0, 1, 2, 3, 4].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={80 + c * 48}
              y={20 + r * 42}
              width="48"
              height="42"
              fill={r === 4 && c === 1 ? 'rgba(45, 106, 92, 0.3)' : 'rgba(250, 243, 224, 0.55)'}
              stroke="#7a581f"
              strokeWidth="1.4"
            />
          ))
        )}
        {/* 열/행 번호 */}
        {[1, 2, 3, 4, 5].map((n, i) => (
          <g key={n}>
            <text x={104 + i * 48} y="15" textAnchor="middle" fill="#5c3d28" fontSize="11" fontWeight="700">{n}열</text>
            <text x="66" y={45 + i * 42} textAnchor="middle" fill="#5c3d28" fontSize="11" fontWeight="700">{n}행</text>
          </g>
        ))}
        {/* 출발 표시 (2열 5행 = c:1, r:4) */}
        <text x={104 + 48} y={45 + 4 * 42} textAnchor="middle" fill="#1e5c4a" fontSize="12" fontWeight="700">출발↑</text>
      </svg>
    );
  }

  if (diagramKey === 'lever') {
    return (
      <svg viewBox="0 0 400 250" width="100%" height="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {/* 바닥선 */}
        <line x1="20" y1="210" x2="380" y2="210" stroke="#5c3d28" strokeWidth="3" />
        {/* 4m 지레 막대 (x: 40..360 -> 80px per meter) */}
        <rect x="40" y="112" width="320" height="14" rx="4" fill="#8b5a2b" stroke="#26180d" strokeWidth="2.4" />
        {/* 왼쪽 끝: 450N 황동 팬 */}
        <rect x="28" y="54" width="60" height="58" rx="8" fill="#c29540" stroke="#26180d" strokeWidth="2.4" />
        <text x="58" y="80" textAnchor="middle" fill="#1f1207" fontSize="11" fontWeight="700">황동 팬</text>
        <text x="58" y="98" textAnchor="middle" fill="#8f2c27" fontSize="12" fontWeight="700">450 N</text>
        {/* 오른쪽 끝: 클라라 150N 아래 화살표 */}
        <path d="M352 48 L352 104 M342 92 L352 106 L362 92" stroke="#2d6a5c" strokeWidth="4" fill="none" strokeLinecap="round" />
        <text x="342" y="38" textAnchor="middle" fill="#2d6a5c" fontSize="12" fontWeight="700">클라라 150 N ↓</text>
        {/* 눈금 표시 */}
        {[0, 1, 2, 3, 4].map((m) => (
          <g key={m} transform={`translate(${40 + m * 80}, 126)`}>
            <line x1="0" y1="0" x2="0" y2="14" stroke="#26180d" strokeWidth="2" />
            <text x="0" y="28" textAnchor="middle" fill="#3e2a1a" fontSize="11" fontWeight="700">{m}m</text>
          </g>
        ))}
      </svg>
    );
  }

  // ladder (No.035 굴뚝 외벽 5갈래 사다리 — 가로 연결 파이프 10개, 비대칭)
  const xs = [52, 126, 200, 274, 348];
  const bars = [
    { from: 0, to: 1, y: 194 },
    { from: 2, to: 3, y: 182 },
    { from: 1, to: 2, y: 164 },
    { from: 3, to: 4, y: 150 },
    { from: 0, to: 1, y: 134 },
    { from: 2, to: 3, y: 120 },
    { from: 1, to: 2, y: 102 },
    { from: 3, to: 4, y: 88 },
    { from: 0, to: 1, y: 70 },
    { from: 1, to: 2, y: 54 },
  ];
  return (
    <svg viewBox="0 0 400 250" width="100%" height="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {/* 상단 출구 1~5 (3번이 목표 정화구!) */}
      {xs.map((x, idx) => (
        <g key={idx}>
          <rect
            x={x - 22}
            y="8"
            width="44"
            height="24"
            rx="6"
            fill={idx === 2 ? '#c29540' : '#4a3120'}
            stroke="#26180d"
            strokeWidth="2"
          />
          <text
            x={x}
            y="24"
            textAnchor="middle"
            fill={idx === 2 ? '#1f1207' : '#faf3e0'}
            fontSize="11"
            fontWeight="700"
          >
            {idx === 2 ? '★3번' : `${idx + 1}번`}
          </text>
          <line x1={x} y1="34" x2={x} y2="210" stroke="#5c3d28" strokeWidth="4.2" strokeLinecap="round" />
        </g>
      ))}
      {/* 가로 연결 파이프 10개 */}
      {bars.map((b, i) => (
        <line
          key={i}
          x1={xs[b.from]}
          y1={b.y}
          x2={xs[b.to]}
          y2={b.y}
          stroke="#8f2c27"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
};
