---
name: apick-face-similarity
description: "기준 사진과 비교 사진의 대표 얼굴이 같은 사람인지 0~1 점수와 판정(is_match)으로 알려줍니다. 신분증 사진과 셀피 대조에 씁니다. Use when the user asks for: 얼굴 유사도 비교, face similarity. (APICK MCP: Compare the main face in a reference image with the face in another image and return a 0-1...)"
---

# APICK 얼굴 유사도 비교

기준 사진과 비교 사진의 대표 얼굴이 같은 사람인지 0~1 점수와 판정(is_match)으로 알려줍니다. 신분증 사진과 셀피 대조에 씁니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-face-similarity https://apick.app/mcp/face-similarity \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `face_similarity`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `face_similarity` — 얼굴 유사도 비교

## 입력과 호출 예시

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

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
