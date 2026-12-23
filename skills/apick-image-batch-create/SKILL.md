---
name: apick-image-batch-create
description: "이미지 1~50장의 비동기 생성 또는 편집 작업을 접수합니다. model 생략 시 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P), 지정 시 견적 단가가 적용되며 장수만큼 선차감하고 실패한 장은 환급합니다. 같은 요청도 매번 새 작업으로 접수하며, 접수 후에는 취소할 수 없습니다. Use when the user asks for: 이미지 대량 작업 생성, image batch create. (APICK MCP: APICK Korean API: image batch create)"
---

# APICK 이미지 대량 작업 생성

이미지 1~50장의 비동기 생성 또는 편집 작업을 접수합니다. model 생략 시 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P), 지정 시 견적 단가가 적용되며 장수만큼 선차감하고 실패한 장은 환급합니다. 같은 요청도 매번 새 작업으로 접수하며, 접수 후에는 취소할 수 없습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-image-batch-create https://apick.app/mcp/image-batch-create \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `image_batch_create`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `image_batch_create` — 이미지 대량 작업 생성

## 입력과 호출 예시

### `image_batch_create` — 이미지 대량 작업 생성

이미지 1~50장의 비동기 생성 또는 편집 작업을 접수합니다. model 생략 시 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P), 지정 시 견적 단가가 적용되며 장수만큼 선차감하고 실패한 장은 환급합니다. 같은 요청도 매번 새 작업으로 접수하며, 접수 후에는 취소할 수 없습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `mode` | string | 필수 | 작업 방식 |
| `prompt` | string | 필수 | 생성 또는 편집 지시, 최대 28,000자 |
| `image_count` | integer | 필수 | 만들 이미지 장수, 1~50 |
| `size` | string | 선택 | 표준 출력 크기, 기본 1024x1024 |
| `output_format` | string | 선택 | 출력 포맷 |
| `background` | string | 선택 | 배경 방식 |
| `quality` | string | 선택 | 이미지 품질. model 생략 시 장당 기본 40P·고급 350P·최고급 1,400P. 기본 basic |
| `model` | string | 선택 | 이미지 모델. 지정 시 모델·크기·품질별 견적 단가 적용(image_quote로 조회). 생략 시 품질별 고정가 |
| `reference_image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/image-generation/jobs/generate \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "reference_image=@./file" \
  -F "mode=generate" \
  -F "prompt=값" \
  -F "image_count=값"
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
