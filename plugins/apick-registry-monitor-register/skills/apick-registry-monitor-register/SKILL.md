---
name: apick-registry-monitor-register
description: "부동산(target_type=realestate: lot_no 부동산고유번호 + owner_name 소유자명 + 사용자 본인의 등기소 회원 계정 login_id·login_pw) 또는 법인(target_type=corporation: corp_reg_no 법인등록번호 또는 corp_biz_no 사업자등록번호)을 등록하면 매일 등기 변동을 확인하고 변동 시 알립니다. 기간(duration_days, 2~1000일) 이용료를 등록 때 한 번에 결제하며 중도에 멈출 수 없으므로 반드시 사용자에게 기간과 금액을 확인한 뒤 호출하세요. 결과는 iros_monitor_status·iros_monitor_changed 로 확인합니다. Use when the user asks for: 등기 변동 모니터링 등록, registry monitor register. (APICK MCP: Register a Korean real estate or corporate registry for daily change monitoring.)"
---

# APICK 등기 변동 모니터링 등록

부동산(target_type=realestate: lot_no 부동산고유번호 + owner_name 소유자명 + 사용자 본인의 등기소 회원 계정 login_id·login_pw) 또는 법인(target_type=corporation: corp_reg_no 법인등록번호 또는 corp_biz_no 사업자등록번호)을 등록하면 매일 등기 변동을 확인하고 변동 시 알립니다. 기간(duration_days, 2~1000일) 이용료를 등록 때 한 번에 결제하며 중도에 멈출 수 없으므로 반드시 사용자에게 기간과 금액을 확인한 뒤 호출하세요. 결과는 iros_monitor_status·iros_monitor_changed 로 확인합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-registry-monitor-register https://apick.app/mcp/registry-monitor-register \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `iros_monitor_register`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `iros_monitor_register` — 등기 변동 모니터링 등록

## 입력과 호출 예시

### `iros_monitor_register` — 등기 변동 모니터링 등록

Register a Korean real estate or corporate registry for daily change monitoring. 부동산(target_type=realestate: lot_no 부동산고유번호 + owner_name 소유자명 + 사용자 본인의 등기소 회원 계정 login_id·login_pw) 또는 법인(target_type=corporation: corp_reg_no 법인등록번호 또는 corp_biz_no 사업자등록번호)을 등록하면 매일 등기 변동을 확인하고 변동 시 알립니다. 기간(duration_days, 2~1000일) 이용료를 등록 때 한 번에 결제하며 중도에 멈출 수 없으므로 반드시 사용자에게 기간과 금액을 확인한 뒤 호출하세요. 결과는 iros_monitor_status·iros_monitor_changed 로 확인합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `target_type` | string | 필수 | 대상 종류. realestate(부동산) 또는 corporation(법인) |
| `lot_no` | string | 선택 | 등기사항증명서의 부동산 고유번호 14자리(하이픈 허용, realestate 필수). 필지번호(PNU) 불가 |
| `owner_name` | string | 선택 | 등기상 소유자(또는 신청인) 이름 (realestate 필수) |
| `name_type` | string | 선택 | owner_name 이 소유자(owner, 기본)인지 신청인(applicant)인지 |
| `login_id` | string | 선택 | 사용자 본인의 등기소 회원 아이디 (realestate 필수) |
| `login_pw` | string | 선택 | 등기소 회원 비밀번호 (realestate 필수). 사용자가 직접 준 값만 쓴다. 감시하는 동안 암호화 보관 |
| `corp_reg_no` | string | 선택 | 법인등록번호 13자리(예: 110111-1234567, corporation, corp_biz_no 와 둘 중 하나) |
| `corp_biz_no` | string | 선택 | 사업자등록번호 10자리 (corporation, corp_reg_no 와 둘 중 하나) |
| `duration_days` | integer | 선택 | 모니터링 기간(일, 2~1000, 생략 시 30). 기간 이용료를 한 번에 차감 |
| `notify_channel` | string | 선택 | 변동 알림 채널. Y 메일(기본)·S 문자·B 메일과 문자·N 받지 않음. 휴대폰 미인증 회원은 메일로 바뀜 |
| `idempotency_key` | string | 선택 | 중복 등록 방지 키(권장). 같은 키로 다시 호출하면 기존 등록을 돌려준다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/iros_monitor \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"target_type":"<target_type>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
