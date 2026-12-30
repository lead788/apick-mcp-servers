---
name: apick-scourt-case
description: "법원명·사건번호·당사자명으로 사건의 일반내용(재판부·접수일·종국결과·당사자), 기일, 제출서류 접수 내역, 송달 내역, 진행내역을 조회합니다. 민사 본안, 신청(가압류·가처분), 독촉·전자독촉, 집행, 기타 사건을 지원하며, 사건이 없으면 success 0 으로 응답하고 과금되지 않습니다. Use when the user asks for: 법원 사건 조회, scourt case. (APICK MCP: Look up a Korean court case by court, case number and party name.)"
---

# APICK 법원 사건 조회

법원명·사건번호·당사자명으로 사건의 일반내용(재판부·접수일·종국결과·당사자), 기일, 제출서류 접수 내역, 송달 내역, 진행내역을 조회합니다. 민사 본안, 신청(가압류·가처분), 독촉·전자독촉, 집행, 기타 사건을 지원하며, 사건이 없으면 success 0 으로 응답하고 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-scourt-case https://apick.app/mcp/scourt-case \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `scourt_case`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `scourt_case` — 법원 사건 조회

## 입력과 호출 예시

### `scourt_case` — 법원 사건 조회

Look up a Korean court case by court, case number and party name. 법원명·사건번호·당사자명으로 사건의 일반내용(재판부·접수일·종국결과·당사자), 기일, 제출서류 접수 내역, 송달 내역, 진행내역을 조회합니다. 민사 본안, 신청(가압류·가처분), 독촉·전자독촉, 집행, 기타 사건을 지원하며, 사건이 없으면 success 0 으로 응답하고 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `court` | string | 필수 | 법원명 (예: 서울남부지방법원) |
| `case_no` | string | 필수 | 사건번호 (예: 2025가소274479, 2025차전120510) |
| `party_name` | string | 필수 | 당사자명 (예: 홍길동) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/scourt_case \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"court":"<court>","case_no":"<case_no>","party_name":"<party_name>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
