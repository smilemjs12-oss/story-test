/**
 * 로그 뷰어 컴포넌트
 */

import React, { useRef, useEffect } from "react";
import { X, ScrollText } from "lucide-react";
import { useGame } from "@/engine";

interface LogModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LogModal: React.FC<LogModalProps> = ({ isOpen, onClose }) => {
  const { log } = useGame();
  const scrollRef = useRef<HTMLDivElement>(null);

  // 열릴 때 스크롤을 맨 아래로
  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [isOpen, log]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay animate-fade-in">
      <div className="w-full max-w-lg mx-4 h-[70vh] bg-card rounded-xl border border-border shadow-2xl flex flex-col animate-slide-up">
        {/* 헤더 */}
        <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
          <h2 className="text-xl font-dialogue font-semibold text-foreground flex items-center gap-2">
            <ScrollText className="w-5 h-5 text-primary" />
            대사 로그
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* 로그 내용 */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 space-y-4"
        >
          {log.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              아직 기록된 대사가 없습니다.
            </p>
          ) : (
            log.map((entry, index) => (
              <div
                key={index}
                className={`${
                  entry.speaker
                    ? "border-l-2 border-primary/50 pl-4"
                    : "italic text-center"
                }`}
              >
                {entry.speaker && (
                  <span className="text-sm font-semibold text-speaker">
                    {entry.speaker}
                  </span>
                )}
                <p
                  className={`mt-1 ${
                    entry.speaker
                      ? "text-foreground"
                      : "text-muted-foreground text-sm"
                  }`}
                >
                  {entry.text}
                </p>
              </div>
            ))
          )}
        </div>

        {/* 안내 */}
        <div className="p-3 border-t border-border text-center shrink-0">
          <p className="text-xs text-muted-foreground">
            최근 100개의 대사가 표시됩니다
          </p>
        </div>
      </div>
    </div>
  );
};

export default LogModal;
