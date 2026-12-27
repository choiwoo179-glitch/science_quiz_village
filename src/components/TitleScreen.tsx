import React from 'react';
import { BookOpen, Compass, Play, RotateCcw, Sparkles } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';

interface TitleScreenProps {
  hasExistingSave: boolean;
  totalPicarats: number;
  solvedCount: number;
  totalPuzzles: number;
  onStartNew: () => void;
  onContinue: () => void;
  onQuickPuzzleDemo: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  hasExistingSave,
  totalPicarats,
  solvedCount,
  totalPuzzles,
  onStartNew,
  onContinue,
  onQuickPuzzleDemo,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `linear-gradient(180deg, rgba(18, 11, 7, 0.42) 0%, rgba(18, 11, 7, 0.82) 100%), url(./assets/bg-square.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '18px 24px',
        textAlign: 'center',
        gap: 12,
      }}
    >
      {/* 투명 배경 타이틀 배너 ("사이언스 퍼즐 빌리지" 2단 로고) */}
      <img
        src="./assets/title-banner.webp"
        alt="사이언스 퍼즐 빌리지"
        style={{
          width: 'min(78%, 540px)',
          maxHeight: '42%',
          objectFit: 'contain',
          display: 'block',
          filter: 'drop-shadow(0 12px 26px rgba(0,0,0,0.62))',
        }}
      />

      {/* 메인 메뉴 양피지 카드 */}
      <div
        className="parchment-surface"
        style={{
          maxWidth: 680,
          width: '94%',
          padding: 'clamp(18px, 2.8vw, 28px) clamp(20px, 3.2vw, 38px)',
          borderRadius: 16,
          position: 'relative',
        }}
      >
        <p
          style={{
            margin: '0 auto 18px',
            maxWidth: 560,
            fontFamily: 'var(--font-serif)',
            fontSize: '1.14rem',
            lineHeight: 1.6,
            color: 'var(--ink-body)',
          }}
        >
          안개 낀 마을을 탐색하며 숨겨진 단서와 수수께끼를 풀어가는
          앤티크 추리 퍼즐 어드벤처입니다.
        </p>

        {/* 버튼 그룹 */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            justifyContent: 'center',
            marginBottom: 14,
          }}
        >
          {hasExistingSave && (
            <button
              className="btn-brass"
              onClick={() => {
                soundEngine.playDiscover();
                onContinue();
              }}
              style={{ minWidth: 158 }}
            >
              <Play size={16} />
              이야기 이어하기
            </button>
          )}

          <button
            className={hasExistingSave ? 'btn-wood' : 'btn-brass'}
            onClick={() => {
              soundEngine.playDiscover();
              onStartNew();
            }}
            style={{ minWidth: 158 }}
          >
            {hasExistingSave ? <RotateCcw size={15} /> : <Compass size={16} />}
            {hasExistingSave ? '처음부터 새로 시작' : '탐색 시작하기'}
          </button>

          <button
            className="btn-wood"
            onClick={() => {
              soundEngine.playPuzzleTap(2);
              onQuickPuzzleDemo();
            }}
          >
            <BookOpen size={15} />
            수수께끼 바로 체험
          </button>
        </div>

        {/* 진행 현황 바 */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            padding: '8px 18px',
            borderRadius: 999,
            background: 'rgba(122, 88, 31, 0.14)',
            border: '1px solid rgba(122, 88, 31, 0.35)',
            fontSize: '1.02rem',
            fontFamily: 'var(--font-serif)',
            color: 'var(--ink-body)',
          }}
        >
          <span>
            <Sparkles size={13} style={{ verticalAlign: -2, marginRight: 4 }} />
            해결한 수수께끼: <strong>{solvedCount}</strong> / {totalPuzzles}
          </span>
          <span>·</span>
          <span>
            누적 피카라트: <strong>{totalPicarats} P</strong>
          </span>
        </div>
      </div>
    </div>
  );
};
