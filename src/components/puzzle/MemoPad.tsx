import React, { useEffect, useRef, useState } from 'react';
import { Eraser, PenTool, Trash2, X } from 'lucide-react';

interface MemoPadProps {
  puzzleId: string;
  savedDataUrl?: string;
  onSaveDataUrl: (puzzleId: string, dataUrl: string) => void;
  onClose: () => void;
}

const PEN_COLORS = [
  { name: '잉크', value: '#26180d' },
  { name: '붉은 펜', value: '#b83227' },
  { name: '파란 펜', value: '#1e5288' },
  { name: '황금 펜', value: '#c4861e' },
];

export const MemoPad: React.FC<MemoPadProps> = ({
  puzzleId,
  savedDataUrl,
  onSaveDataUrl,
  onClose,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [color, setColor] = useState(PEN_COLORS[0].value);
  const [lineWidth, setLineWidth] = useState(2.5);
  const [isEraser, setIsEraser] = useState(false);

  // 캔버스 크기 초기화 및 저장된 필기 복원
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const resizeAndRestore = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(dpr, dpr);

      if (savedDataUrl) {
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, 0, 0, rect.width, rect.height);
        };
        img.src = savedDataUrl;
      }
    };

    resizeAndRestore();
    window.addEventListener('resize', resizeAndRestore);
    return () => window.removeEventListener('resize', resizeAndRestore);
  }, [puzzleId]);

  const getLocalPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pos = getLocalPos(e);
    lastPointRef.current = pos;

    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.beginPath();
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.fillStyle = color;
    ctx.arc(pos.x, pos.y, (isEraser ? lineWidth * 3 : lineWidth) / 2, 0, Math.PI * 2);
    ctx.fill();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    const pos = getLocalPos(e);
    ctx.beginPath();
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color;
    ctx.lineWidth = isEraser ? lineWidth * 4 : lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    lastPointRef.current = pos;
  };

  const persistCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      onSaveDataUrl(puzzleId, canvas.toDataURL('image/png'));
    } catch {
      // ignore
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    persistCanvas();
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    onSaveDataUrl(puzzleId, '');
  };

  return (
    <div className="memo-overlay">
      <div className="memo-toolbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--brass-bright)',
              marginRight: 4,
            }}
          >
            ✎ 메모장
          </span>

          {/* 색상 팔레트 */}
          {PEN_COLORS.map((swatch) => (
            <button
              key={swatch.value}
              title={swatch.name}
              onClick={() => {
                setColor(swatch.value);
                setIsEraser(false);
              }}
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: swatch.value,
                border:
                  !isEraser && color === swatch.value
                    ? '2.5px solid #ffe596'
                    : '1.5px solid rgba(255,255,255,0.45)',
                cursor: 'pointer',
                padding: 0,
              }}
            />
          ))}

          {/* 굵기 */}
          <button
            className={`btn-wood ${!isEraser && lineWidth === 2.5 ? 'active' : ''}`}
            style={{ padding: '4px 8px', fontSize: '0.74rem' }}
            onClick={() => {
              setLineWidth(2.5);
              setIsEraser(false);
            }}
          >
            <PenTool size={12} /> 가늘게
          </button>
          <button
            className={`btn-wood ${!isEraser && lineWidth === 6 ? 'active' : ''}`}
            style={{ padding: '4px 8px', fontSize: '0.74rem' }}
            onClick={() => {
              setLineWidth(6);
              setIsEraser(false);
            }}
          >
            굵게
          </button>

          {/* 지우개 */}
          <button
            className={`btn-wood ${isEraser ? 'active' : ''}`}
            style={{ padding: '4px 8px', fontSize: '0.74rem' }}
            onClick={() => setIsEraser((v) => !v)}
          >
            <Eraser size={13} /> 지우개
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            className="btn-wood"
            style={{ padding: '4px 9px', fontSize: '0.74rem' }}
            onClick={handleClear}
          >
            <Trash2 size={13} /> 모두 지우기
          </button>
          <button
            className="btn-brass"
            style={{ padding: '4px 10px', fontSize: '0.76rem' }}
            onClick={() => {
              persistCanvas();
              onClose();
            }}
          >
            <X size={13} /> 닫기
          </button>
        </div>
      </div>

      <div ref={wrapRef} className="memo-canvas-wrap">
        <canvas
          ref={canvasRef}
          style={{ width: '100%', height: '100%', display: 'block' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />
      </div>
    </div>
  );
};
