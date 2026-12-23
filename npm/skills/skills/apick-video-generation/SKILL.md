---
name: apick-video-generation
description: "AI 영상 생성 작업(접수·상태 조회)을 여러 영상 모델로 제공합니다. Use when the user asks for: 영상생성, AI영상, 텍스트투비디오. (APICK MCP: Asynchronous AI video generation jobs with multiple video model families)"
---

# APICK Video Generation

AI 영상 생성 작업(접수·상태 조회)을 여러 영상 모델로 제공합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-video-generation https://apick.app/mcp/video-generation \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `seedance_jobs_create`, `seedance_jobs_status`, `veo_jobs_create`, `veo_jobs_status`, `kling_jobs_create`, `kling_jobs_status` 외 16개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `seedance_jobs_create` — Seedance 영상 작업 접수
- `seedance_jobs_status` — Seedance 영상 작업 상태
- `veo_jobs_create` — Veo 영상 작업 접수
- `veo_jobs_status` — Veo 영상 작업 상태
- `kling_jobs_create` — Kling 영상 작업 접수
- `kling_jobs_status` — Kling 영상 작업 상태
- `gemini_jobs_create` — Gemini 영상 작업 접수
- `gemini_jobs_status` — Gemini 영상 작업 상태
- `wan_jobs_create` — Wan 3.0 영상 작업 접수
- `wan_jobs_status` — Wan 3.0 영상 작업 상태
- `minimax_jobs_create` — MiniMax H3 영상 작업 접수
- `minimax_jobs_status` — MiniMax H3 영상 작업 상태
- `grok_jobs_create` — Grok Imagine Video 영상 작업 접수
- `grok_jobs_status` — Grok Imagine Video 영상 작업 상태
- `vidu_jobs_create` — Vidu Q4 Preview 영상 작업 접수
- `vidu_jobs_status` — Vidu Q4 Preview 영상 작업 상태
- `magi_jobs_create` — Magi 2 영상 작업 접수
- `magi_jobs_status` — Magi 2 영상 작업 상태
- `happywan_jobs_create` — HappyWan 영상 작업 접수
- `happywan_jobs_status` — HappyWan 영상 작업 상태
- `happyhorse_jobs_create` — HappyHorse 영상 작업 접수
- `happyhorse_jobs_status` — HappyHorse 영상 작업 상태

## 입력과 호출 예시

### `seedance_jobs_create` — Seedance 영상 작업 접수

Submit an asynchronous Seedance video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Seedance 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, seedance_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 포인트(해상도별로 다름, resolution 참고)가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `version` | string | 선택 | 영상 모델 버전. 생략 시 2.5. 등급·해상도·길이·오디오·파일 제약과 요금은 선택 버전별 개발가이드 표를 확인하세요. |
| `prompt` | string | 필수 | 영상 생성 프롬프트, 최대 2,000자 |
| `mode` | string | 선택 | 입력 방식 — 'text'(텍스트만) / 'image'(첫 프레임 이미지 지정) / 'reference'(참조 이미지·영상으로 주체 지정). 기본 text |
| `duration` | integer | 선택 | 영상 길이(초), 전체 버전 범위 2~30. 허용 값과 기본값은 버전·등급별로 다릅니다. |
| `aspect_ratio` | string | 선택 | 출력 화면 비율. 선택 버전·등급·모드에서 허용하는 값만 사용하세요. |
| `resolution` | string | 선택 | 출력 해상도. 전체 버전의 값 목록이며 허용 조합·기본값·요금은 버전별 개발가이드를 따릅니다. |
| `audio` | boolean | 선택 | 오디오 생성 여부. 선택 가능한 버전은 기본 true, 무음 전용 버전은 false, 오디오 필수 버전은 true만 허용합니다. |
| `tier` | string | 선택 | 품질·속도 등급. 지원 등급과 생략 시 기본값은 version과 mode에 따라 다릅니다. |
| `seed` | integer | 선택 | 재현성을 위한 시드 값 |
| `idempotency_key` | string | 선택 | 같은 요청의 재전송으로 인한 중복 접수·과금을 막는 고유 키 |
| `image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |
| `last_image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `last_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_2` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_3` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_4` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_5` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_6` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_7` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_8` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_9` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_10` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_11` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_12` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_13` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_14` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_15` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_16` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_17` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_18` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_19` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_20` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_21` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_22` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_23` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_24` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_25` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_26` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_27` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_28` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_29` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_30` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_2` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_3` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_4` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_5` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_6` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_7` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_8` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_9` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_10` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_audio_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_audio` 필드로 파일 업로드(multipart/form-data) |
| `reference_audio_url_2` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_audio` 필드로 파일 업로드(multipart/form-data) |
| `reference_audio_url_3` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_audio` 필드로 파일 업로드(multipart/form-data) |
| `reference_audio_url_4` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_audio` 필드로 파일 업로드(multipart/form-data) |
| `reference_audio_url_5` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_audio` 필드로 파일 업로드(multipart/form-data) |
| `reference_audio_url_6` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_audio` 필드로 파일 업로드(multipart/form-data) |
| `reference_audio_url_7` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_audio` 필드로 파일 업로드(multipart/form-data) |
| `reference_audio_url_8` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_audio` 필드로 파일 업로드(multipart/form-data) |
| `reference_audio_url_9` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_audio` 필드로 파일 업로드(multipart/form-data) |
| `reference_audio_url_10` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_audio` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/seedance/jobs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file" \
  -F "prompt=값"
```

### `seedance_jobs_status` — Seedance 영상 작업 상태

Check the status of a Seedance video generation job submitted via seedance_jobs_create. Seedance 영상 작업의 진행 상태를 조회합니다. 완료되면 응답의 result_url(REST 다운로드 주소)로 안내하며, 결과는 완료 후 7일간 유효합니다. 무료입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 작업 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/seedance/jobs/:job_id \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

### `veo_jobs_create` — Veo 영상 작업 접수

Submit an asynchronous Veo video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Veo 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, veo_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 410포인트가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `version` | string | 선택 | 영상 모델 버전. 생략 시 3.1. 등급·해상도·길이·오디오·파일 제약과 요금은 선택 버전별 개발가이드 표를 확인하세요. |
| `prompt` | string | 필수 | 영상 생성 프롬프트, 최대 2,000자 |
| `mode` | string | 선택 | 입력 방식 — 'text'(텍스트만) / 'image'(첫 프레임 이미지 지정) / 'reference'(참조 이미지·영상으로 주체 지정). 기본 text |
| `duration` | integer | 선택 | 영상 길이(초), 전체 버전 범위 4~8. 허용 값과 기본값은 버전·등급별로 다릅니다. |
| `aspect_ratio` | string | 선택 | 출력 화면 비율. 선택 버전·등급·모드에서 허용하는 값만 사용하세요. |
| `resolution` | string | 선택 | 출력 해상도. 전체 버전의 값 목록이며 허용 조합·기본값·요금은 버전별 개발가이드를 따릅니다. |
| `audio` | boolean | 선택 | 오디오 생성 여부. 선택 가능한 버전은 기본 true, 무음 전용 버전은 false, 오디오 필수 버전은 true만 허용합니다. |
| `tier` | string | 선택 | 품질·속도 등급. 지원 등급과 생략 시 기본값은 version과 mode에 따라 다릅니다. |
| `negative_prompt` | string | 선택 | 제외할 요소를 설명하는 텍스트 |
| `seed` | integer | 선택 | 재현성을 위한 시드 값 |
| `idempotency_key` | string | 선택 | 같은 요청의 재전송으로 인한 중복 접수·과금을 막는 고유 키 |
| `image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |
| `last_image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `last_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_2` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_3` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/veo/jobs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file" \
  -F "prompt=값"
```

### `veo_jobs_status` — Veo 영상 작업 상태

Check the status of a Veo video generation job submitted via veo_jobs_create. Veo 영상 작업의 진행 상태를 조회합니다. 완료되면 응답의 result_url(REST 다운로드 주소)로 안내하며, 결과는 완료 후 7일간 유효합니다. 무료입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 작업 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/veo/jobs/:job_id \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

### `kling_jobs_create` — Kling 영상 작업 접수

Submit an asynchronous Kling video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Kling 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, kling_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 190포인트가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `version` | string | 선택 | 영상 모델 버전. 생략 시 3.0. 등급·해상도·길이·오디오·파일 제약과 요금은 선택 버전별 개발가이드 표를 확인하세요. |
| `prompt` | string | 필수 | 영상 생성 프롬프트, 최대 2,000자 |
| `mode` | string | 선택 | 입력 방식 — 'text'(텍스트만) / 'image'(첫 프레임 이미지 지정) / 'reference'(참조 이미지·영상으로 주체 지정). 기본 text |
| `duration` | integer | 선택 | 영상 길이(초), 전체 버전 범위 3~45. 허용 값과 기본값은 버전·등급별로 다릅니다. |
| `aspect_ratio` | string | 선택 | 출력 화면 비율. 선택 버전·등급·모드에서 허용하는 값만 사용하세요. |
| `resolution` | string | 선택 | 출력 해상도. 전체 버전의 값 목록이며 허용 조합·기본값·요금은 버전별 개발가이드를 따릅니다. |
| `audio` | boolean | 선택 | 오디오 생성 여부. 선택 가능한 버전은 기본 true, 무음 전용 버전은 false, 오디오 필수 버전은 true만 허용합니다. |
| `tier` | string | 선택 | 품질·속도 등급. 지원 등급과 생략 시 기본값은 version과 mode에 따라 다릅니다. |
| `negative_prompt` | string | 선택 | 제외할 요소를 설명하는 텍스트 |
| `cfg_scale` | number | 선택 | 프롬프트 반영 강도(0~1), 기본 0.5 |
| `idempotency_key` | string | 선택 | 같은 요청의 재전송으로 인한 중복 접수·과금을 막는 고유 키 |
| `image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |
| `last_image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `last_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_2` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_3` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_4` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_5` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_6` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_7` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_8` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_9` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_10` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_2` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_3` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_4` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |
| `reference_video_url_5` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_video` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/kling/jobs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file" \
  -F "prompt=값"
```

### `kling_jobs_status` — Kling 영상 작업 상태

Check the status of a Kling video generation job submitted via kling_jobs_create. Kling 영상 작업의 진행 상태를 조회합니다. 완료되면 응답의 result_url(REST 다운로드 주소)로 안내하며, 결과는 완료 후 7일간 유효합니다. 무료입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 작업 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/kling/jobs/:job_id \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

### `gemini_jobs_create` — Gemini 영상 작업 접수

Submit an asynchronous Gemini video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Gemini 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, gemini_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 260포인트가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `version` | string | 선택 | 영상 모델 버전. 생략 시 flash. 등급·해상도·길이·오디오·파일 제약과 요금은 선택 버전별 개발가이드 표를 확인하세요. |
| `prompt` | string | 필수 | 영상 생성 프롬프트, 최대 2,000자 |
| `mode` | string | 선택 | 입력 방식 — 'text'(텍스트만) / 'image'(첫 프레임 이미지 지정) / 'reference'(참조 이미지·영상으로 주체 지정). 기본 text |
| `duration` | integer | 선택 | 영상 길이(초), 전체 버전 범위 10~10. 허용 값과 기본값은 버전·등급별로 다릅니다. |
| `aspect_ratio` | string | 선택 | 출력 화면 비율. 선택 버전·등급·모드에서 허용하는 값만 사용하세요. |
| `resolution` | string | 선택 | 출력 해상도. 전체 버전의 값 목록이며 허용 조합·기본값·요금은 버전별 개발가이드를 따릅니다. |
| `audio` | boolean | 선택 | 오디오 생성 여부. 선택 가능한 버전은 기본 true, 무음 전용 버전은 false, 오디오 필수 버전은 true만 허용합니다. |
| `idempotency_key` | string | 선택 | 같은 요청의 재전송으로 인한 중복 접수·과금을 막는 고유 키 |
| `image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |
| `last_image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `last_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_2` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |
| `reference_image_url_3` | file | 선택 | MCP 는 파일의 https URL, REST 는 `reference_image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/gemini/jobs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file" \
  -F "prompt=값"
```

### `gemini_jobs_status` — Gemini 영상 작업 상태

Check the status of a Gemini video generation job submitted via gemini_jobs_create. Gemini 영상 작업의 진행 상태를 조회합니다. 완료되면 응답의 result_url(REST 다운로드 주소)로 안내하며, 결과는 완료 후 7일간 유효합니다. 무료입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 작업 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/gemini/jobs/:job_id \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
