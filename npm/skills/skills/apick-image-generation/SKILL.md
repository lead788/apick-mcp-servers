---
name: apick-image-generation
description: "AI 이미지 생성·편집과 대량 이미지 작업. Use when the user asks for: 이미지생성, 이미지편집, AI이미지. (APICK MCP: AI image generation, editing and batch image jobs)"
---

# APICK Image Generation

AI 이미지 생성·편집과 대량 이미지 작업.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-image-generation https://apick.app/mcp/image-generation \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `image_quote`, `image_generate`, `image_edit`, `image_batch_create`, `image_batch_status`, `image_batch_result`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `image_quote` — 이미지 견적 조회
- `image_generate` — 이미지 한 장 생성
- `image_edit` — 이미지 한 장 편집
- `image_batch_create` — 이미지 대량 작업 생성
- `image_batch_status` — 이미지 대량 작업 상태
- `image_batch_result` — 이미지 대량 작업 결과

## 입력과 호출 예시

### `image_quote` — 이미지 견적 조회

모델·방식·크기·품질 기준 이미지 장당 포인트를 미리 조회합니다. 차감되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `model` | string | 필수 | 이미지 모델 |
| `mode` | string | 선택 | 생성 또는 편집. 기본 generate |
| `size` | string | 선택 | 이미지 크기(예: 1024x1024). 기본 1024x1024 |
| `quality` | string | 선택 | 이미지 품질. 기본 basic |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/image-generation/quote \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"<model>"}'
```

### `image_generate` — 이미지 한 장 생성

텍스트만 사용하거나 참고 이미지와 텍스트를 함께 사용해 이미지 한 장을 생성합니다. 요금은 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P)이며, 같은 요청을 다시 보내도 매번 새로 생성하고 과금합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `prompt` | string | 필수 | 생성 프롬프트, 최대 28,000자 |
| `size` | string | 선택 | 표준 이미지 크기, 기본 1024x1024 |
| `output_format` | string | 선택 | 출력 포맷 |
| `background` | string | 선택 | 배경 방식 |
| `quality` | string | 선택 | 이미지 품질. model 생략 시 장당 기본 40P·고급 350P·최고급 1,400P. 기본 basic |
| `model` | string | 선택 | 이미지 모델. 지정 시 모델·크기·품질별 견적 단가 적용(image_quote로 조회). 생략 시 품질별 고정가 |
| `reference_image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/image-generation/generate \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "reference_image=@./file" \
  -F "prompt=값"
```

### `image_edit` — 이미지 한 장 편집

원본 이미지와 편집 지시로 이미지 한 장을 편집합니다. 요금은 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P)이며, 같은 요청을 다시 보내도 매번 새로 편집하고 과금합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `prompt` | string | 필수 | 편집 지시, 최대 28,000자 |
| `size` | string | 선택 | 표준 출력 크기, 기본 1024x1024 |
| `output_format` | string | 선택 | 출력 포맷 |
| `background` | string | 선택 | 배경 방식 |
| `quality` | string | 선택 | 이미지 품질. model 생략 시 장당 기본 40P·고급 350P·최고급 1,400P. 기본 basic |
| `model` | string | 선택 | 이미지 모델. 지정 시 모델·크기·품질별 견적 단가 적용(image_quote로 조회). 생략 시 품질별 고정가 |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/image-generation/edit \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file" \
  -F "prompt=값"
```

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

### `image_batch_status` — 이미지 대량 작업 상태

대량 이미지 작업의 진행 상태, 선차감·환급·현재 차감 포인트를 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 작업 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/image-generation/jobs/:job_id \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

### `image_batch_result` — 이미지 대량 작업 결과

완료된 대량 작업 결과 중 지정한 한 장을 이미지 콘텐츠로 반환합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 작업 ID |
| `index` | integer | 필수 | 0부터 시작하는 이미지 번호 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/image-generation/jobs/:job_id/images/:index \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>","index":1}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
