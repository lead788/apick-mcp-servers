---
name: apick-hr-toolkit
description: "HR·채용·입사 관리 개발 도구. 신분증 진위, 급여 계좌 확인, 본인 승인 기반 경력·운전 서류, 계약서 서식, 개인정보 가림을 연결합니다. Use when building or extending: HR, 인사관리, 입사서류, 채용, 신분증확인, 급여계좌. (APICK MCP: HR and onboarding tools: ID verification, account check, career documents, forms)"
---

# APICK HR Toolkit

HR·채용·입사 관리 개발 도구. 신분증 진위, 급여 계좌 확인, 본인 승인 기반 경력·운전 서류, 계약서 서식, 개인정보 가림을 연결합니다.

## 작업 순서

1. 만들 화면을 아래 '업무 화면별 도구'에서 고릅니다. 표에 없는 기능은 있다고 가정하지 말고 사용자에게 알립니다.
2. 키가 연결돼 있지 않으면 MCP 를 연결합니다. 키는 환경변수로만 씁니다.

```bash
claude mcp add --transport http apick-hr-toolkit https://apick.app/mcp/hr-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-hr-toolkit": {
      "url": "https://apick.app/mcp/hr-toolkit",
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
| 입사자 본인 확인 | 신분증 진위·판독, 실명 대조 | `identi_card1` `identi_card2` `ocr_identi1` `ocr_identi2` `name_rrn_auth` |
| 급여 계좌 등록 | 예금주 대조 | `account_holder_match` `account_realname` `bank_code` |
| 경력·자격 서류(본인 승인) | 입사자 본인이 휴대폰 승인한 서류를 접수·수령 | `req_pkg_career_verification` `get_pkg_career_verification` `req_pkg_driver_hiring_check` `get_pkg_driver_hiring_check` |
| 근로계약·보관 | 서식 작성, 신분증 가림 처리 | `form_list` `form_fields` `form_document` `hide_rrn` |

## 지킬 규칙

- 인증키는 서버 환경변수 APICK_API_KEY 로만 읽는다. 브라우저·앱 코드, 저장소, 로그, 대화에 쓰지 않는다. 화면은 자기 백엔드를 부르고 백엔드가 에이픽을 부른다.
- 개발·자동 시험은 무료 테스트 경로(<REST 경로>/test)를 먼저 쓴다. 고정 예시 응답이고 포인트가 차감되지 않는다. 운영 전환은 /test 를 떼는 것뿐이게 만든다.
- 유료 호출 전에 입력 형식을 직접 검사한다. 같은 입력은 업무 화면에서 정한 보관 기간 동안 저장한 결과를 다시 쓴다.
- 응답은 api.success 로 성공을 가린다. 실패하면 error_code 를 기록하고 자동 재시도를 반복하지 않는다.
- 타임아웃을 두고, 상태를 바꾸는 호출(1원 인증, 문서 삭제·확정, 발송류)은 사용자 확인 없이 실행하지 않는다.
- 개인정보는 수집 목적과 동의를 먼저 확인하고 필요한 항목만 저장한다. 로그에는 주민등록번호·계좌번호·신분증 이미지를 남기지 않는다.
- 도구의 입력 이름은 추측하지 말고 tools/list 의 스키마를 따른다.

## 대표 호출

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
