import React, { useEffect, useState } from 'react';
import { Puzzle } from '../../types/game';

interface PuzzleIllustrationProps {
  puzzle: Puzzle;
}

/**
 * 퍼즐 문제 일러스트 영역
 * - `puzzle.illustrationImage`가 설정되어 있고 파일이 존재하면 커스텀 일러스트를 출력합니다.
 * - 아직 이미지 파일이 배치되지 않아 로드에 실패(`onError`)하면 깨진 아이콘 없이
 *   자동으로 내장 SVG 도해 또는 테마 배너로 안전하게 폴백합니다.
 */
export const PuzzleIllustration: React.FC<PuzzleIllustrationProps> = ({ puzzle }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [puzzle.id, puzzle.illustrationImage]);

  if (puzzle.illustrationImage && !imgError) {
    return (
      <div
        style={{
          width: '100%',
          borderRadius: 10,
          overflow: 'hidden',
          border: '2px solid var(--brass-dark)',
          background: '#22150c',
          boxShadow: '0 4px 14px rgba(38, 24, 13, 0.25)',
        }}
      >
        <img
          src={puzzle.illustrationImage}
          alt={puzzle.title}
          onError={() => setImgError(true)}
          style={{
            width: '100%',
            aspectRatio: '16 / 9',
            maxHeight: 235,
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>
    );
  }

  const key = puzzle.illustrationKey;

  const renderSvg = () => {
    if (key === 'clock') {
      return (
        <svg viewBox="0 0 420 148" width="100%" height="138" style={{ display: 'block' }}>
          <rect x="24" y="16" width="90" height="118" rx="6" fill="#d9be8a" stroke="#4a311e" strokeWidth="2.4" />
          <polygon points="18,20 69,2 120,20" fill="#5c3d28" stroke="#2d1c12" strokeWidth="2.2" />
          <circle cx="69" cy="64" r="28" fill="#faf3e0" stroke="#4a311e" strokeWidth="2.5" />
          <line x1="69" y1="64" x2="69" y2="45" stroke="#26180d" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="69" y1="64" x2="69" y2="83" stroke="#8f2c27" strokeWidth="2.4" strokeLinecap="round" />
          <text x="148" y="34" fill="#3e2a1a" fontSize="13" fontWeight="700">6시의 종소리 (6번 울림 = 10초)</text>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(${158 + i * 44}, 66)`}>
              <circle r="11" fill="#c29540" stroke="#3e2a1a" strokeWidth="1.8" />
              <text textAnchor="middle" y="4" fill="#1f1207" fontSize="11" fontWeight="700">{i + 1}</text>
              {i < 5 && <path d="M13 0 L31 0" stroke="#8f2c27" strokeWidth="2" strokeDasharray="3 2" />}
            </g>
          ))}
          <text x="268" y="114" textAnchor="middle" fill="#8f2c27" fontSize="13" fontWeight="700">처음 울림 ~ 마지막 울림 = 10초</text>
          <text x="268" y="134" textAnchor="middle" fill="#4a311e" fontSize="12">12번 울릴 때는 몇 초일까요?</text>
        </svg>
      );
    }

    if (key === 'gears') {
      const gears = [
        { x: 54, r: 30, label: 'A', t: '24' },
        { x: 108, r: 20, label: 'B', t: '12' },
        { x: 158, r: 26, label: 'C', t: '18' },
        { x: 206, r: 18, label: 'D', t: '9' },
        { x: 256, r: 26, label: 'E', t: '16' },
      ];
      return (
        <svg viewBox="0 0 420 132" width="100%" height="125" style={{ display: 'block' }}>
          {gears.map((g) => (
            <g key={g.label} transform={`translate(${g.x + 48}, 66)`}>
              <circle r={g.r} fill="#d7ab54" stroke="#3e2a1a" strokeWidth="2.5" strokeDasharray="6 3" />
              <circle r={g.r - 6} fill="#faf3e0" stroke="#7a581f" strokeWidth="1.5" />
              <text y="-2" textAnchor="middle" fill="#26180d" fontSize="13" fontWeight="700">{g.label}</text>
              <text y="12" textAnchor="middle" fill="#8f2c27" fontSize="10.5" fontWeight="700">{g.t}톱니</text>
            </g>
          ))}
          <text x="102" y="20" textAnchor="middle" fill="#2d6a5c" fontSize="12" fontWeight="700">↻ 시계방향 2바퀴</text>
          <text x="304" y="20" textAnchor="middle" fill="#8f2c27" fontSize="12" fontWeight="700">E = ? 방향 · ? 바퀴</text>
        </svg>
      );
    }

    if (key === 'tarot') {
      return (
        <svg viewBox="0 0 420 144" width="100%" height="136" style={{ display: 'block' }}>
          <rect x="26" y="14" width="90" height="116" rx="8" fill="#2c1d13" stroke="#d7ab54" strokeWidth="2.5" />
          <circle cx="71" cy="60" r="20" fill="#f2cf78" stroke="#c29540" strokeWidth="2" />
          <text x="71" y="106" textAnchor="middle" fill="#f7dea0" fontSize="11" fontWeight="700">XIX. 태양</text>
          {[
            ['?', '', '8'],
            ['5', '', '9'],
            ['6', '11', '4'],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`${r}-${c}`} transform={`translate(${175 + c * 62}, ${18 + r * 36})`}>
                <rect width="58" height="33" rx="4" fill={val === '?' ? '#fce4b8' : '#faf3e0'} stroke="#5c3d28" strokeWidth="2" />
                <text x="29" y="22" textAnchor="middle" fill={val === '?' ? '#8f2c27' : '#26180d'} fontSize="15" fontWeight="700">
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="268" y="139" textAnchor="middle" fill="#5c3d28" fontSize="11.5" fontWeight="700">가로 · 세로 · 대각선의 합이 모두 같습니다</text>
        </svg>
      );
    }

    if (key === 'ticket') {
      return (
        <svg viewBox="0 0 420 132" width="100%" height="126" style={{ display: 'block' }}>
          <rect x="22" y="24" width="84" height="84" rx="4" fill="#faf3e0" stroke="#4a311e" strokeWidth="2" />
          <line x1="64" y1="24" x2="64" y2="108" stroke="#8f2c27" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="64" y="124" textAnchor="middle" fill="#3e2a1a" fontSize="11">① 좌→우 반접기</text>

          <text x="128" y="70" fill="#5c3d28" fontSize="18" fontWeight="700">→</text>

          <rect x="152" y="24" width="44" height="84" rx="4" fill="#f3e2bc" stroke="#4a311e" strokeWidth="2" />
          <line x1="152" y1="66" x2="196" y2="66" stroke="#8f2c27" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="174" y="124" textAnchor="middle" fill="#3e2a1a" fontSize="11">② 상→하 반접기</text>

          <text x="224" y="70" fill="#5c3d28" fontSize="18" fontWeight="700">→</text>

          <rect x="262" y="34" width="66" height="66" rx="4" fill="#ebd29e" stroke="#4a311e" strokeWidth="2.5" />
          <circle cx="276" cy="48" r="6" fill="#26180d" />
          <circle cx="314" cy="86" r="6" fill="#26180d" />
          <text x="295" y="118" textAnchor="middle" fill="#8f2c27" fontSize="11.5" fontWeight="700">③ 좌상·우하 2곳 펀치!</text>
        </svg>
      );
    }

    if (key === 'pulley') {
      return (
        <svg viewBox="0 0 420 144" width="100%" height="136" style={{ display: 'block' }}>
          <rect x="40" y="10" width="340" height="10" fill="#4a311e" />
          <line x1="270" y1="20" x2="270" y2="42" stroke="#26180d" strokeWidth="3" />
          <circle cx="270" cy="48" r="16" fill="#d7ab54" stroke="#26180d" strokeWidth="2.4" />
          <text x="336" y="46" fill="#3e2a1a" fontSize="11.5" fontWeight="700">고정 도르래</text>
          <circle cx="170" cy="82" r="16" fill="#d7ab54" stroke="#26180d" strokeWidth="2.4" />
          <text x="95" y="84" fill="#2d6a5c" fontSize="11.5" fontWeight="700">움직 도르래</text>
          <path d="M154 20 L154 82 A16 16 0 0 0 186 82 L254 48 A16 16 0 0 1 286 48 L286 122" fill="none" stroke="#8f2c27" strokeWidth="2.6" />
          <text x="315" y="118" fill="#8f2c27" fontSize="13" fontWeight="700">당기는 힘 = ? N</text>
          <rect x="138" y="104" width="64" height="32" rx="4" fill="#5c3d28" stroke="#26180d" strokeWidth="2" />
          <text x="170" y="125" textAnchor="middle" fill="#faf3e0" fontSize="12.5" fontWeight="700">600 N</text>
        </svg>
      );
    }

    if (key === 'books') {
      return (
        <svg viewBox="0 0 420 138" width="100%" height="130" style={{ display: 'block' }}>
          <rect x="26" y="108" width="368" height="14" rx="3" fill="#5c3d28" stroke="#26180d" strokeWidth="2" />
          {[
            { x: 64, label: '태양', color: '#c4862c', sym: '☀' },
            { x: 146, label: '달', color: '#4c6d8c', sym: '☽' },
            { x: 228, label: '별', color: '#7a4b7d', sym: '★' },
            { x: 310, label: '안개', color: '#4b7a6f', sym: '☁' },
          ].map((book, idx) => (
            <g key={book.label} transform={`translate(${book.x}, 20)`}>
              <rect width="52" height="88" rx="5" fill={book.color} stroke="#26180d" strokeWidth="2.2" />
              <text x="26" y="42" textAnchor="middle" fill="#faf3e0" fontSize="18">{book.sym}</text>
              <text x="26" y="66" textAnchor="middle" fill="#faf3e0" fontSize="12" fontWeight="700">{book.label}</text>
              <text x="26" y="112" textAnchor="middle" fill="#3e2a1a" fontSize="11" fontWeight="700">? {idx + 1}번</text>
            </g>
          ))}
        </svg>
      );
    }

    if (key === 'candles') {
      const xs = [68, 114, 160, 206, 252, 298, 344];
      const blownOut = new Set([1, 3, 5]); // 3자루 꺼짐, 4자루 타오름
      return (
        <svg viewBox="0 0 420 140" width="100%" height="132" style={{ display: 'block' }}>
          {/* 밤 창문 배경 */}
          <rect x="24" y="10" width="372" height="106" rx="8" fill="#1e2938" stroke="#5c3d28" strokeWidth="3" />
          <line x1="210" y1="10" x2="210" y2="116" stroke="#5c3d28" strokeWidth="3" />
          {/* 창틀 바닥 */}
          <rect x="18" y="114" width="384" height="16" rx="4" fill="#6b462b" stroke="#26180d" strokeWidth="2" />
          {xs.map((x, i) => {
            const out = blownOut.has(i);
            return (
              <g key={i}>
                {/* 양초 몸통 */}
                <rect x={x - 10} y="66" width="20" height="48" rx="3" fill="#faf0d7" stroke="#6e5332" strokeWidth="1.6" />
                <line x1={x} y1="60" x2={x} y2="66" stroke="#26180d" strokeWidth="2" />
                {out ? (
                  <path
                    d={`M${x} 58 Q${x + 6} 46 ${x - 4} 34 Q${x + 4} 24 ${x + 8} 18`}
                    fill="none"
                    stroke="#b5c2cc"
                    strokeWidth="2.2"
                    strokeDasharray="4 3"
                  />
                ) : (
                  <>
                    <ellipse cx={x} cy="49" rx="7" ry="12" fill="#ff9e2c" opacity="0.85" />
                    <ellipse cx={x} cy="52" rx="4" ry="7" fill="#fff2a6" />
                  </>
                )}
              </g>
            );
          })}
        </svg>
      );
    }

    if (key === 'lanterns') {
      return (
        <svg viewBox="0 0 420 140" width="100%" height="132" style={{ display: 'block' }}>
          <rect x="202" y="12" width="16" height="118" rx="3" fill="#6b462b" stroke="#26180d" strokeWidth="2.2" />
          <polygon points="204,24 96,24 80,37 96,50 204,50" fill="#f7ebd0" stroke="#3e2a1a" strokeWidth="2" />
          <text x="148" y="41" textAnchor="middle" fill="#26180d" fontSize="13" fontWeight="700">A 푯말</text>
          <polygon points="216,42 324,42 340,55 324,68 216,68" fill="#f7ebd0" stroke="#3e2a1a" strokeWidth="2" />
          <text x="274" y="59" textAnchor="middle" fill="#26180d" fontSize="13" fontWeight="700">B 푯말</text>
          <polygon points="204,70 96,70 80,83 96,96 204,96" fill="#f7ebd0" stroke="#3e2a1a" strokeWidth="2" />
          <text x="148" y="87" textAnchor="middle" fill="#26180d" fontSize="13" fontWeight="700">C 푯말</text>
          <polygon points="216,90 324,90 340,103 324,116 216,116" fill="#f7ebd0" stroke="#3e2a1a" strokeWidth="2" />
          <text x="274" y="107" textAnchor="middle" fill="#26180d" fontSize="13" fontWeight="700">D 푯말</text>
        </svg>
      );
    }

    // 기본 테마 일러스트 카드 (과학 원리 / 레이튼 추리)
    const isScience = puzzle.category === 'science';
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          padding: '10px 14px',
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: '50%',
            background: isScience ? '#2d6a5c' : '#8f2c27',
            border: '2.5px solid #e7c678',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.7rem',
            flexShrink: 0,
          }}
        >
          {isScience ? '🔬' : '🧩'}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: isScience ? '#2d6a5c' : '#8f2c27' }}>
            {isScience
              ? `중학교 과학 원리 · ${puzzle.scienceTopic ?? '과학 탐구'}`
              : `${puzzle.chapterLabel} · 논리 추리 수수께끼`}
          </div>
          <div style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--ink-dark)', marginTop: 2 }}>
            No.{puzzle.number} {puzzle.title}
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginTop: 2 }}>
            발견 장소: {puzzle.locationName} (우측 패널에서 조작·풀이하거나 메모장을 활용해 보세요!)
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: '100%',
        borderRadius: 10,
        border: '1.5px solid var(--brass-dark)',
        background: 'linear-gradient(180deg, #efe0bd 0%, #e1ca9a 100%)',
        padding: '8px 12px',
        boxShadow: 'inset 0 0 18px rgba(112, 78, 32, 0.22)',
      }}
    >
      {renderSvg()}
    </div>
  );
};
