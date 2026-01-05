/**
 * 선택지 컴포넌트
 */

import React from "react";
import { useGame, Choice } from "@/engine";

const ChoiceList: React.FC = () => {
  const { showChoices, availableChoices, selectChoice } = useGame();

  if (!showChoices || availableChoices.length === 0) {
    return null;
  }

  const handleChoice = (choice: Choice) => {
    selectChoice(choice);
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-overlay">
      <div className="w-full max-w-xl px-4 space-y-3">
        {availableChoices.map((choice, index) => (
          <button
            key={index}
            onClick={() => handleChoice(choice)}
            className="w-full group relative overflow-hidden rounded-lg border border-accent/30 bg-card/80 backdrop-blur-sm px-6 py-4 text-left transition-all duration-300 hover:border-accent hover:bg-accent/20 hover:scale-[1.02] animate-slide-up"
            style={{
              animationDelay: `${index * 100}ms`,
            }}
          >
            {/* 배경 그라데이션 효과 */}
            <div className="absolute inset-0 choice-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* 선택지 텍스트 */}
            <span className="relative z-10 font-dialogue text-lg text-foreground group-hover:text-accent-foreground transition-colors">
              {choice.text}
            </span>

            {/* 호버 시 화살표 */}
            <span className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 text-accent">
              →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChoiceList;
