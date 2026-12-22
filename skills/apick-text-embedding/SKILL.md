---
name: apick-text-embedding
description: "텍스트 배열을 받아 의미 비교·검색 색인에 쓰는 숫자 벡터로 변환합니다. 사내 문서 검색·중복 문의 분류·RAG 색인 생성에 씁니다. 벡터를 정상적으로 만들면 과금됩니다. 입력이 비었거나 조회 응답이 불완전하면 과금되지 않습니다. Use when the user asks for: 텍스트 임베딩 벡터, text embedding. (APICK MCP: Create embedding vectors for up to 32 texts for search and similarity.)"
---

# APICK 텍스트 임베딩 벡터

텍스트 배열을 받아 의미 비교·검색 색인에 쓰는 숫자 벡터로 변환합니다. 사내 문서 검색·중복 문의 분류·RAG 색인 생성에 씁니다. 벡터를 정상적으로 만들면 과금됩니다. 입력이 비었거나 조회 응답이 불완전하면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-text-embedding https://apick.app/mcp/text-embedding \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `text_embedding`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `text_embedding` — 텍스트 임베딩 벡터

## 입력과 호출 예시

### `text_embedding` — 텍스트 임베딩 벡터

Create embedding vectors for up to 32 texts for search and similarity. 텍스트 배열을 받아 의미 비교·검색 색인에 쓰는 숫자 벡터로 변환합니다. 사내 문서 검색·중복 문의 분류·RAG 색인 생성에 씁니다. 벡터를 정상적으로 만들면 과금됩니다. 입력이 비었거나 조회 응답이 불완전하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `texts` | array | 필수 | 임베딩할 텍스트 문자열 배열(최대 32개). |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/text_embedding \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"texts":[]}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
