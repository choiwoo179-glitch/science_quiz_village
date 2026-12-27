import React from 'react';
import { Compass, Lock, MapPin, Sparkles, X } from 'lucide-react';
import { SCENE_LIST } from '../data/scenes';

interface MapModalProps {
  currentSceneId: string;
  foundCoinIds: string[];
  flags: string[];
  authorMode: boolean;
  isEndingClear: boolean;
  onSelectScene: (sceneId: string) => void;
  onClose: () => void;
}

const ZONES: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];

export const MapModal: React.FC<MapModalProps> = ({
  currentSceneId,
  foundCoinIds,
  flags,
  authorMode,
  isEndingClear,
  onSelectScene,
  onClose,
}) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card parchment-surface"
        style={{ maxWidth: 940 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '16px 20px',
            background: 'linear-gradient(180deg, #3c2617 0%, #24160e 100%)',
            borderBottom: '2px solid var(--brass)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: 'var(--parchment-light)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.22rem' }}>
            <Compass size={20} color="#e7c678" />
            엘즈업 마을 전체 지도 (12개 장소 · 힌트 코인 {foundCoinIds.length} / 50)
          </div>
          <button className="btn-wood" style={{ padding: '6px 12px' }} onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: 18, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {ZONES.map((zoneKey) => {
            const zoneScenes = SCENE_LIST.filter((s) => s.zone === zoneKey);
            if (!zoneScenes.length) return null;
            return (
              <div key={zoneKey}>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    fontSize: '1.08rem',
                    color: 'var(--crimson)',
                    marginBottom: 8,
                    paddingBottom: 4,
                    borderBottom: '1.5px solid rgba(122, 88, 31, 0.35)',
                  }}
                >
                  {zoneScenes[0].zoneTitle}
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                    gap: 10,
                  }}
                >
                  {zoneScenes.map((scene) => {
                    const isCurrent = scene.id === currentSceneId;
                    const isLocked = Boolean(scene.unlockFlag && !flags.includes(scene.unlockFlag) && !authorMode);
                    const bgThumb =
                      isEndingClear && scene.endingBackgroundImage
                        ? scene.endingBackgroundImage
                        : scene.backgroundImage;
                    const coinsLeft = scene.hotspots.filter(
                      (h) => h.kind === 'hint_coin' && !foundCoinIds.includes(h.id)
                    ).length;

                    return (
                      <button
                        key={scene.id}
                        disabled={isLocked}
                        onClick={() => {
                          if (isLocked) return;
                          onSelectScene(scene.id);
                          onClose();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          padding: 10,
                          borderRadius: 12,
                          border: isCurrent
                            ? '2.5px solid #8f2c27'
                            : isLocked
                            ? '1.5px dashed rgba(122, 88, 31, 0.45)'
                            : '1.5px solid var(--brass-dark)',
                          background: isCurrent
                            ? '#fff7e2'
                            : isLocked
                            ? 'rgba(62, 42, 26, 0.1)'
                            : 'rgba(255, 250, 236, 0.78)',
                          opacity: isLocked ? 0.68 : 1,
                          cursor: isLocked ? 'not-allowed' : 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <img
                          src={bgThumb}
                          alt={scene.name}
                          style={{
                            width: 112,
                            height: 64,
                            objectFit: 'cover',
                            borderRadius: 8,
                            border: '1.5px solid var(--brass-dark)',
                            filter: isLocked ? 'grayscale(0.75) brightness(0.65)' : 'none',
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            style={{
                              fontFamily: 'var(--font-serif)',
                              fontWeight: 700,
                              fontSize: '1.08rem',
                              color: 'var(--ink-dark)',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 5,
                              flexWrap: 'wrap',
                            }}
                          >
                            {isLocked ? (
                              <Lock size={14} color="#7a581f" />
                            ) : (
                              <MapPin size={14} color={isCurrent ? '#8f2c27' : '#7a581f'} />
                            )}
                            <span>{scene.name}</span>
                            {isCurrent && (
                              <span
                                style={{
                                  fontSize: '0.78rem',
                                  padding: '2px 8px',
                                  borderRadius: 999,
                                  background: '#8f2c27',
                                  color: '#faf3e0',
                                }}
                              >
                                현재
                              </span>
                            )}
                            {isLocked && (
                              <span
                                style={{
                                  fontSize: '0.76rem',
                                  padding: '2px 7px',
                                  borderRadius: 999,
                                  background: '#5c4632',
                                  color: '#faf3e0',
                                }}
                              >
                                잠김
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: 3 }}>
                            {isLocked ? (
                              scene.lockMessage ?? '선행 수수께끼를 해결하면 열립니다.'
                            ) : (
                              <>
                                <Sparkles size={12} style={{ verticalAlign: -1, marginRight: 3 }} />
                                남은 코인: <strong>{coinsLeft}개</strong>
                              </>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
