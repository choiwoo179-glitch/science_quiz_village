import React, { useEffect, useState } from 'react';
import { FastForward } from 'lucide-react';
import { CHARACTERS } from '../data/characters';

type Shot = {
  image: string;
  camera: string;
  at?: number;
  detail?: 'masked' | 'fans' | 'resin';
};

type Scene = { title: string; seconds: number; shots: Shot[] };

const dam = './assets/cutscenes/sealed-dam.webp';
const factory = './assets/bg-factory.jpg';

export const CUTSCENES: Record<string, Scene> = {
  intro_dam: {
    title: '봉인된 댐', seconds: 7,
    shots: [
      { image: './assets/bg-dam.jpg', camera: 'riverbed' },
      { image: dam, camera: 'seal', at: 2.2 },
    ],
  },
  beatrice_after_019: {
    title: '호박 수지의 비밀', seconds: 5,
    shots: [
      { image: './assets/bg-pharmacy.jpg', camera: 'table' },
      { image: './assets/cutscenes/resin.webp', camera: 'experiment', at: 1, detail: 'resin' },
    ],
  },
  upset_confront_talk: {
    title: '업세트의 정체', seconds: 7,
    shots: [
      { image: factory, camera: 'gate', detail: 'masked' },
      { image: './assets/cutscenes/upset.webp', camera: 'reveal', at: 3.2 },
    ],
  },
  climax_after_038: {
    title: '공장이 되찾은 하늘', seconds: 8,
    shots: [
      { image: factory, camera: 'chimney' },
      { image: './assets/cutscenes/purifier.webp', camera: 'sky', at: 2.3, detail: 'fans' },
    ],
  },
  ending_dam_finale: {
    title: '강물이 돌아오는 순간', seconds: 12,
    shots: [
      { image: dam, camera: 'seal' },
      { image: './assets/cutscenes/river.webp', camera: 'water', at: 2.6 },
      { image: './assets/bg-dam-ending.jpg', camera: 'valley', at: 8.5 },
    ],
  },
};

export function Cutscene({ scene, onFinish }: { scene: Scene; onFinish: () => void }) {
  const [loaded, setLoaded] = useState(0);
  const ready = loaded === scene.shots.length;

  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(onFinish, scene.seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [ready, onFinish, scene.seconds]);

  return (
    <div className="cutscene" role="dialog" aria-label={scene.title}>
      <div className={ready ? 'cutscene-film playing' : 'cutscene-film'}>
        {scene.shots.map(({ image, camera, at = 0, detail }, index) => (
          <div
            key={image}
            className="cutscene-shot"
            style={{ animationDelay: `${at}s`, opacity: index === 0 ? 1 : 0 }}
          >
            <div className={`cutscene-camera ${camera}`} style={{
              animationDelay: `${at}s`,
              animationDuration: `${(scene.shots[index + 1]?.at ?? scene.seconds) - at + 1}s`,
            }}>
              <img src={image} alt="" onLoad={() => setLoaded((n) => n + 1)} onError={onFinish} />
              {detail === 'masked' && (
                <img className="cutscene-masked" src={CHARACTERS.upset.expressions?.masked} alt="" />
              )}
              {detail === 'fans' && (
                <>
                  <img className="cutscene-fan left" src={image} alt="" />
                  <img className="cutscene-fan right" src={image} alt="" />
                </>
              )}
              {detail === 'resin' && <div className="cutscene-light" />}
            </div>
          </div>
        ))}
      </div>
      <button className="btn-wood" onClick={onFinish} autoFocus>
        <FastForward size={14} /> 건너뛰기
      </button>
    </div>
  );
}
