# APICK ERP Toolkit 개발 지시문

ERP 개발 필수 도구. 거래처 등록·검증, 지급 계좌 확인, 주소 정제, 환율·영업일, 증빙 판독, 전표·보고서 파일 생성을 한 서버로 연결합니다.

## 업무 화면별 도구

- 거래처 마스터 등록: 사업자번호로 상태·상호를 채우고 대표자 대조 (biz_detail, biz_ceo_match, biz_active_check, business_doc_ocr)
- 매입·발행 전 점검: 휴폐업·과세 유형, 제3자 발행 여부, 제재 업체 확인 (biz_invoice_ready, tax_invoice_third_party_check, debarred_check, sanctions_screening)
- 지급·수금: 예금주 대조, 은행 코드, 1원 인증 (account_holder_match, account_realname, bank_code, transfer_1won)
- 주소·배송지: 주소 검색과 일괄 정제, 좌표 변환 (search_juso, geo_address_cleanup, geocode)
- 마감·정산: 환율, 공휴일(영업일 계산) (exchange_rate, holiday_info)
- 전표·보고서: 엑셀·PDF 생성, PDF 병합, 첨부 문서 텍스트화 (json_to_excel, html_to_pdf, pdf_merge, file_to_markdown)
- 거래처 실사: 거래처 준법 보고서, 공시·재무, 온보딩 묶음 (counterparty_compliance_report, pkg_partner_onboarding, business_basic_bundle, doc_verify_bundle, dart_company, corp_finance)

## 지킬 규칙

1. 인증키는 서버 환경변수 APICK_API_KEY 로만 읽는다. 브라우저·앱 코드, 저장소, 로그, 대화에 쓰지 않는다. 화면은 자기 백엔드를 부르고 백엔드가 에이픽을 부른다.
2. 개발·자동 시험은 무료 테스트 경로(<REST 경로>/test)를 먼저 쓴다. 고정 예시 응답이고 포인트가 차감되지 않는다. 운영 전환은 /test 를 떼는 것뿐이게 만든다.
3. 유료 호출 전에 입력 형식을 직접 검사한다. 같은 입력은 업무 화면에서 정한 보관 기간 동안 저장한 결과를 다시 쓴다.
4. 응답은 api.success 로 성공을 가린다. 실패하면 error_code 를 기록하고 자동 재시도를 반복하지 않는다.
5. 타임아웃을 두고, 상태를 바꾸는 호출(1원 인증, 문서 삭제·확정, 발송류)은 사용자 확인 없이 실행하지 않는다.
6. 개인정보는 수집 목적과 동의를 먼저 확인하고 필요한 항목만 저장한다. 로그에는 주민등록번호·계좌번호·신분증 이미지를 남기지 않는다.
7. 도구의 입력 이름은 추측하지 말고 tools/list 의 스키마를 따른다.

## 연결

- MCP: `https://apick.app/mcp/erp-toolkit` (Streamable HTTP, `Authorization: Bearer <APICK_API_KEY>`)
- REST: `POST https://apick.app<경로>`, 무료 시험은 `<경로>/test`
- 연동 가이드: https://apick.app/dev_guide/mcp
