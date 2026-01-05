import React, { useState } from "react";
import { useGame } from "@/engine";

const SceneInput: React.FC = () => {
  const { currentScene, goTo, updateState } = useGame();
  const input = currentScene?.input;

  const [value, setValue] = useState("");

  // 입력 장면이 아니면 아무것도 안 보임
  if (!input) return null;

  const maxLength = input.maxLength ?? 20;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center">
      {/* 어두운 배경 */}
      <div className="absolute inset-0 bg-black/50" />

      {/* 입력 카드 */}
      <div className="relative w-[90%] max-w-md rounded-xl border border-white/10 bg-black/70 p-5 backdrop-blur">
        <p className="mb-3 text-white/90 font-semibold">
          {input.prompt}
        </p>

        <input
          className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-white outline-none"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={input.placeholder ?? ""}
          maxLength={maxLength}
          autoFocus
        />

        <button
          className="mt-4 w-full rounded-lg bg-white px-4 py-2 font-semibold text-black hover:bg-white/90"
          onClick={() => {
  const name = value.trim() || "여행자";

  updateState({
    player: { name },
  });

  goTo(input.next);
}}
        >
          확인
        </button>

        <p className="mt-2 text-xs text-white/60">
          (최대 {maxLength}자)
        </p>
      </div>
    </div>
  );
};

export default SceneInput;
