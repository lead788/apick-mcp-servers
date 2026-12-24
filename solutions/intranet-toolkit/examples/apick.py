"""APICK Intranet Toolkit — 서버 쪽 연동 예제 (Python 3.9+, 표준 라이브러리만)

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


def summarize_minutes(text):
    """회의록 요약"""
    result = {}
    result["text_summary"] = apick("/rest/llm/text_summary", {"text": text})
    return result


def leave_calendar(year, month):
    """휴가 달력: 해당 월 공휴일"""
    result = {}
    result["holiday_info"] = apick("/rest/holiday_info", {"year": year, "month": month})
    return result


if __name__ == "__main__":
    print("회의록 요약", summarize_minutes(text="오늘 회의에서 다음 분기 일정을 정했습니다."))
    print("휴가 달력: 해당 월 공휴일", leave_calendar(year=2027, month=1))
