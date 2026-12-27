import React from 'react';
import { soundEngine } from '../audio/soundEngine';

const DATA_FILES = [
  {
    file: 'src/data/characters.ts',
    desc: '주인공·조수·NPC 이름, 색상, 표정별 스탠딩 이미지(expressions)를 등록합니다.',
  },
  {
    file: 'src/data/scenes.ts',
    desc: '16:9 배경 이미지 경로와 클릭 핫스팟(조사/NPC/이동/힌트 코인)의 x, y % 좌표를 정의합니다.',
  },
  {
    file: 'src/data/dialogues.ts',
    desc: '대사, 표정, 좌/우 스탠딩 위치, 그리고 대사 직후 발동할 triggerPuzzleId를 작성합니다.',
  },
  {
    file: 'src/data/puzzles.ts',
    desc: '객관식(choice), 단답/숫자(input), 도면 클릭(spot), 순서 배치(arrange) 퍼즐과 3단계 힌트를 추가합니다.',
  },
];

const STANDARD_6 = [
  { key: 'neutral', label: '평온' },
  { key: 'angry', label: '불편/분노' },
  { key: 'solemn', label: '숙연/차분' },
  { key: 'happy', label: '웃음/기쁨' },
  { key: 'curious', label: '의문/호기심' },
  { key: 'surprised', label: '놀람' },
];

const BASIC_2 = [
  { key: 'neutral', label: '평온' },
  { key: 'happy', label: '웃음/기쁨' },
];

const CHARACTER_GALLERY = [
  { folder: 'detective', title: '🎩 1. 슈타인 경 · 과학 탐정 (6종)', items: STANDARD_6 },
  { folder: 'assistant', title: '🔎 2. 클라라 · 과학 탐정 조수 (6종)', items: STANDARD_6 },
  { folder: 'vincent', title: '🏛️ 3. 빈센트 · 엘즈업 마을 촌장 (6종)', items: STANDARD_6 },
  {
    folder: 'upset',
    title: '🧪 4. 아서 업세트 · 전직 화학자 (6종 + 망토/전달 2종)',
    items: [
      ...STANDARD_6,
      { key: 'masked', label: '정체 은닉 망토' },
      { key: 'offering', label: '설계도/필터 전달' },
    ],
  },
  {
    folder: 'gregory',
    title: '⚙️ 5. 그레고리 · 브라스 기어 공장장 (4종)',
    items: [
      { key: 'neutral', label: '평온/완고' },
      { key: 'angry', label: '불편/분노' },
      { key: 'solemn', label: '숙연/후회' },
      { key: 'happy', label: '웃음/화해' },
    ],
  },
  {
    folder: 'rosalie',
    title: '🌻 6. 로즈 · 유리온실 식물학자 (4종)',
    items: [
      { key: 'neutral', label: '평온' },
      { key: 'solemn', label: '숙연/걱정' },
      { key: 'happy', label: '웃음/기쁨' },
      { key: 'curious', label: '의문/호기심' },
    ],
  },
  {
    folder: 'toby',
    title: '📬 7. 토비 · 기차역 배달 소년 (4종)',
    items: [
      { key: 'neutral', label: '평온' },
      { key: 'surprised', label: '놀람(목격)' },
      { key: 'happy', label: '웃음/기쁨' },
      { key: 'curious', label: '의문/호기심' },
    ],
  },
  {
    folder: 'beatrice',
    title: '🔬 8. 닥터 베아트리체 · 약국 실험실 (4종)',
    items: [
      { key: 'neutral', label: '평온' },
      { key: 'curious', label: '의문/분석' },
      { key: 'happy', label: '웃음/발견' },
      { key: 'surprised', label: '놀람' },
    ],
  },
  {
    folder: 'martha',
    title: '🧺 9. 마르타 부인 · 강변 세탁소 (4종)',
    items: [
      { key: 'neutral', label: '평온' },
      { key: 'angry', label: '불편/분노' },
      { key: 'happy', label: '웃음/기쁨' },
      { key: 'surprised', label: '놀람' },
    ],
  },
  { folder: 'barnabas', title: '🕰️ 10. 바르나바스 · 시계탑 관리인 (2종)', items: BASIC_2 },
  { folder: 'otto', title: '🔧 11. 오토 영감 · 철물점/수수께끼 보관소 (2종)', items: BASIC_2 },
  { folder: 'elena', title: '📚 12. 마담 엘레나 · 고서점/기록관 (2종)', items: BASIC_2 },
  { folder: 'pierre', title: '🥖 13. 피에르 · 물레방아 빵집 주인 (2종)', items: BASIC_2 },
];

export const TrunkAuthoringGuide: React.FC = () => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      fontFamily: 'var(--font-serif)',
      lineHeight: 1.65,
      fontSize: '1.08rem',
    }}
  >
    <p style={{ margin: 0 }}>
      이 프로젝트는 <strong>데이터 파일 4개만 편집</strong>하면 창작하신 캐릭터·배경·스토리·수수께끼로 바로 교체되도록 설계되어 있습니다.
    </p>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10 }}>
      {DATA_FILES.map((item) => (
        <div
          key={item.file}
          style={{
            padding: 12,
            borderRadius: 10,
            border: '1.5px solid rgba(122, 88, 31, 0.45)',
            background: 'rgba(255, 250, 236, 0.85)',
          }}
        >
          <code
            style={{
              display: 'inline-block',
              padding: '2px 7px',
              borderRadius: 5,
              background: '#2b1b11',
              color: '#ffe08a',
              fontSize: '0.78rem',
              marginBottom: 6,
            }}
          >
            {item.file}
          </code>
          <div style={{ fontSize: '0.84rem', color: 'var(--ink-body)' }}>{item.desc}</div>
        </div>
      ))}
    </div>

    <div
      style={{
        padding: 12,
        borderRadius: 10,
        background: 'rgba(45, 106, 92, 0.14)',
        border: '1px solid rgba(45, 106, 92, 0.4)',
        fontSize: '0.85rem',
      }}
    >
      <strong>💡 제작자 팁:</strong> 탐색 화면 우측 상단의 <strong>[제작자 모드]</strong> 버튼을 켜면 숨겨진 핫스팟 박스가 모두 보이며, 배경의 원하는 위치를 클릭해 <code>x%, y%</code> 핫스팟 코드를 즉시 복사할 수 있습니다!
    </div>

    {/* 사운드 / 효과음 미리 듣기 보드 */}
    <div
      style={{
        padding: 12,
        borderRadius: 10,
        border: '1.5px solid rgba(122, 88, 31, 0.45)',
        background: 'rgba(255, 250, 236, 0.85)',
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: 8, color: 'var(--ink-dark)' }}>
        🔊 효과음 &amp; 대사 보이스 미리 듣기
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {(
          [
            ['대사(낮은 남성)', 'btn-wood', () => [0, 90, 180, 270].forEach((ms) => window.setTimeout(() => soundEngine.playVoiceBlip('male_low'), ms))],
            ['대사(높은 남성)', 'btn-wood', () => [0, 85, 170, 255].forEach((ms) => window.setTimeout(() => soundEngine.playVoiceBlip('male_high'), ms))],
            ['대사(여성)', 'btn-wood', () => [0, 80, 160, 240].forEach((ms) => window.setTimeout(() => soundEngine.playVoiceBlip('female'), ms))],
            ['발견(조사)', 'btn-wood', () => soundEngine.playDiscover()],
            ['코인 발견', 'btn-wood', () => soundEngine.playCoinFound()],
            ['수수께끼 발견', 'btn-wood', () => soundEngine.playPuzzleAppear()],
            ['퍼즐 터치', 'btn-wood', () => soundEngine.playPuzzleTap(2)],
            ['정답', 'btn-brass', () => soundEngine.playCorrect()],
            ['오답', 'btn-wood', () => soundEngine.playWrong()],
          ] as [string, string, () => void][]
        ).map(([label, cls, fn]) => (
          <button key={label} className={cls} style={{ padding: '5px 10px', fontSize: '0.76rem' }} onClick={fn}>
            {label}
          </button>
        ))}
      </div>
    </div>

    {/* 전체 등장인물 13명 (54종 투명 600×600 WebP) 미리보기 갤러리 */}
    {CHARACTER_GALLERY.map((group) => (
      <div key={group.folder}>
        <div style={{ fontWeight: 700, marginBottom: 8, color: 'var(--ink-dark)' }}>{group.title}</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: 8 }}>
          {group.items.map((item) => (
            <div
              key={item.key}
              style={{
                padding: 8,
                borderRadius: 10,
                border: '1.5px solid rgba(122, 88, 31, 0.45)',
                background:
                  'repeating-conic-gradient(rgba(122,88,31,0.08) 0% 25%, rgba(255,250,236,0.65) 0% 50%) 50% / 14px 14px',
                textAlign: 'center',
              }}
            >
              <img
                src={`./assets/characters/${group.folder}/${item.key}.webp`}
                alt={`${group.folder} ${item.label}`}
                style={{ width: '100%', height: 92, objectFit: 'contain', display: 'block' }}
              />
              <div style={{ fontSize: '0.76rem', fontWeight: 700, marginTop: 4 }}>{item.label}</div>
              <code style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>{item.key}</code>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);
