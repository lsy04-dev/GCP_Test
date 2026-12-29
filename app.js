{
const app = document.getElementById('app'), KEY = 'cdl-study-1'; // KEY를 바꾸면 저장된 기록이 사라진다
const byId = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
const sec = id => SECTIONS[+id.split('-')[0] - 1];
const inSec = s => QUESTIONS.filter(q => sec(q.id) === s);
// ans: {문제id: 맞음?} 문제풀이에서 푼 것만, wrong: {문제id: true} 오답 노트, words: {단어: 뜻}, list/i: 지금 푸는 묶음, exam: 진행 중이거나 끝난 모의고사
let S = { ans: {}, words: {}, list: inSec(SECTIONS[0]).map(q => q.id), i: 0, ord: {}, exam: null };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
if (S.v !== 2) { S.v = 2; S.ans = {}; S.wrong = {}; save(); } // v1 records mixed mock-exam results into ans; they cannot be told apart, so start clean once
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// 문제마다 고른 답과 확인 여부를 기억해서 '이전'으로 돌아가도 그대로 보인다
let uis = {}, openWords = new Set(), wordTab = 'mine', timer = 0, tip = null;

const words = text => tokens(text).map(([w, m]) => m
  ? `<span class="w${S.words[m[0]] ? ' seen' : ''}" role="button" tabindex="0" data-w="${m[0]}">${w}</span>` : w).join('');
const ui = () => uis[S.list[S.i]] ||= { pick: null, checked: false };
function show(i) { S.i = i; if (location.hash === '#study') render(); else location.hash = 'study'; }
function go(list, i = 0) { S.list = list; S.ord = {}; uis = {}; show(i); }
function openQ(id) { const l = QUESTIONS.map(q => q.id); go(l, l.indexOf(id)); }
const wrongIds = () => QUESTIONS.filter(q => S.wrong[q.id]).map(q => q.id);

function vHome() {
  return `<h1>클라우드 리더 문제풀이</h1><p class="soft">모르는 단어를 누르면 뜻이 나와요.</p>
  <div class="acts"><button class="btn" data-act="next">문제 풀기</button></div>
  <div class="nums">${QUESTIONS.map((q, i) => `<button class="${q.id in S.ans ? 'done' : ''}" data-q="${q.id}" aria-label="${i + 1}번${q.id in S.ans ? ', 풀었음' : ''}">${i + 1}</button>`).join('')}</div>`;
}

function vStudy() {
  const id = S.list[S.i], q = byId[id];
  if (!q) return `<h1>문제를 골라 주세요</h1><p>홈에서 풀고 싶은 번호를 누르면 돼요.</p><div class="acts"><a class="btn" href="#home">홈으로 가기</a></div>`;
  const ord = S.ord[id] ||= shuffle([0, 1, 2, 3]), u = ui();
  const opt = k => { const mine = k === u.pick, c = u.checked ? (k === 0 ? ' good' + (mine ? ' mine' : '') : mine ? ' bad' : '') : mine ? ' sel' : '';
    return `<div class="opt${c}" data-pick="${k}"><button class="pick" aria-pressed="${mine}" aria-label="고르기: ${q.a[k][0]}"><i></i></button><div lang="en">${words(q.a[k][0])}</div></div>`; };
  return `<div class="quiz"><div class="top"><span>${S.i + 1} / ${S.list.length}</span></div>
  <div class="stem" lang="en">${words(q.q[0])}</div>
  <div class="opts">${ord.map(opt).join('')}</div>
  ${u.checked ? `<div class="why" role="status"><h2>${u.pick === 0 ? '정답이에요' : u.pick === null ? '답을 고르지 않았어요' : '오답이에요'}</h2>
    <p>${q.e}</p><p>정답 신호: <mark lang="en">${q.s[0]}</mark><br>${q.s[1]}</p>
    <h2>해석</h2><p>${q.q[1]}</p><ul>${ord.map(k => `<li class="${k ? '' : 'a'}">${q.a[k][1]}${k ? '' : ' (정답)'}</li>`).join('')}</ul></div>` : ''}</div>
  <div class="foot"><div><button class="btn" data-act="back"${S.i ? '' : ' disabled'}>이전</button><button class="btn" data-act="check"${u.checked ? ' disabled' : ''}>정답 확인</button><button class="btn" data-act="fwd"${S.i + 1 < S.list.length ? '' : ' disabled'}>다음</button></div></div>`;
}

const left = () => Math.max(0, S.exam.end - Date.now());
const clock = () => { const t = Math.ceil(left() / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };

function vExam() {
  const E = S.exam;
  if (!E) return `<h1>모의고사</h1><p>50문항을 90분 안에 풀어요. 과목 비율은 실제 시험과 비슷하게 섞여요.</p><p>실제 시험처럼 단어 뜻과 해석은 나오지 않아요. 끝나면 틀린 문제가 오답 노트에 들어가요.</p><div class="acts"><button class="btn" data-act="start">시작하기</button></div>`;
  if (E.done) {
    const bad = examBad(), ok = E.ids.length - bad.length;
    return `<h1>모의고사 결과</h1><div class="score">${Math.round(ok / E.ids.length * 100)}점</div><p>${E.ids.length}문제 중 ${ok}개 맞혔어요.</p>
    ${bad.length ? `<h2 style="margin-top:28px">틀린 문제</h2><div class="nums">${bad.map((id, i) => `<button data-bad="${i}" aria-label="${E.ids.indexOf(id) + 1}번 다시 풀기">${E.ids.indexOf(id) + 1}</button>`).join('')}</div>` : ''}
    <div class="acts" style="margin-top:28px"><button class="btn" data-act="start">새 모의고사</button></div>`;
  }
  const id = E.ids[E.i];
  return `<div class="quiz"><div class="top"><span>${E.i + 1} / ${E.ids.length}</span><span>남은 시간 <span id="clock">${clock()}</span></span></div>
  <div class="stem" lang="en">${byId[id].q[0]}</div>
  <div class="opts" lang="en">${E.ord[id].map(k => `<div class="opt${E.pick[id] === k ? ' sel' : ''}" data-epick="${k}"><button class="pick" aria-pressed="${E.pick[id] === k}" aria-label="고르기: ${byId[id].a[k][0]}"><i></i></button><div>${byId[id].a[k][0]}</div></div>`).join('')}</div>
  <div class="nums" style="margin-top:28px">${E.ids.map((x, j) => `<button data-jump="${j}" class="${x in E.pick ? 'done' : ''}${j === E.i ? ' now' : ''}" aria-label="${j + 1}번으로 이동">${j + 1}</button>`).join('')}</div></div>
  <div class="foot"><div><button class="btn" data-act="eback"${E.i ? '' : ' disabled'}>이전</button><button class="btn" data-act="end">제출하기</button><button class="btn" data-act="efwd"${E.i + 1 < E.ids.length ? '' : ' disabled'}>다음</button></div></div>`;
}
function startExam() {
  const ids = shuffle(SECTIONS.flatMap(s => shuffle(inSec(s)).slice(0, s.w / 2).map(q => q.id)));
  S.exam = { ids, i: 0, pick: {}, end: Date.now() + 90 * 60e3, ord: Object.fromEntries(ids.map(id => [id, shuffle([0, 1, 2, 3])])) };
}
const examBad = () => S.exam.ids.filter(id => S.exam.pick[id] !== 0);
function endExam() { S.exam.done = true; for (const id in S.exam.pick) if (S.exam.pick[id] !== 0) S.wrong[id] = true; }
function askEnd() {
  const rest = S.exam.ids.length - Object.keys(S.exam.pick).length;
  document.getElementById('ask-text').textContent = rest ? `아직 풀지 않은 문제가 ${rest}개 있어요.` : '모든 문제를 풀었어요.';
  document.getElementById('ask').showModal();
}

function vWrong() {
  const l = wrongIds();
  return `<h1>오답 노트</h1>` + (l.length
    ? `<p>${l.length}문제가 남았어요. 다시 맞히면 여기서 빠져요.</p><div class="acts"><button class="btn" data-act="wrong">오답만 풀기</button></div><ul class="list">${l.map(id => `<li><button data-wq="${id}"><span lang="en">${byId[id].q[0]}</span></button></li>`).join('')}</ul>`
    : `<p>아직 틀린 문제가 없어요. 문제를 풀다 틀리면 자동으로 여기 모여요.</p><div class="acts"><a class="btn" href="#home">문제 풀러 가기</a></div>`);
}

const wordSet = () => wordTab === 'mine' ? S.words : TERMS;
function vWords() {
  const d = wordSet(), mine = wordTab === 'mine', ks = Object.keys(d).filter(k => k !== 'Google Cloud');
  if (mine) ks.reverse();
  return `<h1>단어장</h1><p>뜻을 먼저 떠올려 보고, 눌러서 확인하세요.</p>
  <div class="acts"><button class="btn" data-tab="mine" aria-pressed="${mine}">누른 단어</button><button class="btn" data-tab="terms" aria-pressed="${!mine}">필수 용어</button><button class="btn" data-act="all"${ks.length ? '' : ' disabled'}>${openWords.size ? '뜻 가리기' : '뜻 보기'}</button></div>
  ${ks.length ? `<div class="words">${ks.map(k => `<button class="word${openWords.has(k) ? ' open' : ''}" data-word="${k}" aria-label="${k}${openWords.has(k) ? ': ' + d[k] : ', 뜻 보기'}"><b lang="en">${k}</b><span>${d[k]}</span></button>`).join('')}</div>` : '<p class="soft">문제를 풀면서 누른 단어가 여기 자동으로 모여요.</p>'}`;
}

const VIEWS = { home: vHome, study: vStudy, exam: vExam, wrong: vWrong, words: vWords };
function render(top = true) {
  hideTip();
  document.getElementById('ask').close();
  if (S.exam && !S.exam.done && !left()) { endExam(); save(); }
  const h = location.hash.slice(1), v = VIEWS[h] ? h : 'home';
  app.innerHTML = VIEWS[v]();
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  clearInterval(timer);
  if (v === 'exam' && S.exam && !S.exam.done) timer = setInterval(() => { if (!left()) render(); else document.getElementById('clock').textContent = clock(); }, 1000);
  if (top) scrollTo(0, 0);
}

function hideTip() { tip?.remove(); tip = null; document.querySelectorAll('.w.on').forEach(e => e.classList.remove('on')); }
function showTip(el) {
  hideTip();
  const k = el.dataset.w, ko = TERMS[k] || WORDS[k];
  S.words[k] = ko; save();
  document.querySelectorAll('.w').forEach(e => e.dataset.w === k && e.classList.add('seen'));
  el.classList.add('on');
  tip = document.createElement('div'); tip.className = 'tip'; tip.setAttribute('role', 'status');
  const b = document.createElement('b'); b.textContent = k; b.lang = 'en'; tip.append(b, ko);
  document.body.append(tip);
  const r = el.getClientRects()[0], t = tip.getBoundingClientRect(), above = r.top - t.height - 8;
  tip.style.left = Math.max(12, Math.min(r.left, document.documentElement.clientWidth - t.width - 12)) + scrollX + 'px';
  tip.style.top = (above > 8 ? above : r.bottom + 8) + scrollY + 'px';
}

const ACT = {
  next() { openQ((QUESTIONS.find(q => !(q.id in S.ans)) || QUESTIONS[0]).id); },
  check() { const u = ui(); u.checked = true; const id = S.list[S.i]; S.ans[id] = u.pick === 0; if (S.ans[id]) delete S.wrong[id]; else S.wrong[id] = true; render(false); },
  fwd() { show(S.i + 1); },
  back() { show(S.i - 1); },
  start() { startExam(); render(); },
  eback() { S.exam.i--; render(); },
  efwd() { S.exam.i++; render(); },
  end() { askEnd(); },
  cancel() { document.getElementById('ask').close(); },
  submit() { endExam(); render(); },
  wrong() { go(wrongIds()); },
  all() { openWords = new Set(openWords.size ? [] : Object.keys(wordSet())); render(false); }
};
const refocus = s => app.querySelector(s)?.focus({ preventScroll: true });

document.addEventListener('click', e => {
  const w = e.target.closest('.w');
  if (w) { if (w.classList.contains('on')) hideTip(); else showTip(w); return; }
  hideTip();
  const el = e.target.closest('[data-act],[data-q],[data-pick],[data-epick],[data-jump],[data-bad],[data-wq],[data-tab],[data-word]');
  if (!el || el.disabled) return;
  const d = el.dataset;
  if (d.act) ACT[d.act]();
  else if (d.q) openQ(d.q);
  else if (d.wq) { const l = wrongIds(); go(l, l.indexOf(d.wq)); }
  else if (d.pick) { const u = ui(); if (u.checked) return; u.pick = +d.pick; render(false); refocus('.sel .pick'); }
  else if (d.epick) { S.exam.pick[S.exam.ids[S.exam.i]] = +d.epick; render(false); refocus('.sel .pick'); }
  else if (d.jump) { S.exam.i = +d.jump; render(); }
  else if (d.bad) go(examBad(), +d.bad);
  else if (d.tab) { wordTab = d.tab; openWords = new Set(); render(false); }
  else if (d.word) { openWords.has(d.word) ? openWords.delete(d.word) : openWords.add(d.word); render(false); refocus(`[data-word="${d.word}"]`); }
  save();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') return hideTip();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.w')) { e.preventDefault(); return showTip(e.target); }
  if (/^[1-4]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) app.querySelectorAll('.opt')[e.key - 1]?.click();
});
addEventListener('hashchange', () => { render(); });
render();
}
