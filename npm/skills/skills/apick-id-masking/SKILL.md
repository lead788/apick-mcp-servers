---
name: apick-id-masking
description: "신분증 이미지의 주민등록번호 뒷자리와 개인정보를 가려 주고 실명 대조(name_rrn_auth)를 제공합니다. Use when the user asks for: 주민번호마스킹, 신분증마스킹, 실명확인, 개인정보가림. (APICK MCP: Mask resident registration numbers and personal data on Korean ID document images)"
---

# APICK ID Masking

신분증 이미지의 주민등록번호 뒷자리와 개인정보를 가려 주고 실명 대조(name_rrn_auth)를 제공합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-id-masking https://apick.app/mcp/id-masking \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `hide_rrn`, `identity_document_residence_card`, `identity_document_passport`, `identity_document_id_card`, `identity_document_driver_license`, `name_rrn_auth`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `hide_rrn` — 개인정보 마스킹(주민등록번호)
- `identity_document_residence_card` — 외국인등록증 개인정보 마스킹
- `identity_document_passport` — 여권 개인정보 마스킹
- `identity_document_id_card` — 주민등록증 개인정보 마스킹
- `identity_document_driver_license` — 운전면허증 개인정보 마스킹
- `name_rrn_auth` — 성명/주민등록번호 실명확인

## 입력과 호출 예시

### `hide_rrn` — 개인정보 마스킹(주민등록번호)

Mask resident registration numbers found in an image and return the masked image. 이미지에서 주민등록번호를 인식해 지정한 방식으로 가린 이미지를 반환합니다. 이미지 파일과 type(1: 주민등록번호 전체 가림, 2: 뒷자리 전체 가림, 3: 뒷자리 첫 숫자 제외 가림, 4: 주민등록번호와 주소 가림)을 모두 입력해야 합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `type` | string | 필수 | 가림 처리 타입 (1: 주민등록번호 전체, 2: 뒷자리 전체, 3: 뒷자리 첫 숫자 제외, 4: 주민등록번호+주소) |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/hide_rrn \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file" \
  -F "type=값"
```

### `identity_document_residence_card` — 외국인등록증 개인정보 마스킹

Extract key fields from a Korean residence card, permanent resident card, or overseas Korean resident card image and mask the last 6 digits of the registration or domestic residence report number. 외국인등록증·영주증·외국국적동포 국내거소신고증 이미지에서 지정 정보를 추출하고 등록번호 또는 거소신고번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. 한 번에 신분증 한 장이 포함된 PNG 또는 JPEG 이미지만 전달해야 하며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identity_document_residence_card \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

### `identity_document_passport` — 여권 개인정보 마스킹

Extract key fields from a passport image and mask the passport number and MRZ area. 여권 인적사항면 이미지에서 지정 정보를 추출하고 여권번호 및 MRZ 영역을 마스킹한 이미지를 함께 반환합니다. MRZ 2줄이 포함되도록 촬영한 PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identity_document_passport \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

### `identity_document_id_card` — 주민등록증 개인정보 마스킹

Extract key fields from a Korean resident registration card image and mask the last 6 digits of the RRN. 주민등록증 이미지에서 지정 정보를 추출하고 주민등록번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identity_document_id_card \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

### `identity_document_driver_license` — 운전면허증 개인정보 마스킹

Extract key fields from a Korean driver license image and mask the last 6 digits of the RRN. 운전면허증(주민등록번호 표기형) 이미지에서 지정 정보를 추출하고 주민등록번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/identity_document_driver_license \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

### `name_rrn_auth` — 성명/주민등록번호 실명확인

Verify that a Korean name and resident registration number (RRN) match a real registered person. 성명과 주민등록번호의 일치 여부(실명 존재 여부)를 확인합니다. name, rrn1(앞 6자리), rrn2(뒤 7자리)를 모두 입력해야 합니다. 외국인은 kind=frgnr 로 보내고 rrn1·rrn2 에 외국인등록번호 13자리를 넣습니다. kind 를 생략하면 번호 뒷자리 첫 글자(5~8)로 외국인 여부를 자동 판별합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 한글 성명 |
| `rrn1` | string | 필수 | 주민등록번호(외국인은 외국인등록번호) 앞 6자리 숫자 |
| `rrn2` | string | 필수 | 주민등록번호(외국인은 외국인등록번호) 뒤 7자리 숫자 |
| `kind` | string | 선택 | 확인 대상 구분. 생략하면 번호 뒷자리(5~8)로 자동 판별. 내국인 ntv, 외국인 frgnr |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/name_rrn_auth \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","rrn1":"<rrn1>","rrn2":"<rrn2>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
