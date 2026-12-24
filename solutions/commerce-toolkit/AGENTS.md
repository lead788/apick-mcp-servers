# APICK Commerce Toolkit 개발 지시문

쇼핑몰·주문 관리 개발 도구. 배송 조회, 주문자 연락처·주소 검사, 정산 계좌와 판매자 확인, 거래명세 파일 생성, 웹훅 서명 검증을 연결합니다.

## 업무 화면별 도구

- 배송 현황: 송장번호 조회·택배사 자동 판별 (parcel_tracking, parcel_tracking_auto)
- 주문 접수: 연락처·주소 검사 (check_phone_valid, check_email_valid, check_spam_number, search_juso, geo_address_cleanup)
- 입점·정산: 통신판매 신고, 사업자 상태, 정산 계좌 확인 (ecommerce_registration, biz_invoice_ready, account_holder_match)
- 거래명세·내보내기: 엑셀·PDF 생성 (json_to_excel, html_to_pdf)
- 알림 수신 보안: 웹훅 서명 검증 (webhook_signature_verify)

## 지킬 규칙

1. 인증키는 서버 환경변수 APICK_API_KEY 로만 읽는다. 브라우저·앱 코드, 저장소, 로그, 대화에 쓰지 않는다. 화면은 자기 백엔드를 부르고 백엔드가 에이픽을 부른다.
2. 개발·자동 시험은 무료 테스트 경로(<REST 경로>/test)를 먼저 쓴다. 고정 예시 응답이고 포인트가 차감되지 않는다. 운영 전환은 /test 를 떼는 것뿐이게 만든다.
3. 유료 호출 전에 입력 형식을 직접 검사한다. 같은 입력은 업무 화면에서 정한 보관 기간 동안 저장한 결과를 다시 쓴다.
4. 응답은 api.success 로 성공을 가린다. 실패하면 error_code 를 기록하고 자동 재시도를 반복하지 않는다.
5. 타임아웃을 두고, 상태를 바꾸는 호출(1원 인증, 문서 삭제·확정, 발송류)은 사용자 확인 없이 실행하지 않는다.
6. 개인정보는 수집 목적과 동의를 먼저 확인하고 필요한 항목만 저장한다. 로그에는 주민등록번호·계좌번호·신분증 이미지를 남기지 않는다.
7. 도구의 입력 이름은 추측하지 말고 tools/list 의 스키마를 따른다.

## 연결

- MCP: `https://apick.app/mcp/commerce-toolkit` (Streamable HTTP, `Authorization: Bearer <APICK_API_KEY>`)
- REST: `POST https://apick.app<경로>`, 무료 시험은 `<경로>/test`
- 연동 가이드: https://apick.app/dev_guide/mcp
