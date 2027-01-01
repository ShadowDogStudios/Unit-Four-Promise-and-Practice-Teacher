/* Period songs in the background. (c) 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  var me = document.currentScript, page = me.getAttribute('data-p'), root = me.src.replace(/assets\/bgm\.js.*$/, '');
  // id: [title, who and when, 1 = has singing, loudness, credit]
  var T = {"cohan_broadway":["Give My Regards to Broadway","S. H. Dudley, 1905",1,-24.8,"Give My Regards to Broadway — sound recording, S. H. Dudley, recorded June 21, 1905 (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"cohan_flag":["You’re a Grand Old Flag","Billy Murray and the American Quartet, 1917",1,-23.7,"You’re a Grand Old Flag — sound recording, Billy Murray and the American Quartet, recorded June 4, 1917 (Victor), two months after the U.S. entered the war, public domain (Library of Congress National Jukebox, via Internet Archive)"],
"cohan_overthere_bayes":["Over There","Nora Bayes, 1917",1,-23.7,"Over There — sound recording, Nora Bayes, recorded July 13, 1917 (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"cohan_overthere_peerless":["Over There (first recording)","The Peerless Quartet, 1917",1,-21.0,"Over There (first recording) — sound recording, The Peerless Quartet, recorded June 13, 1917 (Columbia), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"cohan_yankee":["The Yankee Doodle Boy","Billy Murray, 1905",1,-19.9,"The Yankee Doodle Boy — sound recording, Billy Murray, recorded November 16, 1905 (Edison), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"ev_ballgame":["Take Me Out to the Ball Game","Harvey Hindermyer, 1908",1,-19.3,"Take Me Out to the Ball Game — sound recording, Harvey Hindermyer, 1908, public domain (Library of Congress National Jukebox)"],
"ev_dardanella":["Dardanella","Selvin’s Novelty Orchestra, 1919",0,-15.1,"Dardanella — sound recording, Selvin’s Novelty Orchestra, 1919, public domain (Library of Congress National Jukebox)"],
"ev_josephine":["Come, Josephine, in My Flying Machine","Blanche Ring with the Victor Orchestra, 1910",1,-25.0,"Come, Josephine, in My Flying Machine — sound recording, Blanche Ring with the Victor Orchestra, 1910, public domain (Library of Congress National Jukebox)"],
"ev_oldsmobile":["In My Merry Oldsmobile","Billy Murray, 1907",1,-16.6,"In My Merry Oldsmobile — sound recording, Billy Murray, recorded January 31, 1907, public domain (Library of Congress National Jukebox, via Internet Archive)"],
"ev_summertime":["In the Good Old Summer Time","Haydn Quartet, 1906",1,-21.3,"In the Good Old Summer Time — sound recording, Haydn Quartet, 1906, public domain (Library of Congress National Jukebox)"],
"hi_waikiki":["On the Beach at Waikiki","Helen Louise and Frank Ferera, guitars, 1915",0,-21.3,"On the Beach at Waikiki — sound recording, Helen Louise and Frank Ferera, guitars, recorded December 29, 1915 (Columbia), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"il_illinois":["Illinois","Haydn Quartet, 1909",1,-27.8,"Illinois — sound recording, Haydn Quartet, 1909, public domain (Library of Congress National Jukebox)"],
"il_loyalty":["Illinois Loyalty March","Victor Military Band, 1916",0,-17.2,"Illinois Loyalty March — sound recording, Victor Military Band, 1916, public domain (Library of Congress National Jukebox)"],
"mex_golondrina":["La Golondrina","Victor Military Band, 1913",0,-14.5,"La Golondrina — sound recording, Victor Military Band, 1913, public domain (Library of Congress National Jukebox)"],
"pan_canal":["Through the Panama Canal","Victor Military Band, 1913",0,-17.6,"Through the Panama Canal — sound recording, Victor Military Band, 1913, public domain (Library of Congress National Jukebox)"],
"ph_antipolo":["Antipolo","Victor Military Band, 1913",0,-15.0,"Antipolo — sound recording, Victor Military Band, conducted by Walter B. Rogers, recorded July 22, 1913, in Camden, New Jersey (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"ph_luha":["Luha ng Isang Dalaga (“A Maiden’s Tears”)","The Victor Band, 1921",0,-24.7,"Luha ng Isang Dalaga (“A Maiden’s Tears”) — sound recording, The Victor Band, recorded April 5, 1921, in Camden, New Jersey (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"ph_tonga":["Tonga","The Victor Band, 1921",0,-21.5,"Tonga — sound recording, The Victor Band, conducted by Rosario Bourdon, recorded April 5, 1921, in Camden, New Jersey (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"pr_chinas":["Cambio chinas por botellas","Banda Municipal de San Juan, 1917",0,-16.6,"Cambio chinas por botellas — sound recording, Banda Municipal de San Juan, led by Manuel Tizol, recorded January 11, 1917, in San Juan, Puerto Rico (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"pr_patria":["Patria (“Homeland”)","Banda Municipal de San Juan, 1917",0,-17.3,"Patria (“Homeland”) — sound recording, Banda Municipal de San Juan, led by Manuel Tizol, recorded January 11, 1917, in San Juan, Puerto Rico (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"sousa_capitan":["El Capitan","Sousa’s Band, 1904",0,-25.3,"El Capitan — sound recording, Sousa’s Band, recorded December 6, 1904 (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"sousa_hottime":["A Hot Time in the Old Town Tonight","Sousa’s Band, 1904",0,-23.7,"A Hot Time in the Old Town Tonight — sound recording, Sousa’s Band, recorded December 12, 1904 (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"sousa_liberty":["The Liberty Bell","Sousa’s Band, 1905",0,-16.0,"The Liberty Bell — sound recording, Sousa’s Band, conducted by Herbert L. Clarke, recorded October 26, 1905 (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"sousa_semper":["Semper Fidelis","Sousa’s Band, 1904",0,-20.9,"Semper Fidelis — sound recording, Sousa’s Band, recorded December 12, 1904 (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"sousa_stars":["The Stars and Stripes Forever","Sousa’s Band, 1903",0,-24.0,"The Stars and Stripes Forever — sound recording, Sousa’s Band, conducted by Arthur Pryor, recorded August 14, 1903 (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"sousa_wapo":["The Washington Post","Sousa’s Band, 1902",0,-22.8,"The Washington Post — sound recording, Sousa’s Band, conducted by Arthur Pryor, recorded January 2, 1902 (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"ww_goodbye":["Good-bye Broadway, Hello France","The Peerless Quartet, 1917",1,-21.9,"Good-bye Broadway, Hello France — sound recording, The Peerless Quartet, recorded July 16, 1917 (Columbia), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"ww_hateup":["Oh! How I Hate to Get Up in the Morning","Arthur Fields, 1918",1,-21.7,"Oh! How I Hate to Get Up in the Morning — sound recording, Arthur Fields, recorded July 8, 1918 (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"ww_rose":["The Rose of No Man’s Land","Charles Hart and Elliott Shaw, 1918",1,-15.9,"The Rose of No Man’s Land — sound recording, Charles Hart and Elliott Shaw, recorded November 8, 1918 (Victor), three days before the war ended, public domain (Library of Congress National Jukebox, via Internet Archive)"],
"ww_tillmeet":["Till We Meet Again","Henry Burr and Albert Campbell, 1918",1,-19.9,"Till We Meet Again — sound recording, Henry Burr and Albert Campbell, recorded October 25, 1918 (Columbia), public domain (Library of Congress National Jukebox, via Internet Archive)"],
"ww_tipperary":["It’s a Long, Long Way to Tipperary","The American Quartet, 1914",1,-15.6,"It’s a Long, Long Way to Tipperary — sound recording, The American Quartet, led by Billy Murray, recorded September 15, 1914 (Victor), public domain (Library of Congress National Jukebox, via Internet Archive)"]};
  var list = ({"chapter1":["sousa_capitan","sousa_hottime"],"chapter2":["sousa_liberty","hi_waikiki","pr_chinas","ph_antipolo"],"chapter3":["pan_canal"],"chapter4":["mex_golondrina","sousa_semper"],"chapter5":["ww_tipperary","cohan_overthere_peerless","ww_goodbye","ww_tillmeet"],"cuba/index":["sousa_hottime","sousa_capitan"],"hawaii/index":["hi_waikiki"],"puerto-rico/index":["pr_chinas","pr_patria"],"philippines/index":["ph_antipolo","ph_luha","ph_tonga"],"philippines/tl":["ph_antipolo","ph_luha","ph_tonga"],"marines/index":["sousa_semper"],"fort-sheridan-great-lakes/index":["sousa_liberty","sousa_wapo"],"room-40/index":["ww_tipperary"],"influenza/index":["ww_tillmeet"],"made-in-illinois/index":["il_loyalty","il_illinois"],"made-in-illinois/exhibit/index":["il_loyalty","il_illinois"],"posters/index":["cohan_overthere_bayes","ww_goodbye"],"newsstand/index":["cohan_yankee","cohan_broadway"],"maps/index":["sousa_wapo"],"timeline":["sousa_stars","cohan_flag"],"backyard-tank/index":["sousa_hottime"],"sports/index":["ev_ballgame"],"amusement-park/index":["ev_summertime"],"nickel-movies/index":["cohan_broadway","cohan_yankee"],"full-kit/index":["ww_hateup"],"what-people-wore/index":["ev_dardanella"],"run-the-lock/index":["pan_canal"],"sound-rangers/index":["ww_tipperary"],"xray-car/index":["ww_rose"],"model-t/index":["ev_oldsmobile"],"camera-in-the-sky/index":["ev_josephine"],"convoy-1917/index":["ww_goodbye"],"convoy-1917/sea/index":["cohan_overthere_peerless"],"convoy-1917/hunt/index":["ww_goodbye"]})[page], why = ({"chapter1":["Army bands played both tunes in 1898.","Las bandas militares tocaban estas dos piezas en 1898."],
"chapter2":["An American march, then music from Hawaiʻi, Puerto Rico and the Philippines.","Una marcha estadounidense y luego música de Hawái, Puerto Rico y Filipinas."],
"chapter3":["Recorded in 1913, while the canal was being finished.","Se grabó en 1913, cuando se terminaba el canal."],
"chapter4":["A song from Mexico, then the march of the U.S. Marine Corps.","Una canción de México y luego la marcha del Cuerpo de Marines."],
"chapter5":["Four songs people bought on records, 1914 to 1918.","Cuatro canciones que la gente compraba en disco, de 1914 a 1918."],
"cuba/index":["U.S. soldiers and their bands knew these tunes in 1898.","Los soldados estadounidenses y sus bandas conocían estas piezas en 1898."],
"hawaii/index":["Played on Hawaiian guitars. Records like this sold across the United States.","Tocada con guitarras hawaianas. Discos como este se vendían en todo Estados Unidos."],
"puerto-rico/index":["Played by the city band of San Juan and recorded there in 1917.","Las toca la Banda Municipal de San Juan. Se grabaron allí en 1917."],
"philippines/index":["Three Filipino tunes, played by American bands on records.","Tres piezas filipinas, tocadas en disco por bandas estadounidenses."],
"marines/index":["The official march of the Marine Corps.","La marcha oficial del Cuerpo de Marines."],
"fort-sheridan-great-lakes/index":["Marches by John Philip Sousa, who trained the Navy band at Great Lakes.","Marchas de John Philip Sousa, que entrenó a la banda de la Marina en Great Lakes."],
"room-40/index":["British soldiers sang this song. Room 40 was a British office.","Los soldados británicos cantaban esta canción. La Sala 40 era una oficina británica."],
"influenza/index":["Recorded in October 1918, during the worst weeks of the flu.","Se grabó en octubre de 1918, en las peores semanas de la gripe."],
"made-in-illinois/index":["A University of Illinois march, then the song that became the state song in 1925.","Una marcha de la Universidad de Illinois y luego la canción que fue el himno estatal desde 1925."],
"posters/index":["Songs sold the war too. These two are from the summer of 1917.","Las canciones también vendían la guerra. Estas dos son del verano de 1917."],
"newsstand/index":["Two Broadway hits from the years of these newspapers.","Dos éxitos de Broadway de los años de estos periódicos."],
"maps/index":["A Sousa march named for a newspaper.","Una marcha de Sousa con el nombre de un periódico."],
"timeline":["Two patriotic tunes that people knew well in these years.","Dos piezas patrióticas muy conocidas en estos años."],
"backyard-tank/index":["A hit tune in 1898, the year of these films.","Una pieza de moda en 1898, el año de estas películas."],
"sports/index":["Recorded in 1908, the year the song came out.","Se grabó en 1908, el año en que salió la canción."],
"amusement-park/index":["A summer hit from the years when White City was busy.","Un éxito de verano de los años en que White City estaba llena."],
"nickel-movies/index":["Hit songs from 1905, just before these theaters spread.","Éxitos de 1905, justo antes de que estos cines se extendieran."],
"full-kit/index":["Irving Berlin wrote this joke about Army life while he was a soldier.","Irving Berlin escribió esta broma sobre la vida militar cuando era soldado."],
"what-people-wore/index":["Dance band music from 1919, near the end of this exhibit.","Música de baile de 1919, cerca del final de esta exposición."],
"sound-rangers/index":["Soldiers sang this song in France. It stops when you need to listen.","Los soldados cantaban esta canción en Francia. Se detiene cuando necesitas escuchar."],
"model-t/index":["A hit song about a car, recorded in 1907, the year before the Model T.","Una canción de moda sobre un auto, grabada en 1907, un año antes del Modelo T."],
"xray-car/index":["A song about Red Cross nurses in the war.","Una canción sobre las enfermeras de la Cruz Roja en la guerra."],
"camera-in-the-sky/index":["A 1910 song about the new thrill of flying.","Una canción de 1910 sobre la nueva emoción de volar."],
"convoy-1917/index":["Recorded in July 1917, as U.S. troops began to cross the Atlantic.","Se grabó en julio de 1917, cuando las tropas estadounidenses empezaban a cruzar el Atlántico."],
"convoy-1917/sea/index":["The first record of this song, June 1917. It stops when you need to listen.","El primer disco de esta canción, junio de 1917. Se detiene cuando necesitas escuchar."],
"convoy-1917/hunt/index":["Recorded in July 1917. It stops when you need to listen.","Se grabó en julio de 1917. Se detiene cuando necesitas escuchar."],
"philippines/tl":["Three Filipino tunes, played by American bands on records.","Tres piezas filipinas, tocadas en disco por bandas estadounidenses."],
"made-in-illinois/exhibit/index":["A University of Illinois march, then the song that became the state song in 1925.","Una marcha de la Universidad de Illinois y luego la canción que fue el himno estatal desde 1925."],
"run-the-lock/index":["Recorded in 1913, while the canal was being finished.","Se grabó en 1913, cuando se terminaba el canal."]})[page]; if (!list) return;
  var KEY = 'sds_u4_bgm', ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var es = ls('pp_lang') === 'es', on = ls(KEY) !== 'off', quiet = false, started = false, i = 0, hold = 0, others = new Set(), box, lab;
  var a = new Audio(), nativePlay = HTMLMediaElement.prototype.play; a.preload = 'none';
  // phones that ignore volume: the song stops while the narrator speaks
  a.volume = .5; var fixed = a.volume === 1; a.volume = 0;
  function L(e, s) { return es ? s : e; }
  function kind(m) {
    var s = m.currentSrc || m.src || ''; if (m === a || m.muted || m.volume === 0 || /\/snd\/|sfx/.test(s)) return 0;
    if (m.loop && m.tagName === 'AUDIO') return 0;
    return m.tagName === 'VIDEO' || /media\/audio\/[^\/]+\.mp3/.test(s) ? 2 : 1; // 2 = another recording or a film, 1 = a voice
  }
  HTMLMediaElement.prototype.play = function () {
    var m = this; if (m !== a && !m.__bgm) { m.__bgm = 1; m.addEventListener('playing', function () { others.add(m); tick(); }); ['pause', 'ended', 'error', 'emptied'].forEach(function (n) { m.addEventListener(n, function () { others.delete(m); }); }); }
    return nativePlay.apply(m, arguments);
  };
  function level() {
    var k = 0; others.forEach(function (m) { if (m.paused || m.ended) others.delete(m); else k = Math.max(k, kind(m)); });
    if (!k && window.speechSynthesis && speechSynthesis.speaking && !speechSynthesis.paused) k = 1;
    var t = T[list[i]], now = Date.now();
    if (k === 2) hold = now + 2500;
    if (!on || quiet || document.hidden || now < hold || (k && fixed) || document.documentElement.classList.contains('locked')) return 0;
    return Math.min(1, Math.pow(10, ((k ? (t[2] ? -41 : -36) : -28) - t[3]) / 20));
  }
  function load() { a.src = root + 'media/audio/' + list[i] + '.mp3'; }
  var asking = false;
  function tick() {
    var v = level(), d = v - a.volume;
    if (v && a.paused && !asking) {
      if (!a.src) load(); asking = true; a.volume = 0;
      nativePlay.call(a).then(function () { asking = false; if (!started) { started = true; peek(); } draw(); }, function (e) { asking = e && e.name === 'NotAllowedError'; });
    }
    if (!fixed && Math.abs(d) > .002) a.volume = Math.max(0, Math.min(1, a.volume + (d < 0 ? Math.max(d, -.04) : Math.min(d, .012))));
    if (fixed && v) a.volume = 1;
    if (!v && !a.paused && (fixed || a.volume < .004)) { a.pause(); draw(); }
  }
  // browsers wait for a first click or key before they allow sound
  ['pointerup', 'keydown'].forEach(function (n) { document.addEventListener(n, function () { asking = false; setTimeout(tick, 60); }, true); });
  a.addEventListener('ended', function () { i = (i + 1) % list.length; load(); draw(); if (list.length > 1) peek(); });
  a.addEventListener('error', function () { asking = true; });
  document.addEventListener('visibilitychange', tick); window.addEventListener('pagehide', function () { a.pause(); });
  document.addEventListener('sds:bgm', function (e) { quiet = !e.detail; tick(); draw(); });
  setInterval(tick, 80);

  var pk; function peek() { if (!box || box.classList.contains('open')) return; box.classList.add('peek'); clearTimeout(pk); pk = setTimeout(function () { box.classList.remove('peek'); }, 5000); }
  function draw() {
    if (!box) return; var t = T[list[i]], q = function (s) { return box.querySelector(s); };
    box.classList.toggle('on', on && !a.paused); q('.bgm-n').textContent = on ? '♪ ' + t[0] : L('Music off', 'Música apagada');
    q('b').textContent = t[0]; q('.bgm-w').textContent = t[1]; q('.bgm-y').textContent = L(why[0], why[1]); q('.bgm-c').textContent = t[4];
    q('.bgm-o').textContent = on ? L('Turn music off', 'Apagar la música') : L('Turn music on', 'Encender la música');
  }
  function build() {
    var st = document.createElement('style');
    st.textContent = '#bgm{position:fixed;left:14px;bottom:var(--bgm-b,14px);z-index:45;display:flex;align-items:center;font:400 15px/1.4 "Source Sans 3",system-ui,sans-serif;color:#1E2620;text-align:left}#bgm *{box-sizing:border-box}' +
      '#bgm .bgm-d{flex:none;width:44px;height:44px;min-height:0;min-width:0;padding:0;margin:0;border:2px solid #fff;border-radius:50%;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.35);background:radial-gradient(circle,#fff 0 2px,#8a8a86 2.5px 9px,#1b1a18 9.5px 11px,transparent 11.5px),repeating-radial-gradient(circle,#1b1a18 0 1.6px,#3a3733 1.6px 3px)}' +
      '#bgm.on .bgm-d{background:radial-gradient(circle,#fff 0 2px,#B1442F 2.5px 9px,#1b1a18 9.5px 11px,transparent 11.5px),conic-gradient(from 20deg,transparent 0 8%,rgba(255,255,255,.28) 13%,transparent 19% 58%,rgba(255,255,255,.28) 63%,transparent 69%),repeating-radial-gradient(circle,#1b1a18 0 1.6px,#3a3733 1.6px 3px);animation:bgmspin 1.8s linear infinite}@keyframes bgmspin{to{transform:rotate(360deg)}}' +
      '#bgm .bgm-n{display:none;margin-left:-20px;padding:6px 14px 6px 28px;background:#1C3328;color:#fff;max-width:min(300px,70vw);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:-1}#bgm.peek:not(.open) .bgm-n{display:block}' +
      '#bgm .bgm-p{display:none;position:absolute;left:0;bottom:54px;width:min(320px,calc(100vw - 28px));background:#fff;border:1px solid #cfd5ca;border-top:4px solid #C99A2E;box-shadow:0 14px 34px -10px rgba(0,0,0,.45);padding:14px 16px 16px}#bgm.open .bgm-p{display:block}#bgm .bgm-p b{display:block;font:700 18px/1.25 inherit;font-size:18px;color:#1E2620}#bgm .bgm-p p{margin:0;color:#1E2620;font-size:15px;line-height:1.4}#bgm .bgm-p .bgm-w{color:#56605a}#bgm .bgm-p .bgm-y{margin:8px 0 12px}#bgm .bgm-p .bgm-c{margin-top:12px;font-size:12px;color:#56605a}' +
      '#bgm .bgm-r{display:flex;gap:8px;flex-wrap:wrap}#bgm .bgm-r button{min-height:44px;padding:0 14px;border:1px solid #B1442F;background:#fff;color:#8F3423;font:600 15px "Source Sans 3",system-ui,sans-serif;cursor:pointer;border-radius:0;margin:0;width:auto}#bgm .bgm-r .bgm-o{background:#B1442F;color:#fff}#bgm button:focus-visible{outline:3px solid #2b7fc0;outline-offset:2px}' +
      'html.locked #bgm{display:none}@media print{#bgm{display:none!important}}@media(prefers-reduced-motion:reduce){#bgm.on .bgm-d{animation:none}}';
    document.head.appendChild(st);
    box = document.createElement('div'); box.id = 'bgm'; box.className = 'no-print'; box.setAttribute('data-no-read', ''); box.setAttribute('role', 'group'); box.setAttribute('aria-label', L('Background music', 'Música de fondo'));
    box.innerHTML = '<button type="button" class="bgm-d" aria-expanded="false"></button><span class="bgm-n" aria-hidden="true"></span><div class="bgm-p"><b></b><p class="bgm-w"></p><p class="bgm-y"></p><div class="bgm-r"><button type="button" class="bgm-o"></button>' + (list.length > 1 ? '<button type="button" class="bgm-x"></button>' : '') + '</div><p class="bgm-c"></p></div>';
    var d = box.querySelector('.bgm-d'), x = box.querySelector('.bgm-x'); d.setAttribute('aria-label', L('Background music', 'Música de fondo'));
    function open(v) { box.classList.toggle('open', v); box.classList.remove('peek'); d.setAttribute('aria-expanded', v); }
    d.onclick = function () { open(!box.classList.contains('open')); };
    box.querySelector('.bgm-o').onclick = function () { on = !on; ls(KEY, on ? 'on' : 'off'); if (!on) a.pause(); asking = false; tick(); draw(); };
    if (x) { x.textContent = L('Next song', 'Otra canción'); x.onclick = function () { i = (i + 1) % list.length; a.pause(); load(); asking = false; tick(); draw(); }; }
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) open(false); });
    box.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Escape') { open(false); d.focus(); } });
    document.body.appendChild(box); draw();
    // stay clear of a language bar or other control already in this corner
    function place() { var b = 14; document.querySelectorAll('.langbar.fixed,#gauto,.coach-tab,.read-bar:not([hidden])').forEach(function (n) { var r = n.getBoundingClientRect(); if (r.width && r.left < 70 && r.top > innerHeight - 220) b = Math.max(b, innerHeight - r.top + 10); }); box.style.setProperty('--bgm-b', b + 'px'); }
    place(); addEventListener('resize', place); setInterval(place, 400);
    // pages that change language without a reload
    new MutationObserver(function () { var n = ls('pp_lang') === 'es'; if (n !== es) { es = n; if (x) x.textContent = L('Next song', 'Otra canción'); draw(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
  window.SDS_BGM = { state: function () { return { song: list[i], on: on, quiet: quiet, playing: !a.paused, volume: a.volume, others: others.size }; } };
})();
