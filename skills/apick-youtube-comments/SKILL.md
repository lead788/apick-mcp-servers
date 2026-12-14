---
name: apick-youtube-comments
description: "유튜브 공개 영상의 댓글을 인기순 또는 최신순으로 조회합니다. Use when the user asks for: 유튜브 댓글 조회, youtube comments. (APICK MCP: List comments of a public YouTube video sorted by top or newest, with author, text, likes,...)"
---

# APICK 유튜브 댓글 조회

유튜브 공개 영상의 댓글을 인기순 또는 최신순으로 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-youtube-comments https://apick.app/mcp/youtube-comments \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `youtube_comments`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `youtube_comments` — 유튜브 댓글 조회

## 입력과 호출 예시

### `youtube_comments` — 유튜브 댓글 조회

List comments of a public YouTube video sorted by top or newest, with author, text, likes, pinned/hearted flags and optional replies. 유튜브 공개 영상의 댓글을 인기순 또는 최신순으로 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 유튜브 영상 URL 또는 11자리 영상 ID |
| `count` | integer | 선택 | 받을 댓글 수 1~200 (기본 20, 답글 포함) |
| `sort` | string | 선택 | top(인기순, 기본)·new(최신순) |
| `replies` | boolean | 선택 | true면 댓글마다 답글을 최대 5개까지 함께 받습니다 (기본 false) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/youtube_comments \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
