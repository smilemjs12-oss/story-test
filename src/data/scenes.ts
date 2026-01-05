/**
 * =====================================================
 * 📖 VISUAL NOVEL STORY DATA - 스토리 데이터 파일
 * =====================================================
 * 
 * 이 파일만 수정하면 스토리를 변경할 수 있습니다!
 * 엔진 코드는 건드리지 않아도 됩니다.
 * 
 * 🎮 사용법은 README.md를 참고하세요.
 */

// ============ 타입 정의 (수정 불필요) ============

/** 대사 한 줄의 타입 */
export interface Line {
  /** 화자 이름 (빈 문자열이면 나레이션) */
  speaker: string;
  /** 대사 내용 */
  text: string;
  /** 배경 이미지 변경 (선택) - 예: "classroom" → /assets/bg/classroom.jpg */
  bg?: string;
  /** 캐릭터 스프라이트 (선택) - 예: "hero_smile" → /assets/sprite/hero_smile.png */
  sprite?: string;
  /** 스프라이트 위치 (선택) - "left" | "center" | "right" */
  spritePosition?: "left" | "center" | "right";
  /** 효과음 (선택) - 예: "door" → /assets/sfx/door.mp3 */
  sfx?: string;
  /** 배경음악 변경 (선택) - 예: "theme1" → /assets/bgm/theme1.mp3, "stop"이면 중지 */
  bgm?: string;
}

/** 선택지 타입 */
export interface Choice {
  /** 선택지 텍스트 */
  text: string;
  /** 이동할 장면 ID */
  to: string;
  /** 조건 (선택) - 예: "flags.metNPC === true" */
  if?: string;
  /** 변수 설정 (선택) - 예: { "flags.likeA": "+1", "flags.metHero": true } */
  set?: Record<string, string | number | boolean>;
}

/** 장면(Scene) 타입 */
export interface Scene {
  /** 장면 고유 ID */
  id: string;
  /** 장면 제목 (저장 슬롯에 표시됨) */
  title: string;
  /** 대사 배열 */
  lines: Line[];
  /** 선택지 배열 (없으면 자동으로 다음 장면으로) */
  choices?: Choice[];
  /** 다음 장면 ID (선택지가 없을 때 사용) */
  next?: string;
  /** 이 장면이 엔딩인지 여부 */
  isEnding?: boolean;
}

// ============ 초기 상태값 ============
/** 게임 시작 시 초기 상태 */
export const initialState = {
  flags: {
    metHero: false,
    trustedHero: false,
    exploredForest: false,
  },
  affection: {
    hero: 0,
  },
  inventory: [] as string[],
};

// ============ 스토리 데이터 ============
/** 
 * 📌 여기서부터 스토리를 작성하세요!
 * 각 장면(Scene)은 고유한 id를 가져야 합니다.
 */
export const scenes: Scene[] = [
  // ========== 타이틀/프롤로그 ==========
  {
    id: "title",
    title: "프롤로그",
    lines: [
      {
        speaker: "",
        text: "어느 조용한 마을에서 이야기가 시작됩니다...",
        bg: "village",
        bgm: "theme_calm",
      },
      {
        speaker: "",
        text: "당신은 이 마을에 처음 방문한 여행자입니다.",
      },
      {
        speaker: "",
        text: "낯선 곳에서의 새로운 만남이 기다리고 있습니다.",
      },
    ],
    next: "scene_village_entrance",
  },

  // ========== 챕터 1: 마을 입구 ==========
  {
    id: "scene_village_entrance",
    title: "마을 입구",
    lines: [
      {
        speaker: "",
        text: "마을 입구에 도착했습니다. 작은 광장에 분수대가 있습니다.",
        bg: "village",
      },
      {
        speaker: "???",
        text: "어머, 처음 보는 얼굴이네요?",
        sprite: "hero_normal",
        spritePosition: "center",
      },
      {
        speaker: "",
        text: "뒤를 돌아보니 밝은 미소를 짓고 있는 청년이 서 있습니다.",
      },
      {
        speaker: "청년",
        text: "이 마을에 온 걸 환영해요! 저는 이 마을의 가이드 역할을 하고 있어요.",
        sprite: "hero_smile",
      },
      {
        speaker: "청년",
        text: "이름이 뭐예요?",
      },
    ],
    choices: [
      {
        text: "친절하게 이름을 알려준다",
        to: "scene_introduction_friendly",
        set: { "flags.trustedHero": true, "affection.hero": "+2" },
      },
      {
        text: "경계하며 대답을 피한다",
        to: "scene_introduction_cautious",
        set: { "affection.hero": "-1" },
      },
    ],
  },

  // ========== 분기: 친절한 소개 ==========
  {
    id: "scene_introduction_friendly",
    title: "친절한 만남",
    lines: [
      {
        speaker: "나",
        text: "안녕하세요, 저는 여행자입니다. 이 마을이 아름다워서 들렀어요.",
      },
      {
        speaker: "레오",
        text: "와, 정말요? 저희 마을을 좋게 봐주시다니 기뻐요!",
        sprite: "hero_happy",
      },
      {
        speaker: "레오",
        text: "아, 제 소개가 늦었네요. 저는 레오라고 해요.",
      },
      {
        speaker: "",
        text: "레오는 당신에게 호감을 느낀 것 같습니다.",
      },
    ],
    next: "scene_village_center",
  },

  // ========== 분기: 경계하는 소개 ==========
  {
    id: "scene_introduction_cautious",
    title: "경계하는 만남",
    lines: [
      {
        speaker: "나",
        text: "...그냥 지나가는 여행자입니다.",
      },
      {
        speaker: "청년",
        text: "아... 그렇군요. 조심스러우신 분이시네요.",
        sprite: "hero_sad",
      },
      {
        speaker: "청년",
        text: "저는 레오예요. 뭔가 필요하시면 말씀해주세요.",
      },
      {
        speaker: "",
        text: "레오는 조금 실망한 표정을 지었지만, 여전히 친절합니다.",
      },
    ],
    next: "scene_village_center",
  },

  // ========== 마을 중심부 ==========
  {
    id: "scene_village_center",
    title: "마을 중심",
    lines: [
      {
        speaker: "",
        text: "레오가 마을 중심부로 안내해 주었습니다.",
        bg: "village_center",
      },
      {
        speaker: "레오",
        text: "여기가 마을의 중심이에요. 저쪽에는 숲이 있고, 반대편에는 해변이 있어요.",
        sprite: "hero_normal",
        spritePosition: "right",
      },
      {
        speaker: "레오",
        text: "어디를 먼저 둘러보고 싶으세요?",
      },
    ],
    choices: [
      {
        text: "숲을 탐험한다",
        to: "scene_forest",
        set: { "flags.exploredForest": true },
      },
      {
        text: "해변으로 간다",
        to: "scene_beach",
      },
      {
        text: "레오와 더 이야기한다",
        to: "scene_talk_with_leo",
        set: { "affection.hero": "+1" },
      },
    ],
  },

  // ========== 숲 장면 ==========
  {
    id: "scene_forest",
    title: "신비로운 숲",
    lines: [
      {
        speaker: "",
        text: "울창한 숲 속으로 들어왔습니다. 햇빛이 나뭇잎 사이로 비춰 아름답습니다.",
        bg: "forest",
        bgm: "theme_mysterious",
      },
      {
        speaker: "",
        text: "숲 속에서 반짝이는 무언가가 보입니다.",
      },
      {
        speaker: "나",
        text: "저게 뭐지...?",
      },
      {
        speaker: "",
        text: "가까이 다가가니 신비로운 보석이 있었습니다.",
      },
    ],
    choices: [
      {
        text: "보석을 주운다",
        to: "scene_get_gem",
      },
      {
        text: "그냥 지나친다",
        to: "scene_village_center",
      },
    ],
  },

  // ========== 보석 획득 ==========
  {
    id: "scene_get_gem",
    title: "보석 발견",
    lines: [
      {
        speaker: "",
        text: "신비로운 보석을 주웠습니다!",
        sfx: "item_get",
      },
      {
        speaker: "",
        text: "이 보석이 어떤 의미가 있을지... 나중에 알게 될 것 같습니다.",
      },
    ],
    next: "scene_village_center",
  },

  // ========== 해변 장면 ==========
  {
    id: "scene_beach",
    title: "아름다운 해변",
    lines: [
      {
        speaker: "",
        text: "시원한 바닷바람이 불어옵니다.",
        bg: "beach",
        bgm: "theme_peaceful",
      },
      {
        speaker: "",
        text: "파도 소리가 평화롭게 들려옵니다.",
      },
      {
        speaker: "나",
        text: "정말 아름다운 곳이다...",
      },
    ],
    next: "scene_village_center",
  },

  // ========== 레오와 대화 ==========
  {
    id: "scene_talk_with_leo",
    title: "레오와의 대화",
    lines: [
      {
        speaker: "나",
        text: "레오, 이 마을에 대해 더 알려줄 수 있어?",
      },
      {
        speaker: "레오",
        text: "물론이죠! 이 마을은 오래된 전설이 있어요.",
        sprite: "hero_smile",
      },
      {
        speaker: "레오",
        text: "옛날에 이 마을을 지켜주던 수호신이 있었다고 해요.",
      },
      {
        speaker: "레오",
        text: "지금은 사라졌지만... 언젠가 다시 돌아올 거라고 믿는 사람들도 있어요.",
        sprite: "hero_thoughtful",
      },
    ],
    choices: [
      {
        text: "전설에 대해 더 묻는다",
        to: "scene_legend_detail",
        if: "flags.trustedHero === true",
        set: { "affection.hero": "+2" },
      },
      {
        text: "흥미롭다고 말한다",
        to: "scene_legend_interest",
      },
      {
        text: "별로 관심없다고 한다",
        to: "scene_village_center",
        set: { "affection.hero": "-1" },
      },
    ],
  },

  // ========== 전설 상세 ==========
  {
    id: "scene_legend_detail",
    title: "전설의 비밀",
    lines: [
      {
        speaker: "레오",
        text: "당신은... 특별한 분 같아요. 아무에게나 하는 이야기가 아닌데...",
        sprite: "hero_serious",
      },
      {
        speaker: "레오",
        text: "사실 저는 그 수호신의 후예예요.",
      },
      {
        speaker: "",
        text: "레오가 당신을 깊이 신뢰하고 있는 것 같습니다.",
      },
    ],
    next: "scene_ending_good",
  },

  // ========== 전설 관심 ==========
  {
    id: "scene_legend_interest",
    title: "전설에 대한 관심",
    lines: [
      {
        speaker: "나",
        text: "흥미로운 이야기네요. 더 알고 싶어요.",
      },
      {
        speaker: "레오",
        text: "언젠가... 당신이 더 준비가 되면 알려드릴게요.",
        sprite: "hero_smile",
      },
    ],
    next: "scene_village_center",
  },

  // ========== 굿 엔딩 ==========
  {
    id: "scene_ending_good",
    title: "True Ending",
    lines: [
      {
        speaker: "",
        text: "당신은 레오와 깊은 신뢰를 쌓았습니다.",
        bg: "sunset",
        bgm: "theme_ending",
      },
      {
        speaker: "레오",
        text: "함께해줘서 고마워요. 당신과 함께라면... 뭐든 할 수 있을 것 같아요.",
        sprite: "hero_happy",
      },
      {
        speaker: "",
        text: "— TRUE END: 신뢰의 시작 —",
      },
      {
        speaker: "",
        text: "플레이해주셔서 감사합니다!",
      },
    ],
    isEnding: true,
  },
];

// ============ 헬퍼 함수 (수정 불필요) ============

/** 장면 ID로 장면 찾기 */
export const findScene = (id: string): Scene | undefined => {
  return scenes.find((scene) => scene.id === id);
};

/** 시작 장면 ID */
export const startSceneId = "title";
