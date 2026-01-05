/**
 * 저장/불러오기 모달 컴포넌트
 */

import React, { useEffect, useState } from "react";
import { X, Save, Trash2 } from "lucide-react";
import { useGame, SaveData } from "@/engine";
import { toast } from "@/hooks/use-toast";

interface SaveLoadModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "save" | "load";
}

const SaveLoadModal: React.FC<SaveLoadModalProps> = ({ isOpen, onClose, mode }) => {
  const { saveGame, loadGame, getSlots, isPlaying } = useGame();
  const [slots, setSlots] = useState<(SaveData | null)[]>([null, null, null]);

  // 슬롯 정보 새로고침
  const refreshSlots = () => {
    setSlots(getSlots());
  };

  useEffect(() => {
    if (isOpen) {
      refreshSlots();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (slotIndex: number) => {
    if (!isPlaying) {
      toast({
        title: "저장 불가",
        description: "게임이 시작되지 않았습니다.",
        variant: "destructive",
      });
      return;
    }
    saveGame(slotIndex + 1);
    refreshSlots();
    toast({
      title: "저장 완료",
      description: `슬롯 ${slotIndex + 1}에 저장되었습니다.`,
    });
  };

  const handleLoad = (slotIndex: number) => {
    const success = loadGame(slotIndex + 1);
    if (success) {
      toast({
        title: "불러오기 완료",
        description: `슬롯 ${slotIndex + 1}에서 불러왔습니다.`,
      });
      onClose();
    } else {
      toast({
        title: "불러오기 실패",
        description: "저장된 데이터가 없습니다.",
        variant: "destructive",
      });
    }
  };

  const handleSlotClick = (slotIndex: number) => {
    if (mode === "save") {
      handleSave(slotIndex);
    } else {
      handleLoad(slotIndex);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay animate-fade-in">
      <div className="w-full max-w-md mx-4 bg-card rounded-xl border border-border shadow-2xl animate-slide-up">
        {/* 헤더 */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-xl font-dialogue font-semibold text-foreground flex items-center gap-2">
            <Save className="w-5 h-5 text-primary" />
            {mode === "save" ? "저장하기" : "불러오기"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* 슬롯 리스트 */}
        <div className="p-4 space-y-3">
          {slots.map((slot, index) => (
            <button
              key={index}
              onClick={() => handleSlotClick(index)}
              disabled={mode === "load" && !slot}
              className={`w-full p-4 rounded-lg border text-left transition-all duration-300 ${
                slot
                  ? "border-border bg-secondary/50 hover:bg-secondary hover:border-primary/50"
                  : "border-dashed border-muted-foreground/30 bg-muted/20 hover:bg-muted/40"
              } ${mode === "load" && !slot ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-primary">
                  슬롯 {index + 1}
                </span>
                {slot && (
                  <span className="text-xs text-muted-foreground">
                    {slot.savedAt}
                  </span>
                )}
              </div>

              {slot ? (
                <div className="mt-2">
                  <p className="text-foreground font-medium">{slot.sceneTitle}</p>
                  <p className="text-sm text-muted-foreground mt-1 truncate">
                    {slot.previewText}
                  </p>
                </div>
              ) : (
                <p className="text-muted-foreground text-sm mt-2">
                  {mode === "save" ? "빈 슬롯 - 클릭하여 저장" : "저장 데이터 없음"}
                </p>
              )}
            </button>
          ))}
        </div>

        {/* 안내 문구 */}
        <div className="px-4 pb-4">
          <p className="text-xs text-muted-foreground text-center">
            {mode === "save"
              ? "슬롯을 클릭하면 현재 진행 상황이 저장됩니다."
              : "저장된 슬롯을 클릭하면 해당 지점부터 다시 시작합니다."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SaveLoadModal;
