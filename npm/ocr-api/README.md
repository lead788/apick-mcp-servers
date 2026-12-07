# apick-mcp-ocr-api

**Extract text from an image file (OCR).** — APICK 이미지 텍스트 추출(OCR)

이미지 파일에서 텍스트를 추출해 전체 텍스트(full_text)를 반환합니다. 문서 사진, 스캔 이미지, 캡처 화면 등 범용 이미지에 사용합니다. doc_type 을 주면 명함·신분증·등기부등본·영수증·세금계산서·통장·자동차등록증 등 문서 종류를 자동으로 골라 항목별로 뽑아 주고, 주민등록번호·계좌번호·카드번호는 기본으로 가립니다. 주민등록등본·가족관...

stdio MCP bridge for the remote server `https://apick.app/mcp/ocr-api` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-ocr-api": {
      "command": "npx",
      "args": ["-y", "apick-mcp-ocr-api"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/ocr-api` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
