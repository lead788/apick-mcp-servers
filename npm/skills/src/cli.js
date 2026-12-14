#!/usr/bin/env node
// apick-skills — 에이픽 스킬을 Claude Code·에이전트 스킬 폴더에 설치한다. 네트워크·비밀값을 쓰지 않는다.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SKILLS = path.join(ROOT, 'skills');
const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'skills.json'), 'utf8'));
const args = process.argv.slice(2);
const cmd = args[0] || 'help';
const flags = new Set(args.filter(function (a) { return a.indexOf('--') === 0; }));
const VALUE_FLAGS = ['--dir'];
const names = args.slice(1).filter(function (a, i, list) { return a.indexOf('--') !== 0 && VALUE_FLAGS.indexOf(list[i - 1]) === -1; });

function available() { return fs.readdirSync(SKILLS).filter(function (n) { return fs.existsSync(path.join(SKILLS, n, 'SKILL.md')); }).sort(); }
function target() {
	const i = args.indexOf('--dir');
	if (i > 0 && args[i + 1]) return path.resolve(args[i + 1]);
	if (flags.has('--project')) return path.resolve('.claude', 'skills');
	return path.join(os.homedir(), '.claude', 'skills');
}
function info(name) { return index.find(function (row) { return row.skill === name; }) || null; }

if (cmd === 'list') {
	const q = (names[0] || '').toLowerCase();
	available().filter(function (n) { const row = info(n); return !q || n.indexOf(q) !== -1 || (row && String(row.title).toLowerCase().indexOf(q) !== -1); })
		.forEach(function (n) { const row = info(n); console.log(n + (row ? '\t' + row.title.replace(/^APICK /, '') : '\t전체 길잡이')); });
} else if (cmd === 'install') {
	const all = available();
	const pick = flags.has('--all') ? all : names;
	if (!pick.length) { console.error('설치할 스킬 이름을 적거나 --all 을 주세요. 목록: npx apick-skills list'); process.exit(1); }
	const dir = target();
	let done = 0;
	for (const name of pick) {
		if (all.indexOf(name) === -1) { console.error('없는 스킬: ' + name); process.exitCode = 1; continue; }
		const dest = path.join(dir, name);
		fs.mkdirSync(dest, { recursive: true });
		fs.copyFileSync(path.join(SKILLS, name, 'SKILL.md'), path.join(dest, 'SKILL.md'));
		done += 1;
	}
	console.log(done + '개 스킬을 ' + dir + ' 에 설치했습니다. 인증키는 https://apick.app 에서 발급받아 APICK_API_KEY 로 설정하세요.');
} else if (cmd === 'mcp') {
	const row = info(names[0]);
	const url = row ? row.mcp : 'https://apick.app/mcp/all';
	console.log('claude mcp add --transport http ' + (row ? row.skill : 'apick') + ' ' + url + ' --header "Authorization: Bearer $APICK_API_KEY"');
} else {
	console.log('사용법: apick-skills list [검색어] | install <스킬...> [--all] [--project | --dir <폴더>] | mcp <스킬>');
}
