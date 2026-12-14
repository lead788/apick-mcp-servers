---
name: apick-court-auction-rights
description: "배당요구·이해관계인·관련사건·기일을 실시간으로 읽어 공유자·지분, 배당요구, 3회 이상 유찰, 임박한 매각기일을 위험 신호로 요약합니다. 이름·상세주소는 돌려주지 않습니다. Use when the user asks for: 법원 경매 권리관계, court auction rights. (APICK MCP: Summarize Korean court auction distribution claims, interested persons and risk signals..)"
---

# APICK 법원 경매 권리관계 요약

배당요구·이해관계인·관련사건·기일을 실시간으로 읽어 공유자·지분, 배당요구, 3회 이상 유찰, 임박한 매각기일을 위험 신호로 요약합니다. 이름·상세주소는 돌려주지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-rights https://apick.app/mcp/court-auction-rights \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_rights`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_rights` — 법원 경매 권리관계 요약

## 입력과 호출 예시

### `court_auction_rights` — 법원 경매 권리관계 요약

Summarize Korean court auction distribution claims, interested persons, related cases and risk signals. 배당요구·이해관계인·관련사건·기일을 실시간으로 읽어 공유자·지분, 배당요구, 3회 이상 유찰, 임박한 매각기일을 위험 신호로 요약합니다. 이름·상세주소는 돌려주지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `court` | string | 필수 | 법원 이름(앞부분 가능) 또는 법원 코드 |
| `case_no` | string | 필수 | 사건번호 (예: 2024타경12345) |
| `item_no` | integer | 선택 | 물건 번호. 생략하면 첫 물건 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_rights \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"court":"<court>","case_no":"<case_no>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
