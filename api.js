/* ติดต่อหลังบ้าน (Apps Script): รับข้อมูลล่าสุด และคำสั่งของ admin */
const API = (() => {
  const url = String(window.API_URL || '').trim(), on = /^https?:\/\/.+/.test(url), KEY = 'plk-target-data', TK = 'plk-target-token';
  const call = async (u, o) => {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 45000);
    try {
      const r = await fetch(u, { ...o, signal: c.signal, redirect: 'follow', cache: 'no-store' }); let j;
      try { j = JSON.parse(await r.text()); } catch { throw Object.assign(new Error('ติดต่อหลังบ้านไม่ได้ ตรวจลิงก์ในไฟล์ config.js และการตั้งค่า "ทุกคน" ของเว็บแอป'), { code: 'net' }); }
      if (!j.ok) throw Object.assign(new Error(j.error || 'ระบบขัดข้อง'), { code: j.code });
      return j;
    } catch (e) { if (e.code && typeof e.code === 'string') throw e; throw Object.assign(new Error('เชื่อมต่อไม่ได้ กรุณาตรวจอินเทอร์เน็ตแล้วลองใหม่'), { code: 'net' }); } finally { clearTimeout(t); }
  };
  const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  const valid = (d) => d && Array.isArray(d.rows) && d.rows.length % 4 === 0 && d.rows.length > 0 && Array.isArray(d.last) && int(d.last[0], 2022, 2100) && int(d.last[1], 1, 12) && int(d.last[2], 1, 31) && (d.pct === undefined || int(d.pct, 10, 50)) && d.win && int(d.win.m1, 1, 12) && int(d.win.m2, 1, 12) && int(d.win.d1, 1, 31) && int(d.win.d2, 1, 31) && d.rows.every((x, i) => int(x, 0, i % 4 === 0 ? 30000 : i % 4 === 1 ? 8 : i % 4 === 2 ? 5 : 1e6));
  const saved = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); return valid(d) && d.src === url ? d : null; } catch { return null; } };
  let tok = ''; try { tok = sessionStorage.getItem(TK) || ''; } catch { /* ใช้เฉพาะครั้งนี้ */ }
  const setTok = (t) => { tok = t || ''; try { tok ? sessionStorage.setItem(TK, tok) : sessionStorage.removeItem(TK); } catch { /* ใช้เฉพาะครั้งนี้ */ } };
  return {
    on, saved, has: () => !!tok,
    async data(v) { const d = await call(`${url}?v=${encodeURIComponent(v || '')}`); if (d.same) return null; if (!valid(d)) throw new Error('ข้อมูลไม่ครบ'); d.src = url; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* เก็บไม่ได้ ใช้เฉพาะครั้งนี้ */ } return d; },
    async post(action, o = {}) { try { const j = await call(url, { method: 'POST', body: JSON.stringify({ ...o, action, token: tok }) }); if (j.token) setTok(j.token); return j; } catch (e) { if (e.code === 'auth') setTok(''); throw e; } },
    async out() { const p = this.post('logout').catch(() => {}); setTok(''); await p; }
  };
})();
