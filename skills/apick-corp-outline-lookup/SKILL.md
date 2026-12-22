---
name: apick-corp-outline-lookup
description: "법인명·사업자번호·법인번호 중 하나로 금융위원회 기업기본정보를 조회합니다. 입력이 없거나 조회에 실패하면 과금되지 않습니다. 기업기본정보는 공개 자료이며 실제 등기와 차이가 있을 수 있습니다. 조회에 실패하면 포인트가 차감되지 않습니다. Use when the user asks for: 기업 개황 조회, corp outline lookup. (APICK MCP: Look up Korean corporation outline information by name, business number, or corporation number.)"
---

# APICK 기업 개황 조회

법인명·사업자번호·법인번호 중 하나로 금융위원회 기업기본정보를 조회합니다. 입력이 없거나 조회에 실패하면 과금되지 않습니다. 기업기본정보는 공개 자료이며 실제 등기와 차이가 있을 수 있습니다. 조회에 실패하면 포인트가 차감되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-corp-outline-lookup https://apick.app/mcp/corp-outline-lookup \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `corp_outline_lookup`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `corp_outline_lookup` — 기업 개황 조회

## 입력과 호출 예시

### `corp_outline_lookup` — 기업 개황 조회

Look up Korean corporation outline information by name, business number, or corporation number. 법인명·사업자번호·법인번호 중 하나로 금융위원회 기업기본정보를 조회합니다. 입력이 없거나 조회에 실패하면 과금되지 않습니다. 기업기본정보는 공개 자료이며 실제 등기와 차이가 있을 수 있습니다. 조회에 실패하면 포인트가 차감되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 선택 | 법인명입니다. 상호 등 법인명으로 조회합니다. |
| `biz_no` | string | 선택 | 사업자등록번호(숫자 10자리)입니다. 법인명보다 우선합니다. |
| `corp_no` | string | 선택 | 법인등록번호입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/corp_outline_lookup \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
