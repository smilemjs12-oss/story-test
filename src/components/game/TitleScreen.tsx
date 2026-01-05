/**
 * 타이틀 화면 컴포넌트
 */

import React from "react";
import { Play, FolderOpen, RotateCcw } from "lucide-react";
import { useGame } from "@/engine";

interface TitleScreenProps {
  onNewGame: () => void;
  onContinue: () => void;
  onOpenLoad: () => void;
}

const TitleScreen: React.FC<TitleScreenProps> = ({
  onNewGame,
  onContinue,
  onOpenLoad,
}) => {
  const { hasAutoSave } = useGame();
  const hasSave = hasAutoSave();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* 배경 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, hsl(220 20% 12%) 0%, hsl(220 25% 6%) 100%)",
        }}
      />

      {/* 장식 효과 */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, hsl(45 80% 55%) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, hsl(350 60% 50%) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      {/* 콘텐츠 */}
      <div className="relative z-10 text-center px-4 animate-fade-in">
        {/* 타이틀 */}
        <h1 className="text-5xl md:text-7xl font-dialogue font-bold mb-4 text-gradient-gold">
          Visual Novel
        </h1>
        <p className="text-muted-foreground text-lg mb-12 font-body">
          당신의 이야기가 시작됩니다
        </p>

        {/* 메뉴 버튼들 */}
        <div className="space-y-4 w-full max-w-xs mx-auto">
          {/* 이어하기 (자동저장이 있을 때만) */}
          {hasSave && (
            <button
              onClick={onContinue}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg animate-slide-up"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <RotateCcw className="w-5 h-5" />
              이어하기
            </button>
          )}

          {/* 새 게임 */}
          <button
            onClick={onNewGame}
            className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-lg border font-semibold text-lg transition-all duration-300 hover:scale-105 animate-slide-up ${
              hasSave
                ? "border-border bg-card text-foreground hover:bg-secondary"
                : "bg-primary text-primary-foreground"
            }`}
            style={{
              animationDelay: hasSave ? "100ms" : "0ms",
              boxShadow: !hasSave ? "var(--shadow-glow)" : undefined,
            }}
          >
            <Play className="w-5 h-5" />
            새 게임
          </button>

          {/* 불러오기 */}
          <button
            onClick={onOpenLoad}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-lg border border-border bg-card text-foreground font-semibold text-lg transition-all duration-300 hover:scale-105 hover:bg-secondary animate-slide-up"
            style={{ animationDelay: hasSave ? "200ms" : "100ms" }}
          >
            <FolderOpen className="w-5 h-5" />
            불러오기
          </button>
        </div>

        {/* 저작권 표시 */}
        <p className="mt-16 text-xs text-muted-foreground/50">
          © 2025 Your Visual Novel. All rights reserved.
        </p>
      </div>

      {/* 클릭 안내 */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-sm text-muted-foreground/60 animate-pulse">
          위 버튼을 클릭하여 시작하세요
        </p>
      </div>
    </div>
  );
};

export default TitleScreen;
