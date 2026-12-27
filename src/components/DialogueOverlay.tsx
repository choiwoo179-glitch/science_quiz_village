import React, { useEffect, useState } from 'react';
import { ChevronDown, FastForward } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { CHARACTERS } from '../data/characters';
import { DialogueLine, DialogueScript, Expression } from '../types/game';
import { CharacterPortrait } from './CharacterPortrait';

interface DialogueOverlayProps {
  script: DialogueScript;
  onFinish: (lastLine: DialogueLine) => void;
  onLineFlag?: (flag: string) => void;
}

interface StageActor {
  characterId: string;
  expression: Expression;
}

export const DialogueOverlay: React.FC<DialogueOverlayProps> = ({
  script,
  onFinish,
  onLineFlag,
}) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);
  const [leftActor, setLeftActor] = useState<StageActor | null>(null);
  const [rightActor, setRightActor] = useState<StageActor | null>(null);

  const currentLine = script.lines[lineIndex];
  const fullText = currentLine?.text ?? '';
  const isDoneTyping = visibleChars >= fullText.length;

  useEffect(() => {
    setLineIndex(0);
    setVisibleChars(0);
    setLeftActor(null);
    setRightActor(null);
  }, [script.id]);

  // 현재 대사의 캐릭터 스탠딩 배치 및 플래그 처리
  useEffect(() => {
    if (!currentLine) return;
    if (currentLine.setFlag && onLineFlag) {
      onLineFlag(currentLine.setFlag);
    }

    if (currentLine.speakerId && CHARACTERS[currentLine.speakerId]) {
      const actor: StageActor = {
        characterId: currentLine.speakerId,
        expression: currentLine.expression ?? 'neutral',
      };
      if (currentLine.position === 'right') {
        setRightActor(actor);
      } else {
        setLeftActor(actor);
      }
    }
    setVisibleChars(0);
  }, [lineIndex, script.id]);

  // 타자기 효과 + 언더테일 스타일 반복 대사 사운드
  useEffect(() => {
    if (!currentLine) return;
    if (visibleChars >= fullText.length) return;
    const timer = window.setTimeout(() => {
      const nextChar = fullText[visibleChars];
      if (nextChar && !/[\s.,!?…"'"'()·\-]/.test(nextChar) && visibleChars % 2 === 0) {
        const profile = currentLine.speakerId
          ? CHARACTERS[currentLine.speakerId]?.voiceProfile ?? 'narrator'
          : 'narrator';
        soundEngine.playVoiceBlip(profile);
      }
      setVisibleChars((c) => c + 1);
    }, 28);
    return () => window.clearTimeout(timer);
  }, [visibleChars, fullText, currentLine]);

  if (!currentLine) return null;

  const speaker = currentLine.speakerId ? CHARACTERS[currentLine.speakerId] : null;
  const speakerName = currentLine.speakerNameOverride ?? speaker?.name ?? null;
  const activeSide = currentLine.speakerId
    ? currentLine.position === 'right'
      ? 'right'
      : 'left'
    : null;

  const handleAdvance = () => {
    if (!isDoneTyping) {
      setVisibleChars(fullText.length);
      return;
    }

    if (lineIndex + 1 < script.lines.length) {
      setLineIndex((idx) => idx + 1);
    } else {
      onFinish(currentLine);
    }
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    // 모든 대사의 플래그를 반영하고 마지막 대사 기준으로 종료
    script.lines.forEach((line) => {
      if (line.setFlag && onLineFlag) onLineFlag(line.setFlag);
    });
    const triggerLine =
      script.lines.find((l) => l.triggerPuzzleId || l.moveToSceneId) ??
      script.lines[script.lines.length - 1];
    onFinish(triggerLine);
  };

  return (
    <div className="dialogue-layer" onClick={handleAdvance} role="dialog" aria-label="대화창">
      {/* 스킵 버튼 */}
      <div
        style={{
          position: 'absolute',
          top: 14,
          right: 16,
          zIndex: 10,
        }}
      >
        <button className="btn-wood" onClick={handleSkip} title="대화 건너뛰기">
          <FastForward size={14} />
          건너뛰기 ({lineIndex + 1}/{script.lines.length})
        </button>
      </div>

      {/* 좌/우 스탠딩 캐릭터 무대 */}
      <div className="portraits-stage">
        <div
          className={`portrait-slot ${
            leftActor ? (activeSide === 'left' ? 'active' : 'inactive') : ''
          }`}
        >
          {leftActor && CHARACTERS[leftActor.characterId] && (
            <CharacterPortrait
              character={CHARACTERS[leftActor.characterId]}
              expression={leftActor.expression}
            />
          )}
        </div>

        <div
          className={`portrait-slot ${
            rightActor ? (activeSide === 'right' ? 'active' : 'inactive') : ''
          }`}
        >
          {rightActor && CHARACTERS[rightActor.characterId] && (
            <CharacterPortrait
              character={CHARACTERS[rightActor.characterId]}
              expression={rightActor.expression}
            />
          )}
        </div>
      </div>

      {/* 하단 대화창 */}
      <div className="dialogue-box-wrap">
        {speakerName && (
          <div
            className="dialogue-speaker-tag"
            style={{
              borderTopColor: speaker?.accentColor ?? 'var(--brass)',
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                background: speaker?.accentColor ?? 'var(--brass-bright)',
                display: 'inline-block',
              }}
            />
            {speakerName}
            {speaker && (
              <span style={{ fontSize: '0.94rem', opacity: 0.78, fontWeight: 400 }}>
                {speaker.title.split(' (')[0]}
              </span>
            )}
          </div>
        )}

        <div className="dialogue-box">
          <div className="dialogue-text">{fullText.slice(0, visibleChars)}</div>

          <div className="dialogue-next-indicator">
            {isDoneTyping ? (
              <>
                <span>{currentLine.triggerPuzzleId ? '수수께끼로' : '다음'}</span>
                <ChevronDown size={15} />
              </>
            ) : (
              <span>클릭하여 모두 보기</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
