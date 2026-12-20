---
name: apick-registry-case-status
description: "부동산고유번호(또는 지번)와 소유자 성명, 또는 법인등록번호로 접수된 등기신청사건의 처리현황을 조회합니다. 조회가 정상적으로 끝나면 결과 건수와 관계없이 60P가 차감되고, 입력 오류·일시 실패로 data.error 가 오면 0P입니다. 반복 감시가 필요하면 등기 변동 모니터링 상품을 이용하세요. Use when the user asks for: 등기신청사건 처리현황, registry case status. (APICK MCP: Check the processing status of a real estate or corporate registration application in Korea...)"
---

# APICK 등기신청사건 처리현황

부동산고유번호(또는 지번)와 소유자 성명, 또는 법인등록번호로 접수된 등기신청사건의 처리현황을 조회합니다. 조회가 정상적으로 끝나면 결과 건수와 관계없이 60P가 차감되고, 입력 오류·일시 실패로 data.error 가 오면 0P입니다. 반복 감시가 필요하면 등기 변동 모니터링 상품을 이용하세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-registry-case-status https://apick.app/mcp/registry-case-status \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `registry_case_status`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `registry_case_status` — 등기신청사건 처리현황

## 입력과 호출 예시

### `registry_case_status` — 등기신청사건 처리현황

Check the processing status of a real estate or corporate registration application in Korea once, without a receipt number. 부동산고유번호(또는 지번)와 소유자 성명, 또는 법인등록번호로 접수된 등기신청사건의 처리현황을 조회합니다. 조회가 정상적으로 끝나면 결과 건수와 관계없이 60P가 차감되고, 입력 오류·일시 실패로 data.error 가 오면 0P입니다. 반복 감시가 필요하면 등기 변동 모니터링 상품을 이용하세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `target_type` | string | 필수 | 조회 대상 유형. realestate(부동산) 또는 corporation(법인) |
| `lot_no` | string | 선택 | 부동산고유번호 19자리(하이픈 허용, 숫자만 추출). target_type=realestate 일 때 필수 |
| `owner_name` | string | 선택 | 소유자 또는 신청인 성명. target_type=realestate 일 때 필수 |
| `name_type` | string | 선택 | 성명 기준. owner(소유자, 기본) 또는 applicant(신청인) |
| `corp_reg_no` | string | 선택 | 법인등록번호 13자리(하이픈 허용, 숫자만 추출). target_type=corporation 일 때 필수 |
| `corp_biz_no` | string | 선택 | 사업자등록번호(숫자 10자리, 하이픈 허용, 선택) |
| `regt_no` | string | 선택 | 등기소 관할 코드(숫자, 선택) |
| `corp_cls_cd` | string | 선택 | 법인 구분 코드(숫자, 선택) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_case_status \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"target_type":"<target_type>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
