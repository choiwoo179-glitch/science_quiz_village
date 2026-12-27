import React from 'react';
import { Character, Expression } from '../types/game';

interface CharacterPortraitProps {
  character: Character;
  expression?: Expression;
  size?: 'large' | 'mini';
}

/**
 * 캐릭터 스탠딩 / 초상화 컴포넌트
 * - `character.expressions[expression]` 또는 `neutral` 이미지 경로가 있으면 창작 이미지를 그대로 렌더링합니다.
 * - 이미지가 아직 없을 때는 레이튼 감성의 클래식 실루엣 & 표정 SVG 템플릿을 보여줍니다.
 */
export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  character,
  expression = 'neutral',
  size = 'large',
}) => {
  const customImage =
    character.expressions?.[expression] ??
    (expression === 'thinking' ? character.expressions?.curious : undefined) ??
    character.expressions?.neutral;

  if (customImage) {
    return (
      <img
        src={customImage}
        alt={`${character.name} (${expression})`}
        style={{
          width: size === 'mini' ? 54 : '100%',
          height: size === 'mini' ? 54 : 'auto',
          maxWidth: size === 'mini' ? 54 : 270,
          maxHeight: size === 'mini' ? 54 : 290,
          objectFit: 'contain',
          display: 'block',
          filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.58))',
        }}
      />
    );
  }

  const eyeStyle = () => {
    switch (expression) {
      case 'happy':
        return (
          <>
            <path d="M84 118 Q90 112 96 118" stroke="#26180d" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M114 118 Q120 112 126 118" stroke="#26180d" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        );
      case 'surprised':
        return (
          <>
            <circle cx="90" cy="117" r="4.5" fill="#26180d" />
            <circle cx="120" cy="117" r="4.5" fill="#26180d" />
            <path d="M83 107 Q90 102 97 107" stroke="#26180d" strokeWidth="2.2" fill="none" />
            <path d="M113 107 Q120 102 127 107" stroke="#26180d" strokeWidth="2.2" fill="none" />
          </>
        );
      case 'thinking':
        return (
          <>
            <circle cx="91" cy="118" r="3" fill="#26180d" />
            <circle cx="121" cy="118" r="3" fill="#26180d" />
            <line x1="83" y1="109" x2="97" y2="112" stroke="#26180d" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="113" y1="112" x2="127" y2="108" stroke="#26180d" strokeWidth="2.4" strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            <circle cx="90" cy="118" r="3.2" fill="#26180d" />
            <circle cx="120" cy="118" r="3.2" fill="#26180d" />
          </>
        );
    }
  };

  const mouthStyle = () => {
    switch (expression) {
      case 'happy':
        return <path d="M96 135 Q105 144 114 135" stroke="#26180d" strokeWidth="2.6" fill="none" strokeLinecap="round" />;
      case 'surprised':
        return <ellipse cx="105" cy="137" rx="4.5" ry="6" fill="#26180d" />;
      case 'thinking':
        return <path d="M99 138 Q106 135 112 138" stroke="#26180d" strokeWidth="2.4" fill="none" strokeLinecap="round" />;
      default:
        return <path d="M98 136 Q105 139 112 136" stroke="#26180d" strokeWidth="2.4" fill="none" strokeLinecap="round" />;
    }
  };

  const preset = character.silhouettePreset;

  return (
    <div
      style={{
        width: size === 'mini' ? 54 : '100%',
        maxWidth: size === 'mini' ? 54 : 235,
        position: 'relative',
      }}
    >
      <svg viewBox="0 0 210 250" width="100%" height="100%" style={{ display: 'block' }}>
        <defs>
          <radialGradient id={`halo-${character.id}`} cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor={character.accentColor} stopOpacity="0.32" />
            <stop offset="100%" stopColor={character.accentColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        {size === 'large' && <circle cx="105" cy="128" r="95" fill={`url(#halo-${character.id})`} />}

        {/* 망토 / 상의 */}
        <path
          d="M42 248 C46 184, 72 162, 105 162 C138 162, 164 184, 168 248 Z"
          fill={preset === 'gentleman' ? '#3a271c' : preset === 'apprentice' ? '#2c4f4a' : preset === 'clockmaker' ? '#513429' : '#43304f'}
          stroke="#1a110b"
          strokeWidth="3"
        />
        {/* 셔츠 & 넥타이/스카프 */}
        <path d="M90 163 L105 196 L120 163 Z" fill="#f4ead2" stroke="#1a110b" strokeWidth="2" />
        <path d="M101 168 L109 168 L112 204 L105 212 L98 204 Z" fill={character.accentColor} stroke="#1a110b" strokeWidth="1.8" />

        {/* 목과 얼굴 */}
        <rect x="96" y="146" width="18" height="22" rx="6" fill="#eed6b8" stroke="#1a110b" strokeWidth="2.2" />
        <ellipse cx="105" cy="120" rx="34" ry="38" fill="#f5e1c5" stroke="#1a110b" strokeWidth="2.8" />

        {/* 프리셋별 모자 / 헤어스타일 / 소품 */}
        {preset === 'gentleman' && (
          <>
            {/* 클래식 실크햇 */}
            <ellipse cx="105" cy="86" rx="52" ry="9" fill="#231914" stroke="#120b08" strokeWidth="2.5" />
            <path d="M71 84 L77 24 L133 24 L139 84 Z" fill="#2b1e18" stroke="#120b08" strokeWidth="2.5" />
            <rect x="74" y="68" width="62" height="12" fill="#8f2c27" stroke="#120b08" strokeWidth="2" />
          </>
        )}

        {preset === 'apprentice' && (
          <>
            {/* 베레모 / 헌팅캡 */}
            <path d="M66 96 C64 62, 146 58, 146 96 Z" fill="#3a6b63" stroke="#1a110b" strokeWidth="2.6" />
            <path d="M72 95 C95 86, 128 87, 152 98 C134 102, 94 102, 72 95 Z" fill="#254842" stroke="#1a110b" strokeWidth="2.2" />
            <path d="M71 96 C66 116, 68 134, 76 144" stroke="#5b3a24" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M139 96 C144 116, 142 134, 134 144" stroke="#5b3a24" strokeWidth="7" strokeLinecap="round" fill="none" />
          </>
        )}

        {preset === 'clockmaker' && (
          <>
            {/* 시계공 모자 + 황동 고글 */}
            <path d="M68 95 C72 64, 138 64, 142 95 Z" fill="#5e3e2c" stroke="#1a110b" strokeWidth="2.5" />
            <circle cx="88" cy="86" r="11" fill="#e7c678" stroke="#2a1b12" strokeWidth="3" />
            <circle cx="122" cy="86" r="11" fill="#e7c678" stroke="#2a1b12" strokeWidth="3" />
            <circle cx="88" cy="86" r="6" fill="#9bc2be" />
            <circle cx="122" cy="86" r="6" fill="#9bc2be" />
            <path d="M84 144 Q105 156 126 144" stroke="#d9d0c1" strokeWidth="7" fill="none" strokeLinecap="round" />
          </>
        )}

        {preset === 'scholar' && (
          <>
            {/* 업스타일 헤어 + 둥근 안경 */}
            <circle cx="105" cy="64" r="22" fill="#3b263e" stroke="#1a110b" strokeWidth="2.4" />
            <path d="M69 102 C72 68, 138 68, 141 102 C126 88, 84 88, 69 102 Z" fill="#3b263e" stroke="#1a110b" strokeWidth="2.4" />
            <circle cx="90" cy="118" r="11" fill="none" stroke="#c29540" strokeWidth="2.4" />
            <circle cx="120" cy="118" r="11" fill="none" stroke="#c29540" strokeWidth="2.4" />
            <line x1="101" y1="118" x2="109" y2="118" stroke="#c29540" strokeWidth="2.4" />
          </>
        )}

        {eyeStyle()}
        {mouthStyle()}
      </svg>

      {size === 'large' && (
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '2px 9px',
            borderRadius: 999,
            background: 'rgba(26, 17, 11, 0.8)',
            border: '1px solid rgba(231, 198, 120, 0.45)',
            fontSize: '0.68rem',
            color: 'var(--parchment)',
            whiteSpace: 'nowrap',
            opacity: 0.85,
          }}
        >
          {character.name}
        </div>
      )}
    </div>
  );
};
