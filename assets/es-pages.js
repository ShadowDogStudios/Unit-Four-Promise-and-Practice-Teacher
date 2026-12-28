/* Promise & Practice: Spanish shared by the deep dives, galleries, Films, Music, Images, study guides and their assignments.
   Words only: values, scoring and result codes are the same in both languages. (c) 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function(){function add(n,o){var t=window[n]=window[n]||{};for(var k in o)t[k]=o[k]}
add("SDS_ES",{
"Choose an answer first.": "Primero elige una respuesta.",
"Yes. This was reenacted for the camera.": "Sí. Esto fue recreado para la cámara.",
"Yes. This is real footage.": "Sí. Estas son imágenes reales.",
"Not quite. This was reenacted for the camera.": "No exactamente. Esto fue recreado para la cámara.",
"Not quite. This is real footage.": "No exactamente. Estas son imágenes reales.",
"❚❚ Pause the record": "❚❚ Pausar el disco",
"▶ Play the record": "▶ Tocar el disco",
"Deep dive": "A fondo",
"Auto narration: on": "Narración automática: activada",
"Auto narration: off": "Narración automática: desactivada",
"In my case:": "En mi vitrina:",
"🔊 Read aloud": "🔊 Leer en voz alta",
"ⓘ Supports": "ⓘ Apoyos",
"My Notes": "Mis notas",
"Highlighter": "Resaltador",
"Download": "Descargar",
"Clear highlights": "Borrar resaltados",
"Saves automatically": "Se guarda automáticamente",
"🔊 Listen": "🔊 Escuchar",
"■ Stop": "■ Detener",
"About this adaptation": "Sobre esta adaptación",
"Supports built into Unit 4": "Apoyos incluidos en la Unidad 4",
"Every page is designed with Universal Design for Learning (UDL): more than one way to take in the content, more than one way to show what you know, and choices that keep you interested.": "Cada página está diseñada con el <strong>Diseño Universal para el Aprendizaje (DUA)<\/strong>: más de una manera de recibir el contenido, más de una manera de mostrar lo que sabes, y opciones que mantienen tu interés.",
"Ways to take in the content": "Maneras de recibir el contenido",
"🔊 Read aloud reads the page or slide and lights up each word as it is spoken. Choose slow, normal, or fast.": "<strong>🔊 Leer en voz alta<\/strong> lee la página o la diapositiva e ilumina cada palabra mientras se dice. Elige velocidad lenta, normal o rápida.",
"Dotted words are key terms. Click one for a plain-language definition you can also hear.": "Las <strong>palabras con puntitos<\/strong> son palabras clave. Haz clic en una para ver una definición en lenguaje sencillo que también puedes escuchar.",
"Every idea comes with pictures, primary sources, music, or film, each with a caption.": "Cada idea viene con imágenes, fuentes primarias, música o películas, cada una con su pie.",
"Song tiles have a lyrics drop-down.": "Las tarjetas de canciones tienen un menú con la letra.",
"Ways to show what you know": "Maneras de mostrar lo que sabes",
"Highlighter and My Notes save on this device.": "El <strong>Resaltador<\/strong> y <strong>Mis notas<\/strong> se guardan en este dispositivo.",
"Questions use plain words with sentence starters.": "Las preguntas usan palabras sencillas con <strong>frases para empezar<\/strong>.",
"Your answers save as you type; you can download, restore, or print them. Paper copies are available from your teacher.": "Tus respuestas <strong>se guardan mientras escribes<\/strong>; puedes descargarlas, restaurarlas o imprimirlas. Tu maestro tiene copias en papel.",
"Choices": "Opciones",
"Pick a deep dive, a film, or the book. Move at your own pace with the arrows, dots, keyboard, or swipe.": "Escoge un tema a fondo, una película o el libro. Avanza a tu propio ritmo con las flechas, los puntos, el teclado o deslizando el dedo.",
"Keyboard: ← → move between slides · Esc closes pop-ups.": "Teclado: ← → para pasar de una diapositiva a otra · Esc cierra las ventanas emergentes.",
"Your saved work was restored.": "Se restauró tu trabajo guardado.",
"items": "piezas",
"item": "pieza",
"posters": "carteles",
"poster": "cartel",
"objects": "objetos",
"object": "objeto",
"images": "imágenes"
});
add("SDS_ES_ATTR",{
"Breadcrumb": "Ruta de navegación",
"Enlarge image:": "Ampliar imagen:",
"Type your notes. They save on this device.": "Escribe tus notas. Se guardan en este dispositivo.",
"Read aloud controls": "Controles de lectura en voz alta"
});
var es=false;try{es=(localStorage.getItem('pp_lang')||'en')==='es'}catch(e){}
if(!es||!document.body)return;
/* The recordings are in English, so a translated page is read by the device's own Spanish voice. */
[].forEach.call(document.querySelectorAll('[data-narr]'),function(s){s.removeAttribute('data-narr');s.removeAttribute('data-narr-t')});
/* The same words can sit in two different wrappers on one page. Those are set here, before the main pass. */
window.SDS_ES_PRE=function(V){var all=document.body.getElementsByTagName('*'),i,e,k,v,j,h;for(i=0;i<all.length;i++){e=all[i];if(e.children.length>3||e.hasAttribute('data-es'))continue;k=(e.textContent||'').replace(/\s+/g,' ').trim();v=V[k];if(!v)continue;h=e.innerHTML.trim();for(j=0;j<v.length;j++)if(v[j][0]===h){if(v[j][1]!==h)e.innerHTML=v[j][1];e.setAttribute('data-es','1');break}}};
/* Words that a script writes after the page has loaded (page counts, scores, the picture viewer). */
var D=window.SDS_ES,NOUN={item:'pieza',items:'piezas',poster:'cartel',posters:'carteles',object:'objeto',objects:'objetos',images:'imágenes'};
var RX=[[/^Page (\d+) of (\d+)$/,'Página $1 de $2'],[/^(\d+) of (\d+) correct$/,'$1 de $2 correctas'],[/^Chapter (\d+)$/,'Capítulo $1'],[/^View the original at (.+) →$/,'Ver el original en $1 →'],[/^(\d+) (items?|posters?|objects?|images)$/,function(a,n,w){return n+' '+NOUN[w]}]];
var ta=document.createElement('textarea');function dec(h){ta.innerHTML=String(h).replace(/<[^>]+>/g,'');return ta.value}
function fix(n){var p=n.parentNode;if(!p||p.nodeType!==1||p.closest('textarea,script,style,mark,.langbar,[data-no-tr],[lang=tl],[lang=haw]')||(p.closest('.credit')&&!p.closest('.lightbox')))return;
var raw=n.nodeValue,t=raw.replace(/\s+/g,' ').trim();if(!/[A-Za-z]/.test(t))return;var v=D[t]!=null?dec(D[t]):null;
if(v==null)for(var i=0;i<RX.length;i++)if(RX[i][0].test(t)){v=t.replace(RX[i][0],RX[i][1]);break}
if(v!=null&&v!==t)n.nodeValue=(/^\s/.test(raw)?' ':'')+v+(/\s$/.test(raw)?' ':'')}
new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData'){if(m.target.nodeType===3)fix(m.target)}else [].forEach.call(m.addedNodes,function(n){if(n.nodeType===3)fix(n)})})}).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
