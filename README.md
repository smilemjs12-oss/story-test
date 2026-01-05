# 📖 Visual Novel Engine - 비주얼 노벨 엔진

웹 기반 비주얼 노벨 엔진입니다. **초보자도 쉽게 스토리를 수정**할 수 있도록 설계되었습니다.

## 🗂️ 프로젝트 구조

```
src/
├── data/scenes.ts        # ⭐ 스토리 데이터 (여기만 수정!)
├── engine/               # 게임 엔진 (수정 불필요)
└── components/game/      # UI 컴포넌트
public/assets/            # 리소스 폴더
├── bg/                   # 배경 이미지 (.jpg)
├── sprite/               # 캐릭터 (.png)
├── sfx/                  # 효과음 (.mp3)
└── bgm/                  # 배경음악 (.mp3)
```

## ✏️ 스토리 수정 방법

**수정 파일:** `src/data/scenes.ts`

### 장면 추가
```typescript
{ id: "my_scene", title: "장면제목", lines: [
  { speaker: "", text: "나레이션..." },
  { speaker: "철수", text: "대사", sprite: "철수_웃음" }
], next: "다음장면id" }
```

### 선택지 추가
```typescript
choices: [
  { text: "선택1", to: "scene_a" },
  { text: "선택2", to: "scene_b", set: { "affection.hero": "+5" } },
  { text: "비밀선택", to: "scene_c", if: "flags.hasKey === true" }
]
```

### 변수 사용
- `flags.이름`: true/false 플래그
- `affection.이름`: 호감도 숫자
- 초기값은 `initialState`에서 설정

### 리소스 사용
```typescript
{ speaker: "", text: "아침이다", bg: "morning", bgm: "happy", sprite: "hero_smile" }
```

## 🎮 조작법
- **클릭/Enter/Space**: 다음 진행
- **Esc**: 메뉴 닫기
- **우측 메뉴**: 로그, 저장, 불러오기, 설정

## 💾 저장 시스템
- 3개 슬롯 + 자동저장 지원
- 브라우저 재접속 시 이어하기 가능

## 🚀 실행
```bash
npm install && npm run dev
```
