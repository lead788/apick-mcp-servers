# apick-mcp-ocr-identi2

**Extract key fields from a Korean driver license image via OCR.** — APICK 운전면허증 텍스트 추출(OCR)

운전면허증 사진에서 이름, 면허번호, 생년월일 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

stdio MCP bridge for the remote server `https://apick.app/mcp/ocr-identi2` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-ocr-identi2": {
      "command": "npx",
      "args": ["-y", "apick-mcp-ocr-identi2"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/ocr-identi2` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
