---
name: apick-vehicle-recall-check
description: "차량번호 또는 차대번호로 이 차량이 리콜·무상점검 공지 대상인지 예/아니오로 판정하고 건수와 공지 제목을 알려 줍니다. 중고차 매입·정비 안내에 씁니다. 대상이 아니어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 차량을 찾지 못했거나 조회에 실패하면 과금되지 않습니다. 수리(시정) 완료 여부는 알 수 없습니다. 대상이면 제작사 서비스센터에서 조치 여부를 확인하세요. Use when the user asks for: 리콜·무상점검 대상 확인(예/아니오), vehicle recall check. (APICK MCP: Check whether a Korean vehicle is subject to any recall or free-inspection notice (yes/no with...)"
---

# APICK 리콜·무상점검 대상 확인(예/아니오)

차량번호 또는 차대번호로 이 차량이 리콜·무상점검 공지 대상인지 예/아니오로 판정하고 건수와 공지 제목을 알려 줍니다. 중고차 매입·정비 안내에 씁니다. 대상이 아니어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 차량을 찾지 못했거나 조회에 실패하면 과금되지 않습니다. 수리(시정) 완료 여부는 알 수 없습니다. 대상이면 제작사 서비스센터에서 조치 여부를 확인하세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-recall-check https://apick.app/mcp/vehicle-recall-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `vehicle_recall_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `vehicle_recall_check` — 리콜·무상점검 대상 확인(예/아니오)

## 입력과 호출 예시

### `vehicle_recall_check` — 리콜·무상점검 대상 확인(예/아니오)

Check whether a Korean vehicle is subject to any recall or free-inspection notice (yes/no with counts). 차량번호 또는 차대번호로 이 차량이 리콜·무상점검 공지 대상인지 예/아니오로 판정하고 건수와 공지 제목을 알려 줍니다. 중고차 매입·정비 안내에 씁니다. 대상이 아니어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 차량을 찾지 못했거나 조회에 실패하면 과금되지 않습니다. 수리(시정) 완료 여부는 알 수 없습니다. 대상이면 제작사 서비스센터에서 조치 여부를 확인하세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `car_no` | string | 선택 | 차량번호. 예: 12가3456. vin 과 둘 중 하나만 보냅니다. |
| `vin` | string | 선택 | 차대번호 17자리. car_no 와 둘 중 하나만 보냅니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_recall_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
