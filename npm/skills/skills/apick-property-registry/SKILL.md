---
name: apick-property-registry
description: "부동산·법인 등기부등본을 검색·열람·발급하고 발급 문서의 진위를 확인합니다. Use when the user asks for: 등기부등본, 등기발급, 법인등기, 부동산등기, 등기진위, 등기위험분석. (APICK MCP: Korean real estate and corporate registry search, issuance jobs and document verification)"
---

# APICK Property Registry

부동산·법인 등기부등본을 검색·열람·발급하고 발급 문서의 진위를 확인합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-property-registry https://apick.app/mcp/property-registry \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `registry_doc_verify`, `registry_pdf_parse`, `registry_realestate_search`, `registry_corporate_search`, `registry_realestate_jobs_create`, `registry_corporate_jobs_create` 외 19개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `registry_doc_verify` — 등기·증명서 발급확인
- `registry_pdf_parse` — 등기부등본 PDF 분석
- `registry_realestate_search` — 부동산 등기 검색
- `registry_corporate_search` — 법인 등기 검색
- `registry_realestate_jobs_create` — 부동산 등기 열람·발급
- `registry_corporate_jobs_create` — 법인 등기 열람·발급
- `registry_risk` — 등기부등본 위험 분석
- `registry_owner_match` — 등기부 현재 소유자 일치 확인
- `registry_secured_rights` — 근저당·전세권 잔존 확인(금액 합계)
- `registry_restrictions` — 압류·가압류·경매 잔존 확인
- `registry_trust_check` — 신탁 등기 여부 확인
- `registry_shared_ownership` — 공유(지분) 소유 여부 확인
- `pkg_jeonse_registry_check` — 전세 계약 전 등기부 점검 묶음
- `pkg_sale_registry_check` — 매매 계약 전 등기부 점검 묶음
- `registry_ai_analysis` — 등기부등본 AI 권리분석
- `registry_realestate_ai` — 부동산 등기 열람 + AI 권리분석
- `court_auction_rights_ai_request` — 경매 물건 권리분석 요청(등기 직접 입력)
- `court_auction_rights_ai_result` — 경매 물건 권리분석 결과(등기 직접 입력)
- `court_auction_total_ai_request` — 경매 물건 토탈 권리분석 요청(등기 발급 포함)
- `court_auction_total_ai_result` — 경매 물건 토탈 권리분석 결과(등기 발급 포함)
- `iros_monitor_register` — 등기 변동 모니터링 등록
- `iros_monitor_status` — 등기 변동 모니터링 상태
- `iros_monitor_changed` — 등기 변동 감지 대상 목록
- `iros_monitor_list` — 등기 변동 모니터링 목록
- `registry_case_status` — 등기신청사건 처리현황

## 입력과 호출 예시

### `registry_doc_verify` — 등기·증명서 발급확인

Verify an issued Korean registration certificate by the verification number printed on it. 증명서에 인쇄된 발급확인번호(12자리)로 발급 사실과 증명서 종류·발급일·등기소를 확인합니다. kind: realestate 부동산(기본), corporate 법인, movable 동산·채권담보. 증명서 원문은 돌려주지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `issue_no` | string | 필수 | 발급확인번호 12자리. 하이픈·공백 표기도 받습니다 (예: 2024-1234-5678) |
| `kind` | string | 선택 | 문서 종류 (기본 realestate) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_doc_verify \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"issue_no":"<issue_no>"}'
```

### `registry_pdf_parse` — 등기부등본 PDF 분석

Extract structured JSON from a Korean real estate or corporate registry certificate PDF. 부동산·법인 등기부등본 PDF의 기재 사항을 항목별 JSON으로 돌려줍니다. 스캔본은 지원하지 않으며 실패는 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `type` | string | 선택 | 문서 종류. 생략하면 문서 내용으로 판별합니다 |
| `pdf_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `pdf` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_pdf_parse \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "pdf=@./file"
```

### `registry_realestate_search` — 부동산 등기 검색

Find real estate registry targets in Korea by road/lot address or 14-digit property number. 주소 또는 부동산고유번호로 등기부등본 열람·발급 대상을 찾습니다. 같은 주소에도 토지·건물·집합건물 등 등기부가 여러 개일 수 있으니 발급 전에 검색 결과 targets의 kind·status·address를 확인하고 특정 대상은 pin(부동산고유번호)을 registry_realestate_jobs_create에 전달하세요(검색 결과는 건물·집합건물이 토지보다 앞에 오도록 정렬됩니다). 결과가 없어도 검색이 정상으로 끝나면 40P가 차감되고, 실패하면 0P입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `query` | string | 필수 | 주소(도로명·지번) 또는 부동산고유번호 14자리 |
| `page` | integer | 선택 | 쪽 번호(기본 1, 쪽당 10건). 응답의 has_next 가 true 이면 다음 쪽을 받는다. 쪽마다 검색 1건으로 과금 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_realestate_search \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"query":"<query>"}'
```

### `registry_corporate_search` — 법인 등기 검색

Find corporate registry targets in Korea by 13-digit corporate registration number, 10-digit business number, or company name. 법인등록번호·사업자등록번호 또는 상호(corp_name)와 관할 등기소로 법인 등기 대상을 찾습니다. 상호로 찾으면 same_name_total(같은 상호 등기 수)·same_name_active(그중 살아 있는 등기 수)로 설립 전 상호 중복을 확인할 수 있고, 이때는 index 대신 targets의 corp_reg_no로 접수하세요. 본점·지점 등 등기부가 여러 개일 수 있고 폐지된 지점(기타폐쇄)이 함께 검색되므로 발급 전에 targets의 office_type(본점/지점)·status·erased를 확인하고 본점 행의 index를 registry_corporate_jobs_create에 전달하세요. 검색 결과에서 현재 본점이 1번에 오도록 정렬되며, index를 생략하면 본점(말소 기록 제외)이 자동 선택됩니다. 개인사업자·미등록이면 결과가 없으며, 검색이 정상으로 끝났으면 결과가 없어도 40P가 차감됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corp_reg_no` | string | 선택 | 법인등록번호 13자리(하이픈 제외) |
| `biz_no` | string | 선택 | 사업자등록번호 10자리(하이픈 제외). corp_reg_no가 없을 때 사용 |
| `corp_name` | string | 선택 | 찾을 상호(한글·숫자 1~50글자). 번호를 모를 때 보냅니다. 영문은 등기된 한글 표기로 바꿔 보내세요(예: LG전자 → 엘지전자). 3글자 이하는 상호가 같은 등기만, 4글자 이상은 그 상호로 시작하는 등기까지 찾습니다 |
| `registry_office` | string | 선택 | 관할 등기소의 전체 이름이나 한 곳만 가리키는 이름(예: 서울중앙지방법원 등기국, 분당등기소). corp_name과 함께 보냅니다. 생략하면 전국에서 찾습니다 |
| `page` | integer | 선택 | 쪽 번호(쪽당 10건). 번호 검색은 생략하면 전체를, 상호 검색은 생략하면 1쪽을 받습니다. 쪽마다 검색 1건으로 과금됩니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_corporate_search \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `registry_realestate_jobs_create` — 부동산 등기 열람·발급

View and issue a real estate registry certificate in one call. 검색 결과의 대상을 지정하면 결제와 PDF 확보를 같은 호출에서 끝내고 PDF 를 돌려줍니다. 주소(query)로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급하므로(같은 주소에 건물이 여러 개여도 맨 위), 발급 전에 부동산 등기 검색(POST /rest/registry_realestate_search)으로 kind·status·address를 확인하고 특정 건물·호실은 pin(부동산고유번호) 접수를 권장합니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P, 발급(issue) 1700P(PDF 전송 포함). 발급이 실패하면 같은 job_id 로 결과 조회(POST /rest/registry_jobs/:job_id/download)를 호출할 때 접수 때 차감한 금액을 환급합니다. 단, 주소 검색 결과가 없는 실패(REGISTRY_ADDRESS_NOT_FOUND)는 주소 검색 최소 수수료 40P를 뺀 금액만 환급하므로 부동산고유번호(pin) 또는 법인등록번호로 대상을 지정하거나 부동산 등기 검색으로 발급 대상을 확인하세요. 결과 조회를 하지 않으면 환급되지 않고, 접수 후 24시간이 지난 조회는 환급되지 않습니다. 이미 발급한 PDF는 응답 헤더 X-Apick-Job-Id 를 job_id 로 POST /rest/registry_jobs/:job_id/download 에 보내 다시 받을 수 있습니다(건당 30P, 횟수 제한 없음).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `query` | string | 선택 | 검색에 사용한 주소 또는 부동산고유번호 |
| `pin` | string | 선택 | 부동산고유번호 14자리. 특정 대상을 정확히 받으려면 권장 |
| `index` | integer | 선택 | 주소(query) 접수 때 입력 주소와 맞는 결과 중 순번(1부터), 기본 1(맨 위) |
| `usage` | string | 선택 | 열람(view)·발급(issue) 등, 기본 view |
| `record_scope` | string | 선택 | 전부(all)·일부(part), 기본 all |
| `include_cancelled` | boolean | 선택 | 말소사항 포함 여부, 기본 true |
| `publish_resident_no` | boolean | 선택 | 항상 `false` 만 가능합니다(주민등록번호 비공개 발급). `true` 는 400 으로 거절됩니다 |
| `extras` | object | 선택 | { joint_collateral: false }를 보내면 공동담보목록이 온라인 발급 한도를 넘을 때만 빼고 발급. 기본은 포함 |
| `idempotency_key` | string | 선택 | 중복 결제 방지 키. 같은 키로 다시 호출하면 기존 작업의 PDF를 받습니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_realestate_jobs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `registry_corporate_jobs_create` — 법인 등기 열람·발급

View and issue a corporate registry certificate in one call. 법인등록번호로 열람·발급을 끝내고 PDF 를 돌려줍니다. 본점·지점 등 등기부가 여러 개이고 폐지된 지점(기타폐쇄)이 검색될 수 있으므로, 발급 전에 법인 등기 검색(POST /rest/registry_corporate_search)으로 office_type(본점/지점)·status·erased를 확인하고 본점 행의 index를 보내세요. index를 생략하면 본점(말소 기록 제외)이 자동 선택됩니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P, 발급(issue) 1700P(PDF 전송 포함). 발급이 실패하면 같은 job_id 로 결과 조회(POST /rest/registry_jobs/:job_id/download)를 호출할 때 접수 때 차감한 금액을 환급합니다. 결과 조회를 하지 않으면 환급되지 않고, 접수 후 24시간이 지난 조회는 환급되지 않습니다. 이미 발급한 PDF는 응답 헤더 X-Apick-Job-Id 를 job_id 로 POST /rest/registry_jobs/:job_id/download 에 보내 다시 받을 수 있습니다(건당 30P, 횟수 제한 없음).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corp_reg_no` | string | 선택 | 법인등록번호 13자리 |
| `biz_no` | string | 선택 | 사업자등록번호 10자리(corp_reg_no가 없을 때) |
| `index` | integer | 선택 | 법인 등기 검색(POST /rest/registry_corporate_search) 결과의 행 번호(1부터). 생략하면 본점(말소 기록 제외)을 자동 선택합니다. 폐지된 지점이 나가지 않도록 검색 결과의 office_type·status·erased를 확인한 뒤 본점 행의 index를 보내세요. |
| `usage` | string | 선택 | 열람(view)·발급(issue), 기본 view |
| `include_cancelled` | boolean | 선택 | 말소사항 포함 여부, 기본 true. false면 현재 유효사항만 |
| `include_branches` | boolean | 선택 | 지점/분사무소 포함 여부, 기본 true. 과다등기면 false로 빼고 다시 접수 |
| `include_managers` | boolean | 선택 | 지배인/대리인 포함 여부, 기본 true. 과다등기면 false로 빼고 다시 접수 |
| `overload_fallback` | boolean | 선택 | 지점/분사무소·지배인/대리인 중 하나만 선택할 수 있는 법인의 처리. 기본은 실패 처리, true면 가능한 항목만 남겨 발급 |
| `idempotency_key` | string | 선택 | 중복 결제 방지 키. 같은 키로 다시 호출하면 기존 작업의 PDF를 받습니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_corporate_jobs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `registry_risk` — 등기부등본 위험 분석

Analyze a Korean real estate registry certificate text for risk. 등기부등본 텍스트 또는 파싱 결과를 입력하면 권리 목록·위험 점수(0~100)·위험 사유와 체크리스트를 돌려줍니다. claim_amount(보증금)와 estimated_value(추정 시세)를 넣으면 담보비율과 회수 여력도 계산합니다. 법적 판단이 아닌 참고 분석입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 선택 | 등기부등본 텍스트 |
| `claim_amount` | integer | 선택 | 임차보증금 등 채권액(원) |
| `estimated_value` | integer | 선택 | 추정 시세(원) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_risk \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `registry_owner_match` — 등기부 현재 소유자 일치 확인

Check whether a given name is a current owner on an already-issued Korean real-estate registry document. 이미 발급받은 부동산 등기부로, 계약 상대방 이름이 현재 소유자(공유자 포함)와 일치하는지 판정합니다. 전세·매매 계약 전에 집주인 본인 여부를 확인할 때 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 일치하지 않아도(아니오) 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약에서 소유자를 읽지 못하면 과금되지 않습니다. 응답에는 소유자 이름을 싣지 않고 일치 여부와 현재 소유자(공유자) 수만 싣습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |
| `owner_name` | string | 필수 | 확인할 이름(개인 이름 또는 법인명). 공백·(주)·주식회사 표기 차이는 무시합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_owner_match \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>","owner_name":"<owner_name>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
