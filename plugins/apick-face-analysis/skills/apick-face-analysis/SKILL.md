---
name: apick-face-analysis
description: "얼굴 검출·유사도 비교·블러 처리, 신분증+셀프 영상 본인 확인(eKYC). Use when the user asks for: 얼굴인식, 얼굴유사도, 얼굴블러, eKYC, 본인확인. (APICK MCP: Face detection, face similarity, face blur and selfie based identity verification)"
---

# APICK Face Analysis

얼굴 검출·유사도 비교·블러 처리, 신분증+셀프 영상 본인 확인(eKYC).

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-face-analysis https://apick.app/mcp/face-analysis \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `face_detection`, `face_similarity`, `face_blur`, `kyc_verify`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `face_detection` — 이미지 얼굴 인식
- `face_similarity` — 얼굴 유사도 비교
- `face_blur` — 얼굴 모자이크 처리
- `kyc_verify` — eKYC 본인확인

## 입력과 호출 예시

### `face_detection` — 이미지 얼굴 인식

Detect faces in an image and return their coordinates. 이미지 파일에서 얼굴을 인식해 해당 좌표를 반환합니다. use_feature=1 입력 시 얼굴 특징 정보를 함께 반환합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `threshold` | string | 선택 | 얼굴 추출 민감도 (범위: 0 ~ 0.9, 기본값 0.5, 높을수록 정확한 얼굴만 추출) |
| `use_feature` | string | 선택 | 얼굴 특징 정보 포함 여부 (포함: 1, 미포함: 0, 기본값 0) |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/face_detection \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

### `face_similarity` — 얼굴 유사도 비교

Compare the main face in a reference image with the face in another image and return a 0-1 similarity score, a match decision and a level (high/medium/low). Use it to check an ID card photo against a selfie. 기준 사진과 비교 사진의 대표 얼굴이 같은 사람인지 0~1 점수와 판정(is_match)으로 알려줍니다. 신분증 사진과 셀피 대조에 씁니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `threshold` | string | 선택 | 같은 사람으로 판정할 기준 점수 (범위: 0.2 ~ 0.8, 기본값 0.4, 높을수록 엄격) |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |
| `compare_image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `compare_image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/face_similarity \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file" \
  -F "compare_image=@./file"
```

### `face_blur` — 얼굴 모자이크 처리

Detect faces in an image and blur (mosaic) them. 이미지 파일에서 얼굴을 인식해 해당 영역을 모자이크 처리한 이미지(JPEG)를 반환합니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `threshold` | number | 선택 | 얼굴 추출 민감도 (0 ~ 0.9, 기본값 0.5, 작을수록 민감하게 추출) |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/face_blur \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

### `kyc_verify` — eKYC 본인확인

Verify identity with an ID photo and a short selfie video or photo: ID screen-capture/editor detection, real-person liveness (turning the head left and right), and face match against the ID. Requires a single-use capture session from /rest/kyc_session. 신분증 사진과 좌우로 고개를 돌린 짧은 촬영 영상(또는 사진)으로 신분증 위조·화면 캡처, 실제 사람의 움직임, 신분증 얼굴과의 일치를 한 번에 판정합니다. 촬영 세션(/rest/kyc_session) 서명이 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `session` | string | 필수 | 촬영 세션 서명(/rest/kyc_session 발급 → /rest/kyc_seal 서명) |
| `threshold` | number | 선택 | 얼굴 일치 기준 점수 (범위: 0.2 ~ 0.8, 기본값 0.4) |
| `document_image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `document_image` 필드로 파일 업로드(multipart/form-data) |
| `face_video_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `face_video` 필드로 파일 업로드(multipart/form-data) |
| `face_image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `face_image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/kyc_verify \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "document_image=@./file" \
  -F "face_video=@./file" \
  -F "face_image=@./file" \
  -F "session=값"
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
