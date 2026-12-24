// APICK Intranet Toolkit — 서버 쪽 연동 예제 (Node.js 18+, 의존성 없음)
// 기본은 무료 테스트 경로(/test)다. 실제 조회는 APICK_LIVE=1 로 켠다(성공한 호출에 포인트 차감).
//   APICK_API_KEY=... node apick.mjs
const BASE = 'https://apick.app';
const LIVE = process.env.APICK_LIVE === '1';

export async function apick(path, fields) {
	const key = process.env.APICK_API_KEY;
	if (!key) throw new Error('APICK_API_KEY 환경변수가 필요합니다.');
	const response = await fetch(BASE + path + (LIVE ? '' : '/test'), {
		method: 'POST',
		headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
		body: JSON.stringify(fields),
		signal: AbortSignal.timeout(60000)
	});
	const json = await response.json().catch(function () { return null; });
	if (!json || !json.api || json.api.success !== true) {
		const error = new Error((json && json.data && json.data.error) || 'APICK 호출 실패 (HTTP ' + response.status + ')');
		error.code = json && json.data && json.data.error_code;
		throw error;
	}
	return json.data;
}

// 회의록 요약
export async function summarizeMinutes({ text }) {
	const result = {};
	result.text_summary = await apick("/rest/llm/text_summary", { text: text });
	return result;
}

// 휴가 달력: 해당 월 공휴일
export async function leaveCalendar({ year, month }) {
	const result = {};
	result.holiday_info = await apick("/rest/holiday_info", { year: year, month: month });
	return result;
}

if (process.argv[1] && process.argv[1].endsWith('apick.mjs')) {
	console.log("회의록 요약", await summarizeMinutes({ text: "오늘 회의에서 다음 분기 일정을 정했습니다." }));
	console.log("휴가 달력: 해당 월 공휴일", await leaveCalendar({ year: 2027, month: 1 }));
}
