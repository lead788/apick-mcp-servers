---
name: apick-apt-school
description: "학교명(최대 10개)으로 NEIS 기본정보(주소·전화·홈페이지·설립 구분)를 돌려줍니다. 교육청 API가 일시 오류면 VWorld 장소 검색으로 주소·좌표만 대신 돌려줍니다. 통학구역·배정 정보는 포함하지 않습니다. 학군, 학교, 부동산. Use when the user asks for: 학교 기본정보·위치 조회, apt school. (APICK MCP: APICK Korean API: apt school)"
---

# APICK 학교 기본정보·위치 조회

학교명(최대 10개)으로 NEIS 기본정보(주소·전화·홈페이지·설립 구분)를 돌려줍니다. 교육청 API가 일시 오류면 VWorld 장소 검색으로 주소·좌표만 대신 돌려줍니다. 통학구역·배정 정보는 포함하지 않습니다. 학군, 학교, 부동산.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-apt-school https://apick.app/mcp/apt-school \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `apt_school`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `apt_school` — 학교 기본정보·위치 조회

## 입력과 호출 예시

### `apt_school` — 학교 기본정보·위치 조회

학교명(최대 10개)으로 NEIS 기본정보(주소·전화·홈페이지·설립 구분)를 돌려줍니다. 교육청 API가 일시 오류면 VWorld 장소 검색으로 주소·좌표만 대신 돌려줍니다. 통학구역·배정 정보는 포함하지 않습니다. 학군, 학교, 부동산.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `keyword` | string | 필수 | 검색어(한글 가능, 1~100자). |
| `limit` | integer | 선택 | 결과 수(1~50, 기본 20). |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/apt_school \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"keyword":"<keyword>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
