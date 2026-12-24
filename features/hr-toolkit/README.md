# APICK HR Toolkit

**HR and onboarding tools: ID verification, account check, career documents, forms.**

HR·채용·입사 관리 개발 도구. 신분증 진위, 급여 계좌 확인, 본인 승인 기반 경력·운전 서류, 계약서 서식, 개인정보 가림을 연결합니다.

- Endpoint: `https://apick.app/mcp/hr-toolkit` (Streamable HTTP)
- Registry: `app.apick/hr-toolkit`
- Tools: **16**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-hr-toolkit https://apick.app/mcp/hr-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-hr-toolkit": {
      "url": "https://apick.app/mcp/hr-toolkit",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 16개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `identi_card1` | [Text] 주민등록증 진위 확인 | Verify the authenticity of a Korean resident registration card (jumin-deungnokjeung) using text input. | read |
| `identi_card2` | [Text] 운전면허증 진위 확인 | Check Korean driver license number and personal details. ghost_num is optional: when sent (6 letters/digits), the match decision also covers the printed ghost(serial) number. | read |
| `ocr_identi1` | 주민등록증 텍스트 추출(OCR) | Extract key fields from a Korean resident registration card (jumin card) image via OCR. | read |
| `ocr_identi2` | 운전면허증 텍스트 추출(OCR) | Extract key fields from a Korean driver license image via OCR. | read |
| `name_rrn_auth` | 성명/주민등록번호 실명확인 | Verify that a Korean name and resident registration number (RRN) match a real registered person. | read |
| `account_holder_match` | 계좌 예금주 일치 확인 | Check whether a given name matches the account holder name returned by Korean bank real-name verification. | read |
| `account_realname` | 계좌 예금주 실명 조회 | Look up the account holder name of a Korean bank account. | read |
| `bank_code` | 은행코드 조회 | List Korean bank codes and names. | read |
| `req_pkg_career_verification` | 경력 검증 패키지 인증 요청 | 경력 검증 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_career_verification에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나... | action |
| `get_pkg_career_verification` | 경력 검증 패키지 결과 | req_pkg_career_verification | action |
| `req_pkg_driver_hiring_check` | 운전직 채용 패키지 인증 요청 | 운전직 채용 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_driver_hiring_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나... | action |
| `get_pkg_driver_hiring_check` | 운전직 채용 패키지 결과 | req_pkg_driver_hiring_check | action |
| `form_list` | 서식 목록 | List the Korean form documents that form_document can generate, with category, purpose, field counts, and availability status (free, no charge). | read |
| `form_fields` | 서식 필드 정의 | Show the input fields of one Korean form document: key, label, type, required, example (free, no charge). | read |
| `form_document` | 서식 자동작성 | Generate a Korean business form (contract, certificate, application) from free-form text or explicit fields and return it as PDF, DOCX, HWPX, RTF, HTML, Markdown, TXT, JSON, or XLSX. | read |
| `hide_rrn` | 개인정보 마스킹(주민등록번호) | Mask resident registration numbers found in an image and return the masked image. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
