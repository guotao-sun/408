/* 肖四交互页 · 通用脚本 */
(function () {
  const S = window.XIAO4_SET;
  if (!S) return;
  const KEY = 'xiao4_set' + S.set + '_v1';
  const TKEY = 'xiao4_theme';
  const LETTERS = 'ABCD';

  let ans = {};
  try { ans = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { ans = {}; }
  const draft = {}; // 多选未提交的选中项

  const single = S.single || [];
  const multi = S.multi || [];
  const essay = S.essay || [];
  const TOTAL = single.length + multi.length;

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(ans)); } catch (e) {} };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const paras = s => String(s).split('\n').filter(x => x.trim()).map(x => '<p>' + esc(x) + '</p>').join('');

  /* ---------- 单题渲染 ---------- */
  function optHtml(n, k, text, picked, show) {
    let cls = 'opt';
    let mk = '';
    if (show && picked) {
      cls += ' lock';
      const mine = String(picked).indexOf(k) > -1;
      const isAns = String((S._map[n] || {}).ans || '').indexOf(k) > -1;
      if (isAns && mine) { cls += ' correct mine'; mk = '✓'; }
      else if (isAns) { cls += ' correct missed'; mk = S.multi.some(m => m.n === n) ? '✓漏' : '✓'; }
      else if (mine) { cls += ' wrong'; mk = '✗'; }
      else { cls += ' dim'; }
    } else if (!picked && draft[n] && draft[n].indexOf(k) > -1) {
      cls += ' sel';
    }
    if (draft[n] && draft[n].indexOf(k) > -1 && !show) cls += ' sel';
    return '<button class="' + cls + '" data-n="' + n + '" data-k="' + k + '">' +
      '<span class="k">' + k + '</span><span class="t">' + esc(text || '') + '</span>' +
      (mk ? '<span class="mk">' + mk + '</span>' : '') + '</button>';
  }

  function expHtml(q, picked, isMulti) {
    const ok = picked === q.ans;
    const pt = isMulti ? 2 : 1;
    const cmp = '<div class="ans-cmp">' +
      '<span>你的答案 <b class="' + (ok ? 'ok' : 'bad') + '">' + esc(picked || '未答') + '</b></span>' +
      '<span>正确答案 <b>' + esc(q.ans || '') + '</b></span>' +
      '<span class="vd ' + (ok ? 'ok' : 'bad') + '">' +
        (ok ? '答对 +' + pt + ' 分' : '答错 0 分' + (isMulti ? '（多选须全对）' : '')) + '</span>' +
      '</div>';
    return '<div class="exp show">' + cmp + '<div><span class="lb">答案解析</span></div>' + paras(q.why) +
      (q.src ? '<div style="margin-top:8px;color:var(--muted);font-size:12px">' + esc(q.src) + '</div>' : '') +
      '<button class="redo" data-redo="' + q.n + '">重做本题</button></div>';
  }

  function card(q, isMulti) {
    const picked = ans[q.n] || '';
    const cls = picked ? (picked === q.ans ? ' done-ok' : ' done-bad') : '';
    const opts = q.o.map((t, i) => optHtml(q.n, LETTERS[i], t, picked, !!picked)).join('');
    const tag = isMulti ? '多选 · 2分' : '单选 · 1分';
    let extra = '';
    if (isMulti && !picked) {
      const sel = draft[q.n] || '';
      extra = '<div class="submit-row"><button class="submit" data-submit="' + q.n + '"' +
        (sel.length < 2 ? ' disabled' : '') + '>提交答案</button>' +
        '<span class="hint-sel" id="hint-' + q.n + '">' +
        (sel ? '已选 ' + sel.split('').join(' ') : '选出 2–4 项后提交') + '</span></div>';
    }
    return '<div class="q' + cls + '" id="q-' + q.n + '">' +
      '<div class="qh"><span class="qn">' + q.n + '.</span><span class="stem">' + esc(q.stem || '') + '</span>' +
      '<span class="tag">' + tag + '</span></div>' +
      '<div class="opts">' + opts + '</div>' + extra + (picked ? expHtml(q, picked, isMulti) : '') + '</div>';
  }

  function essayCard(e) {
    const pts = (e.points || []).map(p => '<div class="pt">' + esc(p.h) + '</div>' + paras(p.t)).join('');
    return '<div class="q essay" id="q-' + e.n + '">' +
      '<div class="qh"><span class="qn">' + e.n + '.</span><span class="stem">' +
      (e.brief ? esc(e.brief) : '结合材料回答问题') + '</span>' +
      '<span class="tag">' + esc(e.subject || '分析题') + ' · 10分</span></div>' +
      (e.material && e.material.length ? '<div class="material">' +
        e.material.map(p => /^材料\d+$/.test(p) ? '<p class="mat-h">' + esc(p) + '</p>' : '<p>' + esc(p) + '</p>').join('') + '</div>' : '') +
      '<div class="asks">' + (e.asks || []).map(a => '<p>' + esc(a) + '</p>').join('') + '</div>' +
      '<button class="reveal" data-reveal="' + e.n + '">看参考答案</button>' +
      '<div class="ansbody" id="ans-' + e.n + '">' + pts + '</div></div>';
  }

  /* ---------- 页面 ---------- */
  function paint() {
    S._map = {};
    single.concat(multi).forEach(q => { S._map[q.n] = q; });

    const singleH = single.map(q => card(q, false)).join('');
    const multiH = multi.map(q => card(q, true)).join('');
    const essayH = essay.map(essayCard).join('');

    document.getElementById('app').innerHTML =
      '<div class="paper-title">' + esc(S.title) + '</div>' +
      '<div class="paper-sub">' + esc(S.sub || '') + '</div>' +
      (single.length ? '<section id="sec-single"><div class="sec-h"><h2>一、单项选择题</h2>' +
        '<span class="cnt">16 题 · 每题 1 分</span></div>' + singleH + '</section>' : '') +
      (multi.length ? '<section id="sec-multi"><div class="sec-h"><h2>二、多项选择题</h2>' +
        '<span class="cnt">17 题 · 每题 2 分</span></div>' + multiH + '</section>' : '') +
      (essay.length ? '<section id="sec-essay"><div class="sec-h"><h2>三、材料分析题</h2>' +
        '<span class="cnt">5 题 · 每题 10 分</span></div>' + essayH + '</section>' : '');
    stats();
  }

  function repaint(n) {
    const q = S._map[n];
    if (!q) return;
    const el = document.getElementById('q-' + n);
    if (!el) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = card(q, n > 16 && n <= 33);
    el.replaceWith(tmp.firstElementChild);
    stats();
  }

  function stats() {
    let done = 0, right = 0, score = 0;
    const FULL = single.length + multi.length * 2; // 单选每题1分、多选每题2分，分析题不计分
    single.concat(multi).forEach(q => {
      if (ans[q.n]) {
        done++;
        if (ans[q.n] === q.ans) { right++; score += (multi.some(m => m.n === q.n) ? 2 : 1); }
      }
    });
    document.getElementById('prog').textContent = done + ' / ' + TOTAL;
    document.getElementById('right').textContent = right;
    document.getElementById('rate').textContent = done ? Math.round(right / done * 100) + '%' : '—';
    const sc = document.getElementById('score');
    if (sc) sc.textContent = score + ' / ' + FULL;
  }

  /* ---------- 事件 ---------- */
  document.getElementById('app').addEventListener('click', function (ev) {
    const opt = ev.target.closest('.opt');
    if (opt) {
      const n = +opt.dataset.n, k = opt.dataset.k;
      const isMulti = n > 16;
      if (ans[n]) return; // 已判分，锁定
      if (isMulti) {
        let cur = draft[n] || '';
        cur = cur.indexOf(k) > -1 ? cur.replace(k, '') : (cur + k).split('').sort().join('');
        draft[n] = cur;
        repaint(n);
      } else {
        ans[n] = k; save(); repaint(n);
      }
      return;
    }
    const sub = ev.target.closest('.submit');
    if (sub) {
      const n = +sub.dataset.submit;
      const cur = draft[n] || '';
      if (cur.length < 2) return;
      ans[n] = cur; save(); repaint(n); return;
    }
    const redo = ev.target.closest('.redo');
    if (redo) {
      const n = +redo.dataset.redo;
      delete ans[n]; delete draft[n]; save(); repaint(n); return;
    }
    const rev = ev.target.closest('.reveal');
    if (rev) {
      const n = +rev.dataset.reveal;
      const box = document.getElementById('ans-' + n);
      if (box) {
        box.classList.toggle('show');
        rev.textContent = box.classList.contains('show') ? '收起参考答案' : '看参考答案';
      }
    }
  });

  /* ---------- 计时 ---------- */
  let sec = 0, paused = false;
  const fmt = s => {
    const m = Math.floor(s / 60), r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  };
  setInterval(() => {
    if (paused) return;
    sec++;
    const c = document.getElementById('clock');
    if (c) c.textContent = fmt(sec);
  }, 1000);

  document.getElementById('pause').addEventListener('click', function () {
    paused = !paused;
    this.textContent = paused ? '继续' : '暂停';
  });
  document.getElementById('reset').addEventListener('click', function () {
    if (!confirm('清空本套所有作答记录？')) return;
    ans = {}; Object.keys(draft).forEach(k => delete draft[k]); save(); paint();
  });

  /* ---------- 主题 ---------- */
  const panel = document.getElementById('themePanel');
  document.getElementById('themeBtn').addEventListener('click', function (e) {
    e.stopPropagation();
    panel.classList.toggle('show');
    this.setAttribute('aria-expanded', panel.classList.contains('show'));
  });
  document.addEventListener('click', e => { if (!panel.contains(e.target)) panel.classList.remove('show'); });
  panel.addEventListener('click', e => {
    const b = e.target.closest('.swbtn');
    if (!b) return;
    const t = b.dataset.theme;
    if (t === 'default') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(TKEY, t); } catch (err) {}
    panel.querySelectorAll('.swbtn').forEach(x => x.setAttribute('aria-checked', x === b));
    panel.classList.remove('show');
  });
  try {
    const t = localStorage.getItem(TKEY);
    if (t && t !== 'default') document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
  setTimeout(() => {
    panel.querySelectorAll('.swbtn').forEach(x => x.setAttribute('aria-checked',
      (x.dataset.theme === (localStorage.getItem(TKEY) || 'default'))));
  }, 0);

  paint();

  // 顶栏高度自适应：窄屏压缩后 chips 的粘性位置仍紧贴顶栏
  const barEl = document.querySelector('.bar');
  const syncBarH = () => {
    if (!barEl) return;
    document.documentElement.style.setProperty('--bar-h', barEl.offsetHeight + 'px');
  };
  syncBarH();
  window.addEventListener('resize', syncBarH);
  window.addEventListener('load', syncBarH);
})();
