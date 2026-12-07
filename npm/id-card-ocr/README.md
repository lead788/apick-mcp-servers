# apick-mcp-id-card-ocr

**OCR for Korean resident ID, driver license, passport and alien registration cards.** — APICK ID Card OCR

주민등록증·운전면허증·여권·외국인등록증 이미지에서 항목을 추출합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/id-card-ocr` (5 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-id-card-ocr": {
      "command": "npx",
      "args": ["-y", "apick-mcp-id-card-ocr"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/id-card-ocr` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
