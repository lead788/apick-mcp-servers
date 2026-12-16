---
name: apick-tool-court-auction
description: "법원 경매 사건번호와 법원(이름·코드)으로 사건 기본정보·매각기일·감정평가액·최저매각가격·진행상태를 조회합니다. 사건이 없으면 오류가 아니라 result 0·count 0 으로 응답하며, 정상 조회로 과금됩니다. Use when the user asks for: 법원 경매 사건 조회, court auction. (APICK MCP: Look up a Korean court auction case by case number and court.)"
---

# APICK 법원 경매 사건 조회

법원 경매 사건번호와 법원(이름·코드)으로 사건 기본정보·매각기일·감정평가액·최저매각가격·진행상태를 조회합니다. 사건이 없으면 오류가 아니라 result 0·count 0 으로 응답하며, 정상 조회로 과금됩니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-tool-court-auction https://apick.app/mcp/tool-court-auction \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction` — 법원 경매 사건 조회

## 입력과 호출 예시

### `court_auction` — 법원 경매 사건 조회

Look up a Korean court auction case by case number and court. 법원 경매 사건번호와 법원(이름·코드)으로 사건 기본정보·매각기일·감정평가액·최저매각가격·진행상태를 조회합니다. 사건이 없으면 오류가 아니라 result 0·count 0 으로 응답하며, 정상 조회로 과금됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `case_no` | string | 필수 | 사건번호 (예: 2024타경12345) — 연도·사건부호·번호 |
| `court` | string | 필수 | 법원 이름 또는 법원 코드 (예: 서울중앙지방법원) |
| `detail` | string | 선택 | true 이면 물건 하나의 상세(회차별 최저가·매각결정기일·목적물별 감정가·층별 구조·제시외 건물·감정평가 요점·최선순위 설정 등)를 items[].detail 로 함께 받음 |
| `item_no` | integer | 선택 | detail 로 상세를 받을 물건 번호(1 이상, 생략하면 첫 물건) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"case_no":"<case_no>","court":"<court>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
