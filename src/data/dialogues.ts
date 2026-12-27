import { DialogueScript } from '../types/game';

/**
 * 『사이언스 퍼즐 빌리지』 전체 스토리 대화 스크립트
 * (프롤로그 ~ 제5장 · 에필로그 · 보너스)
 */
export const DIALOGUES: Record<string, DialogueScript> = {
  // =========================================================================
  // 프롤로그 · 기차 위의 편지 & 엘즈업역 도착
  // =========================================================================
  prologue_train_arrival: {
    id: 'prologue_train_arrival',
    lines: [
      {
        speakerId: null,
        text: '어느 흐린 오후, 과학 탐정 슈타인 경과 조수 클라라 앞으로 한 통의 편지가 도착했습니다.',
      },
      {
        speakerId: 'detective',
        expression: 'curious',
        position: 'left',
        text: '『슈타인 경, 우리 마을에는 엘즈업이라는 강이 항상 흘렀습니다. 그런데 최근 댐이 망가져 강물이 흐르지 않고, 댐 주변에는 똑같은 타로카드와 "강을 되찾기 위해서는 숲을 황금빛으로 물들여야 한다."는 쪽지만 남겨졌습니다. — 엘즈업 마을의 빈센트 올림』',
      },
      {
        speakerId: 'assistant',
        expression: 'surprised',
        position: 'right',
        text: '선생님! "엘즈업(ELZUP)"을 거꾸로 읽으면 "퍼즐(PUZLE)"이에요! 이름부터 수상하고 흥미진진한 마을이네요!',
      },
      {
        speakerId: 'detective',
        expression: 'happy',
        position: 'left',
        text: '하하, 눈썰미가 좋구나 클라라! 기차가 역에 도착하기 전에, 차장님과 승객들의 좌석 배치를 정리하며 가볍게 머리를 풀어볼까?',
        triggerPuzzleId: 'puzzle-001',
      },
    ],
  },

  prologue_after_001: {
    id: 'prologue_after_001',
    lines: [
      {
        speakerId: null,
        text: '칙칙폭폭— 기차가 길게 기적을 울리며 엘즈업 기차역 승강장에 멈춰 섰습니다.',
      },
      {
        speakerId: 'assistant',
        expression: 'curious',
        position: 'right',
        text: '어라? 아직 한낮인데 하늘이 노을처럼 뿌옇고 어두워요. 공기에서 희미하게 그을음 냄새도 나는 것 같고요.',
      },
      {
        speakerId: 'vincent',
        expression: 'neutral',
        position: 'right',
        text: '혹시 슈타인 경이십니까? 편지를 보낸 촌장 빈센트입니다! 먼 길 와주셔서 정말 감사합니다.',
      },
      {
        speakerId: 'detective',
        expression: 'neutral',
        position: 'left',
        text: '반갑습니다, 빈센트 촌장님. 역 승강장과 마을 곳곳을 돌아보며 단서를 모아보겠습니다. (촌장 빈센트와 대화하거나 돋보기로 숨겨진 힌트 코인을 찾아보세요!)',
        setFlag: 'ch1_start',
      },
    ],
  },

  vincent_station_talk: {
    id: 'vincent_station_talk',
    lines: [
      {
        speakerId: 'vincent',
        expression: 'solemn',
        position: 'right',
        text: '강물이 멈춘 뒤 마을 사람들 모두가 힘들어하고 있습니다. 물레방아도, 세탁소도, 시계탑도 제 기능을 못 하고 있지요...',
      },
      {
        speakerId: 'vincent',
        expression: 'curious',
        position: 'right',
        text: '아 참, 그전에 개찰구에서 접힌 승차권 구멍 모양을 두고 역무원과 내기를 했는데, 슈타인 경이라면 단번에 아시겠지요?',
        triggerPuzzleId: 'puzzle-002',
      },
    ],
  },

  vincent_after_002: {
    id: 'vincent_after_002',
    lines: [
      {
        speakerId: 'vincent',
        expression: 'happy',
        position: 'right',
        text: '과연 명탐정이십니다! 자, 오른편 철제 아치 문을 지나 [시계탑 광장]으로 들어가 보시죠. 댐 현장과 고서점도 꼭 들러 보셔야 합니다.',
      },
    ],
  },

  station_train_talk: {
    id: 'station_train_talk',
    lines: [
      {
        speakerId: 'vincent',
        expression: 'happy',
        position: 'right',
        text: '허허, 기차를 보니 옛날 선로 위를 날아다니던 제비 수수께끼가 떠오르는군요! 도전해 보시겠습니까?',
        triggerPuzzleId: 'puzzle-041',
      },
    ],
  },

  // =========================================================================
  // 제1장 · 시계탑 광장, 고서점, 말라버린 강변, 엘즈업 댐
  // =========================================================================
  intro_square: {
    id: 'intro_square',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'surprised',
        position: 'right',
        text: '선생님! 여기가 마을 중심인 시계탑 광장이에요. 그런데 시계탑 바늘도 멈춰 있고 분수대도 바싹 말라 있어요!',
      },
      {
        speakerId: 'detective',
        expression: 'curious',
        position: 'left',
        text: '시계탑 관리인 바르나바스 씨와 오른편 고서점의 마담 엘레나 씨께 이야기를 들어보고, 강변 다리를 따라 댐까지 가보세.',
      },
    ],
  },

  barnabas_talk: {
    id: 'barnabas_talk',
    lines: [
      {
        speakerId: 'clockmaker',
        expression: 'neutral',
        position: 'right',
        text: '어서 오시오, 슈타인 경! 강물 수력으로 돕던 시계탑이 멈추는 바람에 지금 손으로 톱니를 점검 중이라오. 주변을 돋보기로 꼼꼼히 살피면 숨겨진 [힌트 코인]도 발견할 수 있을 거요!',
      },
      {
        speakerId: 'clockmaker',
        expression: 'happy',
        position: 'right',
        text: '자, 시계탑의 자정 종소리에 얽힌 계산 수수께끼부터 한 번 풀어보시겠소?',
        triggerPuzzleId: 'puzzle-003',
      },
    ],
  },

  barnabas_after_003: {
    id: 'barnabas_after_003',
    lines: [
      {
        speakerId: 'clockmaker',
        expression: 'happy',
        position: 'right',
        text: '대단하시오! 간격의 함정을 단번에 꿰뚫으시다니! 시계탑 꼭대기를 클릭하면 톱니바퀴 원리 수수께끼도 살펴볼 수 있다오.',
      },
    ],
  },

  clocktower_gears_talk: {
    id: 'clocktower_gears_talk',
    lines: [
      {
        speakerId: 'detective',
        expression: 'curious',
        position: 'left',
        text: '시계탑 내부의 다섯 톱니바퀴가 서로 맞물려 있군. 힘의 전달 원리를 이용해 마지막 바퀴의 움직임을 계산해 볼까?',
        triggerPuzzleId: 'puzzle-005',
      },
    ],
  },

  signpost_talk: {
    id: 'signpost_talk',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'curious',
        position: 'right',
        text: '광장 게시판에 걸린 옛 햇살 가득한 광장 그림에 이상한 모순이 하나 숨어 있대요! 그림을 자세히 관찰해서 찾아봐요!',
        triggerPuzzleId: 'puzzle-004',
      },
    ],
  },

  signpost_after_004: {
    id: 'signpost_after_004',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'happy',
        position: 'right',
        text: '해냈어요! 이제 오른쪽 불빛이 따뜻한 고서점 서재로 들어가 봐요!',
      },
    ],
  },

  intro_study: {
    id: 'intro_study',
    lines: [
      {
        speakerId: 'librarian',
        expression: 'neutral',
        position: 'right',
        text: '어서 오세요, 슈타인 경. 고서점의 주인 마담 엘레나입니다. 댐에서 발견된 타로카드에 대해 알아보러 오셨군요?',
      },
      {
        speakerId: 'detective',
        expression: 'neutral',
        position: 'left',
        text: '그렇습니다. 마을의 옛 연대기와 분지 지형도, 그리고 그 타로카드의 의미를 알고 싶습니다.',
      },
    ],
  },

  elena_tarot_talk: {
    id: 'elena_tarot_talk',
    lines: [
      {
        speakerId: 'librarian',
        expression: 'neutral',
        position: 'right',
        text: '댐 주변에 흩어져 있던 카드는 모두 같은 종류—바로 「XIX. 태양(The Sun)」 카드였습니다. 어둠을 뚫고 빛나는 태양을 상징하지요.',
      },
      {
        speakerId: 'librarian',
        expression: 'happy',
        position: 'right',
        text: '카드 뒷면에 적힌 황금 마방진의 지워진 숫자를 먼저 복원해 보시겠어요?',
        triggerPuzzleId: 'puzzle-008',
      },
    ],
  },

  elena_after_008: {
    id: 'elena_after_008',
    lines: [
      {
        speakerId: 'librarian',
        expression: 'happy',
        position: 'right',
        text: '훌륭해요! 왜 범인이 하필 "태양" 카드와 "숲을 황금빛으로 물들이라"는 말을 남겼는지... 분명 빛과 깊은 관련이 있을 거예요.',
      },
    ],
  },

  study_bookshelf_talk: {
    id: 'study_bookshelf_talk',
    lines: [
      {
        speakerId: 'librarian',
        expression: 'neutral',
        position: 'right',
        text: '책장의 네 권의 연대기를 올바른 순서대로 꽂으면 옛 마을의 기록 서랍이 열린답니다.',
        triggerPuzzleId: 'puzzle-006',
      },
    ],
  },

  elena_after_006: {
    id: 'elena_after_006',
    lines: [
      {
        speakerId: 'librarian',
        expression: 'happy',
        position: 'right',
        text: '찰칵— 기록 서랍이 열렸어요! 엘즈업 마을은 사방이 산으로 둘러싸인 "분지 지형"이라 한때 안개가 끼면 오래 머문다고 적혀 있네요.',
      },
    ],
  },

  study_desk_talk: {
    id: 'study_desk_talk',
    lines: [
      {
        speakerId: 'detective',
        expression: 'curious',
        position: 'left',
        text: '책상 위에 황금 태양 구슬이 잠긴 나무 퍼즐 상자가 놓여 있군. 나무 막대를 밀어 구슬을 꺼내면 옛 분지 지도가 열릴 거야!',
        triggerPuzzleId: 'puzzle-007',
      },
    ],
  },

  elena_bonus_042_talk: {
    id: 'elena_bonus_042_talk',
    lines: [
      {
        speakerId: 'librarian',
        expression: 'happy',
        position: 'right',
        text: '후후, 고서점에 대대로 전해 내려온 6×6 마스터 황동 구슬 상자입니다. 마지막 보너스 도전장에 응해 보시겠어요?',
        triggerPuzzleId: 'puzzle-042',
      },
    ],
  },

  intro_riverbed: {
    id: 'intro_riverbed',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'solemn',
        position: 'right',
        text: '세상에... 엘즈업 강이 바닥까지 완전히 드러났어요. 나룻배도 자갈 위에 멈춰 서 있고요.',
      },
      {
        speakerId: 'toby',
        expression: 'surprised',
        position: 'right',
        text: '저기, 탐정 선생님! 어젯밤 여기서 검은 망토를 쓴 수상한 사람이 반짝이는 호박색 유리병을 들고 댐 쪽으로 가는 걸 제가 봤어요!',
      },
    ],
  },

  toby_riverbed_talk: {
    id: 'toby_riverbed_talk',
    lines: [
      {
        speakerId: 'toby',
        expression: 'curious',
        position: 'right',
        text: '강바닥 저편에 떨어뜨린 단서를 주우려면 이끼 낀 돌을 피해 징검다리를 한 번씩만 밟고 건너야 해요. 같이 경로를 찾아줄래요?',
        triggerPuzzleId: 'puzzle-009',
      },
    ],
  },

  toby_after_009: {
    id: 'toby_after_009',
    lines: [
      {
        speakerId: 'toby',
        expression: 'happy',
        position: 'right',
        text: '우와, 진짜 똑똑해요! 어젯밤 망토 신사는 북쪽 자작나무 숲길을 지나 댐 쪽으로 사라졌어요. 빵집이랑 세탁소 골목에도 곤란한 분들이 많대요!',
      },
    ],
  },

  intro_dam: {
    id: 'intro_dam',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'surprised',
        position: 'right',
        text: '선생님, 저기 수문 위 배수로를 보세요! 부서진 게 아니라... 정체불명의 노랗고 단단한 호박색 물질이 물길을 통째로 막고 있어요!',
      },
      {
        speakerId: 'detective',
        expression: 'curious',
        position: 'left',
        text: '돌길 위엔 「XIX. 태양」 타로카드들이 흩어져 있군! 클라라, 이 호박색 물질 시료를 조금 채취해서 [약국 실험실]의 닥터 베아트리체에게 성분 분석을 부탁해 보세!',
        setFlag: 'clue_dam_inspected',
      },
    ],
  },

  dam_pressure_talk: {
    id: 'dam_pressure_talk',
    lines: [
      {
        speakerId: 'detective',
        expression: 'curious',
        position: 'left',
        text: '댐 벽면에 옛 저수조 수압 설계도가 남아 있군. 함부로 댐을 깨부수면 큰 위험이 생길 테니, 수압의 원리부터 정확히 확인해 보세.',
        triggerPuzzleId: 'puzzle-010',
      },
    ],
  },

  dam_after_010: {
    id: 'dam_after_010',
    lines: [
      {
        speakerId: 'detective',
        expression: 'solemn',
        position: 'left',
        text: '역시 수문 바닥엔 엄청난 수압이 걸려 있군. 억지로 부수면 댐 전체가 무너져 마을이 잠길 거야. 이 호박색 물질을 안전하게 녹이는 원리를 반드시 찾아야 해!',
        setFlag: 'ch2_start',
      },
    ],
  },

  // =========================================================================
  // 제2장 · 물레방아 빵집, 세탁소 골목, 약국 실험실
  // =========================================================================
  intro_bakery: {
    id: 'intro_bakery',
    lines: [
      {
        speakerId: 'pierre',
        expression: 'neutral',
        position: 'right',
        text: '아이고, 어서 오세요! 강물이 끊겨 물레방아가 멈춘 뒤로 빵 굽는 게 보통 일이 아니랍니다. 반죽 물 계량에, 굳어버린 꿀병 뚜껑까지 말썽이에요!',
      },
    ],
  },

  pierre_cake_talk: {
    id: 'pierre_cake_talk',
    lines: [
      {
        speakerId: 'pierre',
        expression: 'neutral',
        position: 'right',
        text: '손님 일곱 명에게 건포도 케이크를 한 조각씩 나눠 드려야 해요. 칼질 딱 세 번으로 나눌 수 있을까요?',
        triggerPuzzleId: 'puzzle-011',
      },
    ],
  },

  pierre_jugs_talk: {
    id: 'pierre_jugs_talk',
    lines: [
      {
        speakerId: 'pierre',
        expression: 'neutral',
        position: 'right',
        text: '아껴 써야 하는 귀한 물인데, 8L 주전자에 든 물을 5L와 3L 통을 써서 정확히 반으로 나눌 수 있을까요?',
        triggerPuzzleId: 'puzzle-012',
      },
    ],
  },

  pierre_jar_talk: {
    id: 'pierre_jar_talk',
    lines: [
      {
        speakerId: 'pierre',
        expression: 'neutral',
        position: 'right',
        text: '황동 뚜껑이 꽉 끼어 열리지 않는 꿀병 때문에 큰일이에요! 과학 탐정님, 병을 안 깨고 여는 방법이 있을까요?',
        triggerPuzzleId: 'puzzle-013',
      },
    ],
  },

  pierre_after_013: {
    id: 'pierre_after_013',
    lines: [
      {
        speakerId: 'pierre',
        expression: 'happy',
        position: 'right',
        text: '퐁—! 진짜로 쏙 열렸어요! 고마운 마음에 오븐용 [내열 밀폐 개스킷] 예비 부품을 드릴게요. 나중에 꼭 유용하게 쓰일 거예요!',
      },
    ],
  },

  intro_alley: {
    id: 'intro_alley',
    lines: [
      {
        speakerId: 'martha',
        expression: 'angry',
        position: 'right',
        text: '어휴, 정말 못 살겠어요! 북쪽 공장에서 검은 매연이 뿜어져 나온 뒤로 빨래마다 잿빛 그을음이 묻고, 빗물만 맞으면 색이 이상하게 변한다니까요!',
      },
      {
        speakerId: 'otto',
        expression: 'neutral',
        position: 'left',
        text: '허허, 진정하게 마르타 부인. 저기 과학 탐정 양반이 오셨으니 단서를 살펴봐 주실 걸세. 내 철물점은 [수수께끼 보관소] 역할도 겸하고 있으니 언제든 들르게나!',
      },
    ],
  },

  martha_clothes_talk: {
    id: 'martha_clothes_talk',
    lines: [
      {
        speakerId: 'martha',
        expression: 'neutral',
        position: 'right',
        text: '빨래를 기다리는 동안 성냥개비로 정사각형을 만들어 봤어요. 세 개만 옮겨서 다섯 개로 늘릴 수 있을까요?',
        triggerPuzzleId: 'puzzle-014',
      },
    ],
  },

  martha_acid_talk: {
    id: 'martha_acid_talk',
    lines: [
      {
        speakerId: 'martha',
        expression: 'angry',
        position: 'right',
        text: '이것 좀 보세요! 공장 매연이 섞인 빗물이 떨어지자 자주색 양배추 천연 염료 손수건이 새빨갛게 변했어요! 이걸 원래 보라색으로 되돌릴 방법이 없을까요?',
        triggerPuzzleId: 'puzzle-015',
      },
    ],
  },

  martha_after_015: {
    id: 'martha_after_015',
    lines: [
      {
        speakerId: 'martha',
        expression: 'happy',
        position: 'right',
        text: '어머나, 마법처럼 고운 보라색이 돌아왔어요! 공장 매연이 산성비까지 만들었군요... 고마워서 제가 직접 누빈 [다층 면 거름망]을 선물로 드릴게요!',
      },
    ],
  },

  otto_bolts_talk: {
    id: 'otto_bolts_talk',
    lines: [
      {
        speakerId: 'otto',
        expression: 'neutral',
        position: 'right',
        text: '잘 왔네! 황동 볼트 8개 중 속이 빈 가벼운 불량품 1개를 양팔저울 딱 2번 만에 골라내 줄 수 있겠는가?',
        triggerPuzzleId: 'puzzle-016',
      },
    ],
  },

  otto_after_016: {
    id: 'otto_after_016',
    lines: [
      {
        speakerId: 'otto',
        expression: 'happy',
        position: 'right',
        text: '허허, 대단한 솜씨야! 나중에 공기 정화 장치에 쓸 대형 황동 팬이 필요해지면 옆 진열창의 지레 장치도 꼭 도와주게나!',
      },
    ],
  },

  otto_lever_talk: {
    id: 'otto_lever_talk',
    lines: [
      {
        speakerId: 'otto',
        expression: 'neutral',
        position: 'right',
        text: '공기 정화 장치에 쓸 450 N짜리 황동 흡입 팬이라네! 클라라 아가씨의 힘(150 N)으로 들어 올리려면 지레 받침점을 어디에 둬야 할까?',
        triggerPuzzleId: 'puzzle-033',
      },
    ],
  },

  otto_after_033: {
    id: 'otto_after_033',
    lines: [
      {
        speakerId: 'otto',
        expression: 'happy',
        position: 'right',
        text: '으쌰—! 지레의 원리로 번쩍 들렸구먼! 자, [황동 흡입 팬 & 굵은 철망]을 기꺼이 내어주겠네. 우리 마을의 파란 하늘을 꼭 되찾아 주게!',
      },
    ],
  },

  otto_bonus_040_talk: {
    id: 'otto_bonus_040_talk',
    lines: [
      {
        speakerId: 'otto',
        expression: 'happy',
        position: 'right',
        text: '허허, 내 보물함에 아껴둔 성냥개비 보너스 수수께끼라네! 한 번 도전해 보시게!',
        triggerPuzzleId: 'puzzle-040',
      },
    ],
  },

  intro_pharmacy: {
    id: 'intro_pharmacy',
    lines: [
      {
        speakerId: 'beatrice',
        expression: 'neutral',
        position: 'right',
        text: '어서 오세요, 슈타인 경. 약제사 베아트리체입니다. 댐에서 채취해 오신 수상한 호박색 시료를 함께 분석해 볼까요?',
      },
    ],
  },

  beatrice_scale_talk: {
    id: 'beatrice_scale_talk',
    lines: [
      {
        speakerId: 'beatrice',
        expression: 'curious',
        position: 'right',
        text: '실험을 기다리는 동안 성냥개비로 정삼각형을 세 개 만들어 봤어요. 세 개만 옮겨서 정삼각형을 하나 더 만들어 볼까요?',
        triggerPuzzleId: 'puzzle-017',
      },
    ],
  },

  beatrice_density_talk: {
    id: 'beatrice_density_talk',
    lines: [
      {
        speakerId: 'beatrice',
        expression: 'curious',
        position: 'right',
        text: '호박색 시료 조각의 질량은 22 g, 부피는 20 cm³였어요. 이 3층 액체 실린더에 넣으면 어디에 멈출까요?',
        triggerPuzzleId: 'puzzle-018',
      },
    ],
  },

  beatrice_uv_talk: {
    id: 'beatrice_uv_talk',
    lines: [
      {
        speakerId: 'beatrice',
        expression: 'curious',
        position: 'right',
        text: '자, 이제 결정적 실험입니다! 4개의 시험관 대조 실험 결과를 보고, 이 호박색 봉인 물질을 녹이는 단 하나의 요인을 찾아내세요!',
        triggerPuzzleId: 'puzzle-019',
      },
    ],
  },

  beatrice_after_019: {
    id: 'beatrice_after_019',
    lines: [
      {
        speakerId: 'beatrice',
        expression: 'surprised',
        position: 'right',
        text: '세상에!! 자외선(강한 태양빛)을 쬐자 단단하던 호박 수지가 투명하게 스르르 녹아내렸어요! 물에 녹아도 완전히 무해한 친환경 천연 수지예요!',
      },
      {
        speakerId: 'detective',
        expression: 'surprised',
        position: 'left',
        text: '그렇다면... 이 물질을 만든 사람은 누구이며, 왜 햇빛이 닿으면 녹는 물질로 댐을 막았을까? 자작나무 숲길과 유리온실에 분명 답이 있을 거야!',
        setFlag: 'ch3_start',
      },
    ],
  },

  beatrice_filter_talk: {
    id: 'beatrice_filter_talk',
    lines: [
      {
        speakerId: 'beatrice',
        expression: 'curious',
        position: 'right',
        text: '약국의 고순도 활성탄(숯)을 준비해 두었어요! 주민들이 모은 재료와 함께 막힘 없는 4단 공기 정화 필터를 올바른 순서로 쌓아 볼까요?',
        triggerPuzzleId: 'puzzle-034',
      },
    ],
  },

  beatrice_after_034: {
    id: 'beatrice_after_034',
    lines: [
      {
        speakerId: 'beatrice',
        expression: 'happy',
        position: 'right',
        text: '완벽해요! 이제 [활성탄 흡착 카트리지]까지 완성되었습니다. 공장 굴뚝에 설치할 날이 머지않았네요!',
      },
    ],
  },

  // =========================================================================
  // 제3장 · 자작나무 숲길, 유리온실, 화학자의 오두막
  // =========================================================================
  intro_forest: {
    id: 'intro_forest',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'solemn',
        position: 'right',
        text: '원래 석양빛을 받으면 황금빛으로 빛나던 숲이라는데... 하늘을 덮은 잿빛 안개 때문에 나무들이 힘없이 시들어 있어요.',
      },
      {
        speakerId: 'upset',
        expression: 'masked',
        speakerNameOverride: '망토를 쓴 의문의 신사',
        position: 'right',
        text: '......하늘의 색깔조차 잊어버린 마을에, 탐정이 온다고 달라질 게 있을까.',
      },
      {
        speakerId: 'detective',
        expression: 'surprised',
        position: 'left',
        text: '잠깐만요! 당신은—! ...벌써 안개 속으로 사라졌군. 손에 쥐고 있던 건 틀림없이 댐과 같은 호박색 유리병이었어!',
      },
    ],
  },

  forest_signpost_talk: {
    id: 'forest_signpost_talk',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'curious',
        position: 'right',
        text: '안개가 너무 짙어서 길이 헷갈려요! 안내판의 동서남북 지시를 따라 유리온실 위치를 찾아봐요!',
        triggerPuzzleId: 'puzzle-020',
      },
    ],
  },

  forest_smog_talk: {
    id: 'forest_smog_talk',
    lines: [
      {
        speakerId: 'detective',
        expression: 'curious',
        position: 'left',
        text: '클라라, 왜 북쪽 공장의 매연이 하늘로 날아가지 않고 이 분지에 그대로 갇혀 있는지 대기 구조로 정리해 볼까?',
        triggerPuzzleId: 'puzzle-021',
      },
    ],
  },

  forest_after_021: {
    id: 'forest_after_021',
    lines: [
      {
        speakerId: 'detective',
        expression: 'solemn',
        position: 'left',
        text: '바로 [기온 역전] 현상이군! 산으로 둘러싸인 엘즈업 분지 위로 따뜻한 공기 뚜껑이 덮여 매연이 빠져나가지 못하고 짙은 스모그가 되어 태양빛을 가려버렸어.',
      },
    ],
  },

  toby_chase_talk: {
    id: 'toby_chase_talk',
    lines: [
      {
        speakerId: 'toby',
        expression: 'curious',
        position: 'right',
        text: '탐정 선생님! 어젯밤 숲길 오두막 창가에 켜져 있던 양초 7자루에 관한 재밌는 수수께끼 하나 내도 될까요?',
        triggerPuzzleId: 'puzzle-025',
      },
    ],
  },

  intro_greenhouse: {
    id: 'intro_greenhouse',
    lines: [
      {
        speakerId: 'rosalie',
        expression: 'solemn',
        position: 'right',
        text: '어서 오세요... 이 유리온실은 원래 화학자 "아서 업세트" 선생님께서 어린 손녀 미아와 함께 가꾸던 소중한 정원이었어요.',
      },
      {
        speakerId: 'assistant',
        expression: 'curious',
        position: 'left',
        text: '아서 업세트 선생님... 그분이 지금 어디 계신가요?',
      },
      {
        speakerId: 'rosalie',
        expression: 'solemn',
        position: 'right',
        text: '몇 년 전 북쪽에 공장이 커지고 스모그가 짙어지면서, 호흡기가 약했던 어린 미아가 결국 기침이 심해져 먼 요양지로 떠나야 했어요. 업세트 선생님은 밤을 새워 공기 정화 장치 설계도를 만들어 공장장님과 마을 회의에 내셨지만... 비용이 든다며 외면당하고 말았죠.',
      },
      {
        speakerId: 'detective',
        expression: 'solemn',
        position: 'left',
        text: '...그런 아픈 사연이 있었군요. 먼저 이 시들어가는 유리온실의 자작나무 묘목부터 살려 보겠습니다.',
      },
    ],
  },

  rosalie_mirror_talk: {
    id: 'rosalie_mirror_talk',
    lines: [
      {
        speakerId: 'rosalie',
        expression: 'curious',
        position: 'right',
        text: '천장 틈으로 가느다란 햇빛이 한 줄기 들어오고 있어요! 황동 거울 7개의 각도를 맞춰 묘목 화분에 빛을 비춰 주시겠어요?',
        triggerPuzzleId: 'puzzle-022',
      },
    ],
  },

  rosalie_photo_talk: {
    id: 'rosalie_photo_talk',
    lines: [
      {
        speakerId: 'rosalie',
        expression: 'solemn',
        position: 'right',
        text: '묘목이 스스로 양분을 만들어 살아나려면 광합성 조건을 맞춰야 해요. 제어판에서 꼭 필요한 3가지 스위치만 켜주세요!',
        triggerPuzzleId: 'puzzle-023',
      },
    ],
  },

  rosalie_after_023: {
    id: 'rosalie_after_023',
    lines: [
      {
        speakerId: 'rosalie',
        expression: 'happy',
        position: 'right',
        text: '와, 잎끝이 싱그럽게 살아나고 있어요! 업세트 선생님은 사실 마을을 미워한 게 아니라, 누구보다 이 숲과 강을 사랑하셨어요. 온실 뒤편의 [화학자의 오두막]을 꼭 살펴봐 주세요.',
      },
    ],
  },

  rosalie_sudoku_talk: {
    id: 'rosalie_sudoku_talk',
    lines: [
      {
        speakerId: 'rosalie',
        expression: 'neutral',
        position: 'right',
        text: '중앙의 4×4 화단도 네 빛깔 꽃이 겹치지 않게 심어 보실래요?',
        triggerPuzzleId: 'puzzle-024',
      },
    ],
  },

  intro_cabin: {
    id: 'intro_cabin',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'surprised',
        position: 'right',
        text: '여기가 업세트 선생님의 버려진 오두막이에요! 선반에 댐에서 본 것과 똑같은 호박색 유리병들이 가득해요!',
      },
      {
        speakerId: 'detective',
        expression: 'curious',
        position: 'left',
        text: '작업대 위 일기장과 찢어진 설계도, 그리고 자물쇠 서랍장을 꼼꼼히 조사해 보세.',
      },
    ],
  },

  cabin_padlock_talk: {
    id: 'cabin_padlock_talk',
    lines: [
      {
        speakerId: 'detective',
        expression: 'curious',
        position: 'left',
        text: '오른쪽 서랍장에 3자리 번호 자물쇠가 채워져 있군. 메모의 단서로 비밀번호를 풀어보세.',
        triggerPuzzleId: 'puzzle-026',
      },
    ],
  },

  cabin_diary_talk: {
    id: 'cabin_diary_talk',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'solemn',
        position: 'right',
        text: '일기장 첫 페이지에 옛 온실 그림이 그려져 있어요! 그림 곳곳에 숨은 태양 문양 7개를 찾으면 비밀 쪽지가 드러난대요!',
        triggerPuzzleId: 'puzzle-027',
      },
    ],
  },

  cabin_after_027: {
    id: 'cabin_after_027',
    lines: [
      {
        speakerId: 'detective',
        expression: 'solemn',
        position: 'left',
        text: '일곱 개의 태양 문양... 일기장 마지막 장에 이렇게 적혀 있군. "만약 마을이 스스로 스모그를 걷어내고 햇살을 되찾는다면, 댐의 봉인은 내 손대지 않아도 스스로 녹아 열릴 것이다."',
      },
      {
        speakerId: 'assistant',
        expression: 'surprised',
        position: 'right',
        text: '선생님! 업세트 씨는 마을을 망하게 하려는 게 아니라... 마을 사람들이 다시 하늘을 올려다보길 바랐던 거예요!',
      },
    ],
  },

  cabin_blueprint_talk: {
    id: 'cabin_blueprint_talk',
    lines: [
      {
        speakerId: 'detective',
        expression: 'happy',
        position: 'left',
        text: '좋아! 이 찢어진 [공기 정화 장치 설계도] 4조각을 복원해서 브라스 기어 공장의 그레고리 공장장을 찾아가세!',
        triggerPuzzleId: 'puzzle-028',
      },
    ],
  },

  cabin_after_028: {
    id: 'cabin_after_028',
    lines: [
      {
        speakerId: 'detective',
        expression: 'happy',
        position: 'left',
        text: '설계도가 완벽히 복원되었어! 이제 북쪽 [브라스 기어 공장]으로 가서 그레고리 공장장을 설득하고 정화 장치를 완성하자!',
        setFlag: 'ch4_start',
      },
    ],
  },

  // =========================================================================
  // 제4~5장 · 브라스 기어 공장, 그레고리 설득, 업세트 대치 & 정화 가동
  // =========================================================================
  intro_factory: {
    id: 'intro_factory',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'angry',
        position: 'right',
        text: '저 거대한 굴뚝을 보세요! 시커먼 매연이 쉬지 않고 뿜어져 나와 마을 하늘을 뒤덮고 있어요!',
      },
      {
        speakerId: 'gregory',
        expression: 'angry',
        position: 'right',
        text: '누구냐! 공장 안뜰에 함부로 들어오지 마라! 강물이 끊겨 수력 터빈도 멈춘 마당에 외부인 상대할 시간 없다!',
      },
      {
        speakerId: 'detective',
        expression: 'neutral',
        position: 'left',
        text: '그레고리 공장장님, 오랜 친구 아서 업세트 씨의 [공기 정화 장치 설계도]를 가지고 왔습니다. 잠시 이야기를 나누시지요.',
      },
    ],
  },

  gregory_factory_talk: {
    id: 'gregory_factory_talk',
    lines: [
      {
        speakerId: 'gregory',
        expression: 'solemn',
        position: 'right',
        text: '...업세트의 설계도라니... 실은 나도 그날 이후 하루도 편히 잔 적이 없소. 친구의 진심을 내치고, 미아가 마을을 떠나게 만든 건 내 욕심 때문이었지...',
      },
      {
        speakerId: 'gregory',
        expression: 'neutral',
        position: 'right',
        text: '좋소, 슈타인 경! 공장 가동을 잠시 멈추고서라도 정화 장치를 꼭 설치하겠소! 먼저 600 N짜리 정화 본체를 굴뚝 위로 끌어올릴 도르래의 힘부터 계산해 주시게!',
        triggerPuzzleId: 'puzzle-030',
      },
    ],
  },

  gregory_after_030: {
    id: 'gregory_after_030',
    lines: [
      {
        speakerId: 'gregory',
        expression: 'happy',
        position: 'right',
        text: '훌륭하오! 마을 주민들도 개스킷, 면 거름망, 황동 팬, 활성탄을 모두 모아 보내주었다니... 이제 마지막 핵심 부품만 있으면 되는데—',
      },
    ],
  },

  factory_valves_talk: {
    id: 'factory_valves_talk',
    lines: [
      {
        speakerId: 'gregory',
        expression: 'neutral',
        position: 'right',
        text: '정화 배관을 연결하려면 이 7개의 연동 증기 밸브를 모두 열어야 하오. 도와주시겠소?',
        triggerPuzzleId: 'puzzle-029',
      },
    ],
  },

  factory_clock_talk: {
    id: 'factory_clock_talk',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'curious',
        position: 'right',
        text: '공장 사무실 창가에 성냥개비 물고기가 있네요! 성냥 네 개만 옮겨 뼈를 드러내 볼까요?',
        triggerPuzzleId: 'puzzle-031',
      },
    ],
  },

  factory_carts_talk: {
    id: 'factory_carts_talk',
    lines: [
      {
        speakerId: 'gregory',
        expression: 'neutral',
        position: 'right',
        text: '좁은 선로에 석탄 수레와 빈 수레가 마주 보고 엉켜 버렸소! 정화 필터를 옮길 수 있게 위치를 맞바꿔 주시게.',
        triggerPuzzleId: 'puzzle-032',
      },
    ],
  },

  factory_ladder_talk: {
    id: 'factory_ladder_talk',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'happy',
        position: 'right',
        text: '굴뚝 꼭대기 ★3번 정화구로 올라가는 사다리예요! 어느 사다리에서 출발해야 할까요?',
        triggerPuzzleId: 'puzzle-035',
      },
    ],
  },

  upset_confront_talk: {
    id: 'upset_confront_talk',
    lines: [
      {
        speakerId: 'upset',
        expression: 'masked',
        position: 'right',
        text: '멈추시오, 슈타인 경. 그레고리와 빈센트가 이제 와서 정화 장치를 달겠다고? 또다시 적당히 흉내만 내려는 건 아닌가?',
      },
      {
        speakerId: 'upset',
        expression: 'angry',
        position: 'right',
        text: '내 정체는 이미 알겠지. 아서 업세트다! 마을이 진정으로 맑은 하늘을 되찾을 자격이 있는지, 내가 마지막으로 시험하겠다!',
      },
      {
        speakerId: 'upset',
        expression: 'curious',
        position: 'right',
        text: '여기 내 태엽 금고 안에 정화 장치의 마지막 핵심 [광촉매 구슬]이 잠겨 있다. 막대들을 밀어 직접 꺼내 보아라!',
        triggerPuzzleId: 'puzzle-036',
      },
    ],
  },

  upset_after_036: {
    id: 'upset_after_036',
    lines: [
      {
        speakerId: 'upset',
        expression: 'solemn',
        position: 'right',
        text: '...그레고리, 그리고 빈센트... 마을 사람들이 각자의 소중한 물건을 내어주며 하늘을 되찾으려 애쓰는 모습을 나도 내내 지켜보았네.',
      },
      {
        speakerId: 'upset',
        expression: 'offering',
        position: 'right',
        text: '미안하네, 친구들... 그리고 고맙네, 슈타인 경. 자, 내가 완성해 둔 마지막 [광촉매 최종 정화 필터]를 받아 주게! 함께 굴뚝에 올라가 정화 장치를 가동하세!',
        setFlag: 'ch5_start',
      },
    ],
  },

  climax_purifier_start: {
    id: 'climax_purifier_start',
    lines: [
      {
        speakerId: 'detective',
        expression: 'happy',
        position: 'left',
        text: '드디어 굴뚝 꼭대기에 대형 공기 정화 장치가 조립되었어! 먼저 1단계—두 흡입 팬이 꺼지지 않도록 안전한 병렬 회로를 연결하세!',
        triggerPuzzleId: 'puzzle-037',
      },
    ],
  },

  climax_after_037: {
    id: 'climax_after_037',
    lines: [
      {
        speakerId: 'assistant',
        expression: 'happy',
        position: 'right',
        text: '위이잉—! 두 황동 팬이 힘차게 돌기 시작했어요! 이제 2단계, 매연이 역류하지 않도록 정화실 내부 기압을 설정해요!',
        triggerPuzzleId: 'puzzle-038',
      },
    ],
  },

  climax_after_038: {
    id: 'climax_after_038',
    lines: [
      {
        speakerId: 'gregory',
        expression: 'happy',
        position: 'right',
        text: '오오!! 굴뚝에서 시커먼 매연 대신 새하얗고 맑은 수증기가 올라오고 있소!!',
      },
      {
        speakerId: 'detective',
        expression: 'happy',
        position: 'left',
        text: '스모그가 빠르게 걷히고 있어! 자, 모두 [엘즈업 댐 수문]으로 가서 역사적인 순간을 지켜보세!',
        moveToSceneId: 'elzup-dam',
      },
    ],
  },

  dam_final_deduction_talk: {
    id: 'dam_final_deduction_talk',
    lines: [
      {
        speakerId: 'vincent',
        expression: 'surprised',
        position: 'right',
        text: '슈타인 경! 구름 사이로 눈부신 햇빛이 쏟아지기 시작했어요! 자, 이제 쪽지에 적힌 비밀의 마지막 해답을 들려주시지요!',
      },
      {
        speakerId: 'detective',
        expression: 'happy',
        position: 'left',
        text: '진실은 언제나 하나! 모든 단서가 가리키는 "황금빛 숲"의 의미를 지금 선언하겠네!',
        triggerPuzzleId: 'puzzle-039',
      },
    ],
  },

  // =========================================================================
  // 에필로그 · 황금빛 햇살과 돌아온 엘즈업 강 (해피엔딩!)
  // =========================================================================
  ending_dam_finale: {
    id: 'ending_dam_finale',
    lines: [
      {
        speakerId: null,
        text: '스모그가 완전히 걷힌 파란 하늘 아래, 찬란한 황금빛 햇살이 자작나무 숲과 엘즈업 댐 위로 쏟아졌습니다!',
        setFlag: 'ending_clear',
      },
      {
        speakerId: 'assistant',
        expression: 'happy',
        position: 'right',
        text: '와아아—!! 선생님, 보세요!! 햇빛을 받은 호박색 봉인이 반짝이며 녹아내리고... 엘즈업 강물이 다시 시원하게 흘러내려요!!',
      },
      {
        speakerId: 'upset',
        expression: 'happy',
        position: 'right',
        text: '...정말 눈부신 황금빛 숲이 돌아왔구먼. 이제 요양원에 있는 손녀 미아에게 편지를 써야겠네. "할아버지가 약속을 지켰단다, 이제 맑은 엘즈업 마을로 돌아와도 된다"고 말이야.',
      },
      {
        speakerId: 'vincent',
        expression: 'happy',
        position: 'left',
        text: '고맙습니다, 슈타인 경, 클라라 양! 그리고 미안했네, 업세트... 이제부터 우리 마을은 강물과 맑은 하늘을 함께 지키는 진정한 "사이언스 퍼즐 빌리지"가 될 것입니다!',
      },
      {
        speakerId: 'detective',
        expression: 'happy',
        position: 'left',
        text: '훌륭한 결말이군! 어떤 수수께끼도 과학적 탐구와 서로를 아끼는 마음만 있다면 반드시 풀리는 법이지. (축하합니다! 메인 스토리를 모두 해결하셨습니다. 이제 보너스 수수께끼 3종과 남은 힌트 코인 50개도 모두 찾아보세요!)',
      },
    ],
  },
};
