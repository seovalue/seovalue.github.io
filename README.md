# 민정의 기록

Astro로 만든 개인 블로그입니다.

## 실행

```sh
npm install
npm run dev
```

`npm run build`를 실행하면 `dist` 폴더에 정적 파일이 만들어집니다.

## 배포

`main`에 push하면 GitHub Actions가 https://seovalue.github.io 에 배포합니다.

## 구입한 도메인 연결

1. 레포의 Settings > Pages > Custom domain에 도메인을 입력합니다.
2. 도메인을 구입한 곳의 DNS 설정에 레코드를 추가합니다.
   - `@` A 레코드 4개: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` CNAME 레코드: `seovalue.github.io`
3. `src/site.mjs`의 `url`을 새 도메인으로 바꾸고 push합니다.
4. 인증서가 준비되면 Settings > Pages에서 Enforce HTTPS를 켭니다.

## 글 쓰기

`content` 폴더에 `.mdx` 파일을 추가합니다. `content/_drafts`에 넣은 글은 개발 서버에서만 보입니다.

```mdx
---
slug: my-post
title: "글 제목"
description: "한 줄 설명"
tags: ["kotlin"]
createdAt: "2027-01-01"
featured: false
---

본문을 적습니다.
```

## 설정

- `src/site.mjs`: 블로그 이름, 도메인(`url`), 연락처, 주제 이름, 프로젝트
- `src/pages/about.astro`: 소개

## 출처

글 관리와 검색 기능은 [junghyeonsu/junghyeonsu.dev](https://github.com/junghyeonsu/junghyeonsu.dev)(MIT)의 코드를 바탕으로 고쳤습니다. 원본의 저작권 고지는 `LICENSE`에 있습니다.
