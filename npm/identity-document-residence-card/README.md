# apick-mcp-identity-document-residence-card

**Extract key fields from a Korean residence card, permanent resident card, or overseas Korean...** — APICK 외국인등록증 개인정보 마스킹

외국인등록증·영주증·외국국적동포 국내거소신고증 이미지에서 지정 정보를 추출하고 등록번호 또는 거소신고번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. 한 번에 신분증 한 장이 포함된 PNG 또는 JPEG 이미지만 전달해야 하며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한...

stdio MCP bridge for the remote server `https://apick.app/mcp/identity-document-residence-card` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-identity-document-residence-card": {
      "command": "npx",
      "args": ["-y", "apick-mcp-identity-document-residence-card"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/identity-document-residence-card` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
