---
name: apick-social-profiles
description: "인스타그램·X(트위터) 공개 프로필·게시물, 링크드인 회사·채용공고. Use when the user asks for: 인스타그램, X프로필, 링크드인, 채용공고. (APICK MCP: Public Instagram, X and LinkedIn profiles, posts, company pages and job postings)"
---

# APICK Social Profiles

인스타그램·X(트위터) 공개 프로필·게시물, 링크드인 회사·채용공고.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-social-profiles https://apick.app/mcp/social-profiles \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `instagram_profile`, `instagram_post`, `x_profile`, `x_post`, `linkedin_company`, `linkedin_job`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `instagram_profile` — 인스타그램 프로필 조회
- `instagram_post` — 인스타그램 게시물·릴스 조회
- `x_profile` — X 프로필 조회
- `x_post` — X 게시물 조회
- `linkedin_company` — 링크드인 회사 조회
- `linkedin_job` — 링크드인 채용공고 조회

## 입력과 호출 예시

### `instagram_profile` — 인스타그램 프로필 조회

Instagram public profile: followers, following, posts count, bio, verification and the 12 latest posts. 인스타그램 공개 계정의 팔로워·팔로잉·게시물 수·소개·인증 여부와 최근 게시물 12개를 조회합니다. 처리에 보통 3~5초가 걸립니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `username` | string | 선택 | 인스타그램 사용자명 (username 또는 url 중 하나 필수) |
| `url` | string | 선택 | 인스타그램 프로필 주소 (예: https://www.instagram.com/natgeo/) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/instagram_profile \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"username":"<username>"}'
```

### `instagram_post` — 인스타그램 게시물·릴스 조회

Instagram post or reel by URL: likes, comments count, views, caption, hashtags and media URLs. 인스타그램 게시물·릴스 주소로 좋아요·댓글 수·조회수·캡션·해시태그·미디어 주소를 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 인스타그램 게시물·릴스 주소 (예: https://www.instagram.com/p/코드/ 또는 /reel/코드/) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/instagram_post \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

### `x_profile` — X 프로필 조회

X (Twitter) public profile: followers, following, posts count, bio, verification and recent posts with engagement. X 공개 계정의 팔로워·팔로잉·게시물 수·소개·인증 여부와 최근 게시물 반응 지표를 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `username` | string | 선택 | X 사용자명 (@ 없이도 가능, username 또는 url 중 하나 필수) |
| `url` | string | 선택 | X 프로필 주소 (예: https://x.com/NASA) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/x_profile \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"username":"<username>"}'
```

### `x_post` — X 게시물 조회

X (Twitter) post by URL: text, time, likes, reposts, replies, views, hashtags and media URLs. X 게시물 주소로 본문·작성 시각·좋아요·리포스트·답글·조회수·해시태그·미디어 주소를 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | X 게시물 주소 (예: https://x.com/NASA/status/1234567890) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/x_post \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

### `linkedin_company` — 링크드인 회사 조회

LinkedIn company page by URL: name, about, industries, company size, headquarters, followers, employees and updates. 링크드인 회사 주소로 회사명·소개·업종·규모·본사·팔로워·임직원 수·특기·최근 소식을 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 링크드인 회사 주소 (예: https://www.linkedin.com/company/{아이디}) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/linkedin_company \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

### `linkedin_job` — 링크드인 채용공고 조회

LinkedIn job posting by URL: title, company, location, employment type, seniority, industries, description, posted date and applicants. 링크드인 채용공고 주소로 직무·회사·근무지·고용형태·경력수준·산업·공고 본문·게시일·지원자 수를 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 링크드인 채용공고 주소 (예: https://www.linkedin.com/jobs/view/{번호}) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/linkedin_job \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
