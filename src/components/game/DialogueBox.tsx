/**
 * 대사창 컴포넌트
 */

import React, { useEffect, useState } from "react";
import { useGame } from "@/engine";

const DialogueBox: React.FC = () => {
  const { currentLine, showChoices, isEnding, gameState } = useGame();
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const formatText = (text: string) => {
    console.log("player name:", (gameState as any)?.player?.name);
const name = (gameState as any)?.player?.name?.toString?.().trim?.() || "여행자";
return text.split("{name}").join(name);
};

  // 타이핑 효과
  useEffect(() => {
    if (!currentLine?.text) {
      setDisplayedText("");
      return;
    }

    setIsTyping(true);
    setDisplayedText("");
    
     const text = formatText(currentLine.text);
    let index = 0;
    
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 30); // 타이핑 속도

    return () => clearInterval(timer);
  }, [currentLine]);

  if (!currentLine || showChoices) {
    return null;
  }

  const isNarration = !currentLine.speaker;

  return (
    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
      <div
        className="dialogue-gradient rounded-t-xl border border-dialogue-border backdrop-blur-sm"
        style={{
          boxShadow: "var(--shadow-dialogue)",
        }}
      >
        {/* 화자 이름 */}
        {!isNarration && (
          <div className="px-6 pt-4">
            <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-speaker font-dialogue font-semibold text-lg">
              {formatText(currentLine.speaker)}
            </span>
          </div>
        )}

        {/* 대사 내용 */}
        <div className={`p-6 ${isNarration ? "pt-6" : "pt-3"}`}>
          <p
            className={`font-dialogue text-lg md:text-xl leading-relaxed ${
              isNarration ? "text-muted-foreground italic text-center" : "text-foreground"
            }`}
          >
            {displayedText}
            {isTyping && (
              <span className="inline-block w-0.5 h-5 bg-primary ml-1 animate-pulse" />
            )}
          </p>
        </div>

        {/* 엔딩 표시 */}
        {isEnding && !isTyping && (
          <div className="pb-4 text-center">
            <span className="text-gradient-gold text-sm font-semibold">
              ~ THE END ~
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DialogueBox;
