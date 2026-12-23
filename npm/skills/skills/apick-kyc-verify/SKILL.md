---
name: apick-kyc-verify
description: "신분증 사진과 좌우로 고개를 돌린 짧은 촬영 영상(또는 사진)으로 신분증 위조·화면 캡처, 실제 사람의 움직임, 신분증 얼굴과의 일치를 한 번에 판정합니다. 촬영 세션(/rest/kyc_session) 서명이 필요합니다. Use when the user asks for: eKYC 본인확인, kyc verify. (APICK MCP: Verify identity with an ID photo and a short selfie video or photo: ID screen-capture/editor..)"
---

# APICK eKYC 본인확인

신분증 사진과 좌우로 고개를 돌린 짧은 촬영 영상(또는 사진)으로 신분증 위조·화면 캡처, 실제 사람의 움직임, 신분증 얼굴과의 일치를 한 번에 판정합니다. 촬영 세션(/rest/kyc_session) 서명이 필요합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-kyc-verify https://apick.app/mcp/kyc-verify \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `kyc_verify`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `kyc_verify` — eKYC 본인확인

## 입력과 호출 예시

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
