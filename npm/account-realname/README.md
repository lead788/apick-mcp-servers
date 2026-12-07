# apick-mcp-account-realname

**Look up the account holder name of a Korean bank account.** — APICK 계좌 예금주 실명 조회

대한민국 은행 계좌의 예금주명을 조회합니다. 송금 전 예금주 확인 등에 사용합니다. bank_code 또는 bank_name 중 하나는 입력해야 합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/account-realname` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-account-realname": {
      "command": "npx",
      "args": ["-y", "apick-mcp-account-realname"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/account-realname` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
