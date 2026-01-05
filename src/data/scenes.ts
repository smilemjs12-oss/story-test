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
    input?: {
    /** gameState 안의 경로. 예: "player.name" */
    key: string;
    /** 화면에 보여줄 안내 문구 */
    prompt: string;
    /** 입력 placeholder */
    placeholder?: string;
    /** 최대 길이 */
    maxLength?: number;
    /** 입력 완료 후 이동할 scene id */
    next: string;
  };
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
  player: {
    name: "",
  },
};

// ============ 스토리 데이터 ============
/** 
 * 📌 여기서부터 스토리를 작성하세요!
 * 각 장면(Scene)은 고유한 id를 가져야 합니다.
 */
import { prologueScenes } from "./chapters/prologue";
import { chapter1Scenes } from "./chapters/chapter1";
export const scenes: Scene[] = [
  ...prologueScenes,
  ...chapter1Scenes,
];

// ============ 헬퍼 함수 (수정 불필요) ============

/** 장면 ID로 장면 찾기 */
export const findScene = (id: string): Scene | undefined => {
  return scenes.find((scene) => scene.id === id);
};

/** 시작 장면 ID */
export const startSceneId = "title";
