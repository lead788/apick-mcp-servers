"""APICK Commerce Toolkit — 서버 쪽 연동 예제 (Python 3.9+, 표준 라이브러리만)

기본은 무료 테스트 경로(/test)다. 실제 조회는 APICK_LIVE=1 로 켠다(성공한 호출에 포인트 차감).
"""
import json
import os
import urllib.error
import urllib.request

BASE = "https://apick.app"
LIVE = os.environ.get("APICK_LIVE") == "1"


def apick(path, fields):
    key = os.environ.get("APICK_API_KEY")
    if not key:
        raise RuntimeError("APICK_API_KEY 환경변수가 필요합니다.")
    request = urllib.request.Request(
        BASE + path + ("" if LIVE else "/test"),
        data=json.dumps(fields).encode("utf-8"),
        headers={"Authorization": "Bearer " + key, "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            body = json.load(response)
    except urllib.error.HTTPError as error:
        body = json.load(error)
    if not body.get("api", {}).get("success"):
        data = body.get("data") or {}
        raise RuntimeError("%s %s" % (data.get("error_code", ""), data.get("error", "APICK 호출 실패")))
    return body["data"]


def track_order(tracking_number):
    """송장번호로 배송 조회"""
    result = {}
    result["parcel_tracking_auto"] = apick("/rest/parcel_tracking_auto", {"trackingNumber": tracking_number})
    return result


def approve_seller(biz_no, bank_code, account_num, holder_name):
    """입점 심사: 발행 가능 사업자와 정산 계좌 확인"""
    result = {}
    result["biz_invoice_ready"] = apick("/rest/biz_invoice_ready", {"bizno": biz_no})
    result["account_holder_match"] = apick("/rest/account_holder_match", {"bank_code": bank_code, "account_num": account_num, "holder_name": holder_name})
    return result


if __name__ == "__main__":
    print("송장번호로 배송 조회", track_order(tracking_number="000000000000"))
    print("입점 심사: 발행 가능 사업자와 정산 계좌 확인", approve_seller(biz_no="1234567890", bank_code="004", account_num="00000000000000", holder_name="홍길동"))
