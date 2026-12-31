(function () {
  const C = window.__C;
  if (!C || !C.api) { console.error('addon api 未就绪'); return; }
  const api = C.api;

  const css = `
  #cdock{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:50;
    width:min(760px,calc(100vw - 28px));
    background:linear-gradient(180deg,rgba(16,34,42,.86),rgba(10,24,32,.9));
    backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
    border:1px solid rgba(255,255,255,.16);border-radius:20px;padding:12px 16px 13px;
    box-shadow:0 14px 44px rgba(0,0,0,.34);color:#f4f7f6;
    font-family:"PingFang SC","Microsoft YaHei",-apple-system,sans-serif;user-select:none;}
  #cdock.cd-hide{display:none}
  .cd-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .cd-row + .cd-row{margin-top:11px;padding-top:11px;border-top:1px solid rgba(255,255,255,.09)}
  .cd-lab{font-size:13px;color:#bcd5d3;letter-spacing:.5px}
  #cd-time{font-variant-numeric:tabular-nums;font-weight:700;font-size:18px;min-width:58px;color:#ffe2a8}
  #cd-phase{font-size:12px;color:#a8c7c5;min-width:42px}
  .cd-sliderwrap{flex:1;min-width:170px;display:flex;flex-direction:column;gap:3px}
  input[type=range].cd-range{-webkit-appearance:none;appearance:none;width:100%;height:8px;border-radius:99px;outline:none;cursor:pointer;
    background:linear-gradient(90deg,#1b2c5e 0%,#2b3f7c 14%,#ff9c57 25%,#ffd79a 31%,#bfe4ff 42%,#8ecdf7 62%,#ffbe76 72%,#ff8352 76%,#6b4c7a 82%,#1b2c5e 92%,#162248 100%)}
  input[type=range].cd-range::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#fffaf0;border:3px solid #f0a54a;box-shadow:0 2px 8px rgba(0,0,0,.4);cursor:grab}
  input[type=range].cd-range::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fffaf0;border:3px solid #f0a54a}
  .cd-btns{display:flex;gap:6px;flex-wrap:wrap}
  .cd-btn{appearance:none;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#f4f7f6;
    border-radius:999px;padding:7px 14px;font-size:13.5px;font-family:inherit;cursor:pointer;transition:all .15s ease;
    display:inline-flex;align-items:center;gap:5px;white-space:nowrap;font-weight:600}
  .cd-btn:hover{background:rgba(255,255,255,.17)}
  .cd-btn:active{transform:scale(.96)}
  .cd-btn.cd-on{background:#ffe0a3;border-color:#ffe0a3;color:#1b2f2c}
  .cd-btn.cd-male.cd-on{background:#8fd4ff;border-color:#8fd4ff;color:#0e2a3a}
  .cd-btn.cd-female.cd-on{background:#ffc2d9;border-color:#ffc2d9;color:#4a1529}
  .cd-btn.cd-rain.cd-on{background:#7cc7f5;border-color:#7cc7f5;color:#0d2838}
  .cd-btn.cd-couple.cd-on{background:#ffb8d1;border-color:#ffb8d1;color:#4a1229}
  .cd-seg{display:inline-flex;background:rgba(255,255,255,.08);border-radius:999px;padding:3px;gap:2px}
  .cd-seg .cd-btn{border:none;background:transparent}
  .cd-seg .cd-btn:hover{background:rgba(255,255,255,.14)}
  .cd-ico{font-size:15px}
  #cd-roombadge{position:fixed; left:0; bottom:0; z-index:45; background:#0d252d; border:1px solid rgba(255,255,255,.18); border-radius:0 16px 0 0; padding:14px 22px 16px 18px; color:#fff; font:14px 'PingFang SC','Microsoft YaHei',sans-serif; display:none; min-width:300px; min-height:126px; box-shadow:0 8px 30px rgba(0,0,0,.3)}
  #cd-roombadge b{display:block; font-size:19px; margin-top:4px; color:#ffe2a8}
  #cd-roombadge span{font-size:12px; color:#a9ccc9}
  #cd-enter,#cd-exit{position:fixed;left:50%;z-index:51;transform:translateX(-50%);
    background:rgba(255,246,224,.96);color:#1d3a36;border:none;border-radius:999px;padding:10px 22px;
    font-size:15px;font-weight:700;font-family:"PingFang SC","Microsoft YaHei",sans-serif;cursor:pointer;
    box-shadow:0 8px 26px rgba(0,0,0,.32);display:none}
  #cd-enter{bottom:158px}
  #cd-exit{bottom:158px}
  #cd-enter:hover,#cd-exit:hover{background:#ffe6b3}
  #cd-toast{position:fixed;top:74px;left:50%;transform:translateX(-50%);z-index:60;pointer-events:none;
    background:rgba(14,32,38,.85);color:#ffe7b5;padding:8px 16px;border-radius:999px;font-size:13px;
    font-family:"PingFang SC","Microsoft YaHei",sans-serif;opacity:0;transition:opacity .2s}
  #cd-hint{position:fixed;bottom:152px;right:18px;z-index:50;color:rgba(255,255,255,.78);font-size:12px;
    font-family:"PingFang SC","Microsoft YaHei",sans-serif;text-shadow:0 1px 4px rgba(0,0,0,.6);pointer-events:none;text-align:right;line-height:1.7}
  @media(max-width:900px){ #cd-hint{display:none} }
  .cd-btn{touch-action:manipulation}
  /* 横屏（宽而矮，如手机横过来） */
  @media (orientation: landscape) and (max-height: 560px) {
    #cdock{ bottom:8px; padding:6px 12px; border-radius:14px; width:auto; max-width:calc(100vw - 340px); }
    .cd-row{flex-wrap:nowrap; gap:6px}
    .cd-row + .cd-row{margin-top:5px; padding-top:5px}
    .cd-btn{padding:5px 10px; font-size:12px}
    #cd-time{font-size:15px; min-width:46px}
    #cd-phase{display:none}
    .cd-lab{display:none}
    input[type=range].cd-range{height:6px; min-width:110px}
    #cd-roombadge{position:fixed; left:0; bottom:0; z-index:45; background:#0d252d; border:1px solid rgba(255,255,255,.18); border-radius:0 16px 0 0; padding:14px 22px 16px 18px; color:#fff; font:14px 'PingFang SC','Microsoft YaHei',sans-serif; display:none; min-width:300px; min-height:126px; box-shadow:0 8px 30px rgba(0,0,0,.3)}
  #cd-roombadge b{display:block; font-size:19px; margin-top:4px; color:#ffe2a8}
  #cd-roombadge span{font-size:12px; color:#a9ccc9}
  #cd-enter,#cd-exit{bottom:auto; top:64px; font-size:13px; padding:7px 14px}
    #cd-hint{display:none !important}
  }
  /* 窄屏竖屏手机 */
  @media (max-width: 640px) {
    #cdock{ width:calc(100vw - 16px); bottom:8px; padding:9px 10px }
    .cd-row{gap:6px}
    .cd-btn{padding:6px 10px; font-size:12px}
    #cd-time{font-size:15px; min-width:46px}
    #cd-phase{display:none}
    #cd-enter{bottom:128px}
  }

  #cdock.land-compact{ bottom:6px; padding:5px 10px; border-radius:13px; width:auto; max-width:calc(100vw - 300px); }
  body.land-compact .land-map-shrink{ transform:scale(.62) !important; transform-origin:bottom right !important; }
  #cdock.land-compact .cd-btns{flex-wrap:nowrap; gap:4px}
  #cdock.land-compact .cd-seg{flex-wrap:nowrap}
  #cdock.land-compact .cd-btn{padding:4px 7px; font-size:11px}
  #cdock.land-compact .cd-sliderwrap{min-width:70px}
  #cdock.land-compact #cd-collapse{padding:4px 7px !important}
  #cdock.land-compact .cd-row{flex-wrap:nowrap; gap:5px}
  #cdock.land-compact .cd-row + .cd-row{margin-top:4px; padding-top:4px}
  #cdock.land-compact .cd-btn{padding:4px 9px; font-size:11.5px}
  #cdock.land-compact .cd-lab{display:none}
  #cdock.land-compact #cd-time{font-size:14px; min-width:44px}
  #cdock.land-compact #cd-phase{display:none}
  #cdock.land-compact input[type=range].cd-range{height:6px; min-width:90px}
  #cdock.land-compact #cd-collapse{padding:4px 8px !important}
  body.land-compact #cd-enter{top:60px; bottom:auto; font-size:12.5px; padding:6px 14px}
  #cd-offMapModal{position:fixed; inset:0; z-index:80; display:none; background:rgba(4,12,18,.82)}
  #cd-offMapModal .om-bar{position:absolute; top:0; left:0; right:0; padding:10px 16px; display:flex; align-items:center; gap:10px; color:#fff; font:14px "PingFang SC","Microsoft YaHei",sans-serif; background:linear-gradient(180deg,rgba(0,0,0,.55),transparent)}
  #cd-offMapModal .om-bar span{margin-right:auto; font-weight:600; letter-spacing:.5px}
  #cd-offMapModal .om-bar button{padding:5px 12px; border-radius:8px; border:1px solid rgba(255,255,255,.3); background:rgba(20,40,50,.7); color:#fff; cursor:pointer; font-size:13px}
  #cd-offMapWrap{position:absolute; inset:0; overflow:hidden; cursor:grab; touch-action:none}
  #cd-offMapImg{position:absolute; left:50%; top:50%; transform-origin:0 0; max-width:none; user-select:none; -webkit-user-drag:none}
  #cd-roomModal{position:fixed; inset:0; z-index:70; display:none; background:rgba(6,18,24,.5); backdrop-filter:blur(3px)}
  #cd-roomCard{position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:min(680px,92vw); max-height:80vh; overflow:auto;
    background:linear-gradient(180deg,rgba(18,38,46,.97),rgba(11,26,33,.98)); border:1px solid rgba(255,255,255,.18); border-radius:20px; padding:18px 20px;
    color:#f2f7f6; font-family:"PingFang SC","Microsoft YaHei",sans-serif; box-shadow:0 20px 60px rgba(0,0,0,.5)}
  #cd-roomCard h3{margin:0 0 4px; font-size:18px; color:#ffe2a8}
  #cd-roomCard p{margin:0 0 10px; font-size:12.5px; color:#a9c8c6}
  .cd-roomgrid{display:grid; grid-template-columns:repeat(auto-fill,minmax(118px,1fr)); gap:8px}
  .cd-roomitem{border:1px solid rgba(255,255,255,.16); background:rgba(255,255,255,.07); color:#f3f8f7; border-radius:12px; padding:10px 8px;
    font-size:13px; font-weight:600; cursor:pointer; font-family:inherit; text-align:center}
  .cd-roomitem:hover{background:rgba(255,224,163,.24); border-color:#ffe0a3}
  .cd-roomitem small{display:block; font-size:11px; color:#9cc0be; font-weight:400; margin-top:3px}
  /* 横屏：官方地图弹窗避开顶部标题与底部控制栏，缩短长标题防重叠 */
  @media (orientation: landscape) and (max-height:460px){
    #cd-offMapModal .om-bar{padding:4px 10px; gap:6px; background:rgba(0,0,0,.78)}
    #cd-offMapModal .om-bar span{font-size:11px; max-width:46vw; white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
    #cd-offMapModal .om-bar button{font-size:11px; padding:3px 8px}
    #cd-offMapWrap{top:30px; bottom:76px}
    #cd-roomCard{max-height:74vh; padding:12px 16px}
  }
  `;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  const root = document.createElement('div');
  root.id = 'cdock';
  root.innerHTML = `
    <div class="cd-row">
      <span class="cd-ico">🕒</span>
      <span id="cd-time">12:00</span>
      <span id="cd-phase">正午</span>
      <div class="cd-sliderwrap"><input id="cd-range" class="cd-range" type="range" min="0" max="24" step="0.05" value="12"></div>
      <div class="cd-btns">
        <button class="cd-btn" data-t="12" title="白天">☀️ 白天</button>
        <button class="cd-btn" data-t="18.1" title="晚霞">🌇 晚霞</button>
        <button class="cd-btn" data-t="21" title="夜晚">🌙 黑夜</button>
      </div>
      <button class="cd-btn cd-rain" id="cd-rain" title="开关下雨">🌧 下雨</button>
    </div>
    <div class="cd-row">
      <span class="cd-lab">角色</span>
      <div class="cd-seg">
        <button class="cd-btn cd-male cd-on" id="cd-m">👦 男生 1.85m</button>
        <button class="cd-btn cd-female" id="cd-f">👧 女生 1.65m</button>
      </div>
      <span class="cd-lab" style="margin-left:4px">情侣</span>
      <div class="cd-btns">
        <button class="cd-btn cd-couple" id="cd-waist">💑 搂腰散步</button>
        <button class="cd-btn cd-couple" id="cd-arm">💞 挽手散步</button>
        <button class="cd-btn" id="cd-hug">🤗 拥抱</button>
      </div>
      <span class="cd-lab" style="margin-left:4px">出行</span>
      <button class="cd-btn" id="cd-overlook" title="漫游时从空中俯瞰跟随">🛰 俯瞰</button>
      <button class="cd-btn" id="cd-run" title="切换走路 / 跑步（手机也能跑）">🏃 跑步</button>
      <button class="cd-btn" id="cd-bike" title="骑校园共享单车（青桔）">🚴 骑单车</button>
      <button class="cd-btn" id="cd-rooms">🏢 进楼参观</button>
      <button class="cd-btn" id="cd-mapoff">🗺 官方地图</button>
      <button class="cd-btn" id="cd-collapse" title="收起控制面板，方便看人物" style="margin-left:auto;padding:6px 11px">收起 ▾</button>
    </div>`;
  document.body.appendChild(root);

  const enterBtn = document.createElement('button');
  enterBtn.id = 'cd-enter';
  document.body.appendChild(enterBtn);
  const roomBadge = document.createElement('div');
  roomBadge.id = 'cd-roombadge';
  document.body.appendChild(roomBadge);

  const roomModal = document.createElement('div');
  roomModal.id = 'cd-roomModal';
  roomModal.innerHTML = '<div id="cd-roomCard">' +
    '<button id="cd-roomClose" style="position:sticky;float:right;top:0;border:none;background:rgba(255,255,255,.14);color:#fff;width:30px;height:30px;border-radius:50%;font-size:16px;cursor:pointer">✕</button>' +
    '<h3>进楼参观 · 选择一栋楼</h3><p>进去用 WASD 走走看（第一人称，也可切漫游看角色），按 Esc 或点上方按钮出楼</p>' +
    '<div id="cd-roomFilter" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px"></div>' +
    '<div class="cd-roomgrid" id="cd-roomGrid"></div></div>';
  document.body.appendChild(roomModal);

  const toast = document.createElement('div');
  toast.id = 'cd-toast';
  document.body.appendChild(toast);

  const hint = document.createElement('div');
  hint.id = 'cd-hint';
  hint.innerHTML = 'WASD 走动 · 空格 跳 · 下方「🏃 跑步 / 🚴 骑单车」提速<br>靠近楼房点「进入」或按 E · Esc 出楼';
  document.body.appendChild(hint);

  const $ = id => document.getElementById(id);
  function findMiniMap() {
    // 找包含「东园地图」文字的最靠下的固定定位容器
    const els = Array.from(document.querySelectorAll('div'));
    let best = null;
    for (const el of els) {
      const t = el.textContent || '';
      if (t.length < 30 && t.includes('东园地图')) {
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed' || cs.position === 'absolute') {
          const r = el.getBoundingClientRect();
          if (r.width > 60 && r.width < 460 && r.right > window.innerWidth - 200) best = el;
        }
      }
    }
    return best;
  }
  function syncOrientation() {
    const land = (window.innerWidth > window.innerHeight) && (window.innerHeight < 560);
    root.classList.toggle('land-compact', land);
    document.body.classList.toggle('land-compact', land);
    window.__cdLandCompact = land;
    const shorts = [['cd-waist', '搂腰', '🫂 搂腰散步'], ['cd-arm', '挽手', '💕 挽手散步'], ['cd-rooms', '进楼', '🏢 进楼参观'], ['cd-mapoff', '地图', '🗺 官方地图'], ['cd-run', '跑', '🏃 跑步'], ['cd-overlook', '瞰', '🛰 俯瞰'], ['cd-bike', '车', '🚴 骑单车']];
    shorts.forEach(([id, sh, full]) => { const b = $(id); if (b) b.textContent = land ? sh : full; });
    const mm = findMiniMap();
    if (mm) mm.classList.toggle('land-map-shrink', land);
  }
  window.addEventListener('resize', syncOrientation);
  window.addEventListener('orientationchange', () => setTimeout(syncOrientation, 100));
  setTimeout(syncOrientation, 0);
  const range = $('cd-range');

  function fmt(h) {
    h = ((h % 24) + 24) % 24;
    const hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    return String(hh).padStart(2, '0') + ':' + String(mm % 60 === 60 ? 0 : mm).padStart(2, '0');
  }
  function phaseName(h) {
    h = ((h % 24) + 24) % 24;
    if (h < 5) return '深夜';
    if (h < 6.3) return '黎明';
    if (h < 7.6) return '日出';
    if (h < 11) return '上午';
    if (h < 13.5) return '正午';
    if (h < 16.5) return '午后';
    if (h < 17.6) return '黄昏';
    if (h < 18.9) return '晚霞';
    if (h < 20) return '暮色';
    return '夜晚';
  }

  let lastToast = 0;
  function showToast(t) {
    toast.textContent = t;
    toast.style.opacity = 1;
    lastToast = performance.now();
    setTimeout(() => { if (performance.now() - lastToast > 1900) toast.style.opacity = 0; }, 2000);
  }

  range.addEventListener('input', () => {
    const h = parseFloat(range.value);
    api.setTime(h);
    $('cd-time').textContent = fmt(h);
    $('cd-phase').textContent = phaseName(h);
  });
  document.querySelectorAll('[data-t]').forEach(b => {
    b.addEventListener('click', () => {
      const h = parseFloat(b.dataset.t);
      api.setTime(h);
      range.value = h;
      $('cd-time').textContent = fmt(h);
      $('cd-phase').textContent = phaseName(h);
    });
  });

  // 雨声（WebAudio 白噪声，简单做）
  let ac = null, rainGain = null;
  function setRainSound(on) {
    try {
      if (on) {
        if (!ac) {
          ac = new (window.AudioContext || window.webkitAudioContext)();
          const len = ac.sampleRate * 2;
          const buf = ac.createBuffer(1, len, ac.sampleRate);
          const d = buf.getChannelData(0);
          let last = 0;
          for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; d[i] = (last + 0.03 * w) / 1.03; last = d[i]; d[i] *= 2.6; }
          const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
          const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2400;
          rainGain = ac.createGain(); rainGain.gain.value = 0;
          src.connect(f); f.connect(rainGain); rainGain.connect(ac.destination);
          src.start();
        }
        ac.resume();
        rainGain.gain.setTargetAtTime(0.5, ac.currentTime, 0.5);
      } else if (rainGain) {
        rainGain.gain.setTargetAtTime(0, ac.currentTime, 0.4);
      }
    } catch (e) { /* 忽略音频问题 */ }
  }

  $('cd-rain').addEventListener('click', () => {
    const on = !api.getRain();
    api.setRain(on);
    $('cd-rain').classList.toggle('cd-on', on);
    $('cd-rain').innerHTML = on ? '🌧 雨停' : '🌧 下雨';
    setRainSound(on);
    showToast(on ? '下雨了，路面与空气都变得湿漉漉的' : '雨停了');
    // 若开着情侣模式，雨天也可以一起撑伞（保持简单，不额外加伞模型）
  });

  // —— 跑步 / 骑车 ——
  $('cd-overlook').addEventListener('click', () => {
    const st = api.overlookInfo ? api.overlookInfo() : {};
    const on = !st.overlook;
    const r = api.setOverlook(on);
    showToast(on ? '🛰 俯瞰跟随：从空中看人物，WASD 照常移动，再点恢复平视' : '👣 已恢复平视跟随');
    $('cd-overlook').classList.toggle('cd-on', on);
  });
  $('cd-run').addEventListener('click', () => { api.setRun(!api.getRun()); showToast(api.getRun() ? '🏃 跑步模式：速度翻倍' : '🚶 走路模式'); });
  $('cd-bike').addEventListener('click', () => {
    const on = api.toggleBike();
    if (on === true) showToast('🚴 骑上青桔共享单车（按住前进键走，A / D 转向；再点一次下车）');
    else if (on === false) showToast('🚶 已下车');
  });


  $('cd-m').addEventListener('click', () => {
    api.setGender('m');
    $('cd-m').classList.add('cd-on'); $('cd-f').classList.remove('cd-on');
  });
  $('cd-f').addEventListener('click', () => {
    api.setGender('f');
    $('cd-f').classList.add('cd-on'); $('cd-m').classList.remove('cd-on');
  });
  function refreshCoupleUI() {
    const on = api.getCouple();
    const st = api.getCoupleStyle();
    $('cd-waist').classList.toggle('cd-on', on && st === 'waist');
    $('cd-arm').classList.toggle('cd-on', on && st === 'arm');
    $('cd-hug').classList.toggle('cd-on', on && api.getHug());
  }
  $('cd-waist').addEventListener('click', () => {
    if (api.getCouple() && api.getCoupleStyle() === 'waist' && !api.getHug()) {
      api.setCouple(false); refreshCoupleUI(); return;
    }
    api.setCouple(true);
    api.setCoupleStyle('waist');
    if (api.getHug()) api.doHug();
    refreshCoupleUI();
  });
  $('cd-arm').addEventListener('click', () => {
    if (api.getCouple() && api.getCoupleStyle() === 'arm' && !api.getHug()) {
      api.setCouple(false); refreshCoupleUI(); return;
    }
    api.setCouple(true);
    api.setCoupleStyle('arm');
    if (api.getHug()) api.doHug();
    refreshCoupleUI();
  });
  $('cd-hug').addEventListener('click', () => {
    if (!api.getCouple()) api.setCouple(true);
    api.doHug();
    refreshCoupleUI();
  });
  // 收起 / 展开
  let collapsed = false;
  $('cd-collapse').addEventListener('click', () => {
    collapsed = !collapsed;
    const rows = root.querySelectorAll('.cd-row');
    rows.forEach((r, idx) => {
      if (collapsed) {
        if (idx === 1) {
          Array.from(r.children).forEach(ch => { if (ch.id !== 'cd-collapse') ch.style.display = 'none'; });
          r.style.margin = '0'; r.style.padding = '0'; r.style.border = 'none';
        } else r.style.display = 'none';
      } else {
        r.style.display = ''; r.style.margin = ''; r.style.padding = ''; r.style.border = '';
        Array.from(r.children).forEach(ch => ch.style.display = '');
      }
    });
    root.style.width = collapsed ? 'auto' : '';
    root.style.padding = collapsed ? '6px' : '';
    $('cd-collapse').textContent = collapsed ? '🎛 控制面板 ▴' : '收起 ▾';
  });

  const typeLabel = { library:'图书馆', class:'教学楼', lab:'实验室', canteen:'食堂', dorm:'学生宿舍', gym:'体育场馆', gallery:'展厅', hall:'会议/交流', clinic:'校医院', store:'驿站' };
  const roomCats = [['all','全部'],['class','教学楼'],['dorm','宿舍'],['canteen','食堂'],['lab','实验/医'],['library','图书馆'],['gym','体育'],['other','其他']];
  let roomCat = 'all';
  function renderRoomGrid() {
    const list = api.listBuildings ? api.listBuildings() : [];
    const grid = $('cd-roomGrid');
    grid.innerHTML = '';
    const match = (t) => roomCat === 'all' ? true :
      roomCat === 'class' ? (t === 'class' || t === 'hall') :
      roomCat === 'lab' ? (t === 'lab' || t === 'clinic') :
      roomCat === 'other' ? ['gallery','store'].includes(t) : t === roomCat;
    list.filter(it => match(it.type)).forEach(it => {
      const b = document.createElement('button');
      b.className = 'cd-roomitem';
      b.innerHTML = it.name + '<small>' + (typeLabel[it.type] || '') + '</small>';
      b.addEventListener('click', () => {
        api.enterBuilding(it.name, it.type);
        roomModal.style.display = 'none';
        showToast('已进入「' + it.name + '」，按 Esc 或点上方按钮出来');
      });
      grid.appendChild(b);
    });
    const f = $('cd-roomFilter');
    f.innerHTML = '';
    roomCats.forEach(([k, label]) => {
      const b = document.createElement('button');
      b.className = 'cd-btn' + (roomCat === k ? ' cd-on' : '');
      b.style.padding = '4px 11px'; b.style.fontSize = '12px';
      b.textContent = label;
      b.addEventListener('click', () => { roomCat = k; renderRoomGrid(); });
      f.appendChild(b);
    });
  }
  $('cd-rooms').addEventListener('click', () => { renderRoomGrid(); roomModal.style.display = 'block'; });
  $('cd-roomClose').addEventListener('click', () => { roomModal.style.display = 'none'; });
  roomModal.addEventListener('click', e => { if (e.target === roomModal) roomModal.style.display = 'none'; });

  // 官方导览图查看器（支持滚轮缩放、拖拽平移、双指捏合）
  const om = document.createElement('div');
  om.id = 'cd-offMapModal';
  om.innerHTML = '<div id="cd-offMapWrap"><img id="cd-offMapImg" alt="东园官方导览图"></div>' +
    '<div class="om-bar"><span>江西理工大学三江校区（东园）· 官方导览图（滚轮缩放 / 拖动平移）</span>' +
    '<button id="cd-omMinus">－</button><button id="cd-omPlus">＋</button><button id="cd-omFit">适应屏幕</button><button id="cd-omClose">✕ 关闭</button></div>';
  document.body.appendChild(om);
  const omImg = $('cd-offMapImg'), omWrap = $('cd-offMapWrap');
  omImg.src = window.__OFFICIAL_MAP || '';
  let scale = 1, tx = 0, ty = 0;
  function applyOm() { omImg.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`; }
  function fitOm() {
    const landShort = window.innerHeight <= 460 && window.innerWidth > window.innerHeight;
    const w = window.innerWidth, h = window.innerHeight - (landShort ? 148 : 110);
    const iw = omImg.naturalWidth || 2200, ih = omImg.naturalHeight || 1690;
    scale = Math.min(w / iw, h / ih) * 0.96;
    const ox = (w - iw * scale) / 2, oy = (landShort ? 6 : 50) + (h - ih * scale) / 2;
    omImg.style.left = '0px'; omImg.style.top = '0px';
    tx = ox; ty = oy; applyOm();
  }
  omImg.addEventListener('load', () => { if (om.style.display === 'block') fitOm(); });
  window.addEventListener('resize', () => { if (om.style.display === 'block') fitOm(); });
  omWrap.addEventListener('wheel', e => {
    e.preventDefault();
    const f = e.deltaY < 0 ? 1.12 : 1 / 1.12;
    const ns = Math.max(0.2, Math.min(6, scale * f));
    const r = omWrap.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    tx = mx - (mx - tx) * (ns / scale); ty = my - (my - ty) * (ns / scale);
    scale = ns; applyOm();
  }, { passive: false });
  let drag = null;
  omWrap.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, tx, ty }; omWrap.style.cursor = 'grabbing'; omWrap.setPointerCapture(e.pointerId); });
  omWrap.addEventListener('pointermove', e => { if (!drag) return; tx = drag.tx + (e.clientX - drag.x); ty = drag.ty + (e.clientY - drag.y); applyOm(); });
  omWrap.addEventListener('pointerup', () => { drag = null; omWrap.style.cursor = 'grab'; });
  $('cd-omPlus').addEventListener('click', () => { scale = Math.min(6, scale * 1.25); applyOm(); });
  $('cd-omMinus').addEventListener('click', () => { scale = Math.max(0.2, scale / 1.25); applyOm(); });
  $('cd-omFit').addEventListener('click', fitOm);
  const closeOm = () => { om.style.display = 'none'; };
  $('cd-omClose').addEventListener('click', closeOm);
  window.addEventListener('keydown', e => { if (e.code === 'Escape' && om.style.display === 'block') { closeOm(); e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  $('cd-mapoff').addEventListener('click', () => { om.style.display = 'block'; setTimeout(fitOm, 30); });

  window.addEventListener('keydown', e => {
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
    if (['KeyX', 'KeyJ', 'KeyV', 'KeyQ', 'KeyC', 'Digit4', 'Digit5', 'Digit6'].includes(e.code)) {
      e.stopImmediatePropagation(); e.preventDefault(); return;
    }
  }, true);

  window.addEventListener('keydown', e => {
    if (e.code === 'Escape' && roomModal.style.display === 'block') { roomModal.style.display = 'none'; e.stopImmediatePropagation(); e.preventDefault(); return; }
    if (e.code === 'Escape' && api.getRoom()) { api.exitRoom(); e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);

  enterBtn.addEventListener('click', () => {
    if (api.getRoom()) { api.exitRoom(); return; }
    doEnter();
  });
  function doEnter() {
    const near = api.nearEnterable();
    if (!near) return;
    api.enterRoom(near.key, near.type, near.name);
    enterBtn.style.display = 'none';
    showToast('已进入「' + near.name + '」，按 Esc 或点「返回校园」出来');
  }

  window.addEventListener('keydown', e => {
    if (e.code === 'KeyE') {
      if (!api.getRoom()) { const near = api.nearEnterable(); if (near) { doEnter(); e.stopPropagation(); } }
    }
  });

  // ---- 左上角小地图（原神风：方块图 + 朝向箭头）----
  const mmCv = document.createElement('canvas');
  mmCv.id = 'cd-minimap'; mmCv.width = 320; mmCv.height = 320;
  const mmSt = document.createElement('style');
  mmSt.textContent = '#cd-minimap{position:fixed;left:12px;top:96px;width:104px;height:104px;z-index:45;border-radius:16px;border:2px solid rgba(255,255,255,.55);box-shadow:0 4px 14px rgba(0,0,0,.35);background:rgba(20,40,30,.55);display:none;}@media (max-height:430px){#cd-minimap{width:72px;height:72px;top:58px;left:6px;}}';
  document.head.appendChild(mmSt); document.body.appendChild(mmCv);
  const mmx = mmCv.getContext('2d');
  mmCv.style.cursor = 'pointer';
  mmCv.title = '点击看大地图';
  let __bigOv = null;
  window.__cdBigMap = function () {
    if (!__bigOv) {
      __bigOv = document.createElement('div');
      __bigOv.style.cssText = 'position:fixed;inset:0;z-index:80;background:rgba(6,14,18,.88);display:none;align-items:center;justify-content:center;flex-direction:column;';
      __bigOv.innerHTML = '<div style="color:#fff;font:600 14px system-ui;margin-bottom:6px;letter-spacing:1px">东园全景地图 · 点任意处关闭</div><canvas id="cd-bigmap-cv" style="background:#1c3b2c;border-radius:14px;border:2px solid rgba(255,255,255,.45)"></canvas>';
      document.body.appendChild(__bigOv);
      __bigOv.addEventListener('click', () => { __bigOv.style.display = 'none'; });
    }
    __bigOv.style.display = 'flex';
    const bcv = document.getElementById('cd-bigmap-cv');
    const maxW = Math.min(innerWidth - 40, 900), maxH = innerHeight - 100;
    const info = api.miniInfo();
    let minx = 1e9, maxx = -1e9, minz = 1e9, maxz = -1e9;
    for (const b of info.b) { minx = Math.min(minx, b[0] - b[2] / 2); maxx = Math.max(maxx, b[0] + b[2] / 2); minz = Math.min(minz, b[1] - b[3] / 2); maxz = Math.max(maxz, b[1] + b[3] / 2); }
    minx = Math.min(minx, info.x) - 15; maxx = Math.max(maxx, info.x) + 15; minz = Math.min(minz, info.z) - 15; maxz = Math.max(maxz, info.z) + 15;
    const sc = Math.min(maxW / (maxx - minx), maxH / (maxz - minz));
    const w = Math.round((maxx - minx) * sc), h = Math.round((maxz - minz) * sc);
    bcv.width = w * 2; bcv.height = h * 2; bcv.style.width = w + 'px'; bcv.style.height = h + 'px';
    const c = bcv.getContext('2d'); c.scale(2, 2);
    c.fillStyle = '#1c3b2c'; c.fillRect(0, 0, w, h);
    for (const b of info.b) {
      const x = (b[0] - b[2] / 2 - minx) * sc, y = (b[1] - b[3] / 2 - minz) * sc;
      c.fillStyle = b[4] ? '#e6dfcf' : 'rgba(190,190,180,.45)';
      c.fillRect(x, y, b[2] * sc, b[3] * sc);
      if (b[4] && b[2] * sc > 22) { c.fillStyle = '#333'; c.font = '11px sans-serif'; c.fillText(b[4], x + 3, y + 13); }
    }
    const px = (info.x - minx) * sc, py = (info.z - minz) * sc;
    c.save(); c.translate(px, py); c.rotate(-info.e);
    c.beginPath(); c.moveTo(0, -11); c.lineTo(7, 8); c.lineTo(0, 4); c.lineTo(-7, 8); c.closePath();
    c.fillStyle = '#ffe14d'; c.fill(); c.lineWidth = 2; c.strokeStyle = 'rgba(0,0,0,.6)'; c.stroke(); c.restore();
  };
  mmCv.addEventListener('click', () => { try { window.__C.api.openOrigMap(); } catch (e) {} });
  function drawMinimap() {
    let st; try { st = C.state(); } catch (e) { return; }
    let show = st && st.cA === 1 && !st.cQ && !api.getRoom();
    mmCv.style.display = show ? 'block' : 'none';
    if (!show) return;
    let info; try { info = api.miniInfo(); } catch (e) { return; }
    if (!info) return;
    const W = mmCv.width, H = mmCv.height, cw = W / 2, ch = H / 2, S = 1.15;
    mmx.clearRect(0, 0, W, H);
    mmx.fillStyle = 'rgba(34,64,46,.92)'; mmx.fillRect(0, 0, W, H);
    for (const b of info.b) {
      const sx = cw + (b[0] - info.x) * S, sy = ch + (b[1] - info.z) * S;
      if (sx < -300 || sx > W + 300 || sy < -300 || sy > H + 300) continue;
      mmx.fillStyle = b[4] ? 'rgba(233,225,208,.92)' : 'rgba(170,170,160,.55)';
      mmx.fillRect(sx - b[2] * S / 2, sy - b[3] * S / 2, b[2] * S, b[3] * S);
    }
    mmx.save(); mmx.translate(cw, ch); mmx.rotate(-info.e);
    mmx.beginPath(); mmx.moveTo(0, -26); mmx.lineTo(16, 20); mmx.lineTo(0, 10); mmx.lineTo(-16, 20); mmx.closePath();
    mmx.fillStyle = '#ffe14d'; mmx.fill(); mmx.lineWidth = 4; mmx.strokeStyle = 'rgba(0,0,0,.6)'; mmx.stroke();
    mmx.restore();
  }
  setInterval(drawMinimap, 180);

  // 每 250ms 同步界面状态
  setInterval(() => {
    const cm = $('cd-m'), cf = $('cd-f');
    if (cm) cm.textContent = window.__cdLandCompact ? '👦 男1.85m' : '👦 男生 1.85m';
    if (cf) cf.textContent = window.__cdLandCompact ? '👧 女1.65m' : '👧 女生 1.65m';
    const rb = $('cd-run'), bb = $('cd-bike');
    if (rb && api.getRun) { const on = api.getRun(); rb.classList.toggle('cd-on', on); rb.textContent = window.__cdLandCompact ? (on ? '⚡跑' : '跑') : (on ? '🏃 跑步中' : '🏃 跑步'); }
    if (bb && api.isBike) { const on = api.isBike(); bb.classList.toggle('cd-on', on); bb.textContent = window.__cdLandCompact ? (on ? '下车' : '车') : (on ? '🚴 下车' : '🚴 骑单车'); }
    const st = C.state();
    const hidden = st.cQ;
    root.classList.toggle('cd-hide', hidden);
    hint.style.display = hidden ? 'none' : '';
    const roomName = api.getRoom();
    if (roomName) {
      roomBadge.style.display = hidden ? 'none' : 'block';
      roomBadge.innerHTML = '<span>正在室内参观</span><b>' + roomName + '</b><span>WASD 走动 · 拖动画面看四周</span>';
      enterBtn.textContent = '← 离开「' + roomName + '」 返回校园（Esc）';
      enterBtn.style.display = hidden ? 'none' : 'block';
      hint.style.display = 'none';
      // 清理伴侣残留
      api.setCouple(false);
      refreshCoupleUI();
    } else {
      roomBadge.style.display = 'none';
      const near = api.nearEnterable();
      if (near && !hidden) {
        enterBtn.textContent = '🚪 进入「' + near.name + '」（E）';
        enterBtn.style.display = 'block';
      } else enterBtn.style.display = 'none';
    }
    // 保持按钮状态与引擎同步
    if (api.getGender() === 'm') { $('cd-m').classList.add('cd-on'); $('cd-f').classList.remove('cd-on'); }
    else { $('cd-f').classList.add('cd-on'); $('cd-m').classList.remove('cd-on'); }
    refreshCoupleUI();
    // 时间标签：如果不是用户正在拖动，显示当前值
    const h = api.getTime();
    if (document.activeElement !== range) {
      $('cd-time').textContent = fmt(h);
      $('cd-phase').textContent = phaseName(h);
    }
  }, 220);
})();

// 滚动条美化
(function(){ const s = document.createElement('style'); s.textContent = '#cd-roomCard::-webkit-scrollbar{width:6px}#cd-roomCard::-webkit-scrollbar-thumb{background:rgba(255,255,255,.25);border-radius:3px}'; document.head.appendChild(s); })();
