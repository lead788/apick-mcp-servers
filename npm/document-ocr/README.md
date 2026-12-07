# apick-mcp-document-ocr

**General text OCR, business registration document OCR and card photo OCR.** — APICK Document OCR

이미지 문자 인식, 사업자 서류 판독, 결제카드 사진 판독(번호 일부 가림).

stdio MCP bridge for the remote server `https://apick.app/mcp/document-ocr` (3 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-document-ocr": {
      "command": "npx",
      "args": ["-y", "apick-mcp-document-ocr"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/document-ocr` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
