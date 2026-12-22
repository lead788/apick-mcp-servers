---
name: apick-biz-license-lookup
description: "상호명과 지역(선택)으로 일반음식점·통신판매업 인허가를 조회해 영업 상태·허가일·업종·주소·관리번호를 정리합니다. 조건에 맞는 인허가가 없으면 과금되지 않습니다. 상호명은 정확히 일치하지 않아도 포함된 글자로 찾습니다. 지역을 함께 넣으면 결과가 좁혀집니다. 인허가 명부는 지자체 갱신 주기에 따라 실제 영업 상태와 차이가 있을 수 있습니다. 검색 결과가 120건을 넘으면 일부만 살펴봅니다. 상호명이나 지역을 더 구체적으로 넣어 주세요. 조건에 맞는 인허가가 없거나 조회에 실패하면 포인트가 차감되지 않습니다. Use when the user asks for: 사업자 인허가 조회, biz license lookup. (APICK MCP: Look up Korean local government licenses (general restaurants or e-commerce registrations) by...)"
---

# APICK 사업자 인허가 조회

상호명과 지역(선택)으로 일반음식점·통신판매업 인허가를 조회해 영업 상태·허가일·업종·주소·관리번호를 정리합니다. 조건에 맞는 인허가가 없으면 과금되지 않습니다. 상호명은 정확히 일치하지 않아도 포함된 글자로 찾습니다. 지역을 함께 넣으면 결과가 좁혀집니다. 인허가 명부는 지자체 갱신 주기에 따라 실제 영업 상태와 차이가 있을 수 있습니다. 검색 결과가 120건을 넘으면 일부만 살펴봅니다. 상호명이나 지역을 더 구체적으로 넣어 주세요. 조건에 맞는 인허가가 없거나 조회에 실패하면 포인트가 차감되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-biz-license-lookup https://apick.app/mcp/biz-license-lookup \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_license_lookup`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_license_lookup` — 사업자 인허가 조회

## 입력과 호출 예시

### `biz_license_lookup` — 사업자 인허가 조회

Look up Korean local government licenses (general restaurants or e-commerce registrations) by business name and region. 상호명과 지역(선택)으로 일반음식점·통신판매업 인허가를 조회해 영업 상태·허가일·업종·주소·관리번호를 정리합니다. 조건에 맞는 인허가가 없으면 과금되지 않습니다. 상호명은 정확히 일치하지 않아도 포함된 글자로 찾습니다. 지역을 함께 넣으면 결과가 좁혀집니다. 인허가 명부는 지자체 갱신 주기에 따라 실제 영업 상태와 차이가 있을 수 있습니다. 검색 결과가 120건을 넘으면 일부만 살펴봅니다. 상호명이나 지역을 더 구체적으로 넣어 주세요. 조건에 맞는 인허가가 없거나 조회에 실패하면 포인트가 차감되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 찾을 상호명입니다. 1글자 이상이며 상호명에 포함된 글자로 찾습니다. 예: 김밥 |
| `kind` | string | 선택 | 인허가 종류입니다. restaurant(일반음식점, 기본) 또는 ecommerce(통신판매업)입니다. |
| `region` | string | 선택 | 지역(시·군·구 또는 도로명·지번 주소 일부)입니다. 예: 강남구 |
| `status` | string | 선택 | 영업 상태 조건입니다. open(영업 중, 기본)·closed(폐업)·all(전체)입니다. |
| `limit` | integer | 선택 | 돌려받을 최대 건수(1~30, 기본 10)입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_license_lookup \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
