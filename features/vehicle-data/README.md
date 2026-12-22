# APICK Vehicle Data

**Korean vehicle specs, tolls, EV charging, and fuel prices.**

차종 제원·카탈로그, 부품 적합성, 차대번호 해석, 배출가스·리콜, 통행료·충전소·유가를 조회합니다.

- Endpoint: `https://apick.app/mcp/vehicle-data` (Streamable HTTP)
- Registry: `app.apick/vehicle-data`
- Tools: **16**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-vehicle-data https://apick.app/mcp/vehicle-data \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-vehicle-data": {
      "url": "https://apick.app/mcp/vehicle-data",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 16개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `vehicle_model_info` | 차종별 차량정보 조회 | Look up specifications of a Korean-market vehicle model (passenger cars and motorcycles/scooters) by brand, model name, model year and trim. | read |
| `vehicle_catalog` | 차량목록 조회 | List Korean-market vehicles as flat rows of brand, model, model year and trim, with tire sizes when known. | read |
| `vehicle_parts` | 차량 적용부품 조회 | Look up vehicle parts that fit a Korean-market vehicle by brand, model name and model year. | read |
| `vehicle_part` | 부품 품번 조회 | Look up a vehicle part and the vehicles it fits by OEM part number. OEM | read |
| `vehicle_part_fit` | 차량 부품 적용성 확인 | Check whether an OEM part number fits a specific vehicle using structured fitment data. | read |
| `vehicle_vin` | 차대번호(VIN) 해석 | Decode a 17-character VIN into manufacturer, country, model year and candidate Korean-market vehicles. 17 | read |
| `vehicle_maintenance_kit` | 정비 소모품 키트 조회 | Look up a maintenance consumable parts kit for a Korean-market vehicle in one call. | read |
| `vehicle_emission` | 배출가스 인증정보 조회 | Look up Korean vehicle emission certification details by emission certification number. | read |
| `vehicle_recall` | 자동차 리콜 대상 조회 | Check whether a Korean vehicle is subject to recalls or free repair campaigns by plate number or VIN. | read |
| `vehicle_recall_check` | 리콜·무상점검 대상 확인(예/아니오) | Check whether a Korean vehicle is subject to any recall or free-inspection notice (yes/no with counts). | read |
| `vehicle_tax_calc` | 자동차세 계산 | Calculate the annual Korean automobile tax from vehicle type, displacement, age and business use. | read |
| `toll_fare` | 고속도로 통행료 조회 | Look up Korea Expressway Corporation toll fares between two toll gates for vehicle class 1-5. | read |
| `charging_station` | 전기차 충전소 조회 | Find nearby electric vehicle charging stations by address or coordinates with radius, speed filter, charger counts and status. | read |
| `fuel_price` | 유가 조회 | Look up Opinet average fuel prices in Korea by fuel type, nationwide or by region. | read |
| `vin_decode_check` | 차대번호 해독 확인 | Decode a 17-character VIN into maker, country and model-year code. 17 | read |
| `tire_size_match` | 타이어 규격 일치 확인 | Check whether a tire size matches the vehicle specification for a model. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
