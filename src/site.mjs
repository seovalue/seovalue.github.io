// 블로그 이름, 소개, 주소, 연락처는 이 파일에서 바꿉니다.
export const site = {
  title: "민정의 기록",
  author: "민정",
  description: "이런저런 이야기",
  url: "https://seovalue.github.io",
  links: [
    ["GitHub", "https://github.com/seovalue"],
    ["LinkedIn", "https://www.linkedin.com/in/seominjeong"],
  ],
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
