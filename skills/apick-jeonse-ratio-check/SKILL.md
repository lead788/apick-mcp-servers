---
name: apick-jeonse-ratio-check
description: "같은 동의 전세 보증금과 매매가를 맞춰 단지별 전세가율과 중앙값을 예/아니오 봉투로 돌려줍니다. 전세 보증금 적정성·깡통전세 위험 판단의 참고 자료로 씁니다. 전세와 매매를 모두 조회해 전세가율을 계산했으면 과금됩니다. 맞는 단지가 없으면 과금되지 않습니다. Use when the user asks for: 전세가율 확인, jeonse ratio check. (APICK MCP: Calculate jeonse-to-sale price ratios for an area from rent and trade transactions.)"
---

# APICK 전세가율 확인

같은 동의 전세 보증금과 매매가를 맞춰 단지별 전세가율과 중앙값을 예/아니오 봉투로 돌려줍니다. 전세 보증금 적정성·깡통전세 위험 판단의 참고 자료로 씁니다. 전세와 매매를 모두 조회해 전세가율을 계산했으면 과금됩니다. 맞는 단지가 없으면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-jeonse-ratio-check https://apick.app/mcp/jeonse-ratio-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `jeonse_ratio_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `jeonse_ratio_check` — 전세가율 확인

## 입력과 호출 예시

### `jeonse_ratio_check` — 전세가율 확인

Calculate jeonse-to-sale price ratios for an area from rent and trade transactions. 같은 동의 전세 보증금과 매매가를 맞춰 단지별 전세가율과 중앙값을 예/아니오 봉투로 돌려줍니다. 전세 보증금 적정성·깡통전세 위험 판단의 참고 자료로 씁니다. 전세와 매매를 모두 조회해 전세가율을 계산했으면 과금됩니다. 맞는 단지가 없으면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `lawdCd` | string | 필수 | 지역코드(법정동코드 앞 5자리). 예: 11680 |
| `dealYmd` | string | 필수 | 계약년월 YYYYMM. 예: 202611 |
| `propertyType` | string | 선택 | 부동산 유형 코드. 생략 시 아파트 기준입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/jeonse_ratio_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"lawdCd":"<lawdCd>","dealYmd":"<dealYmd>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
