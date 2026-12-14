---
name: apick-identi-card2
description: "운전면허번호와 인적사항을 조회합니다. birth_y, birth_m, birth_d, name과 licen_no0~licen_no3은 필수입니다. ghost_num(식별번호)은 생략·빈값·임의 문자열 모두 허용하며 전달값을 판정에 사용하지 않습니다. rrn1, rrn2도 선택 입력입니다. 암호일련번호 자체나 실물 면허증의 위·변조 여부는 검증하지 않습... Use when the user asks for: [Text] 운전면허증 진위 확인, identi card2. (APICK MCP: Check Korean driver license number and personal details)"
---

# APICK [Text] 운전면허증 진위 확인

운전면허번호와 인적사항을 조회합니다. birth_y, birth_m, birth_d, name과 licen_no0~licen_no3은 필수입니다. ghost_num(식별번호)은 생략·빈값·임의 문자열 모두 허용하며 전달값을 판정에 사용하지 않습니다. rrn1, rrn2도 선택 입력입니다. 암호일련번호 자체나 실물 면허증의 위·변조 여부는 검증하지 않습...

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-identi-card2 https://apick.app/mcp/identi-card2 \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `identi_card2`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `identi_card2` — [Text] 운전면허증 진위 확인

## 입력과 호출 예시

### `identi_card2` — [Text] 운전면허증 진위 확인

Check Korean driver license number and personal details. ghost_num is optional: when sent (6 letters/digits), the match decision also covers the printed ghost(serial) number. 운전면허번호와 인적사항을 조회합니다. birth_y, birth_m, birth_d, name과 licen_no0~licen_no3은 필수입니다. ghost_num(암호일련번호, 영문·숫자 6자리)을 보내면 암호일련번호 일치 여부까지 판정하고, 생략·빈값이면 면허번호와 인적사항만 판정합니다. rrn1, rrn2도 선택 입력입니다. 카드 실물의 위·변조 여부는 판정하지 않습니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `birth_y` | string | 필수 | 생년월일 - 년 (예: 2000) |
| `birth_m` | string | 필수 | 생년월일 - 월 (예: 01) |
| `birth_d` | string | 필수 | 생년월일 - 일 (예: 01) |
| `name` | string | 필수 | 성명 |
| `licen_no0` | string | 필수 | 면허번호 1구획 (예: 21) |
| `licen_no1` | string | 필수 | 면허번호 2구획 (예: 19) |
| `licen_no2` | string | 필수 | 면허번호 3구획 (예: 174133) |
| `licen_no3` | string | 필수 | 면허번호 4구획 (예: 01) |
| `ghost_num` | string | 선택 | 암호일련번호 (선택, 영문·숫자 6자리. 보내면 일치 여부까지 판정) |
| `rrn1` | string | 선택 | 주민등록번호 앞 6자리 (선택) |
| `rrn2` | string | 선택 | 주민등록번호 뒤 7자리 (선택) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identi_card/2 \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"birth_y":"<birth_y>","birth_m":"<birth_m>","birth_d":"<birth_d>","name":"<name>","licen_no0":"<licen_no0>","licen_no1":"<licen_no1>","licen_no2":"<licen_no2>","licen_no3":"<licen_no3>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
