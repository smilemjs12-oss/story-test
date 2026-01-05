/**
 * 🎮 게임 상태 관리 훅
 * React Context + Reducer 패턴으로 전역 상태 관리
 */

import React, { createContext, useContext, useReducer, useCallback, useEffect, ReactNode } from "react";
import {
  GameState,
  SaveData,
  LogEntry,
  Scene,
  Line,
  Choice,
  findScene,
  getInitialGameState,
  getStartScene,
  deepClone,
  applySetOperations,
  filterChoices,
  createSaveData,
  saveToSlot,
  loadFromSlot,
  getAllSlots,
  autoSave,
  loadAutoSave,
  clearAutoSave,
} from "./engine";

// ============ 액션 타입 ============

type GameAction =
  | { type: "NEW_GAME" }
  | { type: "LOAD_SAVE"; payload: SaveData }
  | { type: "GO_TO_SCENE"; payload: { sceneId: string } }
  | { type: "NEXT_LINE" }
  | { type: "SELECT_CHOICE"; payload: { choice: Choice } }
  | { type: "UPDATE_STATE"; payload: Partial<GameState> }
  | { type: "SET_BG"; payload: string }
  | { type: "SET_BGM"; payload: string }
  | { type: "SET_SPRITE"; payload: { sprite: string; position: "left" | "center" | "right" } }
  | { type: "CLEAR_SPRITE" }
  | { type: "ADD_LOG"; payload: LogEntry }
  | { type: "CLEAR_LOG" };

// ============ 상태 타입 ============

interface GameContextState {
  // 게임 진행 상태
  isPlaying: boolean;
  currentScene: Scene | null;
  currentLineIndex: number;
  gameState: GameState;

  // 화면 상태
  currentBg: string;
  currentBgm: string;
  currentSprite: string;
  currentSpritePosition: "left" | "center" | "right";

  // 로그
  log: LogEntry[];

  // UI 상태
  showChoices: boolean;
  availableChoices: Choice[];
  isEnding: boolean;
}

// ============ 초기 상태 ============

const initialContextState: GameContextState = {
  isPlaying: false,
  currentScene: null,
  currentLineIndex: 0,
  gameState: getInitialGameState(),
  currentBg: "",
  currentBgm: "",
  currentSprite: "",
  currentSpritePosition: "center",
  log: [],
  showChoices: false,
  availableChoices: [],
  isEnding: false,
};

// ============ 리듀서 ============

const gameReducer = (state: GameContextState, action: GameAction): GameContextState => {
  switch (action.type) {
    case "NEW_GAME": {
      const startScene = getStartScene();
      if (!startScene) return state;

      const firstLine = startScene.lines[0];
      return {
        ...initialContextState,
        isPlaying: true,
        currentScene: startScene,
        currentLineIndex: 0,
        gameState: getInitialGameState(),
        currentBg: firstLine?.bg || "",
        currentBgm: firstLine?.bgm || "",
        currentSprite: firstLine?.sprite || "",
        currentSpritePosition: firstLine?.spritePosition || "center",
        log: firstLine ? [{ speaker: firstLine.speaker, text: firstLine.text }] : [],
      };
    }

    case "LOAD_SAVE": {
      const { sceneId, lineIndex, state: savedState, currentBg, currentBgm, currentSprite, currentSpritePosition } =
        action.payload;
      const scene = findScene(sceneId);
      if (!scene) return state;

      return {
        ...state,
        isPlaying: true,
        currentScene: scene,
        currentLineIndex: lineIndex,
        gameState: deepClone(savedState),
        currentBg,
        currentBgm,
        currentSprite,
        currentSpritePosition,
        showChoices: false,
        availableChoices: [],
        isEnding: scene.isEnding || false,
      };
    }

    case "GO_TO_SCENE": {
      const scene = findScene(action.payload.sceneId);
      if (!scene) return state;

      const firstLine = scene.lines[0];
      const newLog = firstLine ? [...state.log, { speaker: firstLine.speaker, text: firstLine.text }] : state.log;

      return {
        ...state,
        currentScene: scene,
        currentLineIndex: 0,
        currentBg: firstLine?.bg || state.currentBg,
        currentBgm: firstLine?.bgm === "stop" ? "" : firstLine?.bgm || state.currentBgm,
        currentSprite: firstLine?.sprite || "",
        currentSpritePosition: firstLine?.spritePosition || "center",
        showChoices: false,
        availableChoices: [],
        log: newLog.slice(-100), // 최근 100개만 유지
        isEnding: scene.isEnding || false,
      };
    }

    case "NEXT_LINE": {
      if (!state.currentScene) return state;

      const nextIndex = state.currentLineIndex + 1;
      const lines = state.currentScene.lines;

      // 모든 대사를 읽었으면
      if (nextIndex >= lines.length) {
        // 선택지가 있으면 보여주기
        if (state.currentScene.choices && state.currentScene.choices.length > 0) {
          const available = filterChoices(state.currentScene.choices, state.gameState);
          return {
            ...state,
            showChoices: true,
            availableChoices: available,
          };
        }
        // 다음 장면으로 자동 이동
        if (state.currentScene.next) {
          const nextScene = findScene(state.currentScene.next);
          if (nextScene) {
            const firstLine = nextScene.lines[0];
            return {
              ...state,
              currentScene: nextScene,
              currentLineIndex: 0,
              currentBg: firstLine?.bg || state.currentBg,
              currentBgm: firstLine?.bgm === "stop" ? "" : firstLine?.bgm || state.currentBgm,
              currentSprite: firstLine?.sprite || "",
              currentSpritePosition: firstLine?.spritePosition || "center",
              log: [...state.log, { speaker: firstLine?.speaker || "", text: firstLine?.text || "" }].slice(-100),
              isEnding: nextScene.isEnding || false,
            };
          }
        }
        return state;
      }

      // 다음 대사로 이동
      const nextLine = lines[nextIndex];
      return {
        ...state,
        currentLineIndex: nextIndex,
        currentBg: nextLine.bg || state.currentBg,
        currentBgm: nextLine.bgm === "stop" ? "" : nextLine.bgm || state.currentBgm,
        currentSprite: nextLine.sprite !== undefined ? nextLine.sprite : state.currentSprite,
        currentSpritePosition: nextLine.spritePosition || state.currentSpritePosition,
        log: [...state.log, { speaker: nextLine.speaker, text: nextLine.text }].slice(-100),
      };
    }

    case "SELECT_CHOICE": {
      const { choice } = action.payload;
      let newGameState = state.gameState;

      // 변수 설정 적용
      if (choice.set) {
        newGameState = applySetOperations(choice.set, state.gameState);
      }

      // 다음 장면으로 이동
      const nextScene = findScene(choice.to);
      if (!nextScene) return state;

      const firstLine = nextScene.lines[0];
      return {
        ...state,
        gameState: newGameState,
        currentScene: nextScene,
        currentLineIndex: 0,
        currentBg: firstLine?.bg || state.currentBg,
        currentBgm: firstLine?.bgm === "stop" ? "" : firstLine?.bgm || state.currentBgm,
        currentSprite: firstLine?.sprite || "",
        currentSpritePosition: firstLine?.spritePosition || "center",
        showChoices: false,
        availableChoices: [],
        log: [...state.log, { speaker: firstLine?.speaker || "", text: firstLine?.text || "" }].slice(-100),
        isEnding: nextScene.isEnding || false,
      };
    }

    case "SET_BG":
      return { ...state, currentBg: action.payload };

    case "SET_BGM":
      return { ...state, currentBgm: action.payload };

    case "SET_SPRITE":
      return {
        ...state,
        currentSprite: action.payload.sprite,
        currentSpritePosition: action.payload.position,
      };

    case "CLEAR_SPRITE":
      return { ...state, currentSprite: "" };

    case "ADD_LOG":
      return { ...state, log: [...state.log, action.payload].slice(-100) };

    case "CLEAR_LOG":
      return { ...state, log: [] };

    case "UPDATE_STATE":
      return { ...state, gameState: { ...state.gameState, ...action.payload } };

    default:
      return state;
  }
};

// ============ Context ============

interface GameContextValue extends GameContextState {
  // 액션
  newGame: () => void;
  loadSave: (saveData: SaveData) => void;
  goTo: (sceneId: string) => void;
  nextLine: () => void;
  selectChoice: (choice: Choice) => void;

    // ✅ 추가: 게임 상태 일부 업데이트
  updateState: (patch: Partial<GameState>) => void;

  // 저장/불러오기
  saveGame: (slot: number) => void;
  loadGame: (slot: number) => boolean;
  getSlots: () => (SaveData | null)[];
  hasAutoSave: () => boolean;
  loadAutoSaveData: () => void;

  // 현재 대사
  currentLine: Line | null;
}

const GameContext = createContext<GameContextValue | null>(null);

// ============ Provider ============

interface GameProviderProps {
  children: ReactNode;
}

export const GameProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialContextState);

  // 현재 대사
  const currentLine = state.currentScene?.lines[state.currentLineIndex] || null;

  // 액션 함수들
  const newGame = useCallback(() => {
    clearAutoSave();
    dispatch({ type: "NEW_GAME" });
  }, []);

  const loadSave = useCallback((saveData: SaveData) => {
    dispatch({ type: "LOAD_SAVE", payload: saveData });
  }, []);

  const goTo = useCallback((sceneId: string) => {
    dispatch({ type: "GO_TO_SCENE", payload: { sceneId } });
  }, []);

  const nextLine = useCallback(() => {
    if (state.showChoices || state.isEnding) return;
    dispatch({ type: "NEXT_LINE" });
  }, [state.showChoices, state.isEnding]);

  const selectChoice = useCallback((choice: Choice) => {
    dispatch({ type: "SELECT_CHOICE", payload: { choice } });
  }, []);

  const updateState = useCallback((patch: Partial<GameState>) => {
  dispatch({ type: "UPDATE_STATE", payload: patch });
}, []);

  // 저장/불러오기
  const saveGame = useCallback(
    (slot: number) => {
      if (!state.currentScene) return;
      const saveData = createSaveData(
        state.currentScene.id,
        state.currentLineIndex,
        state.gameState,
        state.currentBg,
        state.currentBgm,
        state.currentSprite,
        state.currentSpritePosition,
        state.currentScene
      );
      saveToSlot(slot, saveData);
    },
    [state]
  );

  const loadGame = useCallback(
    (slot: number): boolean => {
      const saveData = loadFromSlot(slot);
      if (!saveData) return false;
      loadSave(saveData);
      return true;
    },
    [loadSave]
  );

  const getSlots = useCallback(() => {
    return getAllSlots();
  }, []);

  const hasAutoSave = useCallback(() => {
    return loadAutoSave() !== null;
  }, []);

  const loadAutoSaveData = useCallback(() => {
    const data = loadAutoSave();
    if (data) {
      loadSave(data);
    }
  }, [loadSave]);

  // 자동 저장 (매 대사 이동 시)
  useEffect(() => {
    if (state.isPlaying && state.currentScene) {
      const saveData = createSaveData(
        state.currentScene.id,
        state.currentLineIndex,
        state.gameState,
        state.currentBg,
        state.currentBgm,
        state.currentSprite,
        state.currentSpritePosition,
        state.currentScene
      );
      autoSave(saveData);
    }
  }, [state.currentScene, state.currentLineIndex, state.gameState, state.isPlaying]);

  const value: GameContextValue = {
    ...state,
    currentLine,
    newGame,
    loadSave,
    goTo,
    nextLine,
    selectChoice,
    updateState,
    saveGame,
    loadGame,
    getSlots,
    hasAutoSave,
    loadAutoSaveData,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

// ============ Hook ============

export const useGame = (): GameContextValue => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
};
