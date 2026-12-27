import React, { useRef, useState } from 'react';
import {
  Briefcase,
  Coins,
  Compass,
  Copy,
  Eye,
  Footprints,
  HelpCircle,
  MessageCircle,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { CHARACTERS } from '../data/characters';
import { SCENES } from '../data/scenes';
import { GameSaveState, Hotspot, Scene } from '../types/game';
import { CharacterPortrait } from './CharacterPortrait';

interface ExplorationViewProps {
  scene: Scene;
  gameState: GameSaveState;
  totalPicarats: number;
  authorMode: boolean;
  onToggleAuthorMode: () => void;
  onHotspotClick: (hotspot: Hotspot, clickPercent: { x: number; y: number }) => void;
  onOpenTrunk: () => void;
  onOpenMap: () => void;
  inspectMessage: { title: string; text: string } | null;
  onClearInspect: () => void;
  coinPop: { id: string; x: number; y: number } | null;
  isDialogueActive: boolean;
}

export const ExplorationView: React.FC<ExplorationViewProps> = ({
  scene,
  gameState,
  totalPicarats,
  authorMode,
  onToggleAuthorMode,
  onHotspotClick,
  onOpenTrunk,
  onOpenMap,
  inspectMessage,
  onClearInspect,
  coinPop,
  isDialogueActive,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 50,
    y: 50,
    visible: false,
  });
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);
  const [pickedCoord, setPickedCoord] = useState<{ x: number; y: number } | null>(null);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const isEndingClear = gameState.flags.includes('ending_clear');
  const activeBg =
    isEndingClear && scene.endingBackgroundImage
      ? scene.endingBackgroundImage
      : scene.backgroundImage;

  const visibleHotspots = scene.hotspots.filter((h) => {
    if (h.requiredFlag && !gameState.flags.includes(h.requiredFlag)) return false;
    if (h.hiddenWhenFlag && gameState.flags.includes(h.hiddenWhenFlag)) return false;
    if (h.kind === 'hint_coin' && gameState.foundCoinIds.includes(h.id)) return false;
    return true;
  });

  const remainingCoinsInScene = scene.hotspots.filter(
    (h) => h.kind === 'hint_coin' && !gameState.foundCoinIds.includes(h.id)
  ).length;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDialogueActive) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorPos({ x, y, visible: true });
  };

  const handleBackgroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDialogueActive) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);

    if (authorMode) {
      setPickedCoord({ x, y });
    }
    if (inspectMessage) {
      onClearInspect();
    }
  };

  const copyCoordSnippet = () => {
    if (!pickedCoord) return;
    const snippet = `{ id: 'new-hotspot', label: '새 포인트', x: ${Math.max(0, pickedCoord.x - 5)}, y: ${Math.max(0, pickedCoord.y - 5)}, width: 10, height: 12, kind: 'inspect', inspectText: '여기에 설명을 적으세요.' },`;
    navigator.clipboard?.writeText(snippet);
    setCopiedNotice(true);
    window.setTimeout(() => setCopiedNotice(false), 1600);
  };

  const renderBadgeIcon = (hotspot: Hotspot) => {
    if (hotspot.kind === 'move') return <Footprints size={13} />;
    if (hotspot.kind === 'npc') return <MessageCircle size={13} />;
    if (hotspot.kind === 'puzzle') return <HelpCircle size={13} />;
    return <Eye size={13} />;
  };

  return (
    <div
      ref={stageRef}
      style={{
        position: 'absolute',
        inset: 0,
        cursor: !isDialogueActive && !authorMode ? 'none' : 'crosshair',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursorPos((p) => ({ ...p, visible: false }))}
      onClick={handleBackgroundClick}
    >
      {/* 씬 배경 일러스트 (엔딩 달성 시 황금빛 햇살 댐으로 자동 전환) */}
      <div
        className="scene-bg"
        style={{
          backgroundImage: `url(${activeBg}), ${scene.fallbackGradient}`,
        }}
      />
      <div className="scene-vignette" />

      {/* 상단 HUD */}
      {!isDialogueActive && (
        <div className="explore-hud-top">
          <div className="location-plaque">
            <div className="location-chapter">{scene.chapter}</div>
            <div className="location-name">
              {isEndingClear && scene.id === 'elzup-dam' ? '12. 햇살이 돌아온 엘즈업 댐 ✨' : scene.name}
            </div>
            <div
              style={{
                fontSize: '0.92rem',
                color: 'var(--parchment-dark)',
                marginTop: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Sparkles size={15} color="#e7c678" />
              숨겨진 힌트 코인: <strong>{remainingCoinsInScene}개</strong> 남음
            </div>
          </div>

          <div className="hud-pill-group">
            <div className="stat-badge" title="보유 중인 힌트 코인">
              <Coins size={15} color="#f5cc66" />
              <span>{gameState.hintCoins}</span>
            </div>
            <div className="stat-badge" title="누적 피카라트 점수">
              <Sparkles size={15} color="#7fe0c3" />
              <span>{totalPicarats} P</span>
            </div>
            <button className="btn-wood" onClick={onOpenMap}>
              <Compass size={15} />
              이동
            </button>
            <button className="btn-brass" onClick={onOpenTrunk}>
              <Briefcase size={15} />
              트렁크
            </button>
            <button
              className={`btn-wood ${authorMode ? 'active' : ''}`}
              onClick={onToggleAuthorMode}
              title="창작자용 핫스팟 영역 & 좌표 피커 켜기/끄기"
            >
              <Wrench size={14} />
              제작자 모드
            </button>
          </div>
        </div>
      )}

      {/* 탐색 핫스팟 영역들 (대화 중에는 숨겨 스탠딩 캐릭터에 집중) */}
      {!isDialogueActive && visibleHotspots.map((hotspot) => {
        const isSolvedPuzzle =
          hotspot.puzzleId && gameState.puzzles[hotspot.puzzleId]?.solved;
        const npc = hotspot.npcCharacterId ? CHARACTERS[hotspot.npcCharacterId] : null;
        const isSilentCoin = hotspot.kind === 'hint_coin' && !authorMode;
        const targetScene = hotspot.kind === 'move' && hotspot.targetSceneId ? SCENES[hotspot.targetSceneId] : null;
        const requiredUnlock = hotspot.unlockFlag ?? targetScene?.unlockFlag;
        const isLocked = Boolean(requiredUnlock && !gameState.flags.includes(requiredUnlock) && !authorMode);

        return (
          <div
            key={hotspot.id}
            className={`hotspot-zone ${
              authorMode
                ? hotspot.kind === 'hint_coin'
                  ? 'author-coin'
                  : 'author-visible'
                : isSilentCoin
                ? 'hotspot-silent-coin'
                : ''
            }`}
            style={{
              left: `${hotspot.x}%`,
              top: `${hotspot.y}%`,
              width: `${hotspot.width}%`,
              height: `${hotspot.height}%`,
            }}
            onMouseEnter={() => {
              if (!isSilentCoin) setHoveredHotspotId(hotspot.id);
            }}
            onMouseLeave={() => {
              if (!isSilentCoin) setHoveredHotspotId(null);
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (isDialogueActive) return;
              const rect = stageRef.current?.getBoundingClientRect();
              const cx = rect ? ((e.clientX - rect.left) / rect.width) * 100 : hotspot.x + hotspot.width / 2;
              const cy = rect ? ((e.clientY - rect.top) / rect.height) * 100 : hotspot.y + hotspot.height / 2;
              onHotspotClick(hotspot, { x: cx, y: cy });
            }}
          >
            {/* NPC 마커 (캐릭터가 광장에 서 있을 때) */}
            {hotspot.kind === 'npc' && npc && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  pointerEvents: 'none',
                  opacity: isLocked ? 0.65 : 1,
                }}
              >
                <div
                  style={{
                    width: 66,
                    height: 66,
                    borderRadius: '50%',
                    border: '2.5px solid var(--brass-bright)',
                    background: 'radial-gradient(circle, rgba(64,40,24,0.95) 0%, rgba(25,15,9,0.95) 100%)',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.65), 0 0 18px rgba(231,198,120,0.35)',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CharacterPortrait
                    character={npc}
                    expression={isSolvedPuzzle ? 'happy' : hotspot.npcExpression ?? 'neutral'}
                    size="mini"
                  />
                </div>
                <div
                  style={{
                    marginTop: 4,
                    padding: '4px 12px',
                    borderRadius: 999,
                    background: 'rgba(26, 17, 11, 0.94)',
                    border: '1.5px solid var(--brass)',
                    color: 'var(--brass-bright)',
                    fontSize: '0.94rem',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {isLocked ? '🔒 ' : isSolvedPuzzle ? '✓ ' : '❗ '}
                  {npc.name}
                </div>
              </div>
            )}

            {/* 이동 / 표시 배지 */}
            {hotspot.showBadge && hotspot.kind !== 'npc' && (
              <div className={`hotspot-badge ${isLocked ? 'locked' : ''}`}>
                {renderBadgeIcon(hotspot)}
                <span>{isLocked ? `🔒 ${hotspot.label}` : hotspot.label}</span>
              </div>
            )}

            {/* 호버 툴팁 (힌트 코인은 제작자 모드일 때만 라벨 노출) */}
            {(hotspot.kind !== 'hint_coin' || authorMode) && (
              <div className="hotspot-tooltip">
                {hotspot.kind === 'hint_coin'
                  ? `🪙 숨겨진 코인: ${hotspot.label}`
                  : isLocked
                  ? `🔒 ${hotspot.label} (잠김)`
                  : hotspot.label}
                {!isLocked && hotspot.puzzleId && (isSolvedPuzzle ? ' (해결됨)' : ' · 수수께끼')}
              </div>
            )}
          </div>
        );
      })}

      {/* 힌트 코인 발견 팝업 애니메이션 */}
      {coinPop && (
        <div
          key={coinPop.id}
          className="coin-pop"
          style={{ left: `${coinPop.x}%`, top: `${coinPop.y}%` }}
        >
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 30% 30%, #fff2b2, #d89f2c 65%, #8a5e12)',
              border: '2.5px solid #fff5cc',
              boxShadow: '0 0 24px rgba(255, 215, 92, 0.95)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#2c1807',
            }}
          >
            <Coins size={24} />
          </div>
          <div
            style={{
              padding: '5px 14px',
              borderRadius: 999,
              background: 'rgba(26, 17, 11, 0.94)',
              border: '1.5px solid #f7d678',
              color: '#ffe596',
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: '1.05rem',
              whiteSpace: 'nowrap',
            }}
          >
            힌트 코인 발견! +1
          </div>
        </div>
      )}

      {/* 제작자 모드 좌표 피커 도우미 바 */}
      {authorMode && !isDialogueActive && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'absolute',
            left: 14,
            bottom: 14,
            zIndex: 32,
            padding: '8px 14px',
            borderRadius: 10,
            background: 'rgba(20, 13, 8, 0.92)',
            border: '1.5px solid var(--brass-bright)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: '0.8rem',
          }}
        >
          <span style={{ color: 'var(--brass-bright)', fontWeight: 700 }}>
            제작자 모드 ON
          </span>
          <span style={{ color: 'var(--parchment)' }}>
            {pickedCoord
              ? `클릭 좌표: x=${pickedCoord.x}%, y=${pickedCoord.y}%`
              : '배경 아무 곳이나 클릭해 핫스팟 좌표(%)를 확인하세요'}
          </span>
          {pickedCoord && (
            <button className="btn-brass" style={{ padding: '4px 10px', fontSize: '0.76rem' }} onClick={copyCoordSnippet}>
              <Copy size={13} />
              {copiedNotice ? '복사됨!' : '코드 복사'}
            </button>
          )}
        </div>
      )}

      {/* 단순 조사 결과 토스트 */}
      {inspectMessage && !isDialogueActive && (
        <div
          className="inspect-toast"
          onClick={(e) => {
            e.stopPropagation();
            onClearInspect();
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              color: 'var(--brass-bright)',
              fontSize: '1.16rem',
              marginBottom: 6,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span>🔎 {inspectMessage.title}</span>
            <span style={{ fontSize: '0.9rem', opacity: 0.78 }}>클릭하여 닫기</span>
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.24rem',
              lineHeight: 1.55,
              color: 'var(--parchment-light)',
            }}
          >
            {inspectMessage.text}
          </div>
        </div>
      )}

      {/* 레이튼 스타일 돋보기 커서 */}
      {!isDialogueActive && !authorMode && cursorPos.visible && (
        <div
          className={`magnifier-cursor ${hoveredHotspotId ? 'hot' : ''}`}
          style={{
            left: `${cursorPos.x}%`,
            top: `${cursorPos.y}%`,
          }}
        >
          <Search
            size={hoveredHotspotId ? 20 : 16}
            color={hoveredHotspotId ? '#ffe596' : 'rgba(250, 243, 224, 0.85)'}
          />
        </div>
      )}
    </div>
  );
};
