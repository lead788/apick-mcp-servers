# APICK HR Toolkit 개발 지시문

HR·채용·입사 관리 개발 도구. 신분증 진위, 급여 계좌 확인, 본인 승인 기반 경력·운전 서류, 계약서 서식, 개인정보 가림을 연결합니다.

## 업무 화면별 도구

- 입사자 본인 확인: 신분증 진위·판독, 실명 대조 (identi_card1, identi_card2, ocr_identi1, ocr_identi2, name_rrn_auth)
- 급여 계좌 등록: 예금주 대조 (account_holder_match, account_realname, bank_code)
- 경력·자격 서류(본인 승인): 입사자 본인이 휴대폰 승인한 서류를 접수·수령 (req_pkg_career_verification, get_pkg_career_verification, req_pkg_driver_hiring_check, get_pkg_driver_hiring_check)
- 근로계약·보관: 서식 작성, 신분증 가림 처리 (form_list, form_fields, form_document, hide_rrn)

## 지킬 규칙

1. 인증키는 서버 환경변수 APICK_API_KEY 로만 읽는다. 브라우저·앱 코드, 저장소, 로그, 대화에 쓰지 않는다. 화면은 자기 백엔드를 부르고 백엔드가 에이픽을 부른다.
2. 개발·자동 시험은 무료 테스트 경로(<REST 경로>/test)를 먼저 쓴다. 고정 예시 응답이고 포인트가 차감되지 않는다. 운영 전환은 /test 를 떼는 것뿐이게 만든다.
3. 유료 호출 전에 입력 형식을 직접 검사한다. 같은 입력은 업무 화면에서 정한 보관 기간 동안 저장한 결과를 다시 쓴다.
4. 응답은 api.success 로 성공을 가린다. 실패하면 error_code 를 기록하고 자동 재시도를 반복하지 않는다.
5. 타임아웃을 두고, 상태를 바꾸는 호출(1원 인증, 문서 삭제·확정, 발송류)은 사용자 확인 없이 실행하지 않는다.
6. 개인정보는 수집 목적과 동의를 먼저 확인하고 필요한 항목만 저장한다. 로그에는 주민등록번호·계좌번호·신분증 이미지를 남기지 않는다.
7. 도구의 입력 이름은 추측하지 말고 tools/list 의 스키마를 따른다.

## 연결

- MCP: `https://apick.app/mcp/hr-toolkit` (Streamable HTTP, `Authorization: Bearer <APICK_API_KEY>`)
- REST: `POST https://apick.app<경로>`, 무료 시험은 `<경로>/test`
- 연동 가이드: https://apick.app/dev_guide/mcp
