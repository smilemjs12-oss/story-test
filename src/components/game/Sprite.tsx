/**
 * 캐릭터 스프라이트 컴포넌트
 */

import React, { useState, useEffect } from "react";
import { useGame } from "@/engine";

// 위치별 스타일
const positionStyles = {
  left: "left-[10%] translate-x-0",
  center: "left-1/2 -translate-x-1/2",
  right: "right-[10%] translate-x-0 left-auto",
};

const Sprite: React.FC = () => {
  const { currentSprite, currentSpritePosition } = useGame();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!currentSprite) {
      setIsVisible(false);
      return;
    }

    // 이미지 로드 시도
    const img = new Image();
    img.src = `/assets/sprite/${currentSprite}.png`;

    img.onload = () => {
      setImageUrl(`/assets/sprite/${currentSprite}.png`);
      setIsVisible(true);
    };

    img.onerror = () => {
      // 스프라이트 이미지가 없으면 표시하지 않음
      setIsVisible(false);
    };
  }, [currentSprite]);

  if (!isVisible || !imageUrl) {
    return null;
  }

  return (
    <div
      className={`absolute bottom-[180px] h-[60%] transition-all duration-500 ${positionStyles[currentSpritePosition]}`}
    >
      <img
        src={imageUrl}
        alt="Character"
        className="h-full w-auto object-contain drop-shadow-2xl animate-fade-in"
      />
    </div>
  );
};

export default Sprite;
