---
name: apick-land-report-jobs-create
description: "Submit a real estate comprehensive report (부동산종합보고서) request for a land/building lot by legal district code (bjd_code) and lot number. 법정동코드와 지번으로 토지·건물의 대장 정보를 모은 PDF 보고서 접수를 하고 100P를 예약합니다. 처리(보통 1분 이내) 뒤 kras_report_jobs_status 로 JSON 결과를, kras_report_jobs_pdf 로 PDF 를 받습니다. 지원 지역은 서울·부산·대구·인천·대전·세종·울산·경기·강원·충북·경북·경남·광주(5개 구)입니다. 충남·전북·제주·전남은 준비 뒤 열립니다. 실패하거나 접수 후 24시간 안에 처리되지 않으면 전액 환불됩니다.... Use when the user asks for: 부동산종합보고서 접수, land report jobs create. (APICK MCP: APICK Korean API: land report jobs create)"
---

# APICK 부동산종합보고서 접수

Submit a real estate comprehensive report (부동산종합보고서) request for a land/building lot by legal district code (bjd_code) and lot number. 법정동코드와 지번으로 토지·건물의 대장 정보를 모은 PDF 보고서 접수를 하고 100P를 예약합니다. 처리(보통 1분 이내) 뒤 kras_report_jobs_status 로 JSON 결과를, kras_report_jobs_pdf 로 PDF 를 받습니다. 지원 지역은 서울·부산·대구·인천·대전·세종·울산·경기·강원·충북·경북·경남·광주(5개 구)입니다. 충남·전북·제주·전남은 준비 뒤 열립니다. 실패하거나 접수 후 24시간 안에 처리되지 않으면 전액 환불됩니다....

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-land-report-jobs-create https://apick.app/mcp/land-report-jobs-create \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `kras_report_jobs_create`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `kras_report_jobs_create` — 부동산종합보고서 접수

## 입력과 호출 예시

### `kras_report_jobs_create` — 부동산종합보고서 접수

Submit a real estate comprehensive report (부동산종합보고서) request for a land/building lot by legal district code (bjd_code) and lot number. 법정동코드와 지번으로 토지·건물의 대장 정보를 모은 PDF 보고서 접수를 하고 100P를 예약합니다. 처리(보통 1분 이내) 뒤 kras_report_jobs_status 로 JSON 결과를, kras_report_jobs_pdf 로 PDF 를 받습니다. 지원 지역은 서울·부산·대구·인천·대전·세종·울산·경기·강원·충북·경북·경남·광주(5개 구)입니다. 충남·전북·제주·전남은 준비 뒤 열립니다. 실패하거나 접수 후 24시간 안에 처리되지 않으면 전액 환불됩니다. 결과 보관 기한은 24시간입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bjd_code` | string | 필수 | 법정동코드 10자리 (예: 1168010300) |
| `bonbun` | string | 필수 | 본번 (예: 123) |
| `bubun` | string | 선택 | 부번 (없으면 생략) |
| `division` | string | 선택 | 토지(1)·건물(2), 기본 1 |
| `address` | string | 선택 | 도로명주소 등 표시용 주소(선택) |
| `idempotency_key` | string | 선택 | 중복 접수 방지 키. 같은 키로 다시 호출하면 기존 작업을 돌려줍니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/kras_report_jobs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"bjd_code":"<bjd_code>","bonbun":"<bonbun>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
