/* 從數位方志到智慧導覽 — 互動腳本 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  /* ---------- 投影片資料 ---------- */
  var SLIDES = {
    1: '一場講座如何與 AI 共同構思？', 2: '從數位方志到智慧導覽：講題與大綱', 3: 'AI 時代，為什麼更需要建立自己的知識庫？',
    4: '從問答工具到行動代理：AI 的三種協作模式', 5: 'AI 時代的教育轉向：從操作工具到設計協作',
    6: '單元 1｜從自然地理學課堂出發', 7: '自然地理學課堂裡，我想讓學生學會什麼？', 9: 'AI 在自然地理學教學中的創新應用',
    10: '引導式 AI 助教如何配合教材與學習單？', 11: '從教室到實察：看到的現象，如何形成解釋？', 12: '地理眼與數位足跡：野外實察攝影與 Google 地圖實作',
    13: '學生用了 AI，教師更需要看見學習過程', 14: '從自己的課程回看 AI 的效用與限制',
    15: '單元 2｜從電子書、故事地圖到吉安鄉志 GPT', 16: '吉安鄉志的三種數位入口', 17: '地方志，是理解地方的資料與素材',
    18: '電子書、簡明版故事地圖與鄉志 GPT', 19: '一次問答，如何回到鄉志核對？', 20: 'L1–L4：檢查工具能處理到哪裡',
    21: '候選文化遊程，需要哪些資料才能成為可行路線？',
    22: '單元 3｜從防災故事地圖到 AI 協作製圖', 23: '防災故事地圖如何組織地方資訊？', 24: '馬太鞍溪堰塞湖應變及監測圖資',
    25: '從既有圖資出發，請 AI 協助 QGIS 製圖', 26: '土地公帶路：大全村百年地景歷史地圖', 27: '把地方記憶，畫成防災的力量',
    28: '地圖完成後，我如何看出需要修改的地方？', 29: 'AI 執行製圖，專業者掌握資料與判讀',
    30: '單元 4｜從解說員培力到數位敘事', 31: '太魯閣：從解說員的現地經驗開始', 32: '現場說得清楚，如何轉成離開現場也能讀懂的內容？',
    33: '步道節點與主題模組，形成數位敘事的骨架', 34: '走讀太魯閣台地：一座會說故事的自然教室', 35: 'AI 圖像如何補充現場不容易看見的過程？',
    36: '圖文、地圖與 QR Code 如何共同支持導覽？', 37: '培力讓解說員持續參與數位內容的判讀與修訂',
    38: '單元 5｜吉野村單車走讀', 39: '吉野村：一場走讀如何發展成多種數位成果？', 40: '與鄉志 GPT 討論選點，建立可以查核的解說初稿',
    41: '同一份解說，如何成為手機上的圖文與聲音？', 42: '透過 AI 協作，讓走讀構想成為 3D 互動網頁', 43: '地方研究提供內容，AI 協助延伸表達與製作',
    44: '騎遊吉野 3D 互動網頁',
    45: '單元 6｜豐田村 AI 文史口譯', 46: '豐田村：AI 進入台日師生文史導覽', 47: '研究如何觀察 AI 口譯的使用經驗？',
    48: '理解與降低障礙獲肯定，語言品質仍有改善空間', 49: '狛犬事件：察覺異常之後，如何重新表達？', 50: '現場可靠性，來自模型、設備與工作安排',
    51: '準備、口譯、監測、修正與再利用',
    52: '單元 7｜未來展望：GeoAI 與多模態', 53: '從這些案例出發，我如何看待 GeoAI？', 54: '文字、圖像、語音與位置，可以互相補充',
    55: '未來構想一：從一張實察照片開始提問', 56: '未來構想二：站在地方，連結故事與空間條件', 57: '生成式 AI 如何放大我們既有的專業與能力？',
    58: '交流：從各位熟悉的工作開始'
  };
  var GROUPS = [
    { label: '全部', from: 1, to: 58 },
    { label: '開場', from: 1, to: 5 },
    { label: '單元 1 課堂', from: 6, to: 14 },
    { label: '單元 2 鄉志', from: 15, to: 21 },
    { label: '單元 3 防災', from: 22, to: 29 },
    { label: '單元 4 太魯閣', from: 30, to: 37 },
    { label: '單元 5 吉野', from: 38, to: 44 },
    { label: '單元 6 豐田', from: 45, to: 51 },
    { label: '單元 7 GeoAI', from: 52, to: 58 }
  ];
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var full = function (n) { return 'assets/img/slides/slide-' + pad(n) + '.jpg'; };
  var thumb = function (n) { return 'assets/img/thumbs/slide-' + pad(n) + '.jpg'; };

  function thumbBtn(n, list) {
    var b = document.createElement('button');
    b.className = 'thumb';
    b.type = 'button';
    b.innerHTML = '<img loading="lazy" decoding="async" width="520" height="293" alt="投影片第 ' + n + ' 頁：' + SLIDES[n] + '" src="' + thumb(n) + '"><span><b>p.' + n + '</b>' + SLIDES[n] + '</span>';
    b.addEventListener('click', function () { openLB(list, list.indexOf(n)); });
    return b;
  }

  /* ---------- 燈箱 ---------- */
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  var lbList = [], lbIdx = 0, lastFocus = null;
  function showLB() {
    var n = lbList[lbIdx];
    lbImg.src = full(n);
    lbImg.alt = '投影片第 ' + n + ' 頁：' + SLIDES[n];
    lbCap.innerHTML = '<b>p.' + n + '</b>' + SLIDES[n] + '　（' + (lbIdx + 1) + ' / ' + lbList.length + '）';
    [lbList[lbIdx + 1], lbList[lbIdx - 1]].forEach(function (m) { if (m) { var i = new Image(); i.src = full(m); } });
  }
  function openLB(list, i) {
    lbList = list; lbIdx = Math.max(0, i); lastFocus = document.activeElement;
    showLB(); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('#lbClose').focus();
  }
  function closeLB() { lb.classList.remove('open'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  function stepLB(d) { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLB(); }
  $('#lbClose').addEventListener('click', closeLB);
  $('#lbPrev').addEventListener('click', function () { stepLB(-1); });
  $('#lbNext').addEventListener('click', function () { stepLB(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLB();
    else if (e.key === 'ArrowLeft') stepLB(-1);
    else if (e.key === 'ArrowRight') stepLB(1);
    else if (e.key === 'Tab') { // 簡易焦點鎖定
      var f = $$('.lb-btn', lb); var i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) stepLB(dx < 0 ? 1 : -1);
  });

  /* ---------- 章節投影片條 ---------- */
  $$('.strip[data-slides]').forEach(function (el) {
    var list = el.getAttribute('data-slides').split(',').map(Number);
    list.forEach(function (n) { el.appendChild(thumbBtn(n, list)); });
  });

  /* ---------- 投影片總覽 ---------- */
  var gallery = $('#gallery'), filters = $('#galleryFilters');
  var ALL = Object.keys(SLIDES).map(Number).sort(function (a, b) { return a - b; });
  function renderGallery(g) {
    var list = ALL.filter(function (n) { return n >= g.from && n <= g.to; });
    gallery.innerHTML = '';
    list.forEach(function (n) { gallery.appendChild(thumbBtn(n, list)); });
  }
  GROUPS.forEach(function (g, i) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = g.label;
    b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    b.addEventListener('click', function () {
      $$('button', filters).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true'); renderGallery(g);
    });
    filters.appendChild(b);
  });
  renderGallery(GROUPS[0]);

  /* ---------- 通用：步驟器 / 階梯（tab + panel） ---------- */
  function tabset(root, btnSel) {
    var btns = $$(btnSel, root), panels = $$('.panel[data-p]', root);
    function sel(i) {
      btns.forEach(function (b, j) { b.setAttribute('aria-selected', j === i ? 'true' : 'false'); b.tabIndex = j === i ? 0 : -1; });
      panels.forEach(function (p, j) { p.hidden = j !== i; });
    }
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { sel(i); });
      b.addEventListener('keydown', function (e) {
        var d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
        if (!d) return; e.preventDefault(); var n = (i + d + btns.length) % btns.length; sel(n); btns[n].focus();
      });
    });
    sel(0);
  }
  $$('[data-stepper]').forEach(function (r) { tabset(r, '.steps button'); });
  $$('[data-ladder]').forEach(function (r) { tabset(r, '.rung'); });

  /* 構想 tabs */
  $$('[data-tabs]').forEach(function (bar) {
    var btns = $$('button', bar);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); var p = document.getElementById(x.getAttribute('data-t')); if (p) p.hidden = x !== b; });
      });
    });
  });

  /* ---------- PKI 層次 ---------- */
  $$('.layer').forEach(function (b) {
    b.addEventListener('click', function () { b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); });
  });

  /* ---------- 三種協作模式 ---------- */
  var modes = $('#modes'), verdict = $('#modeVerdict');
  $$('[data-mode]').forEach(function (b) {
    b.addEventListener('click', function () {
      var m = b.getAttribute('data-mode');
      $$('[data-mode]').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      modes.classList.remove('stairs', 'parallel'); modes.classList.add(m);
      verdict.textContent = m === 'parallel'
        ? '三種模式不是能力高低的排名，而是 AI 獲得的工作脈絡、任務範圍及自主權不同。'
        : '看起來像是一路「升級」……真的是這樣嗎？';
    });
  });

  /* ---------- 翻卡 ---------- */
  $$('.flip').forEach(function (b) {
    b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); });
  });

  /* ---------- AI 助教模擬 ---------- */
  (function () {
    var log = $('#tutorLog'), form = $('#tutorForm'), input = $('#tutorInput');
    if (!log) return;
    var Q = [
      { q: '你觀察到什麼？先描述現象就好，還不用解釋原因。', ws: 0, ex: '例：海岸邊有一層層傾斜的岩層，靠海的一側比較破碎。' },
      { q: '你覺得可能是什麼原因造成的？你的依據是什麼？', ws: [1, 2], ex: '例：可能是海浪長期侵蝕；依據是課本中「差異侵蝕」的概念圖。' },
      { q: '還能怎麼確認？有哪些問題需要回去查資料？', ws: 3, ex: '例：查這段海岸的地質圖，比較不同季節的照片。' }
    ];
    var step = 0;
    function bubble(cls, html) { var d = document.createElement('div'); d.className = 'bubble ' + cls; d.innerHTML = html; log.appendChild(d); }
    function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
    function ask() {
      if (step < Q.length) { bubble('ai', Q[step].q); input.placeholder = Q[step].ex; }
      else { bubble('sys', '三個問題都完成了！AI 助教沒有給你答案——你的觀察與判斷都留在學習單上。'); input.placeholder = '已完成，可按「重新開始」'; input.disabled = true; }
    }
    function reset() {
      step = 0; log.innerHTML = ''; input.disabled = false; input.value = '';
      for (var i = 0; i < 4; i++) $('#ws' + i).textContent = '';
      bubble('sys', '看著上方的海岸插圖，回答 AI 助教的問題。'); ask();
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim(); if (!v || step >= Q.length) return;
      bubble('me', esc(v));
      var w = Q[step].ws;
      if (Array.isArray(w)) {
        var parts = v.split(/[；;]|依據是|依據：|因為/);
        $('#ws1').textContent = parts[0].trim() || v;
        $('#ws2').textContent = parts.length > 1 ? parts.slice(1).join(' ').trim() : '（請補上你參考的概念或資料）';
      } else { $('#ws' + w).textContent = v; }
      input.value = ''; step++;
      setTimeout(ask, 350);
    });
    $('#tutorReset').addEventListener('click', reset);
    reset();
  })();

  /* ---------- 效用盤點 ---------- */
  (function () {
    var detail = $('#auditDetail'); if (!detail) return;
    var TXT = {
      none: '<div class="callout sage"><p>這是課程中導入的 AI 應用之一：教材中文化、圖表優化改繪、教學概念圖、AI 產製學習單（Notion 內建 AI）與 Notion 課程網站，協助把開放教材轉成更易讀、貼近在地的學習材料。</p></div>',
      qr: '<div class="callout"><p><b>後來放棄了。</b>用 QR Code 點名，最後竟認不得學生；改回傳統簽到後，看著學生的簽名也順便認識學生。學生走進教室簽名，有一種溫度與儀式感。</p></div>',
      tutor: '<div class="callout gold"><p><b>看起來很美好，實際使用率卻不高。</b>學生覺得它冰冷，寧願去問同學或真人助教；若只是要完成學習單，他們也可能直接去問其他 AI。</p></div>',
      notes: '<div class="callout sage"><p><b>評價還不錯，</b>但多數學生課後不太複習；對缺課的學生最有幫助。延伸用法：把課堂重點連同一份 AI 與高等教育指引交給 AI，請它針對研究生的研究主題提出建議，讓筆記成為自主學習的線索。</p></div>'
    };
    $$('#audit .ap').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('#audit .ap').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        detail.innerHTML = TXT[b.getAttribute('data-k')];
      });
    });
  })();

  /* ---------- 製圖檢查清單 ---------- */
  (function () {
    var boxes = $$('#mapCheck input'), st = $('#checkStatus'); if (!st) return;
    function upd() {
      var n = boxes.filter(function (b) { return b.checked; }).length;
      st.innerHTML = (n === boxes.length ? '全部檢查完成！<b>本案例的修訂重點：強化村界、補齊村名</b>——這些修訂，來自對地圖用途的判斷。' : '已檢查 <b>' + n + '</b> / ' + boxes.length + ' 項') + '<div class="meter"><i style="width:' + (n / boxes.length * 100) + '%"></i></div>';
    }
    boxes.forEach(function (b) { b.addEventListener('change', upd); });
  })();

  /* ---------- 落葉分解 ---------- */
  (function () {
    var btn = $('#leafPlay'); if (!btn) return;
    var st = $$('#leaf .stage'), timer = [];
    btn.addEventListener('click', function () {
      timer.forEach(clearTimeout); timer = [];
      st.forEach(function (s) { s.classList.remove('on'); });
      st.forEach(function (s, i) { timer.push(setTimeout(function () { s.classList.add('on'); }, 200 + i * 900)); });
    });
  })();

  /* ---------- 狛犬事件 ---------- */
  (function () {
    var track = $('#storyTrack'); if (!track) return;
    var BEATS = [
      { av: '🧑‍🏫', who: '地方文史工作者（中文解說）', tx: '介紹寺廟前的「狛犬」——一種外形像狗的神獸。' },
      { av: '📱', who: 'AI 口譯的理解', tx: '把「狛犬」理解成了<span class="strike">「破掉的犬」</span>，以為是一件<b>損壞的文物</b>，接下來的整段脈絡都翻錯了。', cls: 'alert' },
      { av: '👂', who: '01 察覺異常｜郭老師在旁監測', tx: 'AI 的輸出偏離了原本的文化情境。', cls: 'alert' },
      { av: '💬', who: '02 改用概念描述', tx: '一時想不起狛犬的日文說法，便以外形與文化意涵補充輸入：它是「長得很像狗的神獸」。' },
      { av: '✅', who: 'AI 口譯', tx: '隨即理解，並正確翻譯。', cls: 'ok' },
      { av: '📒', who: '03 後續記錄', tx: '事後紀錄記載這次翻譯獲得修正。<b>只有知道原本要說什麼，才能發現錯誤並重新表達。</b>', cls: 'ok' }
    ];
    var i = 0, cnt = $('#storyCount'), next = $('#storyNext');
    function render() {
      if (i >= BEATS.length) return;
      var b = BEATS[i], d = document.createElement('div');
      d.className = 'beat ' + (b.cls || '');
      d.innerHTML = '<div class="av" aria-hidden="true">' + b.av + '</div><div class="tx"><span class="who">' + b.who + '</span>' + b.tx + '</div>';
      track.appendChild(d); i++; cnt.textContent = i + ' / ' + BEATS.length;
      next.disabled = i >= BEATS.length; next.style.opacity = next.disabled ? .5 : 1;
    }
    next.addEventListener('click', render);
    $('#storyReset').addEventListener('click', function () { track.innerHTML = ''; i = 0; next.disabled = false; next.style.opacity = 1; render(); });
    render();
  })();

  /* ---------- ≠ 練習 ---------- */
  (function () {
    var cards = $$('#neq .neq-card'), st = $('#neqStatus'); if (!st) return;
    function upd() {
      var n = cards.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }).length;
      st.innerHTML = n === cards.length ? '全部揭曉：<b>九組都是「≠」</b>。AI 放大了產出的速度，界線則需要懂地方、懂資料的人來守住。' : '已揭曉 <b>' + n + '</b> / ' + cards.length;
    }
    cards.forEach(function (c) { c.addEventListener('click', function () { c.setAttribute('aria-pressed', 'true'); upd(); }); });
  })();

  /* ---------- 總表跳轉 ---------- */
  $$('.matrix tbody tr[data-go]').forEach(function (tr) {
    tr.tabIndex = 0;
    var go = function () { var t = $(tr.getAttribute('data-go')); if (t) t.scrollIntoView({ behavior: 'smooth' }); };
    tr.addEventListener('click', go);
    tr.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
  });

  /* ---------- 反思筆記 ---------- */
  (function () {
    var box = $('#reflectBox'), note = $('#savedNote'); if (!box) return;
    var KEY = 'talk-reflection';
    var v = store.get(KEY); if (v) { box.value = v; note.textContent = '已載入你上次的筆記'; }
    var t;
    box.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { store.set(KEY, box.value); note.textContent = '已自動儲存於此瀏覽器'; }, 400); });
    $$('#prompts button').forEach(function (b) {
      b.addEventListener('click', function () {
        box.value += (box.value && !/\n$/.test(box.value) ? '\n' : '') + b.textContent; box.focus();
        box.dispatchEvent(new Event('input'));
      });
    });
    $('#copyReflect').addEventListener('click', function () {
      var done = function () { note.textContent = '已複製到剪貼簿'; };
      if (navigator.clipboard) navigator.clipboard.writeText(box.value).then(done, function () { box.select(); });
      else { box.select(); try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ } }
    });
  })();

  /* ---------- 數字動畫與長條 ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count')), dec = parseInt(el.getAttribute('data-dec') || '0', 10), t0 = null;
    function f(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 1200); var e = 1 - Math.pow(1 - p, 3); el.textContent = (target * e).toFixed(dec); if (p < 1) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }

  /* ---------- 捲動相關：進度、目前章節、淡入 ---------- */
  var prog = $('#progress'), toTop = $('#toTop');
  function onScroll() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    prog.style.width = (max > 0 ? (h.scrollTop / max * 100) : 0) + '%';
    toTop.classList.toggle('show', h.scrollTop > 800);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  if ('IntersectionObserver' in window) {
    var links = $$('.chapnav a');
    var secIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('active', on);
          if (on && a.scrollIntoView && window.innerWidth < 760) { a.parentNode.scrollLeft = a.offsetLeft - 40; }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('section[id]').forEach(function (s) { secIO.observe(s); });

    var revIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        $$('[data-count]', e.target).forEach(countUp);
        $$('.track i[data-w]', e.target).forEach(function (i) { i.style.width = i.getAttribute('data-w') + '%'; });
        revIO.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(function (el) { revIO.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
    $$('[data-count]').forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
    $$('.track i[data-w]').forEach(function (i) { i.style.width = i.getAttribute('data-w') + '%'; });
  }

  /* ---------- 深淺色 ---------- */
  $('#themeToggle').addEventListener('click', function () {
    var root = document.documentElement, cur = root.getAttribute('data-theme');
    if (!cur) cur = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var nx = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', nx); store.set('theme', nx);
  });

  /* 由網址錨點開啟全文 */
  function openHash() { var t = location.hash && document.getElementById(location.hash.slice(1)); if (t && t.tagName === 'DETAILS') t.open = true; }
  window.addEventListener('hashchange', openHash); openHash();
})();
