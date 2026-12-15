---
name: apick-pkg-partner-onboarding
description: "사업자등록번호와 대표자 이름으로 정상 영업(휴·폐업 아님), 대표자 일치, 공공조달 부정당제재 여부를 한 번에 판정합니다. 단품으로 따로 부르는 것보다 저렴하고, 판정하지 못한 항목은 과금하지 않습니다. 세 항목이 모두 판정되면 묶음 가격, 일부만 판정되면 판정된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. summary.flagged 에 위험으로 나온 항목 키가 들어 있습니다(휴·폐업, 대표자 불일치, 제재 있음). Use when the user asks for: 거래처 온보딩 점검 묶음(영업·대표자·제재), pkg partner onboarding. (APICK MCP: One-call Korean business partner onboarding check: active status, representative name match and...)"
---

# APICK 거래처 온보딩 점검 묶음(영업·대표자·제재)

사업자등록번호와 대표자 이름으로 정상 영업(휴·폐업 아님), 대표자 일치, 공공조달 부정당제재 여부를 한 번에 판정합니다. 단품으로 따로 부르는 것보다 저렴하고, 판정하지 못한 항목은 과금하지 않습니다. 세 항목이 모두 판정되면 묶음 가격, 일부만 판정되면 판정된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. summary.flagged 에 위험으로 나온 항목 키가 들어 있습니다(휴·폐업, 대표자 불일치, 제재 있음).

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-pkg-partner-onboarding https://apick.app/mcp/pkg-partner-onboarding \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `pkg_partner_onboarding`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `pkg_partner_onboarding` — 거래처 온보딩 점검 묶음(영업·대표자·제재)

## 입력과 호출 예시

### `pkg_partner_onboarding` — 거래처 온보딩 점검 묶음(영업·대표자·제재)

One-call Korean business partner onboarding check: active status, representative name match and public-procurement debarment. 사업자등록번호와 대표자 이름으로 정상 영업(휴·폐업 아님), 대표자 일치, 공공조달 부정당제재 여부를 한 번에 판정합니다. 단품으로 따로 부르는 것보다 저렴하고, 판정하지 못한 항목은 과금하지 않습니다. 세 항목이 모두 판정되면 묶음 가격, 일부만 판정되면 판정된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. summary.flagged 에 위험으로 나온 항목 키가 들어 있습니다(휴·폐업, 대표자 불일치, 제재 있음).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizno` | string | 필수 | 사업자등록번호 10자리(하이픈 허용) |
| `ceo_name` | string | 필수 | 확인할 대표자 이름. 띄어쓰기 차이는 무시합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/pkg_partner_onboarding \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"bizno":"<bizno>","ceo_name":"<ceo_name>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
