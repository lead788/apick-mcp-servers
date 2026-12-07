# apick-mcp-identi-card-image1

**Verify the authenticity of a Korean resident registration card from an image or PDF file.** — APICK [Image/PDF] 주민등록증 진위 확인

주민등록증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

stdio MCP bridge for the remote server `https://apick.app/mcp/identi-card-image1` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-identi-card-image1": {
      "command": "npx",
      "args": ["-y", "apick-mcp-identi-card-image1"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/identi-card-image1` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
