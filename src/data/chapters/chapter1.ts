import type { Scene } from "../scenes";

export const chapter1Scenes: Scene[] = [
  {
    id: "scene_village_entrance",
    title: "마을 입구",
    lines: [
      {
        speaker: "",
        text: "마을 입구에 도착했습니다. 작은 광장에 분수대가 있습니다.",
        bg: "village",
      },
      {
        speaker: "???",
        text: "어머, 처음 보는 얼굴이네요?",
        sprite: "hero_normal",
        spritePosition: "center",
      },
      {
        speaker: "",
        text: "뒤를 돌아보니 밝은 미소를 짓고 있는 청년이 서 있습니다.",
      },
      {
        speaker: "{name}",
        text: "이 마을에 온 걸 환영해요! 저는 이 마을의 가이드 역할을 하고 있어요.",
        sprite: "hero_smile",
      },
      { speaker: "{name}", text: "{name}, 이름이 뭐예요?" },
    ],
    choices: [
      {
        text: "친절하게 이름을 알려준다",
        to: "scene_introduction_friendly",
        set: { "flags.trustedHero": true, "affection.hero": "+2" },
      },
      {
        text: "경계하며 대답을 피한다",
        to: "scene_introduction_cautious",
        set: { "affection.hero": "-1" },
      },
    ],
  },

  // ...이 아래로 챕터1 장면 계속
];