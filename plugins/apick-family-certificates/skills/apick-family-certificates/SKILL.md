---
name: apick-family-certificates
description: "본인 간편인증 승인 후 기본증명서·가족관계증명서·혼인관계증명서·입양관계증명서(일반·상세)를 발급합니다. Use when the user asks for: 가족관계증명서, 기본증명서, 혼인관계증명서, 입양관계증명서. (APICK MCP: Korean family relation certificates issued after the user approves on their phone)"
---

# APICK Family Certificates

본인 간편인증 승인 후 기본증명서·가족관계증명서·혼인관계증명서·입양관계증명서(일반·상세)를 발급합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-family-certificates https://apick.app/mcp/family-certificates \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_family_cert_basic`, `get_family_cert_basic`, `req_family_cert_family`, `get_family_cert_family`, `req_family_cert_marriage`, `get_family_cert_marriage` 외 16개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_family_cert_basic` — 기본증명서 발급 인증 요청
- `get_family_cert_basic` — 기본증명서 발급 결과
- `req_family_cert_family` — 가족관계증명서 발급 인증 요청
- `get_family_cert_family` — 가족관계증명서 발급 결과
- `req_family_cert_marriage` — 혼인관계증명서 발급 인증 요청
- `get_family_cert_marriage` — 혼인관계증명서 발급 결과
- `req_family_cert_basic_detail` — 기본증명서 상세 발급 인증 요청
- `get_family_cert_basic_detail` — 기본증명서 상세 발급 결과
- `req_family_cert_family_detail` — 가족관계증명서 상세 발급 인증 요청
- `get_family_cert_family_detail` — 가족관계증명서 상세 발급 결과
- `req_family_cert_marriage_detail` — 혼인관계증명서 상세 발급 인증 요청
- `get_family_cert_marriage_detail` — 혼인관계증명서 상세 발급 결과
- `req_family_cert_adoption` — 입양관계증명서 발급 인증 요청
- `get_family_cert_adoption` — 입양관계증명서 발급 결과
- `req_family_cert_adoption_detail` — 입양관계증명서 상세 발급 인증 요청
- `get_family_cert_adoption_detail` — 입양관계증명서 상세 발급 결과
- `req_family_cert_full_adoption` — 친양자입양관계증명서 발급 인증 요청
- `get_family_cert_full_adoption` — 친양자입양관계증명서 발급 결과
- `req_family_cert_full_adoption_detail` — 친양자입양관계증명서 상세 발급 인증 요청
- `get_family_cert_full_adoption_detail` — 친양자입양관계증명서 상세 발급 결과
- `req_family_cert_bundle` — 가족관계 증명서 통합발급 인증 요청
- `get_family_cert_bundle` — 가족관계 증명서 통합발급 결과

## 입력과 호출 예시

### `req_family_cert_basic` — 기본증명서 발급 인증 요청

기본증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_basic에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `rrn` | string | 필수 | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | string | 필수 | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | string | 선택 | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | string | 선택 | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | string | 선택 | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | string | 선택 | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | string | 선택 | 결과 형식. pdf(PDF 원본, 기본)·json(PDF 내용을 옮긴 JSON)·both(둘 다) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_family_cert_basic \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","rrn":"<rrn>","add_info":"<add_info>"}'
```

### `get_family_cert_basic` — 기본증명서 발급 결과

req_family_cert_basic의 transactionId로 승인 상태와 기본증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_family_cert_basic 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_family_cert_basic \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_family_cert_family` — 가족관계증명서 발급 인증 요청

가족관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_family에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `rrn` | string | 필수 | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | string | 필수 | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | string | 선택 | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | string | 선택 | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | string | 선택 | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | string | 선택 | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | string | 선택 | 결과 형식. pdf(PDF 원본, 기본)·json(PDF 내용을 옮긴 JSON)·both(둘 다) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_family_cert_family \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","rrn":"<rrn>","add_info":"<add_info>"}'
```

### `get_family_cert_family` — 가족관계증명서 발급 결과

req_family_cert_family의 transactionId로 승인 상태와 가족관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_family_cert_family 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_family_cert_family \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_family_cert_marriage` — 혼인관계증명서 발급 인증 요청

혼인관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_marriage에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `rrn` | string | 필수 | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | string | 필수 | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | string | 선택 | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | string | 선택 | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | string | 선택 | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | string | 선택 | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | string | 선택 | 결과 형식. pdf(PDF 원본, 기본)·json(PDF 내용을 옮긴 JSON)·both(둘 다) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_family_cert_marriage \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","rrn":"<rrn>","add_info":"<add_info>"}'
```

### `get_family_cert_marriage` — 혼인관계증명서 발급 결과

req_family_cert_marriage의 transactionId로 승인 상태와 혼인관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_family_cert_marriage 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_family_cert_marriage \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_family_cert_basic_detail` — 기본증명서 상세 발급 인증 요청

기본증명서 상세 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_basic_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `rrn` | string | 필수 | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | string | 필수 | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | string | 선택 | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | string | 선택 | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | string | 선택 | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | string | 선택 | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | string | 선택 | 결과 형식. pdf(PDF 원본, 기본)·json(PDF 내용을 옮긴 JSON)·both(둘 다) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_family_cert_basic_detail \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","rrn":"<rrn>","add_info":"<add_info>"}'
```

### `get_family_cert_basic_detail` — 기본증명서 상세 발급 결과

req_family_cert_basic_detail의 transactionId로 승인 상태와 기본증명서 상세 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_family_cert_basic_detail 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_family_cert_basic_detail \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
