---
name: apick-erp-toolkit
description: "ERP 개발 필수 도구. 거래처 등록·검증, 지급 계좌 확인, 주소 정제, 환율·영업일, 증빙 판독, 전표·보고서 파일 생성을 한 서버로 연결합니다. Use when building or extending: ERP, ERP개발, 거래처관리, 사업자조회, 회계, 구매, 영업관리. (APICK MCP: ERP development tools: vendor master, account check, address, FX, holidays, documents)"
---

# APICK ERP Toolkit

ERP 개발 필수 도구. 거래처 등록·검증, 지급 계좌 확인, 주소 정제, 환율·영업일, 증빙 판독, 전표·보고서 파일 생성을 한 서버로 연결합니다.

## 작업 순서

1. 만들 화면을 아래 '업무 화면별 도구'에서 고릅니다. 표에 없는 기능은 있다고 가정하지 말고 사용자에게 알립니다.
2. 키가 연결돼 있지 않으면 MCP 를 연결합니다. 키는 환경변수로만 씁니다.

```bash
claude mcp add --transport http apick-erp-toolkit https://apick.app/mcp/erp-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-erp-toolkit": {
      "url": "https://apick.app/mcp/erp-toolkit",
      "headers": {"Authorization":"Bearer ${APICK_API_KEY}"}
    }
  }
}
```

3. 백엔드에 호출 모듈을 하나만 만들고(타임아웃·오류 처리·키 보관), 화면은 그 모듈을 거치게 합니다.
4. 무료 테스트 경로(`<REST 경로>/test`)로 화면과 오류 처리를 끝낸 뒤 실제 경로로 바꿉니다.

## 업무 화면별 도구

| 업무 화면 | 하는 일 | 도구 |
| --- | --- | --- |
| 거래처 마스터 등록 | 사업자번호로 상태·상호를 채우고 대표자 대조 | `biz_detail` `biz_ceo_match` `biz_active_check` `business_doc_ocr` |
| 매입·발행 전 점검 | 휴폐업·과세 유형, 제3자 발행 여부, 제재 업체 확인 | `biz_invoice_ready` `tax_invoice_third_party_check` `debarred_check` `sanctions_screening` |
| 지급·수금 | 예금주 대조, 은행 코드, 1원 인증 | `account_holder_match` `account_realname` `bank_code` `transfer_1won` |
| 주소·배송지 | 주소 검색과 일괄 정제, 좌표 변환 | `search_juso` `geo_address_cleanup` `geocode` |
| 마감·정산 | 환율, 공휴일(영업일 계산) | `exchange_rate` `holiday_info` |
| 전표·보고서 | 엑셀·PDF 생성, PDF 병합, 첨부 문서 텍스트화 | `json_to_excel` `html_to_pdf` `pdf_merge` `file_to_markdown` |
| 거래처 실사 | 거래처 준법 보고서, 공시·재무, 온보딩 묶음 | `counterparty_compliance_report` `pkg_partner_onboarding` `business_basic_bundle` `doc_verify_bundle` `dart_company` `corp_finance` |

## 지킬 규칙

- 인증키는 서버 환경변수 APICK_API_KEY 로만 읽는다. 브라우저·앱 코드, 저장소, 로그, 대화에 쓰지 않는다. 화면은 자기 백엔드를 부르고 백엔드가 에이픽을 부른다.
- 개발·자동 시험은 무료 테스트 경로(<REST 경로>/test)를 먼저 쓴다. 고정 예시 응답이고 포인트가 차감되지 않는다. 운영 전환은 /test 를 떼는 것뿐이게 만든다.
- 유료 호출 전에 입력 형식을 직접 검사한다. 같은 입력은 업무 화면에서 정한 보관 기간 동안 저장한 결과를 다시 쓴다.
- 응답은 api.success 로 성공을 가린다. 실패하면 error_code 를 기록하고 자동 재시도를 반복하지 않는다.
- 타임아웃을 두고, 상태를 바꾸는 호출(1원 인증, 문서 삭제·확정, 발송류)은 사용자 확인 없이 실행하지 않는다.
- 개인정보는 수집 목적과 동의를 먼저 확인하고 필요한 항목만 저장한다. 로그에는 주민등록번호·계좌번호·신분증 이미지를 남기지 않는다.
- 도구의 입력 이름은 추측하지 말고 tools/list 의 스키마를 따른다.

## 대표 호출

### `biz_detail` — 사업자 정보 조회

Look up general status information of a Korean business by its 10-digit business registration number. 사업자등록번호로 해당 사업자의 일반 현황 정보(대표자, 주소, 직원수, 설립일, 업종, 업태, 종목, 연락처, 사업자상태, 과세유형 등)를 조회합니다. 법인은 financial_info=Y 로 기업재무정보(요약재무제표·재무상태표·손익계산서)를 추가 요금 없이 함께 받을 수 있습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `biz_no` | string | 필수 | 사업자등록번호 (숫자 10자리, 하이픈 제외, 예: 1234567890) |
| `financial_info` | string | 선택 | Y 이면 법인의 기업재무정보(최근 3개 사업연도 요약재무제표, 최근 사업연도 재무상태표·손익계산서)를 기업재무정보 필드에 함께 반환합니다. 법인만 제공되며 추가 요금은 없습니다. 재무정보가 없으면 기업재무정보.조회결과=N 과 사유코드를 반환합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_detail \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"biz_no":"<biz_no>"}'
```

### `biz_ceo_match` — 사업자 대표자 일치 확인(예/아니오)

Check whether a given name matches the registered representative of a Korean business (yes/no); the name on file is not returned. 사업자등록번호와 대표자 이름으로 등록된 대표자와 일치하는지 예/아니오로 판정합니다. 공동대표는 한 명만 맞아도 일치입니다. 계약 상대방·입점 신청자 확인에 씁니다. 대표자 이름은 응답에 싣지 않습니다. 이름이 달라도(answer=아니오) 판정이 정상으로 끝났으므로 과금됩니다. 사업자를 찾지 못했거나 대표자명이 비어 있으면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizno` | string | 필수 | 사업자등록번호 10자리(하이픈 허용) |
| `ceo_name` | string | 필수 | 확인할 대표자 이름. 띄어쓰기 차이는 무시합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_ceo_match \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"bizno":"<bizno>","ceo_name":"<ceo_name>"}'
```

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

나머지 도구의 입력은 `tools/list` 와 연동 가이드(https://apick.app/dev_guide/mcp)를 참고하세요.
