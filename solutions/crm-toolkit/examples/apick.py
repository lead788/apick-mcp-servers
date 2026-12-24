"""APICK CRM Toolkit — 서버 쪽 연동 예제 (Python 3.9+, 표준 라이브러리만)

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


def find_leads(sido, sigungu, industry):
    """지역·업종 리드 검색"""
    result = {}
    result["biz_search_region"] = apick("/rest/biz_search_region", {"sido": sido, "sigungu": sigungu, "industry": industry})
    return result


def clean_contact(email, phone):
    """연락처 저장 전 검사"""
    result = {}
    result["check_email_valid"] = apick("/rest/check_email_valid", {"email": email})
    result["check_phone_valid"] = apick("/rest/check_phone_valid", {"number": phone})
    return result


if __name__ == "__main__":
    print("지역·업종 리드 검색", find_leads(sido="서울특별시", sigungu="강남구", industry="소프트웨어"))
    print("연락처 저장 전 검사", clean_contact(email="user@example.com", phone="01000000000"))
