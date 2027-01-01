// 블로그 이름, 소개, 주소, 연락처는 이 파일에서 바꿉니다.
export const site = {
  title: "민정의 기록",
  author: "민정",
  description: "백엔드 엔지니어 민정이 서버를 만들며 배운 것을 적습니다.",
  url: "https://seovalue.github.io",
  links: [["GitHub", "https://github.com/seovalue"]],
};

// 주소에 쓰는 이름: 화면에 보이는 이름
export const topicNames = {
  kafka: "Kafka",
  redis: "Redis",
  jpa: "JPA",
  kotlin: "Kotlin",
  ops: "운영",
  math: "수학",
  life: "일상",
};

// 항목을 추가하면 메뉴에 프로젝트가 나타납니다.
// 예: { name: "이름", description: "설명", href: "https://..." }
/** @type {{ name: string; description: string; href?: string }[]} */
export const projects = [];
