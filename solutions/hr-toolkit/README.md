# APICK HR Toolkit

HR·채용·입사 관리 개발 도구. 신분증 진위, 급여 계좌 확인, 본인 승인 기반 경력·운전 서류, 계약서 서식, 개인정보 가림을 연결합니다.

**도구 16개** · MCP `https://apick.app/mcp/hr-toolkit` · Registry `app.apick/hr-toolkit`

## 이런 화면을 만들 때 씁니다

| 업무 화면 | 하는 일 | 도구 |
| --- | --- | --- |
| 입사자 본인 확인 | 신분증 진위·판독, 실명 대조 | `identi_card1` `identi_card2` `ocr_identi1` `ocr_identi2` `name_rrn_auth` |
| 급여 계좌 등록 | 예금주 대조 | `account_holder_match` `account_realname` `bank_code` |
| 경력·자격 서류(본인 승인) | 입사자 본인이 휴대폰 승인한 서류를 접수·수령 | `req_pkg_career_verification` `get_pkg_career_verification` `req_pkg_driver_hiring_check` `get_pkg_driver_hiring_check` |
| 근로계약·보관 | 서식 작성, 신분증 가림 처리 | `form_list` `form_fields` `form_document` `hide_rrn` |

## 1. 코딩 에이전트에 MCP 연결

```bash
claude mcp add --transport http apick-hr-toolkit https://apick.app/mcp/hr-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-hr-toolkit": {
      "url": "https://apick.app/mcp/hr-toolkit",
      "headers": {"Authorization":"Bearer ${APICK_API_KEY}"}
    }
  }
}
```

인증키는 [apick.app](https://apick.app) 가입 후 발급합니다(가입 시 1,000포인트 무료). `tools/list` 는 키 없이 동작합니다.

## 2. 지시문 붙이기

[AGENTS.md](AGENTS.md) 내용을 프로젝트의 `AGENTS.md` 또는 `CLAUDE.md` 에 붙여 넣으면, 에이전트가 업무 화면에 맞는 도구를 고르고 키·과금·개인정보 규칙을 지키며 코드를 씁니다.

## 3. 스킬로 설치

```bash
npx skills add lead788/apick-mcp-servers --skill apick-hr-toolkit
```
```
/plugin marketplace add lead788/apick-mcp-servers
/plugin install apick-hr-toolkit@apick
```

## 4. 연동 코드

- [examples/apick.mjs](examples/apick.mjs) — Node.js 18+
- [examples/apick.py](examples/apick.py) — Python 3.9+

두 예제 모두 **무료 테스트 경로**로 먼저 실행됩니다(고정 예시 응답, 포인트 차감 없음). 실제 조회는 `APICK_LIVE=1` 로 켭니다.

```bash
APICK_API_KEY=... node examples/apick.mjs
```

연동 가이드: https://apick.app/dev_guide/mcp · [다른 업무 묶음](../README.md)
