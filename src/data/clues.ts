import { ClueItem } from '../types/game';

/**
 * 슈타인 경의 사건 수첩: 단서(clue) 및 공기 정화 장치 부품(tool) 12종
 */
export const CLUE_ITEMS: ClueItem[] = [
  {
    id: 'clue-letter',
    icon: '📜',
    title: '빈센트의 의뢰 편지',
    category: 'clue',
    description:
      '"엘즈업 강이 멈추고 댐 주변에 같은 타로카드와 『강을 되찾기 위해서는 숲을 황금빛으로 물들여야 한다』는 쪽지가 남겨졌습니다."',
  },
  {
    id: 'clue-tarot',
    icon: '🃏',
    title: '「XIX. 태양」 타로카드',
    category: 'clue',
    description:
      '댐 주변에 흩어져 있던 19번 태양 카드. 짙은 어둠을 뚫고 내리쬐는 눈부신 황금빛 태양을 상징한다.',
    requiredFlag: 'clue_dam_inspected',
  },
  {
    id: 'clue-resin',
    icon: '🧪',
    title: '호박색 봉인 물질 시료',
    category: 'clue',
    description:
      '엘즈업 댐 배수로를 막고 있던 단단한 호박색 고체 시료. 물이나 손으로는 부서지지 않는다.',
    requiredFlag: 'clue_dam_inspected',
  },
  {
    id: 'clue-uv-report',
    icon: '🔬',
    title: '광분해 실험 보고서',
    category: 'clue',
    description:
      '베아트리체의 실험실에서 증명한 결정적 단서! 호박색 시료는 열이나 바람이 아닌 강한 자외선(태양빛)을 쬐면 스스로 녹아내린다.',
    requiredFlag: 'solved_019',
  },
  {
    id: 'clue-smog-map',
    icon: '🌫️',
    title: '분지 기온 역전(스모그) 분석도',
    category: 'clue',
    description:
      '산으로 둘러싸인 엘즈업 분지 위로 따뜻한 공기층이 뚜껑처럼 덮여, 공장 매연이 빠져나가지 못하고 햇빛을 가리고 있다.',
    requiredFlag: 'solved_021',
  },
  {
    id: 'clue-diary',
    icon: '📖',
    title: '업세트의 온실 일기장 (1961)',
    category: 'clue',
    description:
      '손녀 미아와 황금빛 자작나무 숲을 지키려 했던 업세트의 기록. 공장의 스모그로 미아가 요양지로 떠난 뒤 깊은 상처를 입었다.',
    requiredFlag: 'solved_027',
  },
  {
    id: 'clue-blueprint',
    icon: '📐',
    title: '공기 정화 장치 설계도',
    category: 'clue',
    description:
      '업세트가 과거 공장 회의에 제출했다가 외면당해 오두막에 숨겨두었던 다단 공기 정화 장치 단면도.',
    requiredFlag: 'solved_028',
  },
  {
    id: 'tool-gasket',
    icon: '🔥',
    title: '내열 밀폐 개스킷',
    category: 'tool',
    description:
      '피에르가 빵집 오븐용 예비 부품에서 기증한 고온 밀폐 링. 정화 장치 틈새로 매연이 새지 않게 막아준다.',
    requiredFlag: 'solved_013',
  },
  {
    id: 'tool-mesh',
    icon: '🧵',
    title: '다층 면 거름망',
    category: 'tool',
    description:
      '마르타 부인이 세탁소 고급 천을 여러 겹 누벼 만든 미세 그을음 포집 필터.',
    requiredFlag: 'solved_015',
  },
  {
    id: 'tool-fan',
    icon: '⚙️',
    title: '황동 흡입 팬 & 철망',
    category: 'tool',
    description:
      '오토 영감이 철물점 창고에서 내어준 대형 황동 팬과 1단 굵은 불티 차단망.',
    requiredFlag: 'solved_033',
  },
  {
    id: 'tool-carbon',
    icon: '🧱',
    title: '활성탄(숯) 흡착 카트리지',
    category: 'tool',
    description:
      '닥터 베아트리체가 약국용 고순도 숯을 채워 만든 유해 가스·악취 흡착 필터 층.',
    requiredFlag: 'solved_034',
  },
  {
    id: 'tool-catalyst',
    icon: '✨',
    title: '광촉매 최종 정화 필터',
    category: 'tool',
    description:
      '마을 사람들의 진심을 확인한 아서 업세트가 마지막으로 건네준 핵심 4단 정화 모듈.',
    requiredFlag: 'solved_036',
  },
];
