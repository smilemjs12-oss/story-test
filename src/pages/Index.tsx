/**
 * 🎮 메인 게임 페이지
 */

import React, { useCallback, useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { GameProvider, useGame } from "@/engine";
import {
  Background,
  Sprite,
  DialogueBox,
  ChoiceList,
  GameMenu,
  SaveLoadModal,
  LogModal,
  SettingsModal,
  TitleScreen,
} from "@/components/game";
import SceneInput from "@/components/game/SceneInput";

const GameContent: React.FC = () => {
  const { isPlaying, newGame, loadAutoSaveData, nextLine, showChoices, isEnding } = useGame();

  // 모달 상태
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showLoadModal, setShowLoadModal] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showTitleConfirm, setShowTitleConfirm] = useState(false);

  // 화면 클릭 처리
  const handleScreenClick = useCallback(() => {
    if (!showChoices && !isEnding) {
      nextLine();
    }
  }, [nextLine, showChoices, isEnding]);

  // 키보드 이벤트
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 모달이 열려있으면 Esc로 닫기
      if (e.key === "Escape") {
        if (showSaveModal) setShowSaveModal(false);
        else if (showLoadModal) setShowLoadModal(false);
        else if (showLogModal) setShowLogModal(false);
        else if (showSettingsModal) setShowSettingsModal(false);
        else if (showTitleConfirm) setShowTitleConfirm(false);
        return;
      }

      // 모달이 열려있지 않고 게임 중일 때만 진행
      if (!isPlaying) return;
      if (showSaveModal || showLoadModal || showLogModal || showSettingsModal || showTitleConfirm) return;

      // Enter/Space로 다음 진행
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleScreenClick();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying, handleScreenClick, showSaveModal, showLoadModal, showLogModal, showSettingsModal, showTitleConfirm]);

  // 타이틀로 돌아가기
  const handleGoToTitle = () => {
    setShowTitleConfirm(true);
  };

  const confirmGoToTitle = () => {
    window.location.reload();
  };

  // 타이틀 화면
  if (!isPlaying) {
    return (
      <>
        <TitleScreen
          onNewGame={newGame}
          onContinue={loadAutoSaveData}
          onOpenLoad={() => setShowLoadModal(true)}
        />
        <SaveLoadModal
          isOpen={showLoadModal}
          onClose={() => setShowLoadModal(false)}
          mode="load"
        />
      </>
    );
  }

  // 게임 화면
  return (
    <div
      className="relative min-h-screen overflow-hidden cursor-pointer select-none"
      onClick={handleScreenClick}
    >
      {/* 배경 */}
      <Background />

      {/* 캐릭터 스프라이트 */}
      <Sprite />

      {/* 대사창 */}
      <DialogueBox />


      {/* 입력창 */}
      <SceneInput />

      {/* 선택지 */}
      <ChoiceList />

      {/* 메뉴 */}
      <div onClick={(e) => e.stopPropagation()}>
        <GameMenu
          onOpenLog={() => setShowLogModal(true)}
          onOpenSave={() => setShowSaveModal(true)}
          onOpenLoad={() => setShowLoadModal(true)}
          onOpenSettings={() => setShowSettingsModal(true)}
          onGoToTitle={handleGoToTitle}
        />
      </div>

      {/* 모달들 */}
      <div onClick={(e) => e.stopPropagation()}>
        <SaveLoadModal
          isOpen={showSaveModal}
          onClose={() => setShowSaveModal(false)}
          mode="save"
        />
        <SaveLoadModal
          isOpen={showLoadModal}
          onClose={() => setShowLoadModal(false)}
          mode="load"
        />
        <LogModal
          isOpen={showLogModal}
          onClose={() => setShowLogModal(false)}
        />
        <SettingsModal
          isOpen={showSettingsModal}
          onClose={() => setShowSettingsModal(false)}
        />

        {/* 타이틀 확인 모달 */}
        {showTitleConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay animate-fade-in">
            <div className="bg-card rounded-xl border border-border p-6 max-w-sm mx-4 animate-slide-up">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                타이틀로 돌아가시겠습니까?
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                저장하지 않은 진행 상황은 사라집니다.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowTitleConfirm(false)}
                  className="flex-1 px-4 py-2 rounded-lg border border-border bg-secondary text-foreground transition-colors hover:bg-muted"
                >
                  취소
                </button>
                <button
                  onClick={confirmGoToTitle}
                  className="flex-1 px-4 py-2 rounded-lg bg-destructive text-destructive-foreground transition-colors hover:bg-destructive/90"
                >
                  확인
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Index: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Visual Novel - 비주얼 노벨</title>
        <meta name="description" content="웹 기반 비주얼 노벨 게임" />
      </Helmet>
      <GameProvider>
        <GameContent />
      </GameProvider>
    </>
  );
};

export default Index;
