---
name: apick-account-holder-match
description: "은행 코드·계좌번호로 예금주 실명을 조회해 입력한 이름과 같은지 예/아니오로 판정합니다. 정산·대금 지급 전에 수취인 계좌가 맞는지 확인할 때 씁니다. 예금주명·계좌번호는 돌려주지 않습니다. 예금주가 달라도(아니오) 실명확인이 정상으로 끝났으므로 과금됩니다. 은행을 찾지 못했거나 실명확인에 실패하면 판정하지 않고 과금되지 않습니다. 응답에는 예금주명·계좌번호를 싣지 않고 일치 여부만 싣습니다. Use when the user asks for: 계좌 예금주 일치 확인, account holder match. (APICK MCP: Check whether a given name matches the account holder name returned by Korean bank real-name...)"
---

# APICK 계좌 예금주 일치 확인

은행 코드·계좌번호로 예금주 실명을 조회해 입력한 이름과 같은지 예/아니오로 판정합니다. 정산·대금 지급 전에 수취인 계좌가 맞는지 확인할 때 씁니다. 예금주명·계좌번호는 돌려주지 않습니다. 예금주가 달라도(아니오) 실명확인이 정상으로 끝났으므로 과금됩니다. 은행을 찾지 못했거나 실명확인에 실패하면 판정하지 않고 과금되지 않습니다. 응답에는 예금주명·계좌번호를 싣지 않고 일치 여부만 싣습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-account-holder-match https://apick.app/mcp/account-holder-match \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `account_holder_match`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `account_holder_match` — 계좌 예금주 일치 확인

## 입력과 호출 예시

### `account_holder_match` — 계좌 예금주 일치 확인

Check whether a given name matches the account holder name returned by Korean bank real-name verification. 은행 코드·계좌번호로 예금주 실명을 조회해 입력한 이름과 같은지 예/아니오로 판정합니다. 정산·대금 지급 전에 수취인 계좌가 맞는지 확인할 때 씁니다. 예금주명·계좌번호는 돌려주지 않습니다. 예금주가 달라도(아니오) 실명확인이 정상으로 끝났으므로 과금됩니다. 은행을 찾지 못했거나 실명확인에 실패하면 판정하지 않고 과금되지 않습니다. 응답에는 예금주명·계좌번호를 싣지 않고 일치 여부만 싣습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bank_code` | string | 선택 | 은행 코드. bank_name 과 둘 중 하나는 필수입니다. |
| `bank_name` | string | 선택 | 은행명. 예: 신한은행 |
| `account_num` | string | 필수 | 계좌번호(숫자 8~16자리). 하이픈은 무시합니다. |
| `holder_name` | string | 필수 | 확인할 예금주 이름(개인 이름 또는 법인명). 공백·(주)·주식회사 표기 차이는 무시합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/account_holder_match \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"account_num":"<account_num>","holder_name":"<holder_name>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
