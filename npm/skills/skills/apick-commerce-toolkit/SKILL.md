---
name: apick-commerce-toolkit
description: "쇼핑몰·주문 관리 개발 도구. 배송 조회, 주문자 연락처·주소 검사, 정산 계좌와 판매자 확인, 거래명세 파일 생성, 웹훅 서명 검증을 연결합니다. Use when building or extending: 쇼핑몰, 커머스, 주문관리, 택배조회, 배송, 정산, 판매자확인. (APICK MCP: Commerce back office tools: parcel tracking, buyer checks, address, invoices, exports)"
---

# APICK Commerce Toolkit

쇼핑몰·주문 관리 개발 도구. 배송 조회, 주문자 연락처·주소 검사, 정산 계좌와 판매자 확인, 거래명세 파일 생성, 웹훅 서명 검증을 연결합니다.

## 작업 순서

1. 만들 화면을 아래 '업무 화면별 도구'에서 고릅니다. 표에 없는 기능은 있다고 가정하지 말고 사용자에게 알립니다.
2. 키가 연결돼 있지 않으면 MCP 를 연결합니다. 키는 환경변수로만 씁니다.

```bash
claude mcp add --transport http apick-commerce-toolkit https://apick.app/mcp/commerce-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-commerce-toolkit": {
      "url": "https://apick.app/mcp/commerce-toolkit",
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
| 배송 현황 | 송장번호 조회·택배사 자동 판별 | `parcel_tracking` `parcel_tracking_auto` |
| 주문 접수 | 연락처·주소 검사 | `check_phone_valid` `check_email_valid` `check_spam_number` `search_juso` `geo_address_cleanup` |
| 입점·정산 | 통신판매 신고, 사업자 상태, 정산 계좌 확인 | `ecommerce_registration` `biz_invoice_ready` `account_holder_match` |
| 거래명세·내보내기 | 엑셀·PDF 생성 | `json_to_excel` `html_to_pdf` |
| 알림 수신 보안 | 웹훅 서명 검증 | `webhook_signature_verify` |

## 지킬 규칙

- 인증키는 서버 환경변수 APICK_API_KEY 로만 읽는다. 브라우저·앱 코드, 저장소, 로그, 대화에 쓰지 않는다. 화면은 자기 백엔드를 부르고 백엔드가 에이픽을 부른다.
- 개발·자동 시험은 무료 테스트 경로(<REST 경로>/test)를 먼저 쓴다. 고정 예시 응답이고 포인트가 차감되지 않는다. 운영 전환은 /test 를 떼는 것뿐이게 만든다.
- 유료 호출 전에 입력 형식을 직접 검사한다. 같은 입력은 업무 화면에서 정한 보관 기간 동안 저장한 결과를 다시 쓴다.
- 응답은 api.success 로 성공을 가린다. 실패하면 error_code 를 기록하고 자동 재시도를 반복하지 않는다.
- 타임아웃을 두고, 상태를 바꾸는 호출(1원 인증, 문서 삭제·확정, 발송류)은 사용자 확인 없이 실행하지 않는다.
- 개인정보는 수집 목적과 동의를 먼저 확인하고 필요한 항목만 저장한다. 로그에는 주민등록번호·계좌번호·신분증 이미지를 남기지 않는다.
- 도구의 입력 이름은 추측하지 말고 tools/list 의 스키마를 따른다.

## 대표 호출

### `parcel_tracking_auto` — 택배 배송조회(자동)

Track a Korean parcel in real time with automatic carrier detection from the tracking number alone. 택배사 지정 없이 운송장번호만으로 택배사를 자동 판별해 실시간 배송현황을 조회합니다. 택배사를 이미 아는 경우에는 parcel_tracking Tool이 더 정확합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `trackingNumber` | string | 필수 | 운송장번호 (택배사 지정 없이 형식만으로 자동 판별) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/parcel_tracking_auto \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"trackingNumber":"<trackingNumber>"}'
```

### `biz_invoice_ready` — 세금계산서 발행 가능 판정

Check whether a Korean business (by registration number) can receive a tax invoice based on its tax type (yes/no). 사업자등록번호로 거래처의 과세유형을 확인해 세금계산서 발행 가능 여부를 예/아니오로 판정합니다. 경리·정산에서 거래처 등록 전 발행 가능 여부를 확인할 때 씁니다. 면세사업자여서 발행 불가여도(아니오) 과세유형 확인이 정상으로 끝났으므로 과금됩니다. 사업자를 찾지 못했거나 과세유형을 확인하지 못하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizno` | string | 필수 | 사업자등록번호 10자리(하이픈 허용) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_invoice_ready \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"bizno":"<bizno>"}'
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
