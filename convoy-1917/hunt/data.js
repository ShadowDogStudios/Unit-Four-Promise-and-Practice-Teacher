/* Listen for the U-boat. Unit 4 deep dive and game data. (c) 2026 ShadowDog Digital Studios. All Rights Reserved.
   Every fact below is tied to a source key in "src". */
window.HUNT = {
  img: {
    cover: { f: 'img/chasers_three.jpg', w: 1024, h: 776,
      en: 'Three submarine chasers under way, between 1916 and 1917 — photograph, National Photo Company, No known restrictions on publication (Library of Congress)',
      es: 'Tres cazasubmarinos en marcha, entre 1916 y 1917 — fotografía, National Photo Company, Sin restricciones de publicación conocidas (Library of Congress)',
      alt: { en: 'Three small gray boats in a line move fast across the water toward the camera', es: 'Tres barcos grises pequeños, en fila, avanzan rápido por el agua hacia la cámara' } },
    deck: { f: 'img/chaser_deck.jpg', w: 1024, h: 738,
      en: 'Sailors on the deck of a U.S. submarine chaser, between about 1915 and 1920 — photograph, Bain News Service, No known restrictions on publication (Library of Congress)',
      es: 'Marineros en la cubierta de un cazasubmarinos de Estados Unidos, entre 1915 y 1920 aproximadamente — fotografía, Bain News Service, Sin restricciones de publicación conocidas (Library of Congress)',
      alt: { en: 'A crowd of young sailors in white caps on a small deck; one bends to drink from a water tap', es: 'Un grupo de marineros jóvenes con gorras blancas en una cubierta pequeña; uno se inclina para beber de un grifo' } },
    fix: { f: 'img/sims_fix.png', w: 550, h: 493,
      en: '“How the listening devices located a submarine” — diagram in William S. Sims, The Victory at Sea, 1920, page 185, Public domain (Project Gutenberg)',
      es: '«Cómo los aparatos de escucha localizaban un submarino» — diagrama en William S. Sims, The Victory at Sea, 1920, página 185, Dominio público (Project Gutenberg)',
      alt: { en: 'A line drawing: three boat shapes marked A, B and C at the bottom, a line from each, and the word FIX where the three lines cross', es: 'Un dibujo de líneas: tres barcos marcados A, B y C abajo, una línea desde cada uno y la palabra FIX donde las tres líneas se cruzan' } }
  },
  src: {
    SI: 'William S. Sims with Burton J. Hendrick, The Victory at Sea (1920), chapter 6, “American College Boys and Subchasers.” Project Gutenberg ebook 38587. gutenberg.org/ebooks/38587',
    FR: 'Lieut. Commander Holloway H. Frost, “Night Scouting with Listening Devices,” U.S. Naval Institute Proceedings, September 1920. usni.org/magazines/proceedings/1920/september/night-scouting-listening-devices',
    HE: 'Captain Arthur J. Hepburn to Vice Admiral William S. Sims, October 10, 1918, on listening devices. Naval History and Heritage Command, documentary history of World War I. history.navy.mil/research/publications/documentary-histories/wwi/october-1918/captain-arthur-j-hep.html',
    PE: 'Paul E. Pedisich, “The Case for Submarine Chasers,” Naval History magazine, U.S. Naval Institute, October 2021. usni.org/magazines/naval-history/2021/october/case-submarine-chasers',
    NM: 'National Museum of the U.S. Navy, “WWI Submarine Chasers.” history.navy.mil/content/history/museums/nmusn/explore/photography/wwi/wwi-submarine-chasers.html',
    SA: 'Todd Woofenden, The Subchaser Archives Notes, volume 18, number 7 (July 2022), on the C-tube, quoting a Submarine Signal Company folio. subchaser.org/SAN-Vol-18-No-7',
    DO: 'Discovery of Sound in the Sea (University of Rhode Island), “World War I: 1914–1918.” dosits.org/people-and-sound/history-of-underwater-acoustics/world-war-i-1914-1918',
    DS: 'Discovery of Sound in the Sea, “Tutorial: Speed of Sound.” dosits.org/tutorials/science/tutorial-speed',
    EB: '“Langevin Develops Active Sonar,” EBSCO Research Starters (History). ebsco.com/research-starters/history/langevin-develops-active-sonar',
    DP: 'Angela D’Amico and Richard Pittenger, “A Brief History of Active Sonar,” Aquatic Mammals 35(4), 2009, pages 426–434. apps.dtic.mil/sti/tr/pdf/ADA517563.pdf',
    AT: '“History of Underwater Sound,” Acoustics Today, Fall 2016, page 44. acousticstoday.org',
    WS: '“Sonar,” Wikipedia, section “ASDIC,” which cites Willem Hackmann, Seek & Strike (1984). en.wikipedia.org/wiki/Sonar',
    WH: '“Frederick Vinton Hunt,” Wikipedia, citing the American Institute of Physics oral history with Hunt. en.wikipedia.org/wiki/Frederick_Vinton_Hunt',
    WA: '“Anti-submarine warfare,” Wikipedia, World War I section. en.wikipedia.org/wiki/Anti-submarine_warfare',
    WU: '“U-boat campaign,” Wikipedia (losses on both sides, with its cited sources). en.wikipedia.org/wiki/U-boat_campaign',
    GG: '“Admiralty Experimental Station,” Grace’s Guide to British Industrial History. gracesguide.co.uk/Admiralty_Experimental_Station',
    IW: 'Imperial War Museums, “The U-boat campaign that almost broke Britain.” iwm.org.uk/history/the-u-boat-campaign-that-almost-broke-britain'
  },
  en: {
    title: 'Listen for the U-boat',
    deck: '1918. Three small boats, a listening tube and a chart. Find a submarine that nobody can see.',
    opening: 'In 1917 and 1918, German submarines called U-boats sank ships that carried food, fuel and soldiers. A U-boat under the water could not be seen. But it could be heard. In this game you do the job of a listener on an American submarine chaser. First you use the tool crews really had: listening. Then you try a new idea that was still an experiment when the war ended: the echo.',
    question: 'How do you find a boat that you cannot see?',
    skill: 'Skill: use evidence and compare two views',
    skillNote: 'You will plot a position from three clues, read a 1920 diagram, and weigh two views about what beat the U-boats.',
    start: 'Start at station 1',
    sonar: 'A word about “sonar.” Today people call tools like these sonar. Nobody on these boats used that word. Americans made it up in 1942, in the next world war. In 1918 the listening tools were called hydrophones or listening devices. The British called the new echo tool asdic.',
    sndNote: 'The sounds are made by computer.',
    stations: [
      { id: 'problem', nav: 'The problem', h: 'A boat nobody can see', dq: 'Why did the navies need ears under the water?', fig: 'deck',
        blocks: [
          { h: 'Hidden under the water', t: 'A German U-boat could dive and travel under the water. From the deck of a ship, nobody could see it. In the second half of April 1917, U-boats sank about 13 ships a day. The Allies needed a way to find a boat they could not see.' },
          { h: 'Sound travels well in water', t: 'Sound moves through sea water at about 1,500 metres a second. That is more than four times as fast as in air. A U-boat’s propellers and motors made noise. So the navies built ears for the water. An ear for the water is called a hydrophone.' },
          { h: 'Small boats with ears', t: 'The U.S. Navy built wooden boats 110 feet long, called submarine chasers. Each one had 2 officers and 20 men. Many of the officers and men came from colleges and had never been to sea before. The first American chasers reached Ireland in May 1918. Others worked from Plymouth in England, Brest in France, Gibraltar, and Corfu in Greece.' },
          { h: 'Britain listened too', t: 'Britain had worked on hydrophones since 1914. It tested them at Hawkcraig in Scotland and trained listeners there. By the end of the war that base ran 31 listening stations on shore. British trawlers, which were fishing boats turned into patrol boats, carried listening tubes as well.' }
        ],
        mc: [
          { q: 'What is a hydrophone?', o: ['A lamp that shines down into deep water', 'A radio for talking to ships far away', 'An ear for listening under water', 'A net that catches boats under the sea'], a: 2, why: 'Hydro means water and phone means sound. A hydrophone picks up sound under the water.' },
          { q: 'Why was a U-boat so hard to find?', o: ['It could travel under water', 'It was painted to look like a whale', 'It only came out on cloudy nights', 'It was much faster than any ship'], a: 0, why: 'A U-boat could dive. Under the water, no lookout could see it.' }
        ],
        wq: [{ q: 'Why is sound a good way to find a boat that is under the water?', s: ['Sound is a good way because…'] }],
        r: ['IW', 'DS', 'GG', 'PE', 'NM', 'SA'] },

      { id: 'ear', nav: 'One ear', h: 'Stage 1: One ear', dq: 'What can one boat learn by listening?',
        blocks: [
          { h: 'The C-tube', t: 'One listening tool was called the C-tube. It went down through the bottom of the boat. Under the water it had two sound catchers on a bar, one for each ear. The listener sat inside the boat with a headset, like a doctor’s stethoscope. He turned the bar by hand.' },
          { h: 'Turn until both ears match', t: 'When the sound was the same in both ears, the bar pointed at the sound. The listener read the direction from a dial. Directions were numbers from 0 to 360, like a compass. A paper from the company that made the tube says a crew could get a direction about one minute after the boat stopped, and was usually right within 5 degrees.' },
          { h: 'Stop the engines first', t: 'A chaser could not listen while it was moving. Its own propellers and engines covered every other sound. So the boats stopped and drifted, and the crew kept the deck quiet. A navy officer’s plan from 1920 had the chasers stop for the first 15 minutes of every hour to listen.' }
        ],
        learn: 'What you learned: one boat gets a line, not a place. The U-boat is somewhere along that line. It could be near or far. And you must stop your own engines to hear anything at all.',
        mc: [
          { q: 'What must a chaser do before its listener can hear a U-boat?', o: ['Speed up to full power', 'Stop its engines', 'Turn on its radio set', 'Drop a heavy anchor'], a: 1, why: 'The boat’s own engines and propellers were louder than the far-off U-boat. The crew had to stop and drift.' },
          { q: 'One boat hears a U-boat in direction 040. What does the crew know now?', o: ['The exact place of the U-boat', 'How deep the U-boat has gone', 'The line the sound is on', 'How many men are on the U-boat'], a: 2, why: 'One listening tube gives a direction. The U-boat is somewhere on that line, near or far.' }
        ],
        wq: [],
        r: ['SA', 'SI', 'FR'] },

      { id: 'fix', nav: 'Three boats', h: 'Stage 2: Three boats', dq: 'How do three lines become one place?',
        blocks: [
          { h: 'Hunting in threes', t: 'Admiral William Sims led the U.S. Navy in Europe. He wrote that the chasers hunted in groups of at least three. They drifted side by side, a mile or two apart, with their engines stopped. When all three heard the same sound, each one sent its direction to the middle boat by radio telephone.' },
          { h: 'The fix', t: 'On the middle boat, an officer in the plotting room drew the three directions on a chart. The place where the lines crossed was called the “fix.” Two lines are enough to make a cross. The third line was a check that the first two were right.' },
          { h: 'The U-boat keeps moving', t: 'A fix shows where the U-boat was when the crews heard it. By the time the lines were drawn, it had moved. So the chasers ran to the fix, stopped, and listened again. Each new fix brought them closer.' }
        ],
        mc: [
          { q: 'What did the crews call the place where the three lines crossed?', o: ['A knot', 'A wake', 'A ping', 'A fix'], a: 3, why: 'Sims wrote that crews called the crossing point of the three direction lines a “fix.”' },
          { q: 'Why did the chasers hunt in threes and not alone?', o: ['Three lines cross at one place', 'Three boats are faster than one boat alone', 'Three boats make less noise than one does', 'Three boats can carry more food and water'], a: 0, why: 'One boat gets only a direction. Lines from boats in different places cross where the sound is.' }
        ],
        wq: [{ q: 'The U-boat moved after your first fix. What did the crews do about that?', s: ['After the first fix, the crews…'] }],
        r: ['SI'] },

      { id: 'echo', nav: 'The echo', h: 'Stage 3: The echo experiment, 1918', dq: 'What if the ship makes its own sound?',
        blocks: [
          { h: 'A new idea', t: 'Listening works only when the U-boat makes noise. A U-boat that stopped its motors and sat on the sea floor was silent. So scientists asked a new question. What if the ship sends out its own sound and waits for the echo?' },
          { h: 'Who worked on it', t: 'In France, Paul Langevin and Constantin Chilowsky started in 1915. They used slices of quartz crystal to make a sound too high for a person to hear. In Britain, Robert Boyle, a scientist from Canada, and A. B. Wood built a test set by the middle of 1917. The U.S. Navy opened its own test station at New London, Connecticut, in 1917.' },
          { h: 'It worked, but too late', t: 'In 1918 the French team got echoes back from a submarine as far as 1,500 metres away. But the war ended on November 11, 1918, before the echo tool could be used against the U-boats. The first sets went onto ships after the war. One source says 1919. Another says the British tested theirs on a ship in 1920 and began to build them in 1922.' },
          { h: 'How an echo gives distance', t: 'Sound goes about 1,500 metres a second in sea water. That is about 4,900 feet. The sound goes out to the object and comes back. So the sound travels twice the distance. To find the distance, work out how far the sound went, then cut that number in half.' }
        ],
        dis: 'Be clear about this: no crew hunted a U-boat with the echo tool in World War I. You are trying it here the way scientists tried it in 1918, as a test.',
        mc: [
          { q: 'A ship sends a sound. The echo comes back after 1 second. Sound travels 1,500 metres a second. How far away is the object?', o: ['1,500 metres', '750 metres', '3,000 metres', '4,500 metres'], a: 1, why: 'In 1 second the sound went 1,500 metres. That is out and back. Half of 1,500 is 750 metres.' },
          { q: 'Did crews use the echo tool against U-boats in World War I?', o: ['Yes. Every American chaser had one by 1917', 'Yes. British ships used it from the first day', 'No. Nobody thought of the idea until 1942', 'No. It was still being tested'], a: 3, why: 'Scientists got echoes from a submarine in 1918, but the war ended before the tool was ready for ships.' }
        ],
        wq: [{ q: 'Listening and the echo tool each had a weak point in 1918. Name one weak point of each.', s: ['Listening did not work when…', 'The echo tool in 1918…'] }],
        r: ['SI', 'EB', 'WS', 'AT', 'DO', 'DP', 'DS'] },

      { id: 'hunt', nav: 'The hunt', h: 'Stage 4: The hunt', dq: 'Can you find the U-boat before the convoy gets here?',
        blocks: [
          { h: 'Your job', t: 'A convoy is a group of cargo ships with guard ships around it. One is on its way to this water. A U-boat is waiting somewhere on your chart. Your job is to find the square it is in and signal that square. You are not asked to do anything else.' }
        ],
        after: [
          { h: 'What the crews did next', t: 'When chaser crews had a fix close by, they ran to it and dropped depth charges. A depth charge is a can of explosive set to go off under the water.' },
          { h: 'The cost', t: 'This was a war, and people died on both sides. U-boats sank almost 5,000 ships, and almost 15,000 British merchant sailors were killed. Germany lost 178 U-boats in battle, and about 5,000 of the men who sailed in them.' }
        ],
        mc: [],
        wq: [{ q: 'In the hunt, which helped you more: listening or the echo test? Tell why.', s: ['… helped me more because…'] }],
        r: ['SI', 'WU'] },

      { id: 'source', nav: 'Read a source', h: 'Read the admiral’s diagram', dq: 'Who drew this, and why?',
        blocks: [
          { h: 'The source', t: 'This drawing is from a book called The Victory at Sea. Admiral William Sims wrote it with a writer named Burton J. Hendrick. It came out in 1920, two years after the war. Sims had been in charge of the American ships in Europe.' },
          { h: 'What Sims says about it', t: 'Sims writes that the letters A, B and C are three subchasers, and that B, in the middle, is the flagship. The listener on each boat hears a noise and reports its direction. The lines are those directions.' }
        ],
        quoteL: 'In his own words (1920)',
        quotes: ['“… the ‘fix’ being that point on the surface of the ocean where three lines, each giving the direction of the detected sound, cross one another.”', '“It was impossible to use these listening devices while the boats were under way …”'],
        quoteN: 'Words to know: detected = heard or found. Under way = moving.',
        stepsH: 'Read it like a historian',
        steps: ['Who made it? An admiral who led these boats.', 'When? In 1920, after his side had won.', 'Why? To tell the public what his navy did.', 'What might be left out? Hunts that found nothing.'],
        hist: 'In the same chapter Sims says the American listening tubes were better than any other navy’s. That may be true. It is also what the man in charge of them would want readers to think. A careful reader looks for a second source.',
        mc: [
          { q: 'Who is the author of this source?', o: ['A German U-boat captain after the war', 'A newspaper reporter who rode along', 'The admiral who led U.S. ships', 'A student who studied it years later'], a: 2, why: 'Admiral William Sims commanded the U.S. naval forces in Europe. He wrote the book in 1920.' },
          { q: 'In the diagram, what do the letters A, B and C stand for?', o: ['Three subchasers', 'Three German U-boats', 'Three depth charges', 'Three listening tubes'], a: 0, why: 'Sims writes that A, B and C are subchasers, and B is the flagship of the group.' }
        ],
        wq: [{ q: 'Sims wrote that the American listening tools were better than everyone else’s. Why should a reader check that with another source?', s: ['A reader should check because Sims…'] }],
        r: ['SI'] },

      { id: 'views', nav: 'Two views', h: 'Did listening beat the U-boats?', dq: 'Two fair answers to one question.',
        blocks: [
          { h: 'A real disagreement', t: 'By the end of the war the U-boats were sinking far fewer ships. People who were there, and historians since, do not all give the same reason. Here are two views. Each one uses facts from the sources.' }
        ],
        casesH: 'Two views, side by side',
        cases: [
          { h: 'View 1: The listening boats mattered', p: [
            'Sims wrote that 36 chasers hunted off Plymouth from June 30 to the middle of August 1918. He says no cargo ship was sunk in that stretch of water while they were there.',
            'At the Strait of Otranto, near Italy, he says U-boats learned to wait for storms before they tried to slip past the listening boats.',
            'A U-boat that knew it was being hunted had to creep slowly or lie still on the sea floor. A U-boat that is hiding is not sinking ships.' ] },
          { h: 'View 2: Convoys mattered more', p: [
            'Sims also wrote that in guarded convoys, fewer than 1 ship in 200 was sunk. In April 1918, he says, not one ship was sunk in the open sea west of Ireland.',
            'A 2021 history from the U.S. Naval Institute says the chasers sank “perhaps only one or two” U-boats in the whole war.',
            'In October 1918 the leader of one chaser group told Sims that real attacks “will be rare.” Many historians today give the convoys most of the credit.' ] }
        ],
        mc: [
          { q: 'Which fact supports the view that convoys mattered more?', o: ['Listeners could hear a U-boat far away', 'Few ships in guarded convoys were sunk', 'U-boats waited for storms at Otranto', 'Chasers stopped their engines to listen'], a: 1, why: 'Sims wrote that fewer than 1 in 200 ships in guarded convoys were sunk. That is evidence for the convoy view.' }
        ],
        wq: [{ q: 'Which view do you find stronger? Give one fact for your view. Then write one fair sentence for the other view.', s: ['I think…', 'One fact is…', 'The other side would say…'] }],
        r: ['SI', 'PE', 'HE', 'WA'] },

      { id: 'next', nav: 'What came next', h: 'Too late for one war', dq: 'What happened to the echo idea?',
        blocks: [
          { h: 'Ready for the next war', t: 'The echo tool came too late for World War I. After the war, Britain kept working on it in secret and called it asdic. British warships carried asdic by 1923. In 1940, during World War II, Britain shared it with the United States.' },
          { h: 'Where the word sonar comes from', t: 'In 1942 an American scientist named Frederick Hunt, at Harvard, gave the tools a new name: sonar. People later said the letters stand for SOund NAvigation And Ranging. Ranging means finding the distance.' },
          { h: 'Both ideas are still used', t: 'Ships and scientists still use both ideas today. Listening without making a sound is called passive sonar. Sending a sound and timing the echo is called active sonar. The listeners of 1918 did the first kind with a bar, two tubes and their own ears.' }
        ],
        mc: [
          { q: 'When was the word “sonar” first used?', o: ['In 1918, during the war', 'Before the war, in 1898', 'In 1915, in France', 'In 1942'], a: 3, why: 'Frederick Hunt suggested the name in 1942. In 1918 crews said hydrophone or listening device.' }
        ],
        wq: [],
        r: ['WS', 'WH', 'DP'] }
    ]
  },
  es: {
    title: 'Escucha al submarino',
    deck: '1918. Tres barcos pequeños, un tubo para escuchar y una carta de navegación. Encuentra un submarino que nadie puede ver.',
    opening: 'En 1917 y 1918, los submarinos alemanes, llamados U-boats, hundían barcos que llevaban comida, combustible y soldados. Un submarino bajo el agua no se podía ver. Pero sí se podía oír. En este juego haces el trabajo de un escucha en un cazasubmarinos de Estados Unidos. Primero usas la herramienta que las tripulaciones tenían de verdad: escuchar. Después pruebas una idea nueva que todavía era un experimento cuando terminó la guerra: el eco.',
    question: '¿Cómo encuentras un barco que no puedes ver?',
    skill: 'Destreza: usar evidencia y comparar dos puntos de vista',
    skillNote: 'Vas a marcar una posición con tres pistas, leer un diagrama de 1920 y comparar dos puntos de vista sobre qué venció a los submarinos.',
    start: 'Empieza en la estación 1',
    sonar: 'Una nota sobre la palabra «sonar». Hoy la gente llama sonar a herramientas como estas. Nadie en estos barcos usaba esa palabra. La inventaron en Estados Unidos en 1942, en la siguiente guerra mundial. En 1918 las herramientas para escuchar se llamaban hidrófonos o aparatos de escucha. Los británicos llamaron asdic a la nueva herramienta de eco.',
    sndNote: 'Los sonidos están hechos por computadora.',
    stations: [
      { id: 'problem', nav: 'El problema', h: 'Un barco que nadie puede ver', dq: '¿Por qué las marinas necesitaban oídos bajo el agua?', fig: 'deck',
        blocks: [
          { h: 'Escondido bajo el agua', t: 'Un submarino alemán podía sumergirse y viajar bajo el agua. Desde la cubierta de un barco, nadie podía verlo. En la segunda mitad de abril de 1917, los submarinos hundieron unos 13 barcos al día. Los Aliados necesitaban una manera de encontrar un barco que no podían ver.' },
          { h: 'El sonido viaja bien en el agua', t: 'El sonido se mueve por el agua de mar a unos 1,500 metros por segundo. Eso es más de cuatro veces más rápido que en el aire. Las hélices y los motores de un submarino hacían ruido. Por eso las marinas construyeron oídos para el agua. Un oído para el agua se llama hidrófono.' },
          { h: 'Barcos pequeños con oídos', t: 'La Marina de Estados Unidos construyó barcos de madera de 110 pies de largo, llamados cazasubmarinos. Cada uno llevaba 2 oficiales y 20 hombres. Muchos de los oficiales y marineros venían de universidades y nunca habían estado en el mar. Los primeros cazasubmarinos estadounidenses llegaron a Irlanda en mayo de 1918. Otros trabajaron desde Plymouth en Inglaterra, Brest en Francia, Gibraltar y Corfú en Grecia.' },
          { h: 'Gran Bretaña también escuchaba', t: 'Gran Bretaña trabajaba con hidrófonos desde 1914. Los probó en Hawkcraig, en Escocia, y allí entrenó a sus escuchas. Al final de la guerra esa base manejaba 31 estaciones de escucha en la costa. Los trawlers británicos, que eran barcos de pesca convertidos en patrulleros, también llevaban tubos para escuchar.' }
        ],
        mc: [
          { q: '¿Qué es un hidrófono?', o: ['Una lámpara que alumbra el agua profunda', 'Un radio para hablar con barcos lejanos', 'Un oído para escuchar bajo el agua', 'Una red que atrapa barcos bajo el mar'], a: 2, why: 'Hidro quiere decir agua y fono quiere decir sonido. Un hidrófono recoge el sonido bajo el agua.' },
          { q: '¿Por qué era tan difícil encontrar un submarino?', o: ['Podía viajar bajo el agua', 'Estaba pintado para parecer una ballena', 'Solo salía en las noches nubladas', 'Era mucho más rápido que cualquier barco'], a: 0, why: 'Un submarino podía sumergirse. Bajo el agua, ningún vigía podía verlo.' }
        ],
        wq: [{ q: '¿Por qué el sonido es una buena manera de encontrar un barco que está bajo el agua?', s: ['El sonido es una buena manera porque…'] }] },

      { id: 'ear', nav: 'Un oído', h: 'Etapa 1: Un oído', dq: '¿Qué puede saber un solo barco al escuchar?',
        blocks: [
          { h: 'El tubo C', t: 'Una herramienta para escuchar se llamaba tubo C. Bajaba por el fondo del barco. Bajo el agua tenía dos receptores de sonido en una barra, uno para cada oído. El escucha se sentaba dentro del barco con unos auriculares, como el estetoscopio de un médico. Giraba la barra con la mano.' },
          { h: 'Gira hasta que los dos oídos sean iguales', t: 'Cuando el sonido era igual en los dos oídos, la barra apuntaba al sonido. El escucha leía la dirección en un dial. Las direcciones eran números de 0 a 360, como en una brújula. Un documento de la compañía que hacía el tubo dice que una tripulación podía obtener una dirección más o menos un minuto después de detener el barco, y que casi siempre acertaba con un error de menos de 5 grados.' },
          { h: 'Primero, apaga los motores', t: 'Un cazasubmarinos no podía escuchar mientras se movía. Sus propias hélices y motores tapaban todos los demás sonidos. Por eso los barcos se detenían y quedaban a la deriva, y la tripulación mantenía la cubierta en silencio. Un plan de un oficial de la marina, de 1920, pedía que los barcos se detuvieran los primeros 15 minutos de cada hora para escuchar.' }
        ],
        learn: 'Lo que aprendiste: un solo barco obtiene una línea, no un lugar. El submarino está en algún punto de esa línea. Puede estar cerca o lejos. Y tienes que apagar tus propios motores para poder oír algo.',
        mc: [
          { q: '¿Qué debe hacer un cazasubmarinos antes de que su escucha pueda oír un submarino?', o: ['Acelerar a toda máquina', 'Apagar sus motores', 'Encender su aparato de radio', 'Soltar un ancla pesada'], a: 1, why: 'Los motores y las hélices del propio barco sonaban más fuerte que el submarino lejano. La tripulación tenía que detenerse y quedar a la deriva.' },
          { q: 'Un barco oye un submarino en la dirección 040. ¿Qué sabe ahora la tripulación?', o: ['El lugar exacto del submarino', 'A qué profundidad bajó el submarino', 'La línea donde está el sonido', 'Cuántos hombres hay en el submarino'], a: 2, why: 'Un tubo de escucha da una dirección. El submarino está en algún punto de esa línea, cerca o lejos.' }
        ],
        wq: [] },

      { id: 'fix', nav: 'Tres barcos', h: 'Etapa 2: Tres barcos', dq: '¿Cómo se convierten tres líneas en un lugar?',
        blocks: [
          { h: 'Cazar de tres en tres', t: 'El almirante William Sims dirigía la Marina de Estados Unidos en Europa. Escribió que los cazasubmarinos cazaban en grupos de tres o más. Flotaban a la deriva uno al lado del otro, a una o dos millas de distancia, con los motores apagados. Cuando los tres oían el mismo sonido, cada uno enviaba su dirección al barco del centro por radioteléfono.' },
          { h: 'El «fix»', t: 'En el barco del centro, un oficial en el cuarto de trazado dibujaba las tres direcciones en una carta. El lugar donde se cruzaban las líneas se llamaba el «fix», que quiere decir posición fijada. Dos líneas bastan para hacer un cruce. La tercera línea servía para comprobar que las dos primeras estaban bien.' },
          { h: 'El submarino sigue moviéndose', t: 'Un «fix» muestra dónde estaba el submarino cuando las tripulaciones lo oyeron. Para cuando las líneas estaban dibujadas, ya se había movido. Por eso los barcos corrían hasta el «fix», se detenían y escuchaban otra vez. Cada «fix» nuevo los acercaba más.' }
        ],
        mc: [
          { q: '¿Cómo llamaban las tripulaciones al lugar donde se cruzaban las tres líneas?', o: ['Un nudo', 'Una estela', 'Un «ping»', 'Un «fix»'], a: 3, why: 'Sims escribió que las tripulaciones llamaban «fix» al punto donde se cruzaban las tres líneas de dirección.' },
          { q: '¿Por qué los cazasubmarinos cazaban de tres en tres y no solos?', o: ['Tres líneas se cruzan en un lugar', 'Tres barcos son más rápidos que un barco solo', 'Tres barcos hacen menos ruido que uno solo', 'Tres barcos pueden llevar más comida y agua'], a: 0, why: 'Un solo barco obtiene solo una dirección. Las líneas de barcos en lugares distintos se cruzan donde está el sonido.' }
        ],
        wq: [{ q: 'El submarino se movió después de tu primer «fix». ¿Qué hacían las tripulaciones entonces?', s: ['Después del primer «fix», las tripulaciones…'] }] },

      { id: 'echo', nav: 'El eco', h: 'Etapa 3: El experimento del eco, 1918', dq: '¿Y si el barco hace su propio sonido?',
        blocks: [
          { h: 'Una idea nueva', t: 'Escuchar funciona solo cuando el submarino hace ruido. Un submarino que apagaba sus motores y se quedaba en el fondo del mar estaba en silencio. Entonces los científicos hicieron una pregunta nueva. ¿Y si el barco envía su propio sonido y espera el eco?' },
          { h: 'Quiénes trabajaron en la idea', t: 'En Francia, Paul Langevin y Constantin Chilowsky empezaron en 1915. Usaron láminas de cristal de cuarzo para hacer un sonido demasiado agudo para el oído humano. En Gran Bretaña, Robert Boyle, un científico de Canadá, y A. B. Wood construyeron un aparato de prueba a mediados de 1917. La Marina de Estados Unidos abrió su propia estación de pruebas en New London, Connecticut, en 1917.' },
          { h: 'Funcionó, pero demasiado tarde', t: 'En 1918 el equipo francés recibió ecos de un submarino a una distancia de hasta 1,500 metros. Pero la guerra terminó el 11 de noviembre de 1918, antes de que la herramienta de eco se pudiera usar contra los submarinos. Los primeros aparatos se pusieron en barcos después de la guerra. Una fuente dice que fue en 1919. Otra dice que los británicos probaron el suyo en un barco en 1920 y empezaron a fabricarlos en 1922.' },
          { h: 'Cómo un eco da la distancia', t: 'El sonido recorre unos 1,500 metros por segundo en el agua de mar. Eso es unos 4,900 pies. El sonido va hasta el objeto y regresa. Por eso el sonido recorre el doble de la distancia. Para hallar la distancia, calcula cuánto recorrió el sonido y luego divide ese número entre dos.' }
        ],
        dis: 'Que quede claro: ninguna tripulación cazó un submarino con la herramienta de eco en la Primera Guerra Mundial. Aquí la pruebas como la probaron los científicos en 1918: como un experimento.',
        mc: [
          { q: 'Un barco envía un sonido. El eco regresa después de 1 segundo. El sonido recorre 1,500 metros por segundo. ¿A qué distancia está el objeto?', o: ['1,500 metros', '750 metros', '3,000 metros', '4,500 metros'], a: 1, why: 'En 1 segundo el sonido recorrió 1,500 metros. Eso es ida y vuelta. La mitad de 1,500 es 750 metros.' },
          { q: '¿Usaron las tripulaciones la herramienta de eco contra los submarinos en la Primera Guerra Mundial?', o: ['Sí. Cada cazasubmarinos tenía una en 1917', 'Sí. Los británicos la usaron desde el primer día', 'No. Nadie pensó en la idea hasta 1942', 'No. Todavía estaba en pruebas'], a: 3, why: 'Los científicos recibieron ecos de un submarino en 1918, pero la guerra terminó antes de que la herramienta estuviera lista para los barcos.' }
        ],
        wq: [{ q: 'Escuchar y la herramienta de eco tenían cada una un punto débil en 1918. Nombra un punto débil de cada una.', s: ['Escuchar no funcionaba cuando…', 'La herramienta de eco en 1918…'] }] },

      { id: 'hunt', nav: 'La búsqueda', h: 'Etapa 4: La búsqueda', dq: '¿Puedes encontrar el submarino antes de que llegue el convoy?',
        blocks: [
          { h: 'Tu trabajo', t: 'Un convoy es un grupo de barcos de carga con barcos de guerra alrededor. Uno viene hacia estas aguas. Un submarino espera en algún lugar de tu carta. Tu trabajo es encontrar el cuadro donde está y enviar la señal de ese cuadro. No se te pide hacer nada más.' }
        ],
        after: [
          { h: 'Lo que hacían después las tripulaciones', t: 'Cuando las tripulaciones tenían un «fix» cercano, corrían hasta él y soltaban cargas de profundidad. Una carga de profundidad es un bote lleno de explosivo, preparado para estallar bajo el agua.' },
          { h: 'El costo', t: 'Esto era una guerra, y murió gente en los dos bandos. Los submarinos hundieron casi 5,000 barcos, y murieron casi 15,000 marineros mercantes británicos. Alemania perdió 178 submarinos en combate, y unos 5,000 de los hombres que navegaban en ellos.' }
        ],
        mc: [],
        wq: [{ q: 'En la búsqueda, ¿qué te ayudó más: escuchar o la prueba del eco? Di por qué.', s: ['… me ayudó más porque…'] }] },

      { id: 'source', nav: 'Lee una fuente', h: 'Lee el diagrama del almirante', dq: '¿Quién dibujó esto, y por qué?',
        blocks: [
          { h: 'La fuente', t: 'Este dibujo es de un libro llamado The Victory at Sea (La victoria en el mar). El almirante William Sims lo escribió con un escritor llamado Burton J. Hendrick. Salió en 1920, dos años después de la guerra. Sims había estado al mando de los barcos estadounidenses en Europa.' },
          { h: 'Lo que Sims dice del dibujo', t: 'Sims escribe que las letras A, B y C son tres cazasubmarinos, y que B, en el centro, es el barco jefe. El escucha de cada barco oye un ruido e informa su dirección. Las líneas son esas direcciones.' }
        ],
        quoteL: 'En sus propias palabras (1920)',
        quotes: ['“… the ‘fix’ being that point on the surface of the ocean where three lines, each giving the direction of the detected sound, cross one another.”', '“It was impossible to use these listening devices while the boats were under way …”'],
        quoteN: 'En español: «… el “fix” era ese punto en la superficie del océano donde se cruzan tres líneas, cada una con la dirección del sonido detectado». «Era imposible usar estos aparatos de escucha mientras los barcos estaban en marcha …».',
        stepsH: 'Léelo como historiador',
        steps: ['¿Quién lo hizo? Un almirante que dirigía estos barcos.', '¿Cuándo? En 1920, después de que su bando ganó.', '¿Por qué? Para contar al público lo que hizo su marina.', '¿Qué puede faltar? Las búsquedas que no encontraron nada.'],
        hist: 'En el mismo capítulo, Sims dice que los tubos de escucha estadounidenses eran mejores que los de cualquier otra marina. Puede ser verdad. También es lo que el hombre a cargo de ellos querría que pensaran los lectores. Un lector cuidadoso busca una segunda fuente.',
        mc: [
          { q: '¿Quién es el autor de esta fuente?', o: ['Un capitán de submarino alemán, después de la guerra', 'Un reportero de periódico que iba a bordo', 'El almirante que dirigía los barcos de EE. UU.', 'Un estudiante que lo estudió muchos años después'], a: 2, why: 'El almirante William Sims mandaba las fuerzas navales de Estados Unidos en Europa. Escribió el libro en 1920.' },
          { q: 'En el diagrama, ¿qué representan las letras A, B y C?', o: ['Tres cazasubmarinos', 'Tres submarinos alemanes', 'Tres cargas de profundidad', 'Tres tubos para escuchar'], a: 0, why: 'Sims escribe que A, B y C son cazasubmarinos, y que B es el barco jefe del grupo.' }
        ],
        wq: [{ q: 'Sims escribió que las herramientas de escucha estadounidenses eran mejores que todas las demás. ¿Por qué un lector debe comprobar eso con otra fuente?', s: ['Un lector debe comprobarlo porque Sims…'] }] },

      { id: 'views', nav: 'Dos puntos de vista', h: '¿Escuchar venció a los submarinos?', dq: 'Dos respuestas justas a una pregunta.',
        blocks: [
          { h: 'Un desacuerdo real', t: 'Al final de la guerra, los submarinos hundían muchos menos barcos. La gente que estuvo allí, y los historiadores después, no dan todos la misma razón. Aquí hay dos puntos de vista. Cada uno usa datos de las fuentes.' }
        ],
        casesH: 'Dos puntos de vista, lado a lado',
        cases: [
          { h: 'Punto de vista 1: Los barcos de escucha fueron importantes', p: [
            'Sims escribió que 36 cazasubmarinos cazaron frente a Plymouth del 30 de junio a mediados de agosto de 1918. Dice que ningún barco de carga fue hundido en esa zona mientras estuvieron allí.',
            'En el estrecho de Otranto, cerca de Italia, dice que los submarinos aprendieron a esperar las tormentas antes de intentar pasar junto a los barcos de escucha.',
            'Un submarino que sabía que lo buscaban tenía que avanzar muy despacio o quedarse quieto en el fondo. Un submarino que se esconde no está hundiendo barcos.' ] },
          { h: 'Punto de vista 2: Los convoyes fueron más importantes', p: [
            'Sims también escribió que en los convoyes protegidos se hundió menos de 1 barco de cada 200. En abril de 1918, dice, no se hundió ni un barco en mar abierto al oeste de Irlanda.',
            'Una historia de 2021 del U.S. Naval Institute dice que los cazasubmarinos hundieron «quizás solo uno o dos» submarinos en toda la guerra.',
            'En octubre de 1918, el jefe de un grupo de cazasubmarinos le dijo a Sims que los ataques reales «serán raros». Muchos historiadores de hoy dan a los convoyes la mayor parte del mérito.' ] }
        ],
        mc: [
          { q: '¿Qué dato apoya la idea de que los convoyes fueron más importantes?', o: ['Los escuchas podían oír un submarino desde lejos', 'En los convoyes protegidos se hundieron pocos barcos', 'Los submarinos esperaban las tormentas en Otranto', 'Los cazasubmarinos apagaban sus motores para escuchar'], a: 1, why: 'Sims escribió que se hundió menos de 1 de cada 200 barcos en los convoyes protegidos. Eso es evidencia a favor de los convoyes.' }
        ],
        wq: [{ q: '¿Qué punto de vista te parece más fuerte? Da un dato a favor de tu punto de vista. Luego escribe una oración justa para el otro punto de vista.', s: ['Yo pienso que…', 'Un dato es…', 'El otro lado diría que…'] }] },

      { id: 'next', nav: 'Lo que vino después', h: 'Demasiado tarde para una guerra', dq: '¿Qué pasó con la idea del eco?',
        blocks: [
          { h: 'Lista para la siguiente guerra', t: 'La herramienta de eco llegó demasiado tarde para la Primera Guerra Mundial. Después de la guerra, Gran Bretaña siguió trabajando en ella en secreto y la llamó asdic. Los barcos de guerra británicos llevaban asdic en 1923. En 1940, durante la Segunda Guerra Mundial, Gran Bretaña la compartió con Estados Unidos.' },
          { h: 'De dónde viene la palabra sonar', t: 'En 1942 un científico estadounidense llamado Frederick Hunt, de Harvard, dio a estas herramientas un nombre nuevo: sonar. Después se dijo que las letras vienen del inglés SOund NAvigation And Ranging, que quiere decir navegación y medición de distancia por sonido.' },
          { h: 'Las dos ideas se siguen usando', t: 'Los barcos y los científicos todavía usan las dos ideas. Escuchar sin hacer ningún sonido se llama sonar pasivo. Enviar un sonido y medir el tiempo del eco se llama sonar activo. Los escuchas de 1918 hacían lo primero con una barra, dos tubos y sus propios oídos.' }
        ],
        mc: [
          { q: '¿Cuándo se usó por primera vez la palabra «sonar»?', o: ['En 1918, durante la guerra', 'Antes de la guerra, en 1898', 'En 1915, en Francia', 'En 1942'], a: 3, why: 'Frederick Hunt propuso el nombre en 1942. En 1918 las tripulaciones decían hidrófono o aparato de escucha.' }
        ],
        wq: [] }
    ]
  }
};
