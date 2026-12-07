# APICK Face Analysis

**Face detection, face similarity, face blur and selfie based identity verification.**

얼굴 검출·유사도 비교·블러 처리, 신분증+셀프 영상 본인 확인(eKYC).

- Endpoint: `https://apick.app/mcp/face-analysis` (Streamable HTTP)
- Registry: `app.apick/face-analysis`
- Tools: **4**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-face-analysis https://apick.app/mcp/face-analysis \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-face-analysis": {
      "url": "https://apick.app/mcp/face-analysis",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 4개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `face_detection` | 이미지 얼굴 인식 | Detect faces in an image and return their coordinates. | read |
| `face_similarity` | 얼굴 유사도 비교 | Compare the main face in a reference image with the face in another image and return a 0-1 similarity score, a match decision and a level (high/medium/low). Use it to check an ID card photo against a selfie. | read |
| `face_blur` | 얼굴 모자이크 처리 | Detect faces in an image and blur (mosaic) them. | read |
| `kyc_verify` | eKYC 본인확인 | Verify identity with an ID photo and a short selfie video or photo: ID screen-capture/editor detection, real-person liveness (turning the head left and right), and face match against the ID. Requires a single-use... | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
