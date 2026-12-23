---
name: apick-id-card-verify
description: "주민등록증·운전면허증·여권·외국인등록증 진위를 정보 입력 또는 신분증 이미지로 확인합니다. Use when the user asks for: 신분증진위확인, 주민등록증, 운전면허진위, 여권진위, 외국인등록증. (APICK MCP: Verify Korean resident ID, driver license, passport and alien registration authenticity)"
---

# APICK ID Card Verify

주민등록증·운전면허증·여권·외국인등록증 진위를 정보 입력 또는 신분증 이미지로 확인합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-id-card-verify https://apick.app/mcp/id-card-verify \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `identi_card1`, `identi_card2`, `identi_card3`, `identi_card4`, `identi_card5`, `identi_card_image1` 외 4개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `identi_card1` — [Text] 주민등록증 진위 확인
- `identi_card2` — [Text] 운전면허증 진위 확인
- `identi_card3` — [Text] 여권 진위 확인
- `identi_card4` — [Text] 주민등록등본 진위 확인
- `identi_card5` — [Text] 외국인등록증 진위 확인
- `identi_card_image1` — [Image/PDF] 주민등록증 진위 확인
- `identi_card_image2` — [Image/PDF] 운전면허증 진위 확인
- `identi_card_image3` — [Image/PDF] 여권 진위 확인
- `identi_card_image4` — [Image/PDF] 주민등록등본 진위 확인
- `identi_card_image5` — [Image/PDF] 외국인등록증 진위 확인

## 입력과 호출 예시

### `identi_card1` — [Text] 주민등록증 진위 확인

Verify the authenticity of a Korean resident registration card (jumin-deungnokjeung) using text input. 주민등록증의 기재 정보를 입력해 진위 여부를 확인합니다. name, rrn1, rrn2, date 네 항목을 모두 입력해야 하며, date는 숫자만 허용됩니다(예: 20230101). 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 성명 |
| `rrn1` | string | 필수 | 주민등록번호 앞 6자리 |
| `rrn2` | string | 필수 | 주민등록번호 뒤 7자리 |
| `date` | string | 필수 | 발급일자 (숫자만, 예: 20230101) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identi_card/1 \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","rrn1":"<rrn1>","rrn2":"<rrn2>","date":"<date>"}'
```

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

### `identi_card3` — [Text] 여권 진위 확인

Verify the authenticity of a Korean passport using text input. 여권의 기재 정보를 입력해 진위 여부를 확인합니다. name, pass_num, made_date, exp_date, birth_date 다섯 항목을 모두 입력해야 하며, 일자 세 항목은 숫자만 허용됩니다(예: 20230101). 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 성명 |
| `pass_num` | string | 필수 | 여권번호 (예: M00000000) |
| `made_date` | string | 필수 | 발급일자 (숫자만, 예: 20230101) |
| `exp_date` | string | 필수 | 만료일자 (숫자만, 예: 20330101) |
| `birth_date` | string | 필수 | 생년월일 (숫자만, 예: 20000101) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identi_card/3 \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","pass_num":"<pass_num>","made_date":"<made_date>","exp_date":"<exp_date>","birth_date":"<birth_date>"}'
```

### `identi_card4` — [Text] 주민등록등본 진위 확인

Verify the authenticity of a Korean resident registration certificate (jumin-deungnok-deungbon) using text input. 주민등록등본·초본의 문서확인번호로 진위 여부를 확인합니다. 문서확인번호를 네 구획으로 나눈 doc_num1~doc_num4(마지막 구획은 4~5자리)와 발급 종류 type(1: 온라인 발급, 2: 기타 발급)을 보냅니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `doc_num1` | string | 필수 | 문서확인번호 1구획 (4자리) |
| `doc_num2` | string | 필수 | 문서확인번호 2구획 (4자리) |
| `doc_num3` | string | 필수 | 문서확인번호 3구획 (4자리) |
| `doc_num4` | string | 필수 | 문서확인번호 4구획 (4~5자리) |
| `type` | string | 필수 | 발급 경로 구분 (1: 인터넷으로 발급한 등본, 2: 그 밖의 경로로 발급한 등본) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identi_card/4 \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"doc_num1":"<doc_num1>","doc_num2":"<doc_num2>","doc_num3":"<doc_num3>","doc_num4":"<doc_num4>","type":"<type>"}'
```

### `identi_card5` — [Text] 외국인등록증 진위 확인

Verify the authenticity of a Korean alien registration card (residence card) using text input. 외국인등록증의 기재 정보를 입력해 진위 여부를 확인합니다. rrn(외국인등록번호 13자리)과 made_date(발급일자 10자리, 예: 2020-01-01)는 필수이며, card_sn(뒷면 일련번호)은 입력 시 11자리여야 하고 2011-01-01 이후 발급된 등록증은 필수입니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `rrn` | string | 필수 | 외국인등록번호 (숫자 13자리) |
| `made_date` | string | 필수 | 발급일자 (10자리, 예: 2020-01-01) |
| `card_sn` | string | 선택 | 뒷면 일련번호 (11자리). 2011-01-01 이후 발급분은 필수 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identi_card/5 \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"rrn":"<rrn>","made_date":"<made_date>"}'
```

### `identi_card_image1` — [Image/PDF] 주민등록증 진위 확인

Verify the authenticity of a Korean resident registration card from an image or PDF file. 주민등록증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identi_card_image/1 \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

### `identi_card_image2` — [Image/PDF] 운전면허증 진위 확인

Verify the authenticity of a Korean driver license from an image or PDF file. The ghost(serial) number read from the card is also checked against the official record. 운전면허증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 읽은 암호일련번호까지 일치하는지 함께 판정합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identi_card_image/2 \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

### `identi_card_image3` — [Image/PDF] 여권 진위 확인

Verify the authenticity of a Korean passport from an image or PDF file. 여권 인적사항면 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identi_card_image/3 \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
