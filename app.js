{
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const A = ['บางกระทุ่ม', 'บางระกำ', 'พรหมพิราม', 'เมืองพิษณุโลก', 'วังทอง', 'วัดโบสถ์', 'เนินมะปราง', 'นครไทย', 'ชาติตระการ'];
const MS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const G = { for: { n: 'พื้นที่ป่า', d: 'ป่าอนุรักษ์และป่าสงวนแห่งชาติ', c: '#2f7d57' }, agr: { n: 'พื้นที่เกษตร', d: 'พื้นที่เกษตร ไม่รวมเขต ส.ป.ก.', c: '#b9770e' }, spk: { n: 'เขต ส.ป.ก.', d: 'เขตปฏิรูปที่ดิน มีเป้าหมายแยก', c: '#76579b' }, all: { n: 'ทุกพื้นที่', d: 'พื้นที่ป่า พื้นที่เกษตร และเขต ส.ป.ก.', c: '#2c6590' } };
const KG = Object.keys(G), K3 = ['for', 'agr', 'spk'], POLICY = 2027, LY = [2022, 2023, 2024, 2025, 2026, 2027];
const T0 = Date.UTC(2022, 0, 1), DAY = 864e5;
const di = (y, m, d) => Math.round((Date.UTC(y, m - 1, d) - T0) / DAY);
const pi = (i) => { const t = new Date(T0 + i * DAY); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };
const dim = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
let LAST = 0, C = [];
const th = (i) => { const [y, m, d] = pi(i); return `${d} ${MS[m - 1]} ${y + 543}`; };
const yr = (i) => pi(i)[0], be = (y) => y + 543;
const n0 = (x) => x.toLocaleString('en-US'), n1 = (x) => x.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fl = (x) => Math.floor(x + 1e-9);
const back = (i, k) => { const [y, m, d] = pi(i); return di(y - k, m, Math.min(d, dim(y - k, m))); };

/* ยอดสะสมรายวัน แยกอำเภอและประเภทพื้นที่ · รับข้อมูลเริ่มต้นหรือข้อมูลล่าสุดจากหลังบ้าน */
function load(d) {
  LAST = d.last ? di(...d.last) : di(2026, 12, 24); C = A.map(() => Array.from({ length: 6 }, () => new Int32Array(LAST + 2)));
  const f = Array.isArray(d.rows[0]) ? d.rows.flat() : d.rows; for (let i = 0; i < f.length; i += 4) if (f[i] <= LAST) C[f[i + 1]][f[i + 2]][f[i] + 1] += f[i + 3];
  C.flat().forEach((v) => { for (let i = 1; i < v.length; i++) v[i] += v[i - 1]; });
}
let NOW = API.saved() || DATA; load(NOW);

let OFF = false;
const S = { a1: 0, a2: 0, b1: 0, b2: 0, amp: -1, base: {}, pct: 10, g: 'all', c1: 0, c2: 0, yt: 'own', admin: false, ys: new Set([2022, 2023, 2024, 2025, 2026]) };
const W0 = { m1: 1, d1: 1, m2: 5, d2: 31 }; let WN = { ...W0 };
/* ร้อยละที่ต้องลดลงของเป้าหมายปี 2570 (admin ตั้งจากหลังบ้าน 10–50 ค่าเริ่มต้น 10) */
const okP = (v) => Number.isInteger(v) && v >= 10 && v <= 50; let PP = okP(NOW.pct) ? NOW.pct : 10; const PQ = () => 1 - PP / 100;
if (NOW.win) WN = NOW.win;
const win = (y) => [di(y, WN.m1, Math.min(WN.d1, dim(y, WN.m1))), di(y, WN.m2, Math.min(WN.d2, dim(y, WN.m2)))];
const wl = () => `${WN.d1} ${MS[WN.m1 - 1]} – ${WN.d2} ${MS[WN.m2 - 1]}`;
const setWin = (y) => { const [a, b] = win(y); S.a1 = a; S.a2 = a <= LAST ? Math.min(b, LAST) : b; };
const setB = () => { if (S.a1 <= LAST) { S.c1 = S.a1; S.c2 = Math.min(S.a2, LAST); } else { const [a, b] = win(win(yr(LAST))[0] <= LAST ? yr(LAST) : yr(LAST) - 1); S.c1 = a; S.c2 = Math.min(b, LAST); } const k = back(S.c1, 1) >= 0 ? 1 : -1; S.b1 = back(S.c1, k); S.b2 = back(S.c2, k); };
const home = () => { S.amp = -1; S.g = 'all'; S.pct = PP; S.base = {}; setWin(win(POLICY)[0] <= LAST ? POLICY : 2026); };
home(); setB(); if (win(POLICY)[0] <= LAST) S.ys.add(POLICY);
const lands = (g) => ({ for: [0, 1], agr: [2], spk: [3], all: [0, 1, 2, 3] })[g];
function cnt(a, b, g, amp = S.amp) {
  a = Math.max(0, a); b = Math.min(LAST, b); if (b < a) return 0;
  let t = 0; for (const x of amp < 0 ? A.keys() : [amp]) for (const l of lands(g)) t += C[x][l][b + 1] - C[x][l][a];
  return t;
}
const fut = () => S.a1 > LAST, end = () => fut() ? S.a2 : Math.min(S.a2, LAST), ty = () => yr(S.a2), locked = () => ty() === POLICY, pct = () => locked() ? PP : S.pct;
const shf = (i, y) => back(i, ty() - y);
const okY = (b, y = ty()) => { const a = back(shf(S.a1, y), y - b); return b !== y && a >= 0 && a <= LAST; };
const dflt = (y) => [y - 3, y - 2, y - 1];
const bys = (y = ty()) => (y === POLICY ? dflt(POLICY) : S.base[y] || dflt(y)).filter((b) => okY(b, y)).sort();
const mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const part = () => bys().some((y) => back(end(), ty() - y) > LAST);
function calc(g, amp = S.amp, y = ty()) {
  const a = shf(S.a1, y), f = a > LAST, e = f ? shf(S.a2, y) : Math.min(shf(end(), y), LAST), B = bys(y), cur = cnt(a, e, g, amp), ys = B.map((b) => cnt(back(a, y - b), back(e, y - b), g, amp));
  const q = 1 - (y === POLICY ? PP : pct()) / 100, b = mean(ys), t = b === null ? null : b * q, w = win(y);
  const fb = mean(B.map((x) => cnt(...win(x), g, amp))), ft = fb === null ? null : fb * q, sc = cnt(w[0], Math.min(e, w[1]), g, amp);
  return { cur, ys, b, t, ft, sc, st: stat(cur, t, b, f), use: ft ? sc / ft * 100 : null, done: !f && e >= w[1], n: B.length };
}
const stat = (cur, t, b, f) => f ? ['z', 'รอข้อมูล'] : b === null ? ['z', 'ไม่มีปีฐาน'] : cur <= t + 1e-9 ? ['g', '▼ อยู่ในเป้า'] : cur <= b ? ['y', '● เฝ้าระวัง'] : ['r', '▲ เกินเป้า'];
const diff = (c, b, d = 1) => { if (b === null) return 'ไม่มีปีฐาน'; const x = c - b, f = d ? n1 : n0; if (Math.abs(x) < .05) return '● เท่าเดิม'; return `${x > 0 ? '▲ เพิ่มขึ้น' : '▼ ลดลง'} ${f(Math.abs(x))} จุด (${b ? n1(Math.abs(x / b * 100)) + '%' : 'จาก 0'})`; };
const area = () => S.amp < 0 ? 'ทั้งจังหวัด 9 อำเภอ' : 'อำเภอ' + A[S.amp];
const rng = (a, b) => `${th(a)} – ${th(b)}`;
const rs = (a, b) => { const [y, m, d] = pi(a); return y === yr(b) ? `${d} ${MS[m - 1]} – ${th(b)}` : rng(a, b); };
const tag = (s) => `<span class="tag ${s[0]}">${s[1]}</span>`;
const baseTxt = () => bys().map(be).join(', ') || 'ยังไม่ได้เลือก';

/* ตัวควบคุม */
function dsel(id, key, ymax) {
  const box = $('#' + id), [y, m, d] = pi(S[key]), o = (v, t, on) => `<option value="${v}"${on ? ' selected' : ''}>${t}</option>`;
  const nm = { a1: 'วันเริ่มต้น', a2: 'วันสิ้นสุด', c1: 'วันเริ่มต้นของช่วงที่ต้องการดู', c2: 'วันสิ้นสุดของช่วงที่ต้องการดู', b1: 'วันเริ่มต้นของช่วงที่นำมาเทียบ', b2: 'วันสิ้นสุดของช่วงที่นำมาเทียบ' }[key];
  box.innerHTML = `<select id="${id}d" aria-label="วัน ${nm}">${Array.from({ length: dim(y, m) }, (_, i) => o(i + 1, i + 1, i + 1 === d)).join('')}</select><select id="${id}m" aria-label="เดือน ${nm}">${MS.map((t, i) => o(i + 1, t, i + 1 === m)).join('')}</select><select id="${id}y" aria-label="ปี ${nm}">${Array.from({ length: ymax - 2021 }, (_, i) => o(2022 + i, 2565 + i, 2022 + i === y)).join('')}</select>`;
  box.onchange = () => {
    const [D, M, Y] = $$('select', box).map((s) => +s.value); S[key] = di(Y, M, Math.min(D, dim(Y, M)));
    const p = key[0], other = key[1] === '1' ? p + '2' : p + '1';
    if (S[p + '1'] > S[p + '2']) S[other] = other[1] === '2' ? di(yr(S[key]), 12, 31) : di(yr(S[key]), 1, 1);
    if (p === 'a' && S.a2 - S.a1 > 365) { S[other] = key === 'a1' ? S.a1 + 364 : S.a2 - 364; say('ช่วงติดตามยาวได้ไม่เกิน 1 ปี ระบบปรับวันอีกด้านให้แล้ว'); }
    if (p === 'a') setB(); render();
  };
}
$('#yrs').innerHTML = LY.map((y) => `<button class="chip" data-y="${y}">ปี ${be(y)}</button>`).join('');
$('#yrs').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; setYear(+b.dataset.y); };
const setYear = (y) => { setWin(y); setB(); render(); };
$$('.ysel').forEach((x) => { x.innerHTML = LY.map((y) => `<option value="${y}">ปี ${be(y)}</option>`).join(''); x.onchange = () => setYear(+x.value); });
$('#cy').onclick = (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; const y = +b.dataset.y; S.ys.has(y) ? S.ys.delete(y) : S.ys.add(y); render(); };
$('#amp').innerHTML = '<option value="-1">ทั้งจังหวัด (9 อำเภอ)</option>' + A.map((a, i) => `<option value="${i}">${a}</option>`).join('');
$('#amp').onchange = (e) => { S.amp = +e.target.value; render(); };
$('#mamp').innerHTML = $('#amp').innerHTML; $('#mamp').onchange = (e) => { S.amp = +e.target.value; render(); };
$('#tg').onchange = (e) => { S.pct = +e.target.value; render(); };
$('#base').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (locked()) return; const y = +b.dataset.y, v = bys(); S.base[ty()] = v.includes(y) ? v.filter((x) => x !== y) : [...v, y]; render(); };

$('#yt').onclick = (e) => { const b = e.target.closest('button'); if (b) { S.yt = b.dataset.v; render(); } };
$$('.mg').forEach((x) => { x.onclick = (e) => { const b = e.target.closest('button'); if (b) { S.g = b.dataset.g; render(); } }; });
$('#rst').onclick = () => { home(); setB(); render(); say('คืนตัวกรองเป็นค่าเริ่มต้นแล้ว'); };
const pickAmp = (i) => { S.amp = S.amp === i ? -1 : i; render(); };
$('#s1').onclick = (e) => { const b = e.target.closest('.tile'); if (b) pickAmp(+b.dataset.i); };
$('#map').onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) pickAmp(+b.dataset.i); };
const NAV = [['s0', 'เป้าปี 2570', '<path d="M6 21V4h11l-2 4 2 4H6"/>'], ['filter', 'ตัวกรอง', '<path d="M4 6h16M7 12h10M10 18h4"/>'], ['s1', 'ภาพรวม', '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>'], ['s2', 'แนวโน้ม', '<path d="M4 18l5-6 4 3 7-9"/>'], ['s8', 'ทุกอำเภอ', '<path d="M5 5v14M5 7h13M5 12h8M5 17h5"/>'], ['s6', 'ตารางอำเภอ', '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 10h18M9 4v16"/>'], ['s7', 'รายปี', '<path d="M4 20h16M6 16v-5M12 16V5M18 16v-8"/>'], ['s4', 'เทียบช่วงเวลา', '<path d="M7 20V9M12 20V4M17 20v-7"/>'], ['s5', 'แผนที่', '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>']];
$('#rail').innerHTML = NAV.map((x) => `<a href="#${x[0]}" aria-label="${x[1]}" title="${x[1]}"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${x[2]}</svg></a>`).join('');
$('#dock').innerHTML = NAV.map((x) => `<a href="#${x[0]}">${x[1]}</a>`).join('') + '<button id="rep">รายงาน PDF</button>';
const STF = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
$('#rail').insertAdjacentHTML('beforeend', `<button class="stf" title="เจ้าหน้าที่" aria-label="เจ้าหน้าที่">${STF}</button>`);
$('#dock').insertAdjacentHTML('beforeend', `<button class="stf">${STF}<span>เจ้าหน้าที่</span></button>`);
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$('#rail a,#dock a').forEach((a) => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-25% 0px -65%' });
NAV.forEach((x) => io.observe($('#' + x[0])));
const exb = () => ['JPG', 'PDF'].map((t) => `<button data-t="${t}">${t}</button>`).join('');
/* บัญชีและเครื่องมือ admin */
/* Excel: อยู่ในหน้าต่าง admin ที่เดียว ไม่มีปุ่มบนหน้าเว็บ */
function showXls() {
  const op = (v, t, on) => `<option value="${v}"${on ? ' selected' : ''}>${t}</option>`, keep = $('#xt').value || 's6';
  $('#xy').innerHTML = LY.map((y) => op(y, `ปี ${be(y)}`, y === ty())).join(''); $('#xa').innerHTML = op(-1, 'ทั้งจังหวัด 9 อำเภอ', S.amp < 0) + A.map((a, i) => op(i, a, i === S.amp)).join(''); $('#xg').innerHTML = ['all', ...K3].map((g) => op(g, G[g].n, g === S.g)).join('');
  $('#xt').innerHTML = RO.filter((v) => $('#' + v)).map((v) => op(v, $('#' + v).dataset.t, v === keep)).join(''); xlsNote();
}
const xlsNote = () => { const id = $('#xt').value; $('#xm').textContent = id === 's0' ? `หัวข้อนี้ล็อกปี 2570 ทั้งจังหวัด ไม่เปลี่ยนตามตัวเลือกด้านบน` : id === 's4' ? `${rs(S.c1, S.c2)} เทียบกับ ${rs(S.b1, S.b2)}` : `${area()} · ${rng(S.a1, end())} · ปีฐาน ${baseTxt()}`; };
$('#adm').addEventListener('change', (e) => { const t = e.target, v = t.value; $('#xs').textContent = ''; if (t.id === 'xt') return xlsNote(); if (t.id === 'xy') setYear(+v); else if (t.id === 'xa') { S.amp = +v; render(); } else if (t.id === 'xg') { S.g = v; render(); } else return; showXls(); });
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const wait = async (box, er, fn) => { const bs = $$('button', box).filter((b) => !b.disabled); bs.forEach((b) => { b.disabled = true; }); $(er).textContent = ''; try { return await fn(); } catch (e) { if (e.code === 'auth') { signedOut(); $('#ldlg').showModal(); $('#lge').textContent = e.message; } else $(er).textContent = e.message; } finally { bs.forEach((b) => { b.disabled = false; }); } };
let me = null;
const signedOut = () => { me = null; S.admin = false; ['#adm', '#pdlg'].forEach((q) => $(q).open && $(q).close()); render(); };
const signedIn = (r) => { me = { user: r.user, name: r.name }; if (r.must) { openPw(true); return false; } S.admin = true; render(); return true; };
$$('.stf').forEach((x) => { x.onclick = () => { if (S.admin) return openAdm(); if (!API.on) return say('ยังไม่ได้ใส่ลิงก์หลังบ้านในไฟล์ config.js'); $('#lge').textContent = ''; $('#ldlg').showModal(); $('#lgu').focus(); }; });
$('#ldlg').onclick = (e) => { if (e.target.dataset.o === '') $('#ldlg').close(); };
$('#lgf').onsubmit = (e) => { e.preventDefault(); wait($('#ldlg'), '#lge', async () => { const r = await API.post('login', { user: $('#lgu').value, pass: $('#lgp').value }); $('#ldlg').close(); if (!r.must) $('#lgp').value = ''; if (signedIn(r)) openAdm(); }); };
function openPw(must) { $('#pwn').textContent = must ? 'เข้าใช้ครั้งแรกหรือได้รับรหัสผ่านชั่วคราว ต้องตั้งรหัสผ่านใหม่ก่อน' : 'เมื่อเปลี่ยนแล้ว เครื่องอื่นที่เข้าสู่ระบบด้วยบัญชีนี้จะต้องเข้าใหม่'; $('#pwu').value = me.user; $('#pwo').value = must ? $('#lgp').value : ''; $('#pw1').value = $('#pw2').value = $('#lgp').value = ''; $('#pwe').textContent = ''; if ($('#adm').open) $('#adm').close(); $('#pdlg').showModal(); (must && $('#pwo').value ? $('#pw1') : $('#pwo')).focus(); }
$('#pdlg').onclick = (e) => { if (e.target.dataset.o === '') $('#pdlg').close(); };
$('#pwf').onsubmit = (e) => { e.preventDefault(); if ($('#pw1').value !== $('#pw2').value) { $('#pwe').textContent = 'รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน'; return; } wait($('#pdlg'), '#pwe', async () => { const r = await API.post('password', { old: $('#pwo').value, pass: $('#pw1').value }); $('#pwo').value = $('#pw1').value = $('#pw2').value = ''; $('#pdlg').close(); say('ตั้งรหัสผ่านใหม่แล้ว'); if (signedIn(r)) openAdm(); }); };
const opts = (n, f, on) => Array.from({ length: n }, (_, i) => `<option value="${i + 1}"${i + 1 === on ? ' selected' : ''}>${f(i)}</option>`).join('');
function fillWin(w) { $('#w1').innerHTML = `<select id="wd1" aria-label="วันเริ่มเป้าหมาย">${opts(31, (i) => i + 1, w.d1)}</select><select id="wm1" aria-label="เดือนเริ่มเป้าหมาย">${opts(12, (i) => MS[i], w.m1)}</select>`; $('#w2').innerHTML = `<select id="wd2" aria-label="วันสิ้นสุดเป้าหมาย">${opts(31, (i) => i + 1, w.d2)}</select><select id="wm2" aria-label="เดือนสิ้นสุดเป้าหมาย">${opts(12, (i) => MS[i], w.m2)}</select>`; }
function showStatus(s) {
  const at = s.at ? new Date(s.at).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Bangkok' }) + ' น.' : '–', r = [['ข้อมูลถึงวันที่', s.last || '–'], ['อ่านชีตล่าสุด', at], ['จุดที่ใช้คำนวณ', `${n0(s.count || 0)} จุด`]];
  if (s.wait?.length) r.push(['รอไฟล์ทางการ', s.wait.join(', ')]); if (s.bad) r.push(['แถวที่อ่านไม่ได้', `${n0(s.bad)} แถว`]); if (s.err) r.push(['ปัญหาล่าสุด', s.err]);
  $('#ast').innerHTML = r.map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('');
}
function showUsers(r) {
  $('#aul').innerHTML = r.users.map((u) => `<div class="us"><div><b>${esc(u.id)}</b>${u.id === me.user ? ' (คุณ)' : ''}<small>${esc(u.name)}${u.must ? ' · ยังไม่ได้ตั้งรหัสผ่านใหม่' : ''}</small></div>${u.id === me.user ? '' : `<button data-o="ureset" data-u="${esc(u.id)}">ออกรหัสใหม่</button><button data-o="udel" data-u="${esc(u.id)}">ลบ</button>`}</div>`).join('');
  $('#anp').innerHTML = r.pass ? `<div class="newpw">รหัสผ่านชั่วคราวของ ${esc(r.user)}<br><b>${esc(r.pass)}</b><br><span class="mut">จดหรือส่งให้เจ้าของบัญชีตอนนี้ เพราะจะไม่แสดงอีก</span></div>` : '';
}
const ppShow = () => { const v = +$('#ppv').value; $('#ppx').textContent = K3.map((g) => `${G[g].n} ≤ ${n0(fl(polc(g).fb * (1 - v / 100)))}`).join(' · ') + ' จุด'; };
$('#ppv').onchange = ppShow;
function openAdm() { $('#adn').textContent = `เข้าใช้โดย ${me.name} (${me.user})`; fillWin(WN); $('#ppv').value = PP; ppShow(); showXls(); $('#xs').textContent = ''; $('#wer').textContent = ''; $('#ast').innerHTML = '<dt>กำลังโหลด…</dt>'; $('#aul').innerHTML = $('#anp').innerHTML = ''; if (!$('#adm').open) $('#adm').showModal(); wait(document.createElement('i'), '#wer', async () => { const [a, b] = await Promise.all([API.post('status'), API.post('users')]); showStatus(a); showUsers(b); }); }
$('#auf').onsubmit = (e) => { e.preventDefault(); wait($('#adm'), '#wer', async () => { showUsers(await API.post('userAdd', { user: $('#auu').value, name: $('#aun').value })); $('#auf').reset(); }); };
$('#adm').onclick = (e) => {
  const b = e.target.closest('button'); if (!b || b.type === 'submit' && b.form) return; const o = b.dataset.o, u = b.dataset.u;
  if (o === '') return $('#adm').close(); if (o === 'reset') return fillWin(W0); if (o === 'preset') { $('#ppv').value = 10; return ppShow(); } if (o === 'pw') return openPw(false);
  if (o === 'out') { API.out(); signedOut(); return say('ออกจากระบบแล้ว'); }
  if (o === 'udel' && !confirm(`ลบบัญชี ${u} ใช่หรือไม่`)) return; if (o === 'ureset' && !confirm(`ออกรหัสผ่านชั่วคราวใหม่ให้ ${u} รหัสเดิมจะใช้ไม่ได้ทันที`)) return;
  wait($('#adm'), '#wer', async () => {
    if (o === 'xls') { const id = $('#xt').value; $('#xs').textContent = 'กำลังสร้างไฟล์ Excel…'; try { await save(await xls(id), fname(id) + '.xlsx'); $('#xs').textContent = 'สร้างไฟล์แล้ว'; } catch (x) { $('#xs').textContent = ''; if (!x.code) { console.error(x); throw new Error('ยังไม่ได้บันทึกไฟล์ กรุณาลองใหม่'); } throw x; } return; }
    if (o === 'refresh') { showStatus(await API.post('refresh')); await sync(); return say('อ่านข้อมูลล่าสุดแล้ว'); }
    if (o === 'udel') return showUsers(await API.post('userDel', { user: u })); if (o === 'ureset') return showUsers(await API.post('userReset', { user: u }));
    if (o === 'psave') {
      const v = +$('#ppv').value; if (!okP(v)) throw new Error('เลือกร้อยละได้ตั้งแต่ 10 ถึง 50');
      await API.post('pct', { pct: v }); const op = PP; PP = v; if (S.pct === op) S.pct = PP; $('#adm').close(); render(); sync(); return say(`ใช้เป้าหมายลดลงร้อยละ ${PP} แล้ว มีผลกับผู้ชมทุกคน`);
    }
    if (o === 'save') {
      const v = (i) => +$('#' + i).value, m1 = v('wm1'), m2 = v('wm2'), w = { m1, d1: Math.min(v('wd1'), dim(2024, m1)), m2, d2: Math.min(v('wd2'), dim(2024, m2)) };
      if (di(2024, w.m1, w.d1) >= di(2024, w.m2, w.d2)) throw new Error('วันสิ้นสุดต้องอยู่หลังวันเริ่มต้น ภายในปีปฏิทินเดียวกัน');
      await API.post('win', { win: w }); WN = w; const y = ty(); setWin(y); setB(); $('#adm').close(); render(); sync(); say(`ใช้ช่วงเป้าหมาย ${wl()} แล้ว มีผลกับผู้ชมทุกคน`);
    }
  });
};

/* กราฟ */
const nice = (m) => { const p = 10 ** Math.floor(Math.log10(Math.max(m, 4) / 4)), r = m / 4 / p; return Math.max(1, (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * p); };
const SG = () => S.g === 'all' ? K3 : [S.g], SA = () => S.g === 'all' ? KG : [S.g];
function cumChart(g, amp = S.amp, nm = G[g].n) {
  const Yr = ty(), [o, z] = win(Yr), N = z - o, BY = bys(), e = Math.min(end(), LAST);
  const now = [], av = [];
  for (let i = 0; i <= N; i++) { if (o + i <= e) now.push(cnt(o, o + i, g, amp)); if (BY.length) av.push(mean(BY.map((y) => cnt(win(y)[0], back(o + i, Yr - y), g, amp)))); }
  const W = 540, H = 290, L = 44, R = 14, B = 28, top = 18, mx = Math.max(4, ...now, ...av), st = nice(mx), max = Math.ceil(mx / st) * st;
  const X = (i) => L + i / N * (W - L - R), Y = (v) => H - B - v / max * (H - B - top), ln = (a) => a.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  let q = ''; for (let v = 0; v <= max; v += st) q += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#dde5dc"/><text x="${L - 7}" y="${Y(v) + 5}" text-anchor="end">${n0(v)}</text>`;
  Array.from({ length: WN.m2 - WN.m1 + 1 }, (_, i) => WN.m1 + i).forEach((m) => { const i = (Math.max(o, di(Yr, m, 1)) + Math.min(z, di(Yr, m, dim(Yr, m)))) / 2 - o; q += `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${MS[m - 1]}</text>`; });
  const li = now.length - 1, c = calc(g, amp);
  if (av.length) q += `<polyline points="${ln(av)}" fill="none" stroke="#7d8f85" stroke-width="2"/><polyline points="${ln(av.map((v) => v * (1 - pct() / 100)))}" fill="none" stroke="#26332c" stroke-width="2.5" stroke-dasharray="7 5"/>`;
  if (li >= 0) q += `<polyline points="${ln(now)}" fill="none" stroke="${G[g].c}" stroke-width="4" stroke-linejoin="round"/><circle cx="${X(li)}" cy="${Y(now[li])}" r="6" fill="${G[g].c}"/><text x="${Math.min(X(li), W - 40)}" y="${Y(now[li]) - 12}" text-anchor="middle" style="font:600 18px Prompt;fill:#26332c">${n0(now[li])}</text>`;
  return `<div><h3 style="margin:0;font-size:17px;color:${G[g].c}">${nm}</h3><p class="mut">${c.ft === null ? 'ยังไม่ได้เลือกปีฐาน' : `เป้าไม่เกิน ${n0(fl(c.ft))} จุด · ${now.length ? c.st[1].replace(/^[▲▼●] /, '') : 'รอข้อมูล'}`}</p><svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:900px;display:block;font:14px Sarabun;fill:#5c6b62" role="img" aria-label="กราฟสะสม${G[g].n}">${q}</svg><div class="key"><span><i style="background:${G[g].c}"></i>ปี ${be(Yr)}</span><span><i style="background:repeating-linear-gradient(90deg,#26332c 0 6px,#fff 6px 9px)"></i>เป้าหมาย</span><span><i style="background:#7d8f85"></i>ค่าเฉลี่ยปีฐาน</span></div></div>`;
}
function distChart() {
  const g = S.g, v = A.map((a, i) => ({ a, i, c: calc(g, i) })), f = fut(), p = (c) => c.t ? c.cur / c.t * 100 : c.cur ? 999 : 0, mx = Math.min(300, Math.max(150, ...v.map((x) => f ? 0 : p(x.c)))), hi = Math.max(1, ...v.map((x) => x.c.t || 0));
  v.sort((x, y) => f ? y.c.t - x.c.t : p(y.c) - p(x.c));
  const L = 100 / mx * 100, noB = !bys().length;
  if (noB) return '<p class="mut">ยังไม่ได้เลือกปีฐาน จึงไม่มีเป้าหมายให้เทียบ</p>';
  const row = ({ a, i, c }) => { const q = p(c), d = c.cur - fl(c.t); return `<div class="dc ${S.amp === i ? 'sel' : ''}"><strong>${a}</strong><div class="db"><i style="width:${f ? c.t / hi * 100 : Math.min(100, q / mx * 100)}%;background:${f ? '#9fc3ae' : CL[c.st[0]]}"></i>${f ? '' : `<u style="left:${L}%"></u>`}<em>${f ? '' : q > 990 ? 'เป้า 0' : n0(Math.round(q)) + '%'}</em></div><span class="dn">${f ? `เป้า <b>≤ ${n0(fl(c.t))}</b> จุด` : `<b>${n0(c.cur)}</b> / ${n0(fl(c.t))} จุด`}</span><span class="ds2 ${c.st[0]}">${f ? 'รอข้อมูล' : d > 0 ? `เกิน ${n0(d)} จุด` : d < 0 ? `ต่ำกว่าเป้า ${n0(-d)}` : 'เท่าเป้าพอดี'}</span></div>`; };
  return `<h3 class="dh">${g === 'all' ? 'รวมป่า เกษตร และเขต ส.ป.ก.' : G[g].n} · ${f ? 'เป้าหมายแต่ละอำเภอ' : 'พบแล้วกี่เปอร์เซ็นต์ของเป้าหมาย'}</h3>${f ? '' : `<div class="dc dx"><span></span><div class="db0"><span style="left:${L}%">เป้าหมาย 100%</span></div></div>`}${v.map(row).join('')}<p class="mut" style="margin-top:10px">${f ? '' : 'แท่งเลยเส้นดำ = เกินเป้า · สีเหลือง = เกินเป้าแต่ยังไม่เกินค่าเฉลี่ยปีฐาน · '}${rng(S.a1, end())}</p>`;
}
const daily = () => Math.max(Math.min(S.c2, LAST) - S.c1, Math.min(S.b2, LAST) - S.b1) < 31;
function bins(a, b) { const r = [], d = daily(); b = Math.min(b, LAST); for (let i = a; i <= b;) { const [y, m] = pi(i), z = d ? i : Math.min(b, di(y, m, dim(y, m))); r.push([i, z, cnt(i, z, S.g)]); i = z + 1; } return r; }
function cmpChart() {
  const p = bins(S.c1, S.c2), q = bins(S.b1, S.b2), sv = $('#cmpc'), W = Math.max(300, sv.clientWidth || 900), H = 270, L = 40, B = 28, N = Math.max(p.length, q.length, 1);
  const mx = Math.max(4, ...p.map((x) => x[2]), ...q.map((x) => x[2])), st = nice(mx), max = Math.ceil(mx / st) * st, w = (W - L - 6) / N, Y = (v) => H - B - v / max * (H - B - 20);
  let o = ''; for (let v = 0; v <= max; v += st) o += `<line x1="${L}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="#dde5dc"/><text x="${L - 6}" y="${Y(v) + 5}" text-anchor="end">${n0(v)}</text>`;
  const same = p[0] && q[0] && pi(p[0][0])[1] === pi(q[0][0])[1], every = Math.ceil(N / (W / (same && !daily() ? 44 : 85)));
  for (let i = 0; i < N; i++) {
    const bw = Math.min(26, w * .4), x = L + w * i + w / 2;
    [[p[i], '#d2572f', -bw], [q[i], '#5d93bd', 0]].forEach(([v, c, dx]) => { if (v && v[2]) { o += `<rect x="${x + dx}" y="${Y(v[2])}" width="${Math.max(1, bw - 1)}" height="${H - B - Y(v[2])}" rx="${Math.min(4, bw / 4)}" fill="${c}"/>`; if (bw > 17) o += `<text x="${x + dx + bw / 2}" y="${Y(v[2]) - 5}" text-anchor="middle" style="font-size:13px;fill:#26332c">${v[2]}</text>`; } });
    if (i % every === 0 && L + w * i + w / 2 < W - 26) { const lb = (v) => { const [, m, d] = pi(v[0]); return daily() ? `${d} ${MS[m - 1]}` : MS[m - 1]; }, u = p[i] && lb(p[i]), v = q[i] && lb(q[i]), t = u && v && u !== v ? (daily() ? `วันที่ ${i + 1}` : `${u} / ${v}`) : u || v; o += `<text x="${x}" y="${H - 7}" text-anchor="middle">${t}</text>`; }
    o += `<rect data-b="${i}" x="${L + w * i}" y="0" width="${w}" height="${H}" fill="transparent"/>`;
  }
  sv.setAttribute('viewBox', `0 0 ${W} ${H}`); sv.style.cssText = 'font:13px Sarabun;fill:#5c6b62'; sv.innerHTML = o;
  const tip = $('#s4 .tip'); sv.onpointermove = (e) => { const t = e.target.closest('[data-b]'); if (!t) return; const i = +t.dataset.b, f = (n, v) => v ? `${n} ${th(v[0])}${v[1] > v[0] ? ' – ' + th(v[1]) : ''}: <b>${v[2]} จุด</b>` : `${n} ไม่มีวันเทียบ`; tip.innerHTML = f('ที่ดู', p[i]) + '<br>' + f('ที่เทียบ', q[i]); const r = sv.getBoundingClientRect(); tip.style.left = Math.max(0, Math.min(e.clientX - r.left + 14, r.width - tip.offsetWidth)) + 'px'; tip.style.opacity = 1; };
  sv.onpointerleave = () => { tip.style.opacity = 0; };
}
const kx = Math.cos(17 * Math.PI / 180), P = ([x, y]) => [(x - 99.8) * kx * 500, (17.8 - y) * 500];
const TC = { g: ['#d5ecdf', '#1b5c3b'], y: ['#fbe8b8', '#694800'], r: ['#f9d9cf', '#8f2a14'], z: ['#e6ebe6', '#4f5e55'] }, CL = { g: '#8cc9a6', y: '#f3cf74', r: '#e58d73', z: '#cfd8d1' };
const SIDE = [['วัดโบสถ์', 'พรหมพิราม', 'เมืองพิษณุโลก', 'บางระกำ', 'บางกระทุ่ม'], ['ชาติตระการ', 'นครไทย', 'วังทอง', 'เนินมะปราง']];
const SN = { for: 'ป่า', agr: 'เกษตร', spk: 'ส.ป.ก.', all: 'รวม' };
function drawMap() {
  const g0 = S.g, gs = g0 === 'all' ? [...K3, 'all'] : [g0], wide = $('#s5').clientWidth >= 940, one = S.amp, raw = [];
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [nm, geo, lp] of DATA.geo) { const q = geo.map((pl) => pl.map((ring) => ring.map((p) => { const [x, y] = P(p); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); return [x, y]; }))); raw.push([nm, q, P(lp)]); }
  const W = wide ? 1160 : 560, H = wide ? 740 : 660, bw = 284, mw = wide ? W - 2 * bw - 40 : W - 16, k = Math.min(mw / (x1 - x0), (H - 20) / (y1 - y0)), ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2, T = ([x, y]) => [ox + (x - x0) * k, oy + (y - y0) * k];
  let o = '', lab = ''; const at = {};
  for (const [nm, q, lp] of raw) {
    const i = A.indexOf(nm), c = calc(g0, i), off = one >= 0 && one !== i, d = q.map((pl) => pl.map((ring) => 'M' + ring.map((p) => T(p).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z').join('')).join(''), [a, b] = at[nm] = T(lp);
    o += `<path data-i="${i}" class="${one === i ? 'sel' : ''}" fill="${off ? '#e9eee9' : CL[c.st[0]]}" d="${d}"><title>${nm}</title></path>`;
    lab += `<text x="${a}" y="${b}" text-anchor="middle" class="ml" fill="${off ? '#8a978f' : '#26332c'}">${nm}</text>` + (wide || off ? '' : `<text x="${a}" y="${b + 20}" text-anchor="middle" class="ml" fill="#26332c">${fut() ? '≤ ' + fl(c.ft) : n0(c.cur)}</text>`);
  }
  if (wide) SIDE.forEach((names, sd) => {
    const h = 34 + gs.length * 25, list = names.filter((n) => one < 0 || A[one] === n), gap = (H - list.length * h) / (list.length + 1), x = sd ? W - bw - 2 : 2;
    list.forEach((nm, j) => {
      const i = A.indexOf(nm), y = gap + j * (h + gap), [a, b] = at[nm], ex = sd ? x : x + bw;
      o += `<path d="M${ex} ${y + h / 2}L${a} ${b + 8}" class="ld"/><circle cx="${a}" cy="${b + 8}" r="4" fill="#26332c"/>`;
      lab += `<g data-i="${i}" class="bxg"><rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="12" fill="#fff" stroke="#c5d2c8"/><text x="${x + 12}" y="${y + 23}" style="font:600 16px Prompt" fill="#26332c">${nm}</text>` + gs.map((g, n) => { const c = calc(g, i), yy = y + 47 + n * 25, t = c.st[1].replace(/^[▲▼●] /, ''), z = TC[c.st[0]]; return `<text x="${x + 12}" y="${yy}" fill="${G[g].c}" style="font:600 14px Sarabun">${SN[g]}</text><text x="${x + 104}" y="${yy}" text-anchor="end" style="font:600 16px Prompt" fill="#26332c">${fut() ? '–' : n0(c.cur)}</text><text x="${x + 113}" y="${yy}" style="font:14px Sarabun" fill="#5c6b62">เป้า ${c.t === null ? '–' : '≤ ' + n0(fl(c.t))}</text><rect x="${x + bw - 90}" y="${yy - 16}" width="80" height="21" rx="10.5" fill="${z[0]}"/><text x="${x + bw - 50}" y="${yy - 1}" text-anchor="middle" style="font:600 13px Prompt" fill="${z[1]}">${t}</text>`; }).join('') + '</g>';
    });
  });
  $('#map').setAttribute('viewBox', `0 0 ${W} ${H}`); $('#map').innerHTML = o + lab;
  const cards = wide ? '' : `<div class="mcs">${A.map((a, i) => one >= 0 && one !== i ? '' : `<div class="pd"><strong class="pf">${a}</strong>${gs.map((g) => { const c = calc(g, i); return `<div class="ml2"><span style="color:${G[g].c}">${SN[g]}</span><b>${fut() ? '–' : n0(c.cur)}</b><span class="mut">เป้า ${c.t === null ? '–' : '≤ ' + n0(fl(c.t))}</span>${tag(c.st)}</div>`; }).join('')}</div>`).join('')}</div>`;
  $('#mk').innerHTML = `<div class="key"><span class="mut">สีบนแผนที่ = สถานะ${g0 === 'all' ? 'รวมป่า เกษตร และ ส.ป.ก.' : G[g0].n}</span>${fut() ? '' : [['g', 'อยู่ในเป้า'], ['y', 'เฝ้าระวัง'], ['r', 'เกินเป้า']].map((v) => `<span><i style="height:14px;background:${CL[v[0]]}"></i>${v[1]} ${A.filter((a, i) => (one < 0 || one === i) && calc(g0, i).st[0] === v[0]).length} อำเภอ</span>`).join('')}</div>${cards}`;
  $('#ms').textContent = `${one < 0 ? 'ทุกอำเภอ' : 'อำเภอ' + A[one]} · ${g0 === 'all' ? 'แจกแจงป่า เกษตร และเขต ส.ป.ก.' : G[g0].n} · ${rng(S.a1, end())} · หน่วย: จุด`; $('#mamp').value = one;
}
function dataTable() {
  const f = fut(), B = bys(), part2 = S.a1 !== win(ty())[0] || end() !== win(ty())[1], nt = (v) => v === null ? '–' : n0(fl(v));
  const H = (first) => `<thead><tr><th>${first}</th><th>เป้าหมาย<br>ไม่เกิน</th><th>พบ<br>ปี ${be(ty())}</th><th>สถานะ</th><th>ต่างจาก<br>เป้าหมาย</th><th>ค่าเฉลี่ย<br>ปีฐาน</th>${B.map((y) => `<th>ปีฐาน<br>${be(y)}</th>`).join('')}<th>ร้อยละเทียบ<br>ค่าเฉลี่ย</th>${part2 ? `<th>เป้าเต็มช่วง<br>${wl()}</th>` : ''}</tr></thead>`;
  const row = (nm, g, i, cl = '') => { const c = calc(g, i), d = c.t === null || f ? null : c.cur - fl(c.t); return `<tr class="${cl}"><td>${nm}</td><td><b>${nt(c.t)}</b></td><td><b>${f ? '–' : n0(c.cur)}</b></td><td>${tag([c.st[0], c.st[1].replace(/^[▲▼●] /, '')])}</td><td>${d === null ? '–' : d > 0 ? '+' + n0(d) : n0(d)}</td><td>${c.b === null ? '–' : n1(c.b)}</td>${c.ys.map((v) => `<td>${n0(v)}</td>`).join('')}<td>${f || !c.b ? '–' : `${c.cur > c.b ? '+' : ''}${n1((c.cur - c.b) / c.b * 100)}%`}</td>${part2 ? `<td>${nt(c.ft)}</td>` : ''}</tr>`; };
  const list = S.amp < 0 ? [...A.keys()] : [S.amp], box = (g, nm) => { const c = calc(g); return `<div class="tb" style="--c:${G[g].c}"><div class="tbh"><h3>${nm}</h3><span>เป้าหมายไม่เกิน <b>${nt(c.t)}</b> จุด</span>${f ? '' : `<span>พบ <b>${n0(c.cur)}</b> จุด</span>`}${tag(c.st)}</div><div class="scroll"><table class="dt">${H('อำเภอ')}<tbody>${list.map((i) => row(A[i], g, i)).join('')}${S.amp < 0 ? row('รวม', g, -1, 't') : ''}</tbody></table></div>`; };
  if (S.g !== 'all') return box(S.g, G[S.g].n) + '</div>';
  return allTable(list);
}
/* ทุกพื้นที่ในตารางเดียว: หัวตาราง = อำเภอ ป่า เกษตร ส.ป.ก. และรวม */
function allTable(list) {
  const f = fut(), w = win(ty()), run = !f && S.a1 === w[0] && end() < w[1];
  const q = (g, i) => { const c = calc(g, i), t = run ? c.ft : c.t, over = t !== null && c.cur > t + 1e-9; return { c, t, d: t === null || f ? null : c.cur - fl(t), st: run && over ? ['r', 'เกินเป้าแล้ว'] : run && c.st[0] === 'r' ? ['r', 'เกิน ณ วันนี้'] : [c.st[0], c.st[1].replace(/^[▲▼●] /, '')], use: f || !t ? (c.cur && !f ? 100 : 0) : Math.min(100, c.cur / t * 100) }; };
  const gap = (d) => d === null ? '' : d > 0 ? `เกิน ${n0(d)}<em> จุด</em>` : d < 0 ? `${run ? 'เหลือ' : 'ต่ำกว่า'} ${n0(-d)}<em> จุด</em>` : 'เท่าเป้า';
  const cell = (g, i) => { const { c, t, d, st, use } = q(g, i); return `<td class="${g === 'all' ? 'sumc' : ''}"><b>${f ? '–' : n0(c.cur)}</b><span class="tg">เป้า ${t === null ? '–' : '≤ ' + n0(fl(t))}</span>${t === null ? '' : `<span class="tr"><i style="width:${use}%;background:${CL[st[0]]}"></i></span>`}${tag(st)}<span class="gp">${gap(d)}</span></td>`; };
  const head = (g) => `<th class="${g === 'all' ? 'sumc' : ''}" style="--c:${G[g].c}">${g === 'all' ? 'รวมทุกพื้นที่' : G[g].n}</th>`;
  return `<div class="scroll"><table class="at4"><thead><tr><th>อำเภอ</th>${KG.map(head).join('')}</tr></thead><tbody>${list.map((i) => `<tr><td>${A[i]}</td>${KG.map((g) => cell(g, i)).join('')}</tr>`).join('')}${S.amp < 0 ? `<tr class="t"><td>รวมทั้งจังหวัด</td>${KG.map((g) => cell(g, -1)).join('')}</tr>` : ''}</tbody></table></div><p class="mut" style="margin-top:10px">ตัวเลขใหญ่ = จำนวนที่พบปี ${be(ty())} · แถบสี = สัดส่วนที่พบต่อเป้าหมาย${run ? ' · สถานะเทียบกับเป้าหมาย ณ วันเดียวกัน' : ''} · เลือกพื้นที่เดียวที่ตัวกรองเพื่อดูค่าเฉลี่ยและปีฐาน</p>`;
}
function yearRows() {
  return LY.filter((y) => S.ys.has(y) && shf(S.a1, y) >= 0 && shf(S.a1, y) <= LAST).map((y) => ({ y, a: shf(S.a1, y), e: Math.min(LAST, shf(end(), y)), v: Object.fromEntries(KG.map((g) => { const c = calc(g, S.amp, y); if (S.yt === 'pol') { const t = calc(g, S.amp, POLICY); return [g, { ...c, t: t.t, b: t.b, st: stat(c.cur, t.t, t.b, false) }]; } return [g, c]; })) }));
}
function yearChart() {
  const D = yearRows(); if (!D.length) return '<p class="mut">เลือกอย่างน้อย 1 ปีเพื่อแสดงกราฟ</p>';
  return `<div class="yg">${SA().map((g) => { const mx = Math.max(1, ...D.flatMap((d) => [d.v[g].cur, d.v[g].t || 0])); return `<div class="pd"><h3 style="color:${G[g].c}">${g === 'all' ? 'รวม 3 พื้นที่' : G[g].n}</h3>${D.map((d) => { const c = d.v[g]; return `<div class="yr"><strong>${be(d.y)}</strong><b>${n0(c.cur)}</b><span class="mut">${c.t === null ? 'ไม่มีปีฐาน' : `เป้า ≤ ${n0(fl(c.t))}`}</span>${c.t === null ? '<span class="tag z">ประเมินไม่ได้</span>' : tag(c.st)}<div class="tr"><i style="width:${c.cur / mx * 100}%;background:${G[g].c}"></i>${c.t === null ? '' : `<u style="left:min(${c.t / mx * 100}%,calc(100% - 3px))"></u>`}</div></div>`; }).join('')}</div>`; }).join('')}</div><p class="mut" style="margin-top:10px">ขีดดำ = เป้าหมาย · ${S.yt === 'pol' ? 'ทุกปีเทียบเป้าหมายปี 2570 ชุดเดียวกัน' : `แต่ละปีเทียบเป้าหมายของตนเอง (${D.map((d) => d.v.all.n ? `ปี ${be(d.y)} ใช้ฐาน ${bys(d.y).map(be).join(', ')}` : `ปี ${be(d.y)} ไม่มีข้อมูลปีก่อนหน้า`).join(' · ')})`}</p>`;
}
function polc(g, amp = -1) {
  const [a, z] = win(POLICY), f = a > LAST, e = f ? z : Math.min(z, LAST), B = dflt(POLICY), cur = f ? 0 : cnt(a, e, g, amp), fb = mean(B.map((y) => cnt(...win(y), g, amp))), b = mean(B.map((y) => cnt(back(a, POLICY - y), back(e, POLICY - y), g, amp))), ft = fb * PQ(), t = b * PQ();
  return { cur, b, t, ft, fb, f, e, st: !f && cur > ft + 1e-9 ? ['r', '▲ เกินเป้าแล้ว'] : !f && e < z && cur > b ? ['r', '▲ เกินเป้า ณ วันนี้'] : stat(cur, t, b, f), use: ft ? cur / ft * 100 : 0, done: !f && e === z };
}
function policy() {
  const h = polc('all'), num = (c) => h.f ? '–' : n0(c.cur), left = (c) => { const d = fl(c.ft) - c.cur; return h.f ? 'รอข้อมูล' : d >= 0 ? `เหลืออีก ${n0(d)} จุด` : `เกินเป้าทั้งช่วง ${n0(-d)} จุด`; };
  const [wa, wz] = win(POLICY), MF = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'], full = (i) => { const [y, m, d] = pi(i); return `${d} ${MF[m - 1]} ${y + 543}`; };
  $('#polh').textContent = 'ติดตามเป้าหมายปี 2570'; $('#pold').textContent = `เป้าหมายลดจุดความร้อนลงร้อยละ ${PP} จากค่าเฉลี่ย 3 ปี (2567–2569)`;
  $('#polw').innerHTML = `<div><span>เริ่มนับ</span><b>${full(wa)}</b></div><div><span>ถึง</span><b>${full(wz)}</b></div><em>รวม ${n0(wz - wa + 1)} วัน</em>`;
  $('#poln').textContent = `ทั้งจังหวัด 9 อำเภอ · ${h.f ? 'ยังไม่ถึงวันเริ่มนับ จึงยังไม่มีข้อมูลปี 2570' : `ข้อมูลถึง ${th(h.e)}`}${win(2026)[1] > LAST ? ` · เป้าหมายเบื้องต้น เพราะข้อมูลปี 2569 มีถึง ${th(LAST)}` : ''}`;
  $('#pol').innerHTML = K3.map((g) => { const c = polc(g); return `<div class="pc"><div class="th"><strong style="color:${G[g].c}">${G[g].n}</strong>${tag(c.st)}</div><p class="pn"><span>พบ <b>${num(c)}</b> จุด</span><span class="tgt">เป้าหมายไม่เกิน <b>${n0(fl(c.ft))}</b> จุด</span></p><div class="tr"><i style="width:${Math.min(100, c.use)}%;background:${G[g].c}"></i></div><p class="mut">${h.f ? '' : `${left(c)}${h.done ? '' : ` · เป้า ณ วันนี้ ≤ ${n0(fl(c.t))}`}<br>`}เฉลี่ย 3 ปี (2567–2569) ${n1(c.fb)} จุด ลดร้อยละ ${PP}</p></div>`; }).join('');
  $('#pola').innerHTML = A.map((a, i) => [a, i, polc('all', i)]).sort((x, y) => h.f ? y[2].ft - x[2].ft : y[2].use - x[2].use).map(([a, i, c]) => `<div class="pr"><strong>${a}</strong><span><b>${num(c)}</b> / ${n0(fl(c.ft))}</span>${tag(c.st)}</div>`).join('');
}
function render() {
  $$('[data-ex]').forEach((b) => { b.innerHTML = exb(); }); $$('.stf').forEach((x) => x.classList.toggle('on', S.admin)); $$('#yt button').forEach((b) => b.classList.toggle('on', b.dataset.v === S.yt));
  $$('.mg').forEach((x) => { x.innerHTML = KG.map((g) => `<button class="${S.g === g ? 'on' : ''}" data-g="${g}">${G[g].n}</button>`).join(''); }); $$('.ysel').forEach((x) => { x.value = ty(); });
  dsel('a1', 'a1', 2027); dsel('a2', 'a2', 2027); dsel('c1', 'c1', yr(LAST)); dsel('c2', 'c2', yr(LAST)); dsel('b1', 'b1', yr(LAST)); dsel('b2', 'b2', yr(LAST));
  $('#amp').value = S.amp;
  $$('#yrs button').forEach((b) => b.classList.toggle('on', +b.dataset.y === ty()));
  $('#base').innerHTML = LY.filter((y) => y < POLICY && y !== ty()).map((y) => { const on = bys().includes(y); return `<button class="chip ${on ? 'on' : ''}" aria-pressed="${on}" data-y="${y}" ${locked() || !okY(y) ? 'disabled' : ''}>ปี ${be(y)}</button>`; }).join('');
  $('#bn').textContent = locked() ? `ปี 2570 ล็อกปีฐาน 2567–2569 และลดลงร้อยละ ${PP} ตามที่เจ้าหน้าที่ตั้งไว้` : 'เลือกกี่ปีก็ได้';
  $('#tg').disabled = locked(); $('#tg').value = pct();
  $('#cy').innerHTML = LY.map((y) => `<button class="chip ${S.ys.has(y) ? 'on' : ''}" aria-pressed="${S.ys.has(y)}" data-y="${y}" ${di(y, 1, 1) > LAST ? 'disabled title="ยังไม่มีข้อมูล"' : ''}>ปี ${be(y)}</button>`).join('');
  $('#sub').textContent = `${area()} · ${rng(S.a1, end())}${fut() ? ' (ยังไม่มีข้อมูล แสดงเป้าหมายล่วงหน้า)' : S.a2 > LAST ? ' (ข้อมูลล่าสุด)' : ''} · ปีฐาน ${baseTxt()}${part() ? ` · ปี ${be(yr(LAST))} มีข้อมูลถึง ${th(LAST)} ค่าเฉลี่ยจึงยังเป็นค่าเบื้องต้น` : ''}`;
  const adv = [S.a1 !== win(ty())[0] || S.a2 !== Math.min(win(ty())[1], S.a1 > LAST ? 1e9 : LAST) ? 'ช่วงวันที่' : '', S.base[ty()] ? 'ปีฐาน' : '', pct() !== PP ? 'ร้อยละ' : ''].filter(Boolean); $('#advn').textContent = adv.length ? `ปรับแล้ว: ${adv.join(', ')}` : `ค่าเริ่มต้น: ${wl()} · ฐาน ${baseTxt()} · ลดลง ${pct()}%`;
  $('#now').textContent = `กำลังดู ปี ${be(ty())} · ${S.amp < 0 ? 'ทุกอำเภอ' : A[S.amp]} · ${G[S.g].n}`; $('#lv').textContent = `ถึงวันที่ ${th(LAST)}${OFF ? ' (ยังเชื่อมต่อไม่ได้)' : ''}`;
  policy(); $('#yc').innerHTML = yearChart(); $('#yh').textContent = `${area()} · ช่วงวันและเดือนเดียวกับช่วงที่ติดตาม (${rng(S.a1, end())}) · อำเภอเลือกได้ที่ตัวกรองด้านบน`;
  $('#s1').innerHTML = SG().map((g) => {
    const c = calc(g), u = c.use === null ? 0 : Math.min(100, c.use), r = 62, L = 2 * Math.PI * r, x = G[g];
    return `<div class="card" id="k-${g}" data-t="${x.n}เทียบเป้าหมาย"><div class="ch"><div><h2 style="color:${x.c}">${x.n}</h2><p class="mut">${x.d}</p></div><div class="exb" data-ex="k-${g}">${exb()}</div></div><div class="ex"><div class="kp"><svg viewBox="0 0 150 150" role="img" aria-label="สัดส่วนต่อเป้าหมาย"><circle cx="75" cy="75" r="${r}" fill="none" stroke="#e6ece5" stroke-width="16"/><circle cx="75" cy="75" r="${r}" fill="none" stroke="${x.c}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${L * u / 100} ${L}" transform="rotate(-90 75 75)" ${u ? '' : 'opacity="0"'}/><text x="75" y="78" text-anchor="middle" style="font:600 25px Prompt;fill:#26332c">${c.use === null ? '–' : c.use >= 1000 ? n1(c.use / 100) + ' เท่า' : n1(c.use) + '%'}</text><text x="75" y="98" text-anchor="middle" style="font:13px Sarabun;fill:#5c6b62">ของเป้าหมาย</text></svg><div><div class="big">${fut() ? '–' : n0(c.cur)}<small> จุด</small></div><p style="margin:10px 0 6px">${tag(c.st)}</p><p style="font-size:15px">${fut() ? `เริ่มติดตาม ${th(S.a1)}` : `${diff(c.cur, c.b)}<br><span class="mut">เทียบค่าเฉลี่ยปีฐานช่วงเดียวกัน</span>`}</p></div></div><div class="facts"><div><b>${c.b === null ? '–' : n1(c.b)}</b><span>เฉลี่ยปีฐานช่วงเดียวกัน</span></div><div><b>${c.t === null ? '–' : '≤ ' + n0(fl(c.t))}</b><span>เป้าหมายช่วงที่เลือก</span></div><div><b>${c.ft === null ? '–' : c.sc > c.ft ? 'เกิน ' + n0(c.sc - fl(c.ft)) : n0(fl(c.ft) - c.sc)}</b><span>${c.ft !== null && c.sc > c.ft ? 'จุด จากเป้าหมาย' : c.done ? 'จุด ต่ำกว่าเป้าหมาย' : `จุดคงเหลือถึง ${WN.d2} ${MS[WN.m2 - 1]}`}${c.ft === null ? '' : ` (เป้า ${n0(fl(c.ft))})`}</span></div></div></div></div>`;
  }).join('') + (() => {
    const v = A.map((a, i) => [a, i, calc(S.g, i)]).sort((x, y) => fut() ? y[2].ft - x[2].ft : (y[2].use || 0) - (x[2].use || 0)), n = (k) => v.filter((x) => x[2].st[0] === k).length;
    return `<div class="card wide" id="k-amp" data-t="เป้าหมายรายอำเภอ 9 อำเภอ"><div class="ch"><div><h2>เป้าหมายรายอำเภอ 9 อำเภอ</h2><p class="mut">นับ${G[S.g].d} · ปี ${be(ty())} · ${fut() ? 'รอข้อมูลปี ' + be(ty()) : `เกินเป้า ${n('r')} · เฝ้าระวัง ${n('y')} · อยู่ในเป้า ${n('g')} อำเภอ`}</p></div><div class="exb" data-ex="k-amp">${exb()}</div></div><div class="ex tiles">${v.map(([a, i, c]) => `<button class="tile ${S.amp === i ? 'sel' : ''}" data-i="${i}"><span class="th"><strong>${a}</strong>${tag(c.st)}</span><span class="tn"><b>${fut() ? '–' : n0(c.cur)}</b> จุด <span class="mut">เป้าช่วงนี้ ${c.t === null ? '–' : '≤ ' + n0(fl(c.t))}</span></span><span class="tr"><i style="width:${Math.min(100, c.use || 0)}%;background:${CL[c.st[0]]}"></i></span><span class="mut">${c.use === null ? 'ยังไม่ได้เลือกปีฐาน' : `${n1(c.use)}% ของเป้าหมาย ${n0(fl(c.ft))} จุด`}</span></button>`).join('')}</div></div>`;
  })();
  $('#cs').textContent = `${area()} · ช่วงเป้าหมาย ${wl()} ${be(ty())}`; $('#cum').className = 'ex ' + (S.g === 'all' ? 'three' : 'one'); $('#cum').innerHTML = SG().map((g) => cumChart(g)).join(''); $('#dist').innerHTML = distChart();
  const bE = Math.min(S.b2, LAST), cE = Math.min(S.c2, LAST), cf = S.c1 > LAST, da = Math.max(0, cE - S.c1 + 1), db = Math.max(0, bE - S.b1 + 1);
  $('#cmp').innerHTML = SA().map((g) => { const x = cnt(S.c1, cE, g), y = cnt(S.b1, bE, g); return `<div class="pd"><h3 style="color:${G[g].c}">${G[g].n}</h3><div class="cr"><span><i style="background:#d2572f"></i>${rs(S.c1, S.c2)}</span><b>${cf ? '–' : n0(x)}</b><span>จุด</span><span><i style="background:#5d93bd"></i>${rs(S.b1, bE)}</span><b>${n0(y)}</b><span>จุด</span></div><p style="margin-top:8px;font-weight:600">${cf ? 'ช่วงที่ต้องการดูยังไม่มีข้อมูล จึงยังเปรียบเทียบไม่ได้' : diff(x, y, 0)}</p></div>`; }).join('');
  $('#ck').innerHTML = `<span><i style="background:#d2572f"></i>ช่วงที่ต้องการดู ${rs(S.c1, S.c2)} (${da} วัน)</span><span><i style="background:#5d93bd"></i>ช่วงที่นำมาเทียบ ${rs(S.b1, bE)} (${db} วัน)</span>${da !== db ? '<span><strong>จำนวนวันของสองช่วงไม่เท่ากัน</strong></span>' : ''}<span class="mut">กราฟแสดง${daily() ? 'รายวัน' : 'รายเดือน'}</span>`;
  cmpChart(); drawMap();
  $('#ts').textContent = `${area()} · ${G[S.g].n} · ${rng(S.a1, end())} · หน่วย: จุด`;
  $('#tbl').innerHTML = dataTable(); $('.swp').textContent = S.g === 'all' ? 'เลื่อนตารางไปทางซ้ายเพื่อดูยอดรวมทุกพื้นที่' : 'เลื่อนตารางไปทางซ้ายเพื่อดูค่าเฉลี่ยและปีฐาน';
}

/* ส่งออก */
const ORG = 'สำนักงานป้องกันและบรรเทาสาธารณภัยจังหวัดพิษณุโลก', SRC = 'แหล่งที่มาข้อมูล: GISTDA (ดาวเทียมระบบ VIIRS) ผ่านระบบ PHITSANULOK FIRE & AIR';
const topBox = () => $$('dialog[open]').pop() || document.body; /* ให้ข้อความและปุ่มบันทึกอยู่เหนือหน้าต่างที่เปิดอยู่ */
const say = (t) => { topBox().append($('#toast')); $('#toast').textContent = t || ''; clearTimeout(say.t); if (t) say.t = setTimeout(() => say(''), 5000); };
const metaP = () => `ทั้งจังหวัด 9 อำเภอ · ${wl()} 2570 · ปีฐาน 2567, 2568, 2569 · เป้าหมายลดลงร้อยละ ${PP}`;
const meta = () => `${area()} · ${rng(S.a1, end())} · ปีฐาน ${baseTxt()} · เป้าหมายลดลงร้อยละ ${pct()}`;
function sums(id) {
  if (id === 's0') { const o = (g) => { const c = polc(g); return `${G[g].n} เป้าหมายไม่เกิน ${n0(fl(c.ft))} จุด ${c.f ? 'ยังไม่มีข้อมูลปี 2570' : `พบแล้ว ${n0(c.cur)} จุด สถานะ${c.st[1].slice(2)}`}`; }; return K3.map(o); }
  const line = (g, amp = S.amp) => { const c = calc(g, amp); if (fut()) return `${G[g].n} เป้าหมายไม่เกิน ${n0(fl(c.ft))} จุด จากค่าเฉลี่ยปีฐาน ${n1(c.ft / (1 - pct() / 100))} จุด`; return `${G[g].n}พบ ${n0(c.cur)} จุด ${c.b === null ? 'ไม่มีปีฐานสำหรับเปรียบเทียบ' : `${c.cur > c.b ? 'สูงกว่า' : 'ไม่เกิน'}ค่าเฉลี่ยปีฐาน ${n1(c.b)} จุด เป้าหมายไม่เกิน ${n0(fl(c.t))} จุด สถานะ${c.st[1].slice(2)}`}`; };
  const seasn = (g) => { const c = calc(g); return c.ft === null || fut() ? null : `${G[g].n}ใช้ไปแล้วร้อยละ ${n1(c.use)} ของเป้าหมาย ${n0(fl(c.ft))} จุด`; };
  const over = (g) => { const v = A.map((a, i) => [a, calc(g, i)]).filter((x) => x[1].st[0] === 'r'); return `${G[g].n}: อำเภอที่เกินเป้า ${v.length} อำเภอ${v.length ? ' ได้แก่ ' + v.map((x) => x[0]).join(' ') : ''}`; };
  const all3 = (m, amp) => (m === 'all' ? KG : [m]).map((g) => fut() || amp >= 0 ? line(g, amp) : over(g));
  if (id === 'k-amp') return fut() ? ['ยังไม่มีข้อมูลของปีที่เลือก แสดงเฉพาะค่าเป้าหมาย'] : [over(S.g)];
  if (id[0] === 'k') { const g = id.slice(2); return [line(g), seasn(g)].filter(Boolean); }
  if (id === 's2') return SG().map((g) => seasn(g) || line(g)).concat(fut() ? [] : [over(S.g)]);
  if (id === 's8') return all3(S.g, -1);
  if (id === 's5') return all3(S.g, S.amp);
  if (id === 's7') return yearRows().map((d) => `ปี ${be(d.y)} รวม ${n0(d.v.all.cur)} จุด ${d.v.all.t === null ? 'ไม่มีปีฐานสำหรับประเมิน' : `เป้าหมาย ${n0(fl(d.v.all.t))} จุด สถานะ${d.v.all.st[1].slice(2)}`} (${K3.map((g) => `${SN[g]} ${n0(d.v[g].cur)} ${d.v[g].t === null ? '' : d.v[g].st[1].slice(2)}`.trim()).join(' · ')})`);
  if (id === 's4' && S.c1 > LAST) return ['ช่วงที่ต้องการดูยังไม่มีข้อมูล จึงยังเปรียบเทียบไม่ได้'];
  if (id === 's4') return SA().map((g) => { const x = cnt(S.c1, S.c2, g), y = cnt(S.b1, S.b2, g); return `${G[g].n} ${rs(S.c1, S.c2)} พบ ${n0(x)} จุด ${rs(S.b1, S.b2)} พบ ${n0(y)} จุด ${diff(x, y, 0).replace(/^\S+ /, '').replace(/\(([\d.,]+)%\)/, '(ร้อยละ $1)')}`; });
  return SA().map((g) => line(g));
}
function block(id, title, foot) {
  const el = document.createElement('div'); el.className = 'exwrap'; const o = $('#' + id), nm = o.dataset.t;
  const mt = id === 's0' ? metaP() : id === 's4' ? `${area()} · ${rs(S.c1, S.c2)} เทียบกับ ${rs(S.b1, S.b2)}` : meta();
  el.innerHTML = `${title ? `<div class="rh"><img src="img/logo-ddpm.png" alt=""><div><h3>${title}</h3><p class="mut">${mt}</p></div><div>${ORG}<br>ส่งออกเมื่อ ${new Date().toLocaleString('th-TH', { dateStyle: 'long', timeStyle: 'short' })} น.</div></div>` : ''}${title === nm ? '' : `<h2 style="margin-bottom:${title ? 12 : 2}px">${nm}</h2>${title ? '' : `<p class="mut hm" style="margin-bottom:12px">${mt}</p>`}`}<div class="fig"></div><div class="sum"><b>สรุปข้อมูล</b><ol>${sums(id).map((t) => `<li>${t}</li>`).join('')}</ol></div>${foot ? `<p class="mut" style="margin-top:12px">${SRC}</p>` : ''}`;
  const c = $('.ex', o).cloneNode(true); $$('[id]', c).forEach((e) => e.removeAttribute('id')); $$('.tip', c).forEach((e) => e.remove()); c.style.overflow = 'visible'; $('.fig', el).append(c); return el;
}
async function shot(el, bg = '#ffffff') { $('#stage').replaceChildren(el); await document.fonts.ready; await Promise.all($$('img', el).map((i) => i.decode().catch(() => {}))); return htmlToImage.toCanvas(el, { pixelRatio: 2, backgroundColor: bg }); }
function pdf(cvs, o, title) {
  const d = new jspdf.jsPDF({ orientation: o, unit: 'mm', format: 'a4' }), W = o === 'l' ? 297 : 210, H = o === 'l' ? 210 : 297, M = 10; let y = M;
  cvs.forEach((c, i) => { let w = W - 2 * M, h = c.height / c.width * w; if (h > H - 2 * M) { w *= (H - 2 * M) / h; h = H - 2 * M; } if (i && y + h > H - M) { d.addPage(); y = M; } d.addImage(c.toDataURL('image/jpeg', .92), 'JPEG', (W - w) / 2, y, w, h); y += h + 4; });
  d.setProperties({ title, author: ORG }); return d.output('blob');
}
async function save(blob, name) {
  const app = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true, ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (app && ios && navigator.canShare) { /* ไอคอนแอปบน iPhone: ใช้หน้าแชร์ของเครื่อง (บันทึกไปยังไฟล์ / LINE) */
    const file = new File([blob], name, { type: blob.type || 'application/octet-stream' });
    if (navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: name }); return; } catch (e) { if (e.name === 'AbortError') return; await new Promise((ok) => { const t = $('#toast'); topBox().append(t); clearTimeout(say.t); t.textContent = ''; const b = document.createElement('button'); b.textContent = 'แตะเพื่อบันทึกหรือแชร์ไฟล์'; b.onclick = async (ev) => { ev.stopPropagation(); try { await navigator.share({ files: [file], title: name }); } catch { /* ผู้ใช้ยกเลิก */ } t.textContent = ''; ok(); }; t.append(b); }); return; } }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
}
let buildXlsx = null;
async function xls(id) {
  if (!buildXlsx) buildXlsx = new Function((await API.post('excel')).code + '\nreturn buildXlsx;')(); /* ตัวสร้าง Excel อยู่หลังบ้าน ส่งให้เฉพาะ admin */
  if (!window.ExcelJS) await new Promise((ok, no) => { const t = document.createElement('script'); t.src = 'vendor/exceljs.min.js'; t.onload = ok; t.onerror = no; document.head.append(t); });
  if (id === 's0') { const o = { ...S }; S.amp = -1; S.g = 'all'; setWin(POLICY); try { return buildXlsx(ctx('s0', KG, metaP())); } finally { Object.assign(S, o); } }
  const gs = id === 'k-amp' ? [S.g] : id[0] === 'k' ? [id.slice(2)] : id === 's2' ? KG : id === 's5' && S.g !== 'all' ? [S.g] : id === 's6' && S.g !== 'all' ? [S.g] : KG;
  return buildXlsx(ctx(id, gs, meta()));
}
const ctx = (id, gs, mt) => ({ A, MS, G, KG, K3, C, T0, DAY, LAST, ORG, SRC, th, be, back, gs, id, amps: id === 's5' && S.amp >= 0 ? [S.amp] : S.amp < 0 ? [...A.keys()] : [S.amp], Y: ty(), a: S.a1, e: end(), bases: bys(), pct: pct(), fut: fut(), b1: S.b1, b2: Math.min(S.b2, LAST), c1: S.c1, c2: Math.min(S.c2, LAST), years: id === 's7' ? yearRows().map((d) => ({ y: d.y, a: d.a, e: d.e, bases: S.yt === 'pol' ? bys(POLICY) : bys(d.y) })) : null, yt: S.yt, shf, title: $('#' + id).dataset.t, meta: mt, sums: sums(id), calc });
const fname = (id) => { const nm = $('#' + id).dataset.t; return (id === 's0' ? nm : id === 's4' ? `${nm}_${th(S.c1)}-${th(S.c2)}` : `${nm}_${th(S.a1)}-${th(end())}`).replace(/\./g, '').replace(/ /g, ''); };
let busy = false;
async function run(fn) { if (busy) return; busy = true; try { await fn(); say('สร้างไฟล์แล้ว'); } catch (e) { console.error(e); if (e.code === 'auth') { signedOut(); $('#lge').textContent = e.message; $('#ldlg').showModal(); } else say(e.code ? e.message : 'ยังไม่ได้บันทึกไฟล์ กรุณาลองใหม่'); } finally { busy = false; $('#stage').replaceChildren(); } }
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-ex] button'); if (!b) return; const id = b.parentNode.dataset.ex, t = b.dataset.t, nm = $('#' + id).dataset.t, fn = fname(id);
  run(async () => { say(`กำลังสร้างไฟล์ ${t}…`); if (t === 'PDF') { const cv = []; for (const e of [block(id, nm, true)]) cv.push(await shot(e)); return save(pdf(cv, cv.length === 1 && cv[0].width > cv[0].height * 1.15 ? 'l' : 'p', nm), fn + '.pdf'); } const c = await shot(block(id, nm, true)); if (t === 'JPG') return save(await new Promise((r) => c.toBlob(r, 'image/jpeg', .93)), fn + '.jpg'); });
});
/* กฎจอเล็กไม่ใช้กับไฟล์ส่งออก เพื่อให้ไฟล์จากมือถือเหมือนจากคอมพิวเตอร์ */
for (const sh of document.styleSheets) { let rs = []; try { rs = [...sh.cssRules]; } catch { continue; } for (const m of rs) if (m.media && /max-width/.test(m.media.mediaText)) for (const r of m.cssRules) if (r.selectorText && !r.selectorText.includes('exwrap')) r.selectorText = r.selectorText.split(',').map((x) => x.trim().replace(/(::[\w-]+)?$/, (p) => ':where(:not(.exwrap *))' + p)).join(', '); }
/* รายงาน PDF: ผู้ใช้เลือกหัวข้อเอง จำหัวข้อที่ไม่เลือกไว้ตลอดที่เปิดหน้า */
const RP = [['เป้าหมายปี 2570', ['s0']], ['ภาพรวมตามตัวกรอง', ['k-for', 'k-agr', 'k-spk', 'k-amp']], ['กราฟและการเปรียบเทียบ', ['s2', 's8', 's7', 's4']], ['ตารางรายอำเภอและแผนที่', ['s6', 's5']]], RO = ['s0', 'k-for', 'k-agr', 'k-spk', 'k-amp', 's2', 's8', 's6', 's7', 's4', 's5'], ROFF = new Set();
const rpSel = () => RO.filter((v) => $('#' + v) && !ROFF.has(v));
const rpNum = () => { const n = rpSel().length; $('#rpn').textContent = n ? `เลือกแล้ว ${n} จาก ${RO.filter((v) => $('#' + v)).length} หัวข้อ` : 'เลือกอย่างน้อย 1 หัวข้อ'; $$('.rpf [data-o=p],.rpf [data-o=l]').forEach((b) => { b.disabled = !n; }); };
const rpList = () => { $('#rpl').innerHTML = RP.map(([h, v]) => { const l = v.filter((x) => $('#' + x)); return l.length ? `<h3>${h}</h3>${l.map((x) => `<label class="rpi"><input type="checkbox" value="${x}" ${ROFF.has(x) ? '' : 'checked'}><span>${$('#' + x).dataset.t}</span></label>`).join('')}` : ''; }).join(''); $('#rpm').textContent = `ตัวกรองที่ใช้: ปี ${be(ty())} · ${area()} · ${G[S.g].n}`; rpNum(); };
$('#rep').onclick = () => { rpList(); $('#dlg').showModal(); $('#rpl').scrollTop = 0; };
$('#rpl').onchange = (e) => { ROFF[e.target.checked ? 'delete' : 'add'](e.target.value); rpNum(); };
$('#dlg').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.q) { $$('#rpl input').forEach((x) => { x.checked = b.dataset.q === 'all'; ROFF[x.checked ? 'delete' : 'add'](x.value); }); return rpNum(); }
  const o = b.dataset.o, ids = rpSel(); $('#dlg').close(); if (!o || !ids.length) return;
  run(async () => { const cv = []; for (let i = 0; i < ids.length; i++) { say(`กำลังสร้างรายงาน ${i + 1}/${ids.length}…`); cv.push(await shot(block(ids[i], i ? '' : 'รายงานติดตามเป้าหมายลดจุดความร้อน จังหวัดพิษณุโลก', i === ids.length - 1))); } await save(pdf(cv, o, 'รายงานติดตามเป้าหมายลดจุดความร้อน'), 'รายงานติดตามเป้าหมายลดจุดความร้อน.pdf'); });
};
const past = () => document.body.classList.toggle('past', $('#filter').getBoundingClientRect().bottom < 90); addEventListener('scroll', past, { passive: true });
$('#now').onclick = () => $('#filter').scrollIntoView();
/* อินโฟกราฟิกแนวนอน 16:9 (1920 × 1080) */
const ICO = { for: '<path d="M32 6 14 30h9L10 48h44L41 30h9z"/><path d="M28 48h8v10h-8z"/>', agr: '<path d="M32 58V20"/><path d="M32 24c-9 0-13-6-13-13 9 0 13 5 13 13zM32 24c9 0 13-6 13-13-9 0-13 5-13 13zM32 40c-9 0-13-6-13-13 9 0 13 5 13 13zM32 40c9 0 13-6 13-13-9 0-13 5-13 13z"/>', spk: '<path d="M8 20 32 8l24 12-24 12z"/><path d="M8 32l24 12 24-12M8 44l24 12 24-12" fill="none"/>' };
let IM = 'flt';
function infoGraphic(mode) {
  const P0 = mode === 'pol', amp = P0 ? -1 : S.amp, gs = P0 ? K3 : SG(), g0 = P0 ? 'all' : S.g, Y = P0 ? POLICY : ty(), [pa, pz] = P0 ? win(POLICY) : [S.a1, end()];
  const q = (g, a) => { const c = P0 ? polc(g, a) : calc(g, a); return { cur: c.cur, tg: P0 ? c.ft : c.t, st: c.st, av: P0 ? c.fb : c.b, run: P0 && !c.f && !c.done, f: P0 ? c.f : fut() }; };
  const F = q('all', -1).f, nob = q(g0, -1).tg === null, per = P0 && !F ? `${wl()} ${be(Y)} · ข้อมูลถึง ${th(polc('all').e)}` : rs(pa, pz), bs = P0 ? dflt(POLICY).map(be).join(', ') : baseTxt(), pc = P0 ? PP : pct();
  const over = (c) => { const d = c.cur - fl(c.tg); if (c.run && d <= 0) return c.st[1]; return c.st[0] === 'y' ? `เฝ้าระวัง เกินเป้า ${n0(d)} จุด` : d > 0 ? `เกินเป้า ${n0(d)} จุด` : d < 0 ? `ต่ำกว่าเป้า ${n0(-d)} จุด` : 'เท่ากับเป้าหมาย'; };
  const card = (g) => { const c = q(g, amp), z = TC[c.st[0]], use = c.tg ? c.cur / c.tg * 100 : c.cur ? 200 : 0, mx = Math.max(120, use); return `<div class="ic" style="--c:${G[g].c}"><div class="ih"><svg viewBox="0 0 64 64" width="58" height="58" fill="${G[g].c}" stroke="${G[g].c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${ICO[g]}</svg><strong>${G[g].n}</strong></div>${F ? `<div class="il">เป้าหมาย พบไม่เกิน</div><div class="iv">${n0(fl(c.tg))}<small> จุด</small></div><div class="ig" style="margin-bottom:46px">ค่าเฉลี่ยปีฐาน <b>${n1(c.av)}</b> จุด</div><div class="it" style="background:${z[0]};color:${z[1]}">เริ่มนับ ${th(pa)}</div>` : `<div class="il">พบจุดความร้อน</div><div class="iv">${n0(c.cur)}<small> จุด</small></div><div class="ig">${nob ? 'ไม่มีปีฐาน' : c.run && c.cur <= c.tg ? `เป้า <b>${n0(fl(c.tg))}</b> จุด เหลือ <b>${n0(fl(c.tg) - c.cur)}</b>` : `เป้าหมายไม่เกิน <b>${n0(fl(c.tg))}</b> จุด`}</div>${nob ? '' : `<div class="ib"><i style="width:${use / mx * 100}%"></i><u style="left:${100 / mx * 100}%"></u></div><div class="it" style="background:${z[0]};color:${z[1]}">${over(c)}</div>`}`}</div>`; };
  const D = A.map((a, i) => ({ a, i, c: q(g0, i) })), use = (c) => c.tg ? c.cur / c.tg * 100 : c.cur ? 999 : 0; D.sort((x, y) => F || nob ? (y.c.tg || y.c.cur) - (x.c.tg || x.c.cur) : use(y.c) - use(x.c));
  const m2 = F || nob ? Math.max(1, ...D.map((d) => F ? d.c.tg : d.c.cur)) : Math.min(320, Math.max(130, ...D.map((d) => use(d.c))));
  const rows = D.map(({ a, i, c }) => { const w = F ? c.tg / m2 * 100 : nob ? c.cur / m2 * 100 : Math.min(100, use(c) / m2 * 100); return `<div class="ir ${amp === i ? 'on' : ''}"><strong>${a}</strong><div class="ib2"><i style="width:${w}%;background:${F || nob ? '#8fbfa3' : CL[c.st[0]]}"></i>${F || nob ? '' : `<u style="left:${100 / m2 * 100}%"></u>`}</div><span>${F ? `<b>≤ ${n0(fl(c.tg))}</b>` : `<b>${n0(c.cur)}</b>${nob ? '' : ` / ${n0(fl(c.tg))}`}`}</span></div>`; }).join('');
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const raw = DATA.geo.map(([nm, geo, lp]) => [nm, geo.map((pl) => pl.map((ring) => ring.map((p) => { const [x, y] = P(p); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); return [x, y]; }))), P(lp)]);
  const W = 640, H = 610, k = Math.min((W - 10) / (x1 - x0), (H - 10) / (y1 - y0)), ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2, T = ([x, y]) => [ox + (x - x0) * k, oy + (y - y0) * k]; let m = '', lab = '';
  for (const [nm, geo, lp] of raw) { const i = A.indexOf(nm), c = q(g0, i), [a, b] = T(lp); m += `<path d="${geo.map((pl) => pl.map((r) => 'M' + r.map((p) => T(p).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z').join('')).join('')}" fill="${F || nob ? '#b9d8c5' : CL[c.st[0]]}" stroke="${amp === i ? '#26332c' : '#fff'}" stroke-width="${amp === i ? 5 : 2.5}"/>`; lab += `<text x="${a}" y="${b}">${nm}</text><text x="${a}" y="${b + 27}" class="n">${F ? '≤ ' + n0(fl(c.tg)) : n0(c.cur)}</text>`; }
  const n = (s) => D.filter((d) => d.c.st[0] === s).length, tot = q(g0, amp), z = TC[tot.st[0]], single = gs.length === 1;
  const el = document.createElement('div'); el.className = 'info';
  el.innerHTML = `<header><img src="img/logo-plk.png" alt="" width="104" height="104"><div><h1>${F ? 'เป้าหมาย' : 'ผลการติดตามเป้าหมาย'}ลดจุดความร้อน ปี ${be(Y)}</h1><p>${amp < 0 ? 'จังหวัดพิษณุโลก 9 อำเภอ' : `อำเภอ${A[amp]} จังหวัดพิษณุโลก`} · ${per}</p></div><aside>${nob ? '<span>ไม่มีปีฐานสำหรับคิดเป้าหมาย</span>' : `<b>ลดลง ${pc}%</b><span>จากค่าเฉลี่ยปี ${bs}</span>`}</aside></header>
  <div class="im"><div class="ia"><div class="ics" style="grid-template-columns:repeat(${gs.length},minmax(0,1fr))">${gs.map(card).join('')}</div><div class="id"><h2>${F ? 'เป้าหมายรายอำเภอ (จุด)' : nob ? 'จำนวนรายอำเภอ (จุด)' : 'รายอำเภอเทียบเป้าหมาย (พบแล้ว / เป้า)'}<small>${g0 === 'all' ? 'รวมป่า เกษตร และเขต ส.ป.ก.' : G[g0].n}${F || nob ? '' : ' · เส้นดำ = เป้าหมาย'}</small></h2>${rows}</div></div>
  <div class="ip"><div class="ito"><div><span>${single ? G[g0].n : 'รวม 3 พื้นที่'}${amp < 0 ? ' ทั้งจังหวัด' : ' อ.' + A[amp]}</span><b>${F ? '≤ ' + n0(fl(tot.tg)) : n0(tot.cur)}<small>${F || nob ? ' จุด' : ` / ${n0(fl(tot.tg))} จุด`}</small></b></div>${nob ? '' : `<em style="background:${z[0]};color:${z[1]}">${tot.st[1]}</em>`}</div><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${m}${lab}</svg><div class="ile">${F || nob ? `<span>ตัวเลขบนแผนที่ = ${F ? 'เป้าหมาย' : 'จำนวนที่พบ'} (จุด)</span>` : `<span><i style="background:${CL.r}"></i>เกินเป้า${tot.run ? ' ณ วันนี้' : ''} ${n('r')} อำเภอ</span><span><i style="background:${CL.y}"></i>เฝ้าระวัง ${n('y')}</span><span><i style="background:${CL.g}"></i>อยู่ในเป้า ${n('g')}</span>`}</div></div></div>
  <footer><img src="img/logo-ddpm.png" alt="" width="42" height="60"><span><b>${ORG}</b><br>แหล่งที่มา: GISTDA (ดาวเทียมระบบ VIIRS) ผ่านระบบ PHITSANULOK FIRE &amp; AIR · ข้อมูลถึง ${th(LAST)}</span><strong>สายด่วน 1784</strong></footer>`;
  return el;
}
function infoShow() {
  $$('#ism button').forEach((b) => b.classList.toggle('on', b.dataset.m === IM));
  $('#isn').textContent = IM === 'pol' ? 'ทั้งจังหวัด 9 อำเภอ ตามนโยบาย ไม่เปลี่ยนตามตัวกรอง' : `ปี ${be(ty())} · ${area()} · ${G[S.g].n} ตามตัวกรองที่เลือกอยู่`;
  const v = $('#ipv'), k = v.clientWidth / 1920, e = infoGraphic(IM); v.style.height = 1080 * k + 'px'; e.style.transform = `scale(${k})`; v.replaceChildren(e);
}
const openInfo = (m) => { IM = m; $('#idlg').showModal(); infoShow(); };
$('#dock .stf').insertAdjacentHTML('beforebegin', '<button class="ifb" data-m="flt">อินโฟกราฟิก</button>');
document.addEventListener('click', (e) => { const b = e.target.closest('.ifb'); if (b) openInfo(b.dataset.m); });
$('#idlg').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return; if (b.dataset.m) { IM = b.dataset.m; return infoShow(); }
  const o = b.dataset.o; if (!o) return $('#idlg').close();
  const nm = `อินโฟกราฟิกเป้าหมายจุดความร้อน_ปี${be(IM === 'pol' ? POLICY : ty())}${IM === 'flt' && S.amp >= 0 ? '_' + A[S.amp] : ''}`;
  run(async () => { $('#ist').textContent = 'กำลังสร้างไฟล์…'; try { const c = await shot(infoGraphic(IM), '#eef4ee'); if (o === 'PDF') { const d = new jspdf.jsPDF({ orientation: 'l', unit: 'mm', format: [338.67, 190.5] }); d.addImage(c.toDataURL('image/jpeg', .94), 'JPEG', 0, 0, 338.67, 190.5); d.setProperties({ title: nm, author: ORG }); await save(d.output('blob'), nm + '.pdf'); } else await save(await new Promise((r) => c.toBlob(r, 'image/jpeg', .95)), nm + '.jpg'); $('#ist').textContent = 'สร้างไฟล์แล้ว'; } catch (x) { $('#ist').textContent = 'ยังไม่ได้บันทึกไฟล์ กรุณาลองใหม่'; throw x; } });
};
addEventListener('resize', () => { if ($('#idlg').open) infoShow(); });
$('#cpy').textContent = new Date().getFullYear() + 543;
render();
/* รับข้อมูลล่าสุดจากหลังบ้าน: ตอนเปิดหน้า ทุก 15 นาที และเมื่อกลับมาที่หน้านี้ */
let touched = false, lastSync = 0, syncing = null; ['pointerdown', 'keydown'].forEach((t) => addEventListener(t, () => { touched = true; }, { once: true, passive: true }));
function apply(d) {
  const y = ty(), atWin = S.a1 === win(y)[0] && S.a2 === (S.a1 <= LAST ? Math.min(win(y)[1], LAST) : win(y)[1]), had = win(POLICY)[0] <= LAST; NOW = d; load(d); WN = d.win; const op = PP; PP = okP(d.pct) ? d.pct : 10; if (S.pct === op) S.pct = PP;
  if (!touched) home(); else if (atWin) setWin(y); if (!touched || atWin) setB(); if (!had && win(POLICY)[0] <= LAST) S.ys.add(POLICY);
}
function sync() {
  if (!API.on) return Promise.resolve();
  return syncing ||= (async () => { try { const d = await API.data(NOW.v); lastSync = Date.now(); const was = OFF; OFF = false; if (d && !busy) apply(d); if (d || was) render(); } catch (e) { console.warn(e); OFF = true; render(); } finally { syncing = null; } })();
}
if (API.on) { sync(); setInterval(() => { if (!document.hidden) sync(); }, 9e5); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastSync > 6e5) sync(); }); }
if (API.has()) API.post('me').then((r) => { if (!r.must) signedIn(r); }).catch(() => {});
const ro = new ResizeObserver(() => { cmpChart(); drawMap(); }); ro.observe($('#cmpc'));
}
