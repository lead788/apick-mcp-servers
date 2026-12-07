# apick-mcp-transfer-1won

**Send a 1 KRW verification deposit to a Korean bank account and return the 4-character...** — APICK 1원 인증

대한민국 은행 계좌로 1원을 입금해 적요에 표시되는 인증코드를 반환합니다. 계좌 실소유 확인(1원 인증) 절차에 사용합니다. bank_code 또는 bank_name 중 하나는 입력해야 합니다. 입금통장메모는 자동 생성되며 응답의 입금통장메모 값으로 인증합니다. 응답을 받지 못해 다시 호출할 때는 같은 idempotency_key 를 넣으면 1원을 다...

stdio MCP bridge for the remote server `https://apick.app/mcp/transfer-1won` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-transfer-1won": {
      "command": "npx",
      "args": ["-y", "apick-mcp-transfer-1won"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/transfer-1won` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
