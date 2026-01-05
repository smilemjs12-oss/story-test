import type { Scene } from "../scenes";

export const prologueScenes: Scene[] = [
  {
    id: "title",
    title: "프롤로그",
    lines: [
      {
        speaker: "",
        text: "어느 조용한 마을에서 이야기가 시작됩니다...",
        bg: "village",
        bgm: "theme_calm",
      },
      { speaker: "", text: "당신은 이 마을에 처음 방문한 여행자입니다." },
      { speaker: "", text: "낯선 곳에서의 새로운 만남이 기다리고 있습니다." },
      { speaker: "", text: "당신의 이름은 무엇인가요?" },
    ],
    next: "name_input",
  },
  
  {
  id: "name_input",
  title: "이름 입력",
  lines: [
    { speaker: "", text: "이름을 입력해주세요." },
  ],
  input: {
    key: "player.Name",
    prompt: "이름을 입력하세요",
    placeholder: "예: 민준",
    maxLength: 12,
    next: "scene_village_entrance",
  },
 },
];