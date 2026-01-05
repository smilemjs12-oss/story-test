/**
 * 게임 메뉴 컴포넌트
 */

import React from "react";
import { Menu, Save, FolderOpen, ScrollText, Settings, Home } from "lucide-react";

interface GameMenuProps {
  onOpenLog: () => void;
  onOpenSave: () => void;
  onOpenLoad: () => void;
  onOpenSettings: () => void;
  onGoToTitle: () => void;
}

const GameMenu: React.FC<GameMenuProps> = ({
  onOpenLog,
  onOpenSave,
  onOpenLoad,
  onOpenSettings,
  onGoToTitle,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const menuItems = [
    { icon: ScrollText, label: "로그", onClick: onOpenLog },
    { icon: Save, label: "저장", onClick: onOpenSave },
    { icon: FolderOpen, label: "불러오기", onClick: onOpenLoad },
    { icon: Settings, label: "설정", onClick: onOpenSettings },
    { icon: Home, label: "타이틀", onClick: onGoToTitle },
  ];

  return (
    <div className="absolute top-4 right-4 z-50">
      {/* 메뉴 토글 버튼 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 rounded-full bg-card/80 backdrop-blur-sm border border-border hover:bg-secondary transition-all duration-300 hover:scale-105"
        aria-label="메뉴"
      >
        <Menu className="w-5 h-5 text-foreground" />
      </button>

      {/* 메뉴 아이템들 */}
      {isOpen && (
        <div className="absolute top-14 right-0 flex flex-col gap-2 animate-fade-in">
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              onClick={() => {
                item.onClick();
                setIsOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-2 rounded-lg bg-card/90 backdrop-blur-sm border border-border hover:bg-secondary hover:border-primary/50 transition-all duration-300 min-w-[120px] animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <item.icon className="w-4 h-4 text-primary" />
              <span className="text-sm text-foreground">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* 오버레이 (메뉴 닫기) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default GameMenu;
