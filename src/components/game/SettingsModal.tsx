/**
 * 설정 모달 컴포넌트 (심플)
 */

import React from "react";
import { X, Settings, Volume2, VolumeX } from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [textSpeed, setTextSpeed] = React.useState(50);
  const [bgmVolume, setBgmVolume] = React.useState(80);
  const [sfxVolume, setSfxVolume] = React.useState(80);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay animate-fade-in">
      <div className="w-full max-w-md mx-4 bg-card rounded-xl border border-border shadow-2xl animate-slide-up">
        {/* 헤더 */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-xl font-dialogue font-semibold text-foreground flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            설정
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* 설정 항목들 */}
        <div className="p-6 space-y-6">
          {/* 텍스트 속도 */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              텍스트 속도
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={textSpeed}
              onChange={(e) => setTextSpeed(Number(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>느리게</span>
              <span>빠르게</span>
            </div>
          </div>

          {/* BGM 볼륨 */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2 flex items-center gap-2">
              <Volume2 className="w-4 h-4" />
              배경음악 볼륨
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={bgmVolume}
              onChange={(e) => setBgmVolume(Number(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <p className="text-xs text-muted-foreground mt-1 text-right">{bgmVolume}%</p>
          </div>

          {/* SFX 볼륨 */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2 flex items-center gap-2">
              <Volume2 className="w-4 h-4" />
              효과음 볼륨
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={sfxVolume}
              onChange={(e) => setSfxVolume(Number(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <p className="text-xs text-muted-foreground mt-1 text-right">{sfxVolume}%</p>
          </div>
        </div>

        {/* 안내 */}
        <div className="px-4 pb-4">
          <p className="text-xs text-muted-foreground text-center">
            ※ 오디오 기능은 음원 파일 추가 후 활성화됩니다.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
