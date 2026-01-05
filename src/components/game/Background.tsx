/**
 * 배경 컴포넌트 - 게임 배경 표시
 */

import React, { useState, useEffect } from "react";
import { useGame } from "@/engine";

// 배경 그라데이션 매핑 (이미지가 없을 때 사용)
const bgGradients: Record<string, string> = {
  village: "linear-gradient(180deg, #87CEEB 0%, #98D8AA 60%, #4A7C59 100%)",
  village_center: "linear-gradient(180deg, #87CEEB 0%, #E8D5B7 50%, #8B7355 100%)",
  forest: "linear-gradient(180deg, #1a472a 0%, #2d5a27 40%, #1a3a1a 100%)",
  beach: "linear-gradient(180deg, #87CEEB 0%, #4A90A4 40%, #C2B280 80%, #C4A76C 100%)",
  sunset: "linear-gradient(180deg, #FF6B6B 0%, #FFE66D 30%, #4ECDC4 70%, #1A1A2E 100%)",
  night: "linear-gradient(180deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
  room: "linear-gradient(180deg, #2C1810 0%, #3D2317 50%, #1A0F0A 100%)",
  default: "linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
};

const Background: React.FC = () => {
  const { currentBg } = useGame();
  const [bgStyle, setBgStyle] = useState<React.CSSProperties>({});
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
    
    if (!currentBg) {
      setBgStyle({
        background: bgGradients.default,
      });
      return;
    }

    // 먼저 이미지 로드 시도
    const img = new Image();
    img.src = `/assets/bg/${currentBg}.jpg`;
    
    img.onload = () => {
      setBgStyle({
        backgroundImage: `url(/assets/bg/${currentBg}.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      });
    };

    img.onerror = () => {
      setImageError(true);
      setBgStyle({
        background: bgGradients[currentBg] || bgGradients.default,
      });
    };
  }, [currentBg]);

  return (
    <div
      className="absolute inset-0 transition-all duration-1000 animate-bg-fade"
      style={bgStyle}
    >
      {/* 어두운 오버레이 - 텍스트 가독성 향상 */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/30" />
    </div>
  );
};

export default Background;
