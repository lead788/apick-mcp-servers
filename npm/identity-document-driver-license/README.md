# apick-mcp-identity-document-driver-license

**Extract key fields from a Korean driver license image and mask the last 6 digits of the RRN.** — APICK 운전면허증 개인정보 마스킹

운전면허증(주민등록번호 표기형) 이미지에서 지정 정보를 추출하고 주민등록번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

stdio MCP bridge for the remote server `https://apick.app/mcp/identity-document-driver-license` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-identity-document-driver-license": {
      "command": "npx",
      "args": ["-y", "apick-mcp-identity-document-driver-license"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/identity-document-driver-license` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
