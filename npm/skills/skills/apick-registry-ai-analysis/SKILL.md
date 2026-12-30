---
name: apick-registry-ai-analysis
description: "등기부등본 원문(text)·PDF(base64)·등기 열람 작업 ID(job_id) 중 하나를 주면 말소기준권리, 인수·소멸 권리, 대항력 있는 임차인, 배당 예상을 정리합니다. 여러 등기부(최대 4)와 매각물건명세서(1)는 documents 로 함께 보내 종합 분석합니다. auction_lookup 을 켜면 법원 경매 진행 정보를 결합하고, 결과가 갈릴 수 있는 가정(보증기관 승계분 최우선변제, 신청채권자 청구액 기준)은 반대 가정의 배당표를 alternatives 로 함께 돌려줍니다. 분석이 성공했을 때만 150P(결합 성공 시 190P)가 차감됩니다. Use when the user asks for: 등기부등본 AI 권리분석, registry ai analysis. (APICK MCP: Analyze a Korean real estate registry certificate for auction rights.)"
---

# APICK 등기부등본 AI 권리분석

등기부등본 원문(text)·PDF(base64)·등기 열람 작업 ID(job_id) 중 하나를 주면 말소기준권리, 인수·소멸 권리, 대항력 있는 임차인, 배당 예상을 정리합니다. 여러 등기부(최대 4)와 매각물건명세서(1)는 documents 로 함께 보내 종합 분석합니다. auction_lookup 을 켜면 법원 경매 진행 정보를 결합하고, 결과가 갈릴 수 있는 가정(보증기관 승계분 최우선변제, 신청채권자 청구액 기준)은 반대 가정의 배당표를 alternatives 로 함께 돌려줍니다. 분석이 성공했을 때만 150P(결합 성공 시 190P)가 차감됩니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-registry-ai-analysis https://apick.app/mcp/registry-ai-analysis \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `registry_ai_analysis`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `registry_ai_analysis` — 등기부등본 AI 권리분석

## 입력과 호출 예시

### `registry_ai_analysis` — 등기부등본 AI 권리분석

Analyze a Korean real estate registry certificate for auction rights. 등기부등본 원문(text)·PDF(base64)·등기 열람 작업 ID(job_id) 중 하나를 주면 말소기준권리, 인수·소멸 권리, 대항력 있는 임차인, 배당 예상을 정리합니다. 여러 등기부(최대 4)와 매각물건명세서(1)는 documents 로 함께 보내 종합 분석합니다. auction_lookup 을 켜면 법원 경매 진행 정보를 결합하고, 결과가 갈릴 수 있는 가정(보증기관 승계분 최우선변제, 신청채권자 청구액 기준)은 반대 가정의 배당표를 alternatives 로 함께 돌려줍니다. 분석이 성공했을 때만 150P(결합 성공 시 190P)가 차감됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 선택 | 등기사항증명서 원문 텍스트. text·pdf·job_id·documents 중 하나가 필요 |
| `pdf` | string | 선택 | 등기사항증명서 PDF 파일의 base64 문자열 (최대 약 10MB) |
| `job_id` | string | 선택 | registry_realestate_jobs_create 로 열람한 작업 ID. 열람이 끝나지 않았으면 무과금으로 준비 중을 알려준다 |
| `documents` | array | 선택 | 여러 문서를 함께 분석할 때 쓴다. 각 항목은 { text } 또는 { pdf(base64) } 이며 등기부 최대 4개·매각물건명세서 1개 |
| `expected_price` | number | 선택 | 예상 낙찰가(원). 주면 배당 시뮬레이션에 쓴다(선택) |
| `auction_cost` | number | 선택 | 경매 집행비용(원, 선택) |
| `price_round` | integer | 선택 | 매각물건명세서의 몇 회차 최저가를 기준으로 할지(1~20, 선택) |
| `tenants` | array | 선택 | 알고 있는 임차인 정보 배열(최대 20건, 선택). 각 항목은 unit(호실)·deposit(보증금)·move_in(전입일)·fixed_date(확정일자) 등을 담는다 |
| `format` | string | 선택 | 응답 형식. json(기본)·both(JSON 에 보고서 PDF base64 포함). 형식은 요금에 영향 없음 |
| `auction_lookup` | boolean | 선택 | true 면 법원 경매 진행 정보(회차별 유찰·다음 매각기일·청구금액)를 결합한다. 조회 성공 190P, 조회 실패 시 150P(선택) |
| `case_no` | string | 선택 | 결합할 경매 사건번호(예: 2024타경50731). 생략하면 매각물건명세서의 사건번호(선택) |
| `court` | string | 선택 | 관할 법원 이름(예: 수원지방법원). 생략하면 매각물건명세서의 법원(선택) |
| `item_no` | integer | 선택 | 경매 물건번호(1~999, 선택) |
| `subrogee_small_tenant` | string | 선택 | 보증기관이 승계한 보증금에 소액임차인 최우선변제를 인정할지. deny(기본)·allow. 반대 가정 결과는 응답 alternatives 에 함께 담긴다(선택) |
| `claim_basis` | string | 선택 | 경매 신청채권자 근저당권 청구액 기준. max(기본, 채권최고액)·claim(경매 청구금액, auction_lookup 으로 확인된 경우). 반대 기준 결과는 alternatives 에 담긴다(선택) |
| `appraisal` | object | 선택 | 감정가 내역(원) { land, building, extra?, priced_at? }. 토지·건물 등기부를 함께 보내고 합계가 매각물건명세서 감정평가액과 같으면 매각대금을 감정가 비율로 토지·건물 재원으로 나눠 배당한다. 다르면 나누지 않고 점검 항목으로 알린다(선택) |
| `address` | string | 선택 | 대장·지적도 첨부에 쓸 부동산 주소(선택). 주면 토지(임야)대장·건축물대장 기재 사항과 지적도(산이면 임야도) 도면을 보고서에 붙인다 |
| `pnu` | string | 선택 | 필지 고유번호(PNU, 19자리, 선택). 주소 대신 쓸 수 있다 |
| `include_building` | boolean | 선택 | 건축물대장 기재 사항 첨부(기본 true, 추가 요금 없음). address·pnu 를 줄 때만 적용한다 |
| `include_land` | boolean | 선택 | 토지대장 기재 사항 첨부(기본 true, 추가 요금 없음). address·pnu 를 줄 때만 적용한다 |
| `include_map` | boolean | 선택 | 지적도·임야도 도면 첨부(기본 true, 추가 요금 없음). address·pnu 를 줄 때만 적용한다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_ai_analysis \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
