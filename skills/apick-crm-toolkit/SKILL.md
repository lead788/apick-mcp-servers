---
name: apick-crm-toolkit
description: "CRM·영업관리 개발 도구. 조건별 기업 검색, 고객사 상세 보강, 소식·채용 신호, 연락처 유효성 검사와 지도 표시를 연결합니다. Use when building or extending: CRM, 영업관리, 리드, 고객관리, 기업검색, 연락처검증. (APICK MCP: CRM and sales ops tools: company search, profiles, news, hiring signals, contact checks)"
---

# APICK CRM Toolkit

CRM·영업관리 개발 도구. 조건별 기업 검색, 고객사 상세 보강, 소식·채용 신호, 연락처 유효성 검사와 지도 표시를 연결합니다.

## 작업 순서

1. 만들 화면을 아래 '업무 화면별 도구'에서 고릅니다. 표에 없는 기능은 있다고 가정하지 말고 사용자에게 알립니다.
2. 키가 연결돼 있지 않으면 MCP 를 연결합니다. 키는 환경변수로만 씁니다.

```bash
claude mcp add --transport http apick-crm-toolkit https://apick.app/mcp/crm-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-crm-toolkit": {
      "url": "https://apick.app/mcp/crm-toolkit",
      "headers": {"Authorization":"Bearer ${APICK_API_KEY}"}
    }
  }
}
```

3. 백엔드에 호출 모듈을 하나만 만들고(타임아웃·오류 처리·키 보관), 화면은 그 모듈을 거치게 합니다.
4. 무료 테스트 경로(`<REST 경로>/test`)로 화면과 오류 처리를 끝낸 뒤 실제 경로로 바꿉니다.

## 업무 화면별 도구

| 업무 화면 | 하는 일 | 도구 |
| --- | --- | --- |
| 리드 발굴 | 업종·지역·반경·규모 조건 검색 | `biz_search` `biz_search_region` `biz_search_nearby` `biz_search_scale` `biz_package_lead` |
| 고객사 상세 | 사업자 상세, 기업 분석, 소식, 채용 신호 | `biz_detail` `biz_package_company` `company_bid_bundle` `corporate_disclosure_bundle` `company_news` `hiring_signal` |
| 연락처 정제 | 이메일·전화 유효성, 스팸 번호 | `check_email_valid` `email_risk_batch` `check_phone_valid` `check_spam_number` |
| 방문 동선·지도 | 주소 정제와 좌표 | `geo_address_cleanup` `geocode` `address_geo_bundle` |

## 지킬 규칙

- 인증키는 서버 환경변수 APICK_API_KEY 로만 읽는다. 브라우저·앱 코드, 저장소, 로그, 대화에 쓰지 않는다. 화면은 자기 백엔드를 부르고 백엔드가 에이픽을 부른다.
- 개발·자동 시험은 무료 테스트 경로(<REST 경로>/test)를 먼저 쓴다. 고정 예시 응답이고 포인트가 차감되지 않는다. 운영 전환은 /test 를 떼는 것뿐이게 만든다.
- 유료 호출 전에 입력 형식을 직접 검사한다. 같은 입력은 업무 화면에서 정한 보관 기간 동안 저장한 결과를 다시 쓴다.
- 응답은 api.success 로 성공을 가린다. 실패하면 error_code 를 기록하고 자동 재시도를 반복하지 않는다.
- 타임아웃을 두고, 상태를 바꾸는 호출(1원 인증, 문서 삭제·확정, 발송류)은 사용자 확인 없이 실행하지 않는다.
- 개인정보는 수집 목적과 동의를 먼저 확인하고 필요한 항목만 저장한다. 로그에는 주민등록번호·계좌번호·신분증 이미지를 남기지 않는다.
- 도구의 입력 이름은 추측하지 말고 tools/list 의 스키마를 따른다.

## 대표 호출

### `biz_search_region` — 지역별 사업자 검색

Search Korean businesses inside an administrative region (province, city/district). 시·도와 시·군·구를 지정해 그 지역의 사업자를 검색합니다. sido 또는 sigungu 를 함께 보냅니다. 조건을 하나 이상 보내야 하며, 여러 조건은 모두 만족하는 사업자만 찾습니다(AND). 결과는 page·per_page·total·total_pages·items[] 로 오고, 상세 정보는 items[].biz_no 로 biz_detail 을 호출합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `keyword` | string | 선택 | 상호명·대표자명·주소·업종 통합 키워드 (예: 강남구 커피) |
| `company_name` | string | 선택 | 회사명(상호) 일부 또는 전체 |
| `ceo_name` | string | 선택 | 대표자명 |
| `biz_no` | string | 선택 | 사업자등록번호 10자리(하이픈 가능) |
| `corp_no` | string | 선택 | 법인등록번호 13자리(하이픈 가능) |
| `sido` | string | 선택 | 시·도 (예: 서울특별시, 경기도) |
| `sigungu` | string | 선택 | 시·군·구 (예: 강남구) |
| `industry` | string | 선택 | 업종명 또는 업종 분류명 (예: 소프트웨어, 요식업) |
| `employees` | string | 선택 | 근로자수 구간 |
| `status` | string | 선택 | 사업자상태 (active 영업·closed 폐업·suspended 휴업) |
| `exclude_status` | string | 선택 | 뺄 상태를 쉼표로 (예: closed,suspended) |
| `sort` | string | 선택 | 정렬 기준 (기본 relevance 관련도) |
| `page` | integer | 선택 | 페이지 번호 (기본 1, 최대 1000) |
| `size` | integer | 선택 | 한 페이지 결과 수 (기본 10, 최대 100) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_search_region \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `check_email_valid` — 이메일 유효성 검사

Validate email syntax, MX availability, and free or disposable domain status. 이메일 형식, MX 수신 가능 여부, 무료·일회용 메일 여부를 검사합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `email` | string | 필수 | 이메일 주소 (예: sample.user@gmail.com) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/check_email_valid \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"email":"<email>"}'
```

### `check_phone_valid` — 전화번호 유효성 검사

Validate and format a phone number and check the carrier and line type. 전화번호 형식 검사와 통신사·회선유형 확인을 함께 제공합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `number` | string | 필수 | 전화번호 (예: 01012341234, 해외는 +국가코드 형식) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/check_phone_valid \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"number":"<number>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드(https://apick.app/dev_guide/mcp)를 참고하세요.
