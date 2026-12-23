# APICK Building Register

**Korean building register lookup by address or parcel.**

주소·지번으로 건축물대장(표제부·층별·전유부 등)을 조회하고, 건물 용도·노후·전유면적·지역지구·내진설계·소유자 일치를 예/아니오로 판정합니다. 건축물대장 등본·초본, 토지(임야)대장 등본, 지적도·임야도 등본(PDF)도 이용자 인증 없이 발급합니다.

- Endpoint: `https://apick.app/mcp/building-register` (Streamable HTTP)
- Registry: `app.apick/building-register`
- Tools: **21**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-building-register https://apick.app/mcp/building-register \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-building-register": {
      "url": "https://apick.app/mcp/building-register",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 21개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `bldrgst` | 건축물대장 조회 | Look up a Korean building register by parcel number or lot address. PNU | read |
| `building_use_check` | 건물 용도 확인(주거용·근생 여부) | Check from the Korean building register whether a building or unit is residential (house/apartment) or a neighborhood facility/officetel. | read |
| `building_age_check` | 건물 노후 여부 확인(사용승인 경과 연수) | Check from the Korean building register whether a building is older than a given number of years since use approval (default 30). | read |
| `building_area_check` | 건물 전유면적 확인(기준 면적 이상 여부) | Check from the Korean building register whether a building or unit's exclusive area meets a threshold (default 60 square meters). | read |
| `land_zoning_check` | 지역지구 지정 확인(용도지역·지구·구역) | Check from the Korean building register whether a land parcel has any designated zoning district or zone. | read |
| `building_seismic_check` | 건물 내진설계 적용 확인 | Check from the Korean building register whether a building is recorded as having seismic design applied. | read |
| `building_parking_elevator_check` | 건물 주차·승강기 확인 | Check from the Korean building register whether a building has both parking and elevators. | read |
| `building_profile_autofill` | 매물 정보 자동완성 | Auto-fill Korean building listing fields (floors, households, parking, elevators, structure, approval date) from the building register in one call. PNU | read |
| `pkg_realestate_total_check` | 부동산 통합 조회 패키지 | One-call Korean property report by address: building profile, seismic design, zoning, land and official price, area sale-price trend and jeonse ratio. | read |
| `req_building_register` | 건축물대장 등본 발급 접수 | 건축물대장 등본 발급을 접수합니다. 건물 소유자·면적·용도·사용승인일과 위반건축물 표기 여부를 등본 원문으로 확인할 때 씁니다. 이용자 본인인증 없이 발급 대상 주소로만 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 주소와 대장 구분을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고, 문서가 준비되는 1~2분 뒤... | action |
| `get_building_register` | 건축물대장 등본 발급 결과 | req_building_register | action |
| `req_building_register_cho` | 건축물대장 초본 발급 접수 | 건축물대장 초본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_building_register_cho에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_building_register_cho` | 건축물대장 초본 발급 결과 | req_building_register_cho | action |
| `req_building_owner_match` | 건축물 소유자 일치 확인 접수 | 건축물 소유자 일치 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_building_owner_match에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_building_owner_match` | 건축물 소유자 일치 확인 결과 | req_building_owner_match | action |
| `req_land_register` | 토지(임야)대장 등본 발급 접수 | 토지(임야)대장 등본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_land_register에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_land_register` | 토지(임야)대장 등본 발급 결과 | req_land_register | action |
| `req_cadastral_map` | 지적도 등본 발급 접수 | 지적도 등본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_cadastral_map에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_cadastral_map` | 지적도 등본 발급 결과 | req_cadastral_map | action |
| `req_forest_map` | 임야도 등본 발급 접수 | 임야도 등본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_forest_map에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_forest_map` | 임야도 등본 발급 결과 | req_forest_map | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
