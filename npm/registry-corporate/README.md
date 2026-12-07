# apick-mcp-registry-corporate

**View and issue a corporate registry certificate in one call.** — APICK 법인 등기 열람·발급

법인등록번호로 열람·발급을 끝내고 PDF 를 돌려줍니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P, 발급(issue) 1700P(PDF 전송 포함). 발급이 실패하면 같은 job_id 로 결과 조회(POST /rest/registry_jobs/:job_id/download)를 호출할 때 접수 때 차감한 금액을 환급합니다. 결과 ...

stdio MCP bridge for the remote server `https://apick.app/mcp/registry-corporate` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-registry-corporate": {
      "command": "npx",
      "args": ["-y", "apick-mcp-registry-corporate"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/registry-corporate` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
