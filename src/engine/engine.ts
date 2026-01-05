/**
 * =====================================================
 * 🎮 VISUAL NOVEL ENGINE - 비주얼 노벨 엔진
 * =====================================================
 * 
 * ⚠️ 이 파일은 수정하지 않아도 됩니다!
 * 스토리만 수정하려면 /src/data/scenes.ts를 수정하세요.
 */

import { Scene, Line, Choice, findScene, startSceneId, initialState } from "@/data/scenes";

// ============ 타입 정의 ============

/** 게임 상태 전체 */
export interface GameState {
  flags: Record<string, boolean | number>;
  affection: Record<string, number>;
  inventory: string[];

  // ✅ 플레이어 정보
  player: {
    name: string;
  };

  // (선택) 기타 확장용
  [key: string]: unknown;
}

/** 저장 데이터 */
export interface SaveData {
  sceneId: string;
  lineIndex: number;
  state: GameState;
  currentBg: string;
  currentBgm: string;
  currentSprite: string;
  currentSpritePosition: "left" | "center" | "right";
  savedAt: string;
  sceneTitle: string;
  previewText: string;
}

/** 로그 항목 */
export interface LogEntry {
  speaker: string;
  text: string;
}

// ============ 상수 ============

const AUTOSAVE_KEY = "vn_autosave";
const SAVE_SLOT_PREFIX = "vn_saveSlot";

// ============ 유틸리티 함수 ============

/** 깊은 복사 */
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};

/** 조건 문자열 평가 */
export const evaluateCondition = (condition: string, state: GameState): boolean => {
  try {
    // 안전한 평가를 위해 Function 사용
    const func = new Function("flags", "affection", "inventory", `return ${condition};`);
    return func(state.flags, state.affection, state.inventory);
  } catch (e) {
    console.warn(`조건 평가 실패: ${condition}`, e);
    return false;
  }
};

/** 변수 설정 적용 */
export const applySetOperations = (
  set: Record<string, string | number | boolean>,
  state: GameState
): GameState => {
  const newState = deepClone(state);

  const setByPath = (obj: any, path: string, val: any) => {
    const keys = path.split(".");
    const last = keys.pop()!;
    let cur = obj;
    for (const k of keys) {
      if (cur[k] == null || typeof cur[k] !== "object") cur[k] = {};
      cur = cur[k];
    }
    cur[last] = val;
  };

  for (const [key, value] of Object.entries(set)) {
    const parts = key.split(".");
    let handled = false;

    if (parts.length === 2) {
      const [category, name] = parts;

      if (category === "flags") {
        handled = true;
        if (typeof value === "boolean") {
          newState.flags[name] = value;
        } else if (typeof value === "string") {
          const match = value.match(/^([+-])(\d+)$/);
          if (match) {
            const op = match[1];
            const num = parseInt(match[2], 10);
            const current = (newState.flags[name] as number) || 0;
            newState.flags[name] = op === "+" ? current + num : current - num;
          } else {
            newState.flags[name] = value === "true";
          }
        } else {
          newState.flags[name] = value as any;
        }
      } else if (category === "affection") {
        handled = true;
        if (typeof value === "number") {
          newState.affection[name] = value;
        } else if (typeof value === "string") {
          const match = value.match(/^([+-])(\d+)$/);
          if (match) {
            const op = match[1];
            const num = parseInt(match[2], 10);
            const current = newState.affection[name] || 0;
            newState.affection[name] = op === "+" ? current + num : current - num;
          } else {
            newState.affection[name] = parseInt(value, 10) || 0;
          }
        }
      } else if (category === "inventory" && typeof value === "string") {
        handled = true;
        if (value.startsWith("+")) {
          newState.inventory.push(value.slice(1));
        } else if (value.startsWith("-")) {
          const item = value.slice(1);
          newState.inventory = newState.inventory.filter((i) => i !== item);
        }
      }
    }

    // ✅ 핵심: 위에서 처리 못 한 건 전부 그대로 저장
    if (!handled) {
      setByPath(newState, key, value);
    }
  }

  return newState;
};

/** 선택지 필터링 (조건 충족하는 것만) */
export const filterChoices = (choices: Choice[], state: GameState): Choice[] => {
  return choices.filter((choice) => {
    if (!choice.if) return true;
    return evaluateCondition(choice.if, state);
  });
};

// ============ 저장/불러오기 ============

/** 저장 데이터 생성 */
export const createSaveData = (
  sceneId: string,
  lineIndex: number,
  state: GameState,
  currentBg: string,
  currentBgm: string,
  currentSprite: string,
  currentSpritePosition: "left" | "center" | "right",
  scene?: Scene
): SaveData => {
  const now = new Date();
  const savedAt = now.toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

  const sceneTitle = scene?.title || sceneId;
  const previewText = scene?.lines[lineIndex]?.text?.slice(0, 30) + "..." || "";

  return {
    sceneId,
    lineIndex,
    state: deepClone(state),
    currentBg,
    currentBgm,
    currentSprite,
    currentSpritePosition,
    savedAt,
    sceneTitle,
    previewText,
  };
};

/** 슬롯에 저장 */
export const saveToSlot = (slot: number, data: SaveData): void => {
  const key = `${SAVE_SLOT_PREFIX}${slot}`;
  localStorage.setItem(key, JSON.stringify(data));
};

/** 슬롯에서 불러오기 */
export const loadFromSlot = (slot: number): SaveData | null => {
  const key = `${SAVE_SLOT_PREFIX}${slot}`;
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SaveData;
  } catch {
    return null;
  }
};

/** 슬롯 삭제 */
export const deleteSlot = (slot: number): void => {
  const key = `${SAVE_SLOT_PREFIX}${slot}`;
  localStorage.removeItem(key);
};

/** 모든 슬롯 정보 가져오기 */
export const getAllSlots = (): (SaveData | null)[] => {
  return [1, 2, 3].map((slot) => loadFromSlot(slot));
};

/** 자동 저장 */
export const autoSave = (data: SaveData): void => {
  localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(data));
};

/** 자동 저장 불러오기 */
export const loadAutoSave = (): SaveData | null => {
  const raw = localStorage.getItem(AUTOSAVE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SaveData;
  } catch {
    return null;
  }
};

/** 자동 저장 삭제 */
export const clearAutoSave = (): void => {
  localStorage.removeItem(AUTOSAVE_KEY);
};

// ============ 초기 상태 ============

/** 새 게임 초기 상태 */
export const getInitialGameState = (): GameState => {
  return deepClone(initialState) as GameState;
};

/** 시작 장면 가져오기 */
export const getStartScene = (): Scene | undefined => {
  return findScene(startSceneId);
};

// ============ 에셋 경로 헬퍼 ============

/** 배경 이미지 경로 */
export const getBgPath = (bgName: string): string => {
  // 실제 파일이 없으면 그라데이션 배경을 사용
  return `/assets/bg/${bgName}.jpg`;
};

/** 스프라이트 이미지 경로 */
export const getSpritePath = (spriteName: string): string => {
  return `/assets/sprite/${spriteName}.png`;
};

/** 효과음 경로 */
export const getSfxPath = (sfxName: string): string => {
  return `/assets/sfx/${sfxName}.mp3`;
};

/** 배경음악 경로 */
export const getBgmPath = (bgmName: string): string => {
  return `/assets/bgm/${bgmName}.mp3`;
};

// Re-export types
export type { Scene, Line, Choice };
export { findScene, startSceneId };
