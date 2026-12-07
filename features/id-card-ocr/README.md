# APICK ID Card OCR

**OCR for Korean resident ID, driver license, passport and alien registration cards.**

주민등록증·운전면허증·여권·외국인등록증 이미지에서 항목을 추출합니다.

- Endpoint: `https://apick.app/mcp/id-card-ocr` (Streamable HTTP)
- Registry: `app.apick/id-card-ocr`
- Tools: **5**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-id-card-ocr https://apick.app/mcp/id-card-ocr \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-id-card-ocr": {
      "url": "https://apick.app/mcp/id-card-ocr",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 5개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `ocr_identi1` | 주민등록증 텍스트 추출(OCR) | Extract key fields from a Korean resident registration card (jumin card) image via OCR. | read |
| `ocr_identi2` | 운전면허증 텍스트 추출(OCR) | Extract key fields from a Korean driver license image via OCR. | read |
| `ocr_identi3` | 여권 텍스트 추출(OCR) | Extract key fields from a passport image via OCR. | read |
| `ocr_identi4` | 주민등록등본 텍스트 추출(OCR) | Extract key fields from a Korean certified copy of resident registration (deungbon) image via OCR. | read |
| `ocr_identi5` | 외국인등록증 텍스트 추출(OCR) | Extract key fields from a Korean alien registration card (residence card) image via OCR. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
