/* Period recordings inside the presentations. (c) 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  var es = false; try { es = localStorage.getItem('pp_lang') === 'es'; } catch (e) {}
  var root = document.body.getAttribute('data-root') || '', page = document.body.getAttribute('data-page');
  var LOC = 'public domain (Library of Congress National Jukebox, via Internet Archive)';
  // id: [title, who played it and when, English question, Spanish question, credit]
  var T = {
    sousa_stars: ['The Stars and Stripes Forever', 'Sousa’s Band, 1903', 'Listen near the end for the small flute called a piccolo. How does this march make you feel?', 'Hacia el final, escucha la flauta pequeña llamada pícolo. ¿Cómo te hace sentir esta marcha?', 'The Stars and Stripes Forever — sound recording, Sousa’s Band, conducted by Arthur Pryor, recorded August 14, 1903 (Victor), ' + LOC],
    sousa_capitan: ['El Capitan', 'Sousa’s Band, 1904', 'Bands played this march again and again in 1898. Why might a country at war want music like this?', 'Las bandas tocaron esta marcha una y otra vez en 1898. ¿Por qué un país en guerra querría música así?', 'El Capitan — sound recording, Sousa’s Band, recorded December 6, 1904 (Victor), ' + LOC],
    sousa_semper: ['Semper Fidelis', 'Sousa’s Band, 1904', 'This is the official march of the Marine Corps. What sounds in it remind you of soldiers?', 'Esta es la marcha oficial del Cuerpo de Marines. ¿Qué sonidos te recuerdan a los soldados?', 'Semper Fidelis — sound recording, Sousa’s Band, recorded December 12, 1904 (Victor), ' + LOC],
    hi_alohaoe: ['Aloha ʻOe', 'The Hawaiian Quintette, 1913', 'The queen wrote this song. “Aloha ʻoe” means “farewell to you.” After 1893, what else could the farewell be about?', 'La reina escribió esta canción. “Aloha ʻoe” significa “adiós a ti”. Después de 1893, ¿de qué más podría ser la despedida?', 'Aloha ʻOe — sound recording, The Hawaiian Quintette, recorded April 11, 1913 (Victor), ' + LOC],
    hi_ponoi: ['Hawaiʻi Ponoʻī', 'The Hawaiian Quintette, 1913', 'This was the anthem of the kingdom. Why would people keep singing it 20 years after the kingdom ended?', 'Este era el himno del reino. ¿Por qué la gente lo seguiría cantando 20 años después de que terminó el reino?', 'Hawaiʻi Ponoʻī — sound recording, The Hawaiian Quintette, recorded April 18, 1913 (Victor), ' + LOC],
    ph_himno: ['Himno Nacional Filipino', 'William Robyn, 1923', 'This record was made 25 years later. An American sings it in English. Who do you think bought it, and why?', 'Este disco se grabó 25 años después. Un estadounidense canta en inglés. ¿Quién crees que lo compraba y por qué?', 'Himno Nacional Filipino — sound recording, William Robyn, tenor, recorded February 9, 1923 (Victor), ' + LOC],
    ph_taft: ['Taft speaks about the islands', 'William Howard Taft, 1908', 'Taft was running for president. He praises American rule. The Democrats called it “an inexcusable blunder.” What reasons does Taft give?', 'Taft era candidato a presidente. Elogia el gobierno estadounidense. Los demócratas lo llamaron un error imperdonable. ¿Qué razones da Taft?', 'Our Foreign Dependencies: Porto Rico, Cuba, and the Philippines — sound recording, William Howard Taft, recorded August 5, 1908 (Victor), ' + LOC],
    pr_borinquena: ['La Borinqueña', 'The Victor Orchestra, 1915', 'The title comes from Borinquen, the island’s old name. Today this is Puerto Rico’s anthem. How is it different from a march?', 'El título viene de Borinquen, el nombre antiguo de la isla. Hoy es el himno de Puerto Rico. ¿En qué se diferencia de una marcha?', 'La Borinqueña — sound recording, The Victor Orchestra (sold as “Orquesta Rodríguez”), recorded August 10, 1915 (Victor), ' + LOC],
    pr_patria: ['Patria (“Homeland”)', 'Banda Municipal de San Juan, 1917', 'Rafael Hernández wrote this. It was recorded in San Juan in January 1917, weeks before the citizenship law. What mood do you hear?', 'Rafael Hernández la escribió. Se grabó en San Juan en enero de 1917, semanas antes de la ley de ciudadanía. ¿Qué ánimo oyes?', 'Patria — sound recording, Banda Municipal de San Juan, led by Manuel Tizol, recorded January 11, 1917 (Victor), ' + LOC],
    ww_tipperary: ['It’s a Long, Long Way to Tipperary', 'The American Quartet, 1914', 'British soldiers sang this on the way to the front. Why would Americans buy the record while their country was neutral?', 'Los soldados británicos la cantaban camino al frente. ¿Por qué los estadounidenses comprarían el disco si su país era neutral?', 'It’s a Long, Long Way to Tipperary — sound recording, The American Quartet, recorded September 15, 1914 (Victor), ' + LOC],
    ww_raiseboy: ['I Didn’t Raise My Boy to Be a Soldier', 'Morton Harvey, 1915', 'The peace movement loved this song. Others answered with songs against it. Who is speaking in it?', 'Al movimiento por la paz le encantaba esta canción. Otros respondieron con canciones en contra. ¿Quién habla en ella?', 'I Didn’t Raise My Boy to Be a Soldier — sound recording, Morton Harvey, recorded January 8, 1915 (Victor), ' + LOC],
    cohan_overthere_bayes: ['Over There', 'Nora Bayes, 1917', 'George M. Cohan wrote this when the United States joined the war. What does the song want young men to do?', 'George M. Cohan la escribió cuando Estados Unidos entró en la guerra. ¿Qué quiere la canción que hagan los jóvenes?', 'Over There — sound recording, Nora Bayes, recorded July 13, 1917 (Victor), ' + LOC],
    ww_rose: ['The Rose of No Man’s Land', 'Charles Hart and Elliott Shaw, 1918', 'The “rose” is a Red Cross nurse. What does the song say about her? What does it leave out?', 'La “rosa” es una enfermera de la Cruz Roja. ¿Qué dice la canción de ella? ¿Qué deja fuera?', 'The Rose of No Man’s Land — sound recording, Charles Hart and Elliott Shaw, recorded November 8, 1918 (Victor), ' + LOC],
    ww_patrol: ['On Patrol in No Man’s Land', '369th Infantry “Hell Fighters” Band, 1919', 'This is the band of the 369th Infantry. They had been there. What sounds of battle do they copy?', 'Esta es la banda del 369.º de Infantería. Ellos estuvieron allí. ¿Qué sonidos de batalla imitan?', 'On Patrol in No Man’s Land — sound recording, Lt. Noble Sissle and Lt. James Reese Europe’s 369th U.S. Infantry “Hell Fighters” Band, recorded March 14, 1919 (Pathé), public domain (Internet Archive, Great 78 Project)']
  };
  // page: [slide title, recording, starts by itself after the narrator]
  var WHERE = {
    'u4-ch1': [['A splendid little war (2)', 'sousa_capitan']],
    'u4-ch2': [['The territories of 1898 (2)', 'hi_alohaoe']],
    'u4-ch5': [['From neutrality to the trenches', 'ww_tipperary'], ['From neutrality to the trenches (2)', 'ww_raiseboy'], ['From neutrality to the trenches (4)', 'cohan_overthere_bayes'], ['The home front (4)', 'ww_rose'], ['Illinois: the camps, the 370th, and Chicago in 1919', 'sousa_stars', 1], ['Illinois: the camps, the 370th, and Chicago in 1919 (2)', 'ww_patrol']],
    'u4-dd-fort-sheridan-great-lakes': [['Sousa’s band', 'sousa_stars', 1]],
    'u4-dd-hawaii': [['Queen Liliʻuokalani', 'hi_alohaoe'], ['Songs of the kingdom', 'hi_ponoi', 1]],
    'u4-dd-philippines': [['June 12, 1898', 'ph_himno'], ['A promise with no date', 'ph_taft']],
    'u4-dd-puerto-rico': [['Borinquen', 'pr_borinquena'], ['Citizens, then soldiers', 'pr_patria']],
    'u4-dd-marines': [['Soldiers of the sea', 'sousa_semper']]
  };
  var list = WHERE[page]; if (!list) return;
  var css = document.createElement('style');
  css.textContent = '.rec{display:grid;grid-template-columns:76px minmax(0,1fr);gap:4px 16px;align-items:center;border-top:1px solid var(--line);padding-top:16px;margin-top:6px;font-family:var(--sans)}' +
    '.rec-d{grid-row:span 2;width:76px;height:76px;border-radius:50%;border:0;padding:0;cursor:pointer;position:relative;background:radial-gradient(circle,#B1442F 0 15px,#1b1a18 15.5px 17px,transparent 17.5px),repeating-radial-gradient(circle,#1b1a18 0 1.6px,#34312d 1.6px 3px)}' +
    '.rec-d::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 20deg,transparent 0 8%,rgba(255,255,255,.2) 13%,transparent 19% 58%,rgba(255,255,255,.2) 63%,transparent 69%)}' +
    '.rec-d::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-36%,-50%);border-style:solid;border-width:9px 0 9px 14px;border-color:transparent transparent transparent #fff}' +
    '.rec.on .rec-d::after{transform:translate(-50%,-50%);border:0;width:13px;height:15px;background:linear-gradient(90deg,#fff 0 4.5px,transparent 4.5px 8.5px,#fff 8.5px)}' +
    '.rec.on .rec-d::before{animation:recspin 1.8s linear infinite}@keyframes recspin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.rec.on .rec-d::before{animation:none}}' +
    '.rec-t{font-weight:700;font-size:18px;line-height:1.3;color:var(--ink)}.rec-t span{display:block;font-weight:400;font-size:15px;color:var(--muted)}' +
    '.rec-q{grid-column:1/-1;font-size:17px;line-height:1.45;margin-top:4px}.rec-b{height:5px;background:var(--line);border-radius:3px;overflow:hidden}.rec-b i{display:block;height:100%;width:0;background:#B1442F}.rec .credit{grid-column:1/-1;margin:0}.rec-d:focus-visible{outline:3px solid #2b7fc0;outline-offset:3px}';
  document.head.appendChild(css);
  var cur = null, all = [];
  function stop() { if (cur) { cur.a.pause(); } }
  list.forEach(function (w) {
    var s = Array.prototype.find.call(document.querySelectorAll('.deck .slide'), function (x) { return x.getAttribute('data-title') === w[0]; }), t = T[w[1]];
    var box = s && s.querySelector('.sl-text'); if (!box) return;
    var d = document.createElement('div'); d.className = 'rec no-print'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', (es ? 'Grabación de la época: ' : 'Recording from the time: ') + t[0]);
    d.innerHTML = '<button type="button" class="rec-d"></button><div class="rec-t"></div><div class="rec-b"><i></i></div><div class="rec-q"></div><div class="credit"></div>';
    var b = d.querySelector('button'), bar = d.querySelector('i'), tt = d.querySelector('.rec-t'), sp = document.createElement('span');
    tt.textContent = t[0]; sp.textContent = t[1]; tt.appendChild(sp); d.querySelector('.rec-q').textContent = es ? t[3] : t[2]; d.querySelector('.credit').textContent = t[4];
    var a = document.createElement('audio'); a.preload = 'none'; a.src = root + 'media/audio/' + w[1] + '.mp3'; a.volume = .85; d.appendChild(a);
    var o = { s: s, a: a, auto: w[2] };
    function lab() { var on = !a.paused; d.classList.toggle('on', on); b.setAttribute('aria-label', (on ? (es ? 'Pausar: ' : 'Pause: ') : (es ? 'Escuchar: ' : 'Play: ')) + t[0]); }
    b.onclick = function () { if (a.paused) { stop(); cur = o; a.play().catch(lab); } else a.pause(); };
    a.addEventListener('play', lab); a.addEventListener('pause', lab); a.addEventListener('ended', function () { a.currentTime = 0; lab(); });
    a.addEventListener('timeupdate', function () { bar.style.width = (a.duration ? a.currentTime / a.duration * 100 : 0) + '%'; });
    lab(); box.appendChild(d); all.push(o);
  });
  document.addEventListener('sds:slide', stop); window.addEventListener('pagehide', stop); window.addEventListener('hashchange', stop);
  // starting the narrator stops the record
  document.addEventListener('sds:readstart', stop);
  // the narrator has finished the slide: play the record if this slide is about the music
  document.addEventListener('sds:readend', function () { var s = document.querySelector('.deck .slide.on'); all.forEach(function (o) { if (o.auto && o.s === s && o.a.paused) { cur = o; o.a.play().catch(function () {}); } }); });
})();
