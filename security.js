(function(){
  // ══════════════════════════════════════════════════════
  //  🔐 SHIELD ULTRA — KleyCheats Security Layer v3
  //  Cloudflare-enhanced | DevTools Killer | Anti-Bot
  // ══════════════════════════════════════════════════════

  var BLOCKED_SCREEN = function(icon, title, sub){
    return '<div style="background:#030305;width:100vw;height:100vh;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;font-family:system-ui;user-select:none;">'
      +'<div style="font-size:5rem;filter:drop-shadow(0 0 20px #ff0000);">'+icon+'</div>'
      +'<div style="color:#ff0000;font-size:1.8rem;font-weight:900;letter-spacing:3px;">'+title+'</div>'
      +'<div style="color:rgba(255,255,255,0.45);font-size:0.9rem;text-align:center;max-width:320px;line-height:1.7;">'+sub+'</div>'
      +'</div>';
  };

  // ── 1. BLOQUEO TOTAL SI DEVTOOLS ABIERTO ──────────────
  var _devOpen = false;
  function _checkSize(){
    var w = window.outerWidth - window.innerWidth;
    var h = window.outerHeight - window.innerHeight;
    if(w > 160 || h > 200){
      if(!_devOpen){ _devOpen = true; _killPage(); }
    } else {
      _devOpen = false;
    }
  }
  setInterval(_checkSize, 500);

  function _timingCheck(){
    var start = performance.now();
    (function(){ debugger; })();
    var delta = performance.now() - start;
    if(delta > 100){ _killPage(); }
  }
  setInterval(_timingCheck, 1500);

  var _fakeDiv = document.createElement('div');
  Object.defineProperty(_fakeDiv, 'id', {
    get: function(){
      _killPage();
      return 'trap';
    }
  });
  (function checkTrap(){
    console.log(_fakeDiv);
    setTimeout(checkTrap, 2000);
  })();

  if(window.firebug && window.firebug.chrome && window.firebug.chrome.isInitialized){
    _killPage();
  }

  function _killPage(){
    document.open();
    document.write(BLOCKED_SCREEN(
      '🔐',
      'ACCESO DENEGADO',
      'Cierra las herramientas de desarrollo (DevTools / Inspect) y recarga la página para continuar.'
      + '<br><br><span style="color:rgba(255,0,0,0.6);font-size:0.8rem;">KleyCheats Shield v3 — Activado</span>'
    ));
    document.close();
    throw new Error('DevTools detectado.');
  }

  // ── 2. MATAR CONSOLA COMPLETAMENTE ────────────────────
  var _noop = function(){};
  var _methods = ['log','warn','error','info','debug','table','trace','dir','group','groupEnd','time','timeEnd','assert','clear','count','profile','profileEnd'];
  try {
    _methods.forEach(function(m){
      console[m] = _noop;
    });
    Object.freeze(console);
  } catch(e){}

  // ── 3. BLOQUEAR IFRAMES / CLICKJACKING ────────────────
  if(window.self !== window.top){
    document.body.innerHTML='';
    window.top.location = window.self.location.href;
  }

  // ── 4. RATE LIMITING DE CLICS (anti-bot) ──────────────
  var _cc=0, _cw=0;
  document.addEventListener('click',function(){
    var now=Date.now();
    if(now-_cw>3000){_cc=0;_cw=now;}
    _cc++;
    if(_cc>20){
      document.body.innerHTML=BLOCKED_SCREEN('🛡️','ACTIVIDAD SOSPECHOSA','Demasiadas acciones en poco tiempo.<br>Espera unos segundos y recarga.');
    }
  },true);

  // ── 5. BLOQUEAR ATAJOS DE TECLADO ─────────────────────
  document.addEventListener('keydown',function(e){
    var k=(e.key||'').toLowerCase();
    if(e.key==='F12'){ e.preventDefault(); e.stopPropagation(); _killPage(); return; }
    if(e.ctrlKey&&e.shiftKey&&(k==='i'||k==='j'||k==='c')){ e.preventDefault(); _killPage(); return; }
    if((e.ctrlKey||e.metaKey)&&(k==='u'||k==='s'||k==='a')){ e.preventDefault(); }
  },true);

  // ── 6. BLOQUEAR CLIC DERECHO + SELECCIÓN + DRAG ───────
  document.addEventListener('contextmenu',function(e){ e.preventDefault(); });
  document.addEventListener('selectstart',function(e){ e.preventDefault(); });
  document.addEventListener('dragstart',function(e){ e.preventDefault(); });
  document.addEventListener('copy',function(e){ e.preventDefault(); });

  // ── 7. DETECCIÓN DE BOT (sin interacción humana) ──────
  var _human=false;
  function _setHuman(){ _human=true; }
  document.addEventListener('mousemove',_setHuman,{once:true});
  document.addEventListener('touchstart',_setHuman,{once:true});
  document.addEventListener('keydown',_setHuman,{once:true,capture:true});
  setTimeout(function(){
    if(!_human){
      document.body.innerHTML=BLOCKED_SCREEN('🤖','VERIFICACIÓN FALLIDA','No se detectó actividad humana.<br>Recarga la página.');
    }
  },10000);

  // ── 9. DISABLE SAVE/PRINT ─────────────────────────────
  window.addEventListener('beforeprint',function(){ document.body.style.display='none'; });
  window.addEventListener('afterprint',function(){ document.body.style.display=''; });

})();
