/* The Camera in the Sky. Unit 4 deep dive data. (c) 2026 ShadowDog Digital Studios. All Rights Reserved.
   Every fact below is tied to a source key in "src". Quotations are given exactly as printed in the source. */
window.SKY = {
  img: {
    cover: { f: 'img/observer_camera.jpg', w: 1150, h: 955,
      en: 'An observer works an “L” camera fixed to the outside of an airplane — photograph, figure 81 in Herbert E. Ives, Airplane Photography, 1920, Public domain (Internet Archive)',
      es: 'Un observador maneja una cámara «L» fijada por fuera de un avión — fotografía, figura 81 de Herbert E. Ives, Airplane Photography, 1920, Dominio público (Internet Archive)',
      alt: { en: 'A man in a flying helmet leans out of the back seat of a biplane and holds a box camera fixed to the side of the plane', es: 'Un hombre con casco de aviador se asoma desde el asiento trasero de un biplano y sostiene una cámara en forma de caja fijada al costado del avión' } },
    cam: { f: 'img/l_camera.jpg', w: 900, h: 1321,
      en: '“L” type air camera with its plate boxes open — photograph, figure 27 in Herbert E. Ives, Airplane Photography, 1920, Public domain (Internet Archive)',
      es: 'Cámara aérea tipo «L» con las cajas de placas abiertas — fotografía, figura 27 de Herbert E. Ives, Airplane Photography, 1920, Dominio público (Internet Archive)',
      alt: { en: 'A metal air camera seen from above, with a flat box for glass plates on top and a second plate box beside it', es: 'Una cámara aérea de metal vista desde arriba, con una caja plana para placas de vidrio encima y una segunda caja de placas al lado' } },
    mosaic: { f: 'img/mosaic_table.jpg', w: 1150, h: 801,
      en: 'A man arranges air photographs for a mosaic map — photograph, figure 142 in Herbert E. Ives, Airplane Photography, 1920, Public domain (Internet Archive)',
      es: 'Un hombre acomoda fotografías aéreas para un mapa de mosaico — fotografía, figura 142 de Herbert E. Ives, Airplane Photography, 1920, Dominio público (Internet Archive)',
      alt: { en: 'A man sits at a large tilted board and pins many overlapping photographs onto it', es: 'Un hombre sentado frente a un tablero grande e inclinado sujeta con alfileres muchas fotografías que se enciman' } },
    stereo: { f: 'img/stereoscope.jpg', w: 1150, h: 815,
      en: 'A common prism stereoscope holding a pair of air photographs — photograph, figure 150 in Herbert E. Ives, Airplane Photography, 1920, Public domain (Internet Archive)',
      es: 'Un estereoscopio común de prismas con un par de fotografías aéreas — fotografía, figura 150 de Herbert E. Ives, Airplane Photography, 1920, Dominio público (Internet Archive)',
      alt: { en: 'A hand viewer with a hood for the eyes, a handle, and a card that holds two small photographs side by side', es: 'Un visor de mano con una visera para los ojos, un mango y una tarjeta que sostiene dos fotografías pequeñas, una junto a la otra' } },
    trench: { f: 'img/trench_photo.jpg', w: 1150, h: 1184,
      en: 'Air photograph of a trench system, printed as a “typical trench photograph” — photograph, figure 169 in Herbert E. Ives, Airplane Photography, 1920, Public domain (Internet Archive)',
      es: 'Fotografía aérea de un sistema de trincheras, impresa como «fotografía típica de trincheras» — fotografía, figura 169 de Herbert E. Ives, Airplane Photography, 1920, Dominio público (Internet Archive)',
      alt: { en: 'A gray photograph taken from straight above. Thin dark lines with sharp corners cross fields. Straight pale roads cut across them.', es: 'Una fotografía gris tomada desde arriba. Líneas oscuras y delgadas con esquinas marcadas cruzan los campos. Caminos rectos y claros las atraviesan.' } },
    sqp: { f: 'img/st_quentin_photo.jpg', w: 1150, h: 850,
      en: 'Air photograph near St. Quentin, France, dated 21-8-17 on the drawing printed with it — photograph, figure 174 (upper half) in Herbert E. Ives, Airplane Photography, 1920, Public domain (Internet Archive)',
      es: 'Fotografía aérea cerca de St. Quentin, Francia, con la fecha 21-8-17 en el dibujo impreso con ella — fotografía, figura 174 (mitad de arriba) de Herbert E. Ives, Airplane Photography, 1920, Dominio público (Internet Archive)',
      alt: { en: 'A gray photograph from straight above: fields in light and dark blocks, pale roads, and a few thin wavy lines', es: 'Una fotografía gris tomada desde arriba: campos en bloques claros y oscuros, caminos claros y unas pocas líneas delgadas y onduladas' } },
    sqd: { f: 'img/st_quentin_drawing.jpg', w: 1150, h: 895,
      en: 'The reader’s ink drawing of the same photograph, with labels — illustration, figure 174 (lower half) in Herbert E. Ives, Airplane Photography, 1920, Public domain (Internet Archive)',
      es: 'El dibujo a tinta que hizo el intérprete de la misma fotografía, con rótulos — ilustración, figura 174 (mitad de abajo) de Herbert E. Ives, Airplane Photography, 1920, Dominio público (Internet Archive)',
      alt: { en: 'A line drawing of the same ground with hand-lettered labels: road, railway, station, trench, barbed wire, path, aerial telephone line, telephone ditch', es: 'Un dibujo de líneas del mismo terreno con rótulos hechos a mano: camino, ferrocarril, estación, trinchera, alambre de púas, sendero, línea telefónica aérea, zanja de teléfono' } },
    lab: { f: 'img/field_lab.jpg', w: 1150, h: 720,
      en: 'Mobile photographic laboratory in the field — photograph, figure 113 in Herbert E. Ives, Airplane Photography, 1920, Public domain (Internet Archive)',
      es: 'Laboratorio fotográfico móvil en el campo — fotografía, figura 113 de Herbert E. Ives, Airplane Photography, 1920, Dominio público (Internet Archive)',
      alt: { en: 'Trucks and trailers under trees, covered with cut branches. Men work at long tables in front of them.', es: 'Camiones y remolques bajo los árboles, cubiertos con ramas cortadas. Unos hombres trabajan en mesas largas frente a ellos.' } }
  },
  src: {
    IV: 'Herbert E. Ives, Airplane Photography (Philadelphia: J. B. Lippincott, 1920). Project Gutenberg ebook 53508, gutenberg.org/ebooks/53508; page scans at archive.org/details/airplanephotogra00ivesuoft',
    AO: 'Ariel Pate, “Outbreak of War, 1914–1917,” in Sharp, Clear Pictures: Edward Steichen’s World War I and Condé Nast Years, Art Institute of Chicago. archive.artic.edu/steichen/outbreak-of-war',
    AW: 'Ariel Pate, “World War I, 1917–1919,” in Sharp, Clear Pictures, Art Institute of Chicago. archive.artic.edu/steichen/world-war-i',
    AA: 'Ariel Pate, “Untitled Album of World War I Photographs, 1918/19” (plate list with Steichen’s captions) and “After the War,” in Sharp, Clear Pictures, Art Institute of Chicago. archive.artic.edu/steichen/category/world-war-i-album',
    AR: 'Lori S. Tagg, “First corps-level observation group established in WWI,” U.S. Army, October 26, 2017. army.mil/article/195964',
    WP: '“Aerial reconnaissance in World War I,” Wikipedia. en.wikipedia.org/wiki/Aerial_reconnaissance_in_World_War_I',
    WG: '“Photogrammetry,” Wikipedia. en.wikipedia.org/wiki/Photogrammetry',
    CH: 'Unit 4, Chapter 5 of this course, “Make the World Safe for Democracy.”'
  },
  en: {
    title: 'The Camera in the Sky',
    deck: 'France, 1918. A camera in an airplane, and the people who read its pictures.',
    opening: 'In World War I, armies dug trenches that ran for miles. Soldiers on the ground could not see what was behind the other side’s lines. So both sides sent airplanes over with cameras. An American officer wrote that by the end of the war, almost no operation began without air photographs first.',
    question: 'What can a photograph from the air tell you, and what can it not tell you?',
    skill: 'Skill: reading a photograph as evidence',
    skillNote: 'You will fly a camera over a model landscape, look at two pictures in 3D, and read a real air photograph from 1917. Each time, ask: what do I see, and what am I guessing?',
    start: 'Start at station 1',
    stations: [
      { id: 'eye', nav: 'Why', h: 'The eye of the army', dq: 'Why did armies want pictures from the air?',
        blocks: [
          { h: 'Before the camera', t: 'At the start of the war, the observer in the plane used his eyes. He sketched the trenches. He counted wagons and guns. He guessed how many soldiers were marching.' },
          { h: 'Too much to see', t: 'The plane moved fast, and there was too much ground to study. The observer also had to keep watching the sky for enemy planes. Herbert Ives, an American officer who worked on air cameras, wrote that this pulled the observer’s eyes away from the ground again and again.' },
          { h: 'The camera takes over', t: 'So “very early in the war,” Ives wrote, armies turned to photography. A photograph could be studied closely on a table. Prints could be sent to many officers. A new photograph could be compared with an older one of the same ground.' },
          { h: '“The eye of the army”', t: 'Ives wrote that people heard more about fights between planes than about the daily work of gathering information. Still, he wrote, the main use of the airplane in war was to look. His words: the airplane is “the eye of the army.”' },
          { h: 'Not the only way to look', t: 'Armies had other ways to find things out. In another deep dive in this unit, soldiers find hidden guns by sound alone.' }
        ],
        links: [['../sound-rangers/index.html', 'Open Sound Rangers, 1918']],
        r: ['IV'],
        mc: [{ q: 'Why did armies start to use cameras in planes?', o: ['Observers could not study so much ground by eye', 'Cameras weighed far less than a trained observer did', 'Pilots would not carry observers with sketch books', 'Photographs could be taken safely on cloudy days'], a: 0, why: 'Ives wrote that the eye could not take in all the ground from a fast plane, and that the observer also had to watch the sky.' }],
        wq: [{ q: 'An observer in a fast plane makes a sketch. A camera in the same plane takes a photograph. Which would you trust more? Give one reason.', s: ['I would trust the ... more because ...'] }]
      },
      { id: 'camera', nav: 'The camera', h: 'The camera and the glass plates', dq: 'What did it take to get one sharp picture?',
        blocks: [
          { h: 'Glass, not film', t: 'Most air cameras in the war took each picture on a plate of glass. By the end of the war the French, British and American air services had agreed on one plate size: 18 by 24 centimeters. That is about 7 by 9½ inches.' },
          { h: 'Heavy', t: 'Ives wrote that each plate of that size weighed at least three quarters of a pound. One camera he describes, the deRam, carried fifty plates and weighed about 100 pounds. More weight meant less fuel and a lower top height for the plane.' },
          { h: 'High and hazy', t: 'Near the end of the war, photo planes usually flew at 5,000 to 7,000 meters. That is about 16,000 to 23,000 feet. They flew that high to be safe from anti-aircraft guns. From there, haze made the ground look flat and gray, so cameras needed special plates and colored filters.' },
          { h: 'A shaking plane', t: 'The engine shook the whole plane. Edward Steichen, an American officer you will meet at station 7, later remembered the problem of making “sharp, clear pictures from a vibrating, speeding airplane ten to twenty thousand feet in the air.”' },
          { h: 'Press the button', t: 'Many observers were not photographers. Ives wrote that their job was to “press the button” at the right time, while they also watched for enemy planes. So cameras were made as simple to work as possible. The picture shows an “L” type camera with its plate boxes open.' }
        ],
        fig: 'cam',
        r: ['IV', 'AW'],
        mc: [{ q: 'Why did photo planes fly so high late in the war?', o: ['To take in a much wider piece of ground', 'To save fuel on the long flight home', 'To be safe from guns on the ground', 'To keep the glass plates cold and dry'], a: 2, why: 'Ives wrote that war-time air photography had to be done from very great heights “for safety from anti-aircraft guns.”' }],
        wq: []
      },
      { id: 'fly', nav: 'Fly the line', h: 'Fly the line', dq: 'How do many small pictures become one map?',
        blocks: [
          { h: 'A strip of pictures', t: 'One picture shows only a small piece of ground. To make a map, the plane flew a straight line and took one picture after another. Ives wrote that the pilot had to keep the plane level and at one height the whole way.' },
          { h: 'Overlap', t: 'Each picture had to cover part of the picture before it. The shared part is called the overlap. Without overlap there are gaps, and the pictures cannot be matched to each other.' },
          { h: 'How much?', t: 'Ives gives two numbers. For a plain map, the usual overlap was 20 percent. Pictures to be viewed in 3D needed much more. He writes “at least 60 per cent” in one place and “50 to 75 per cent” in another.' },
          { h: 'Timing', t: 'The observer did not measure the overlap in the air. He timed it. From the plane’s height and its speed over the ground, he worked out how many seconds to wait between pictures.' },
          { h: 'The mosaic', t: 'On the ground, prints were laid over an outline map, moved until they matched, and pinned down. Then they were pasted together. The joined map is called a mosaic. Ives wrote that the edges were best torn, not cut, because a straight edge can look like a road that is not there.' }
        ],
        fig: 'mosaic',
        guess: 'What comes from the sources: the numbers. They are from a worked example in Ives’s book: height 2,000 meters, speed 200 kilometers an hour, an 18 by 24 centimeter plate and a 50-centimeter lens. With those numbers one picture covers about 960 by 720 meters of ground. What is our own choice: we turned the long side of the plate along the line, and we invented the landscape.',
        r: ['IV'],
        mc: [{ q: 'In Ives’s book, which pictures need the biggest overlap?', o: ['Pictures for a plain map', 'Pictures to be viewed in 3D', 'Pictures taken on hazy days', 'Pictures of roads and bridges'], a: 1, why: 'A plain map usually used 20 percent. A 3D pair needed 50 to 75 percent, because both pictures must show the same ground.' }],
        wq: [{ q: 'Fly the line at least twice with different timing. What happened to the strip when you waited too long between pictures? What did it cost to take pictures very often?', s: ['When I waited too long, ...', 'When I took pictures very often, ...'] }]
      },
      { id: 'stereo', nav: 'In 3D', h: 'Two pictures, one hill', dq: 'How can two flat pictures show height?',
        blocks: [
          { h: 'Two eyes', t: 'Your two eyes see the world from two places, a little apart. Your brain joins the two views. That is how you see depth.' },
          { h: 'Two pictures', t: 'A plane takes one picture, flies on, and takes another. The same hill is now in both pictures, seen from two places. Ives wrote that this is like looking with the eyes of a giant, set many meters apart.' },
          { h: 'The stereoscope', t: 'A stereoscope is a viewer with two lenses. Each eye looks at one picture. Hills and roofs stand up, and trenches sink in. The photograph shows a common kind.' },
          { h: 'Why it mattered', t: 'From straight above, a low hill and a flat field can look the same. Ives wrote that 3D air photographs had been called “the worst foe of camouflage.” His example is a bridge painted to look like the river. In a 3D pair it still stands above the water.' }
        ],
        fig: 'stereo',
        guess: 'You do not have a stereoscope here, so this model rocks between the two pictures. Things that stand up seem to lean one way and then the other. Low ground hardly moves. The model makes heights look bigger than they are, so that you can see them. Ives wrote that 3D pairs taken far apart also made heights look bigger, and that this was often no problem.',
        r: ['IV'],
        mc: [{ q: 'Where do the two pictures of a 3D pair come from?', o: ['Two cameras on the two wing tips', 'One camera with a mirror under it', 'Two planes flying side by side', 'One plane at two places'], a: 3, why: 'The plane takes one picture, flies on, and takes the next. The distance flown between them does the job of the space between two eyes.' }],
        wq: []
      },
      { id: 'read', nav: 'Read the ground', h: 'Reading the ground', dq: 'What did the people who read the photographs look for?',
        blocks: [
          { h: 'A new kind of job', t: 'Reading air photographs became a job of its own, taught in army schools. Ives wrote that it took “minute study and deduction worthy of a Sherlock Holmes.”' },
          { h: 'Trenches and wire', t: 'From above, a trench is a thin dark line with sharp corners. Edward Steichen wrote on one photograph that the white edge beside a trench is the earth that was dug out. Ives wrote that barbed wire shows as gray bands.' },
          { h: 'Tracks', t: 'People who walk the same way every day wear a path. Ives wrote that paths show as fine light lines, and that plants grow over them again when they are no longer used. So a fresh light line is worth a second look.' },
          { h: 'Shadows', t: 'A shadow shows that something stands up. A longer shadow means a taller thing. Ives gives one rule first: hold the photograph so that the shadows fall toward you. Held the other way, hills can look like holes.' },
          { h: 'Then and now', t: 'A U.S. Army history says the officer who read the photographs compared new ones with older ones of the same ground. He looked for gun positions that had moved, traffic on roads and railways, new digging, and soldiers gathering.' },
          { h: 'Hiding from the camera', t: 'Both sides tried to fool the camera with paint, cut branches and dummies, such as canvas airplanes on an empty field. Ives lists ways to catch this. Cut branches dry out and turn lighter than living trees. A dummy has no fresh paths or ruts around it. And a 3D pair shows what really stands up.' }
        ],
        fig: 'trench', figNote: 'A real air photograph from Ives’s book. He says it shows two lines of trenches, the zigzag trenches that join them, small posts, and barbed wire.',
        taskH: 'Your turn: read today’s photograph',
        taskD: 'This model photograph shows ground behind the trench lines. Three things in it are new since last week. Find each one and choose its square. Tap a square to look closer. You get one try.',
        marks: [
          { k: 'track', label: 'A new track', ok: 'Yes. This thin light line is in today’s photograph and not in last week’s. It leaves the road and ends at the wood.', no: 'Not this square. The new track is the thin light line that leaves the road and ends at the wood. It is not in last week’s photograph.' },
          { k: 'cover', label: 'A covered position', ok: 'Yes. The new track ends here, at a patch a little lighter than the trees around it. Cut branches dry and turn lighter. In the 3D view the patch sits lower than the treetops.', no: 'Not this square. The covered position is where the new track ends: a patch a little lighter than the trees around it.' },
          { k: 'dummy', label: 'A dummy made to fool the camera', ok: 'Yes. These three shapes are new, but no track leads to them, and they stay flat in the 3D view. In this model they are painted canvas pegged to the ground.', no: 'Not this square. The dummy is the row of three neat shapes in the open field. No track leads to it, and it stays flat in the 3D view.' }
        ],
        marksWhy: 'Not everything new matters. The pale field in D3 is new too: it has been ploughed. The haystacks and the farm were there last week.',
        guess: 'This photograph is invented. The clues are the ones Ives describes: fresh paths, lighter cut branches, and what stands up in 3D. Making the dummy flat painted canvas is our own choice.',
        r: ['IV', 'AA', 'AR'],
        mc: [{ q: 'A light spot shows inside a dark wood. Why might a reader look twice?', o: ['A light spot means the plate was scratched', 'Cut branches dry and turn lighter', 'A wood is always one even shade of gray', 'Tall trees throw very short shadows at noon'], a: 1, why: 'Ives wrote that cut branches used to hide things change color as their leaves dry, so a lighter spot in a wood was a reason for suspicion.' }],
        wq: [{ q: 'Which of your three marks were you most sure about? What did you see that made you sure?', s: ['I was most sure about ... because I saw ...'] }]
      },
      { id: 'source', nav: 'A real one', h: 'Read a real photograph', dq: 'What can you tell from this picture, and what can you not tell?',
        aLabel: 'The photograph',
        bLabel: 'The reader’s drawing',
        blocks: [
          { h: '', t: 'This photograph and the drawing are printed together in Ives’s book. He calls the pair “a fully interpreted aerial photograph.” A reader studied the photograph, drew its main lines in ink, and wrote in what each one was.' },
          { h: '', t: 'The note in the corner of the drawing reads “Vicinity of St. Quentin 21-8-17.” Vicinity means the area around a place. St. Quentin is a town in northern France. Written with the day first, 21-8-17 is August 21, 1917. The book does not say who took the photograph.' }
        ],
        stepsH: 'How to read it',
        steps: ['Find the road in the photograph. Then find the line marked ROAD in the drawing.', 'Find the two lines marked TRENCH. What do they look like in the photograph?', 'Find a label that names something you cannot see in the photograph itself.'],
        wordsH: 'Words on the drawing',
        words: [['Barbed wire', 'wire with sharp points, put up to slow soldiers down'], ['Aerial telephone line', 'a telephone wire on poles'], ['Telephone ditch', 'a ditch for a telephone wire under the ground'], ['Boyau', 'a French word; here it labels a narrow trench'], ['Dir. of light', 'the direction the sunlight comes from'], ['4000 and F.50', 'the book does not explain these; they may be the height and the lens']],
        hist: 'Look at the label “Telephone central or commanding officer’s post.” The word “or” matters. The photograph shows paths and a telephone line meeting at one spot. It cannot show what was inside. So the reader wrote down two possibilities.',
        sortH: 'Sort it: what can this photograph show?',
        sortD: 'Put each item under the right heading. Then press Check.',
        sortCols: ['The photograph shows it', 'The photograph cannot show it'],
        sort: [
          { t: 'Where the road runs', c: 0 },
          { t: 'What the officers planned to do next', c: 1 },
          { t: 'Where a trench was dug', c: 0 },
          { t: 'Who was inside the post where the paths meet', c: 1 },
          { t: 'Which way the sunlight was coming from', c: 0 },
          { t: 'What this ground looked like a week earlier', c: 1 }
        ],
        sortWhy: 'A photograph shows what was on the ground at one moment: lines, shapes, light and shadow. It does not show plans, people under cover, or the past. For the past you need an older photograph.',
        r: ['IV'],
        mc: [{ q: 'Why did the reader write “or” in one label?', o: ['The reader ran out of room on the paper', 'The post was used for both jobs every day', 'The photo could not show what was inside', 'The army wanted to hide the true answer'], a: 2, why: 'Lines meeting at one spot showed that the place mattered. What was inside had to be worked out, and the reader was not sure.' }],
        wq: [{ q: 'Pick one label on the drawing. Is it something the reader could see in the photograph, or something the reader had to work out? Explain.', s: ['The label I picked is ...', 'I think the reader saw it / worked it out because ...'] }]
      },
      { id: 'people', nav: 'People and cost', h: 'The people and the cost', dq: 'Who did this work, and how far could the pictures be trusted?',
        blocks: [
          { h: 'Edward Steichen', t: 'Edward Steichen was a well-known American art photographer, born in Luxembourg. When the United States entered the war in 1917 he was 38. That was eight years over the Army Signal Corps age limit. The Army took him anyway. He went on active duty as a first lieutenant in July 1917.' },
          { h: 'His job', t: 'Steichen was sent to the new Photographic Section of the American air service in France. He ran training, darkrooms, supplies and the sending out of prints. He worked to make plates, cameras and print sizes the same across the Allied armies. He ended the war as a major. The Art Institute of Chicago says there is no evidence that he took the war photographs from the air himself.' },
          { h: 'How many photographs?', t: 'Our sources give no single total for the war. Ives wrote that near the end, the British alone made “scores of thousands” of negatives a month and sent out about a million prints a month. Wikipedia says Germany “reportedly” made 4,000 pictures a day in 1918. We did not find a checked total for the American section, so we do not give one.' },
          { h: 'Fast work in rough places', t: 'A U.S. Army history says a motorcycle rider carried the plates from the plane to the laboratory, where 30 men made the prints. Photographs reached the officer who read them within six hours. Ives wrote that photo sections set up in cellars, stables and huts made from packing cases. The picture shows a laboratory on wheels.' },
          { h: 'The cost', t: 'This flying was dangerous. A plane on a photo run had to hold a straight, level path. Planes flew higher and higher to keep away from the guns, and crews came to need oxygen and heated clothing. Other planes hunted them, so they needed fighter planes as guards. Our sources do not give a count of the crews who were lost.' },
          { h: 'Weather', t: 'The same Army history says that early on, weather and mechanical problems cancelled more flights than were flown.' }
        ],
        dis: 'Sources differ. One Art Institute of Chicago page calls Steichen “chief of the Photographic Section” from 1917 to 1919. Another says the section was led by Major James Barnes when Steichen joined it, and that the two men built it up together.',
        fig: 'lab',
        casesH: 'How far could a commander trust an air photograph? Read both views before you decide.',
        cases: [
          { h: 'The view that the camera gave hard facts', p: ['Steichen wrote in 1919 that the camera gave “neither opinions nor prejudice, but indisputable facts.”', 'One photograph showed every trench, road and track at once. No sketch made in a moving plane could do that.', 'Two photographs of the same ground, taken a few days apart, showed exactly what had changed there.', 'On one photograph Steichen noted that the soldiers on a road were counted exactly.', 'Ives wrote that by the end, almost no operation began without air photographs.'] },
          { h: 'The view that the camera could mislead', p: ['A photograph had to be read by a person. Ives called that work “deduction”: reasoning, not seeing.', 'Camouflage and dummies were built to fool the reader, and a machine gun was only “a mere pin point.”', 'The camera could not see through cloud. Armies moved at night or in bad weather to stay hidden.', 'Steichen’s own note says those soldiers were seen only because the day was dull and they missed the plane.', 'Wikipedia says trained readers were few, and some photographs sat in files unused.'] }
        ],
        r: ['AO', 'AW', 'AA', 'IV', 'AR', 'WP'],
        mc: [{ q: 'What was Edward Steichen’s main job in the war?', o: ['Flying photo planes over the front lines', 'Reading photographs for the generals', 'Painting dummies to fool the camera', 'Organizing American air photography'], a: 3, why: 'He ran training, darkrooms, supplies and prints. The Art Institute says there is no evidence he took the air photographs himself.' }],
        wq: [{ q: 'You are a commander in 1918. How far would you trust an air photograph? Use one reason from each view.', s: ['I would trust it ... because ...', 'But I would also remember that ...'] }]
      },
      { id: 'after', nav: 'After the war', h: 'After the war: maps from the air', dq: 'What did the same skill become in peacetime?',
        blocks: [
          { h: 'A peacetime tool', t: 'Ives’s book came out in 1920. He expected that mapping and other peacetime uses of air photography would soon matter more than its use in war.' },
          { h: 'Months of work in hours', t: 'He wrote that one photograph records every bend of a creek and a shoreline in an instant. A few hours of flying, he wrote, could gather what would take months to survey on the ground.' },
          { h: 'Honest limits', t: 'Ives was careful. In 1920, he wrote, air photographs alone could not yet make an exact map of unknown country. The lens, the shutter and the paper each bent the picture a little. Photographs worked best for adding detail to a map whose main points were already right.' },
          { h: 'An idea for later', t: 'He called one idea only a “theoretical possibility”: drawing the height lines of a map from 3D pairs of air photographs. Wikipedia’s article on photogrammetry says pairs of air photographs were later used to build 3D models of the ground.' },
          { h: 'Steichen afterward', t: 'The fighting stopped on November 11, 1918. Steichen stayed in France to direct photographs of the battle sites. In 1919 he put 83 air photographs in an album, now at the Art Institute of Chicago. From 1923 to 1937 he was the lead photographer for the Condé Nast magazines. In World War II he joined again and led a Navy photographic unit.' }
        ],
        links: [['../sound-rangers/index.html', 'Sound Rangers, 1918: finding guns by sound'], ['../convoy-1917/sea/index.html', 'Convoy 1917: At Sea'], ['../chapter5.html', 'Chapter 5: Make the World Safe for Democracy']],
        linksH: 'More technology from Chapter 5',
        r: ['IV', 'WG', 'AW', 'AA'],
        mc: [{ q: 'What did Ives say air photographs could NOT yet do in 1920?', o: ['Make an exact map of unknown land alone', 'Show every bend of a creek and a shoreline', 'Add new detail to a map already in use', 'Help a pilot find a good field to land in'], a: 0, why: 'He wrote that the small errors of lens, shutter and paper were too big for exact first maps of unknown country.' }],
        wq: [{ q: 'Answer the question of the day. What can a photograph from the air tell you, and what can it not tell you? Use one example from the model or from the real photograph.', s: ['A photograph from the air can show ...', 'It cannot show ...', 'My example is ...'] }]
      }
    ]
  },
  es: {
    title: 'La cámara en el cielo',
    deck: 'Francia, 1918. Una cámara en un avión, y las personas que leían sus imágenes.',
    opening: 'En la Primera Guerra Mundial, los ejércitos cavaron trincheras que se extendían por millas. Los soldados en tierra no podían ver lo que había detrás de las líneas del otro bando. Por eso los dos bandos enviaron aviones con cámaras. Un oficial estadounidense escribió que, al final de la guerra, casi ninguna operación comenzaba sin tener antes fotografías aéreas.',
    question: '¿Qué te puede decir una fotografía tomada desde el aire, y qué no te puede decir?',
    skill: 'Destreza: leer una fotografía como evidencia',
    skillNote: 'Vas a volar con una cámara sobre un paisaje de modelo, mirar dos imágenes en 3D y leer una fotografía aérea real de 1917. Cada vez, pregúntate: ¿qué veo, y qué estoy suponiendo?',
    start: 'Empieza en la estación 1',
    stations: [
      { id: 'eye', nav: 'Por qué', h: 'El ojo del ejército', dq: '¿Por qué querían los ejércitos imágenes tomadas desde el aire?',
        blocks: [
          { h: 'Antes de la cámara', t: 'Al principio de la guerra, el observador del avión usaba sus ojos. Dibujaba las trincheras. Contaba carretas y cañones. Calculaba cuántos soldados iban marchando.' },
          { h: 'Demasiado que ver', t: 'El avión iba rápido, y había demasiado terreno que estudiar. El observador también tenía que vigilar el cielo por si venían aviones enemigos. Herbert Ives, un oficial estadounidense que trabajó con cámaras aéreas, escribió que eso apartaba del suelo los ojos del observador una y otra vez.' },
          { h: 'La cámara toma su lugar', t: 'Por eso, «muy temprano en la guerra», escribió Ives, los ejércitos recurrieron a la fotografía. Una fotografía se podía estudiar de cerca sobre una mesa. Se podían enviar copias a muchos oficiales. Una fotografía nueva se podía comparar con una más vieja del mismo terreno.' },
          { h: '«El ojo del ejército»', t: 'Ives escribió que la gente oía más sobre los combates entre aviones que sobre el trabajo diario de reunir información. Aun así, escribió, el uso principal del avión en la guerra era mirar. Sus palabras: el avión es «el ojo del ejército».' },
          { h: 'No era la única forma de mirar', t: 'Los ejércitos tenían otras formas de averiguar cosas. En otra exploración de esta unidad, los soldados encuentran cañones escondidos solo por el sonido.' }
        ],
        links: [['../sound-rangers/index.html', 'Abrir Rastreadores de sonido, 1918']],
        mc: [{ q: '¿Por qué empezaron los ejércitos a usar cámaras en los aviones?', o: ['El ojo no alcanzaba a estudiar tanto terreno a la vez', 'Las cámaras pesaban mucho menos que un observador', 'Los pilotos no querían llevar observadores con cuadernos', 'Se podían tomar fotografías sin peligro en días nublados'], why: 'Ives escribió que el ojo no podía abarcar todo el terreno desde un avión rápido, y que el observador además tenía que vigilar el cielo.' }],
        wq: [{ q: 'Un observador en un avión rápido hace un dibujo. Una cámara en el mismo avión toma una fotografía. ¿En cuál confiarías más? Da una razón.', s: ['Confiaría más en ... porque ...'] }]
      },
      { id: 'camera', nav: 'La cámara', h: 'La cámara y las placas de vidrio', dq: '¿Qué hacía falta para lograr una sola imagen nítida?',
        blocks: [
          { h: 'Vidrio, no película', t: 'La mayoría de las cámaras aéreas de la guerra tomaba cada imagen en una placa de vidrio. Al final de la guerra, los servicios aéreos de Francia, Gran Bretaña y Estados Unidos habían acordado un solo tamaño de placa: 18 por 24 centímetros. Eso es más o menos 7 por 9½ pulgadas.' },
          { h: 'Pesadas', t: 'Ives escribió que cada placa de ese tamaño pesaba por lo menos tres cuartos de libra. Una cámara que él describe, la deRam, llevaba cincuenta placas y pesaba unas 100 libras. Más peso quería decir menos combustible y menos altura máxima para el avión.' },
          { h: 'Alto y con bruma', t: 'Cerca del final de la guerra, los aviones de fotografía volaban por lo general a entre 5,000 y 7,000 metros. Eso es más o menos de 16,000 a 23,000 pies. Volaban así de alto para estar a salvo de los cañones antiaéreos. Desde allí, la bruma hacía que el suelo se viera plano y gris, así que las cámaras necesitaban placas especiales y filtros de color.' },
          { h: 'Un avión que tiembla', t: 'El motor sacudía todo el avión. Edward Steichen, un oficial estadounidense que conocerás en la estación 7, recordó después el problema de lograr «imágenes nítidas y claras desde un avión que vibraba y volaba a gran velocidad, a diez o veinte mil pies de altura».' },
          { h: 'Apretar el botón', t: 'Muchos observadores no eran fotógrafos. Ives escribió que su trabajo era «apretar el botón» en el momento justo, mientras también vigilaban por si venían aviones enemigos. Por eso las cámaras se hicieron lo más sencillas de manejar que se pudo. La imagen muestra una cámara tipo «L» con las cajas de placas abiertas.' }
        ],
        mc: [{ q: '¿Por qué volaban tan alto los aviones de fotografía al final de la guerra?', o: ['Para abarcar un pedazo de terreno mucho más ancho', 'Para ahorrar combustible en el largo vuelo de regreso', 'Para estar a salvo de los cañones en tierra', 'Para mantener frías y secas las placas de vidrio'], why: 'Ives escribió que la fotografía aérea de guerra tenía que hacerse desde alturas muy grandes «para estar a salvo de los cañones antiaéreos».' }],
        wq: []
      },
      { id: 'fly', nav: 'Vuela la línea', h: 'Vuela la línea', dq: '¿Cómo se convierten muchas imágenes pequeñas en un solo mapa?',
        blocks: [
          { h: 'Una tira de imágenes', t: 'Una imagen muestra solo un pedazo pequeño de terreno. Para hacer un mapa, el avión volaba en línea recta y tomaba una imagen tras otra. Ives escribió que el piloto tenía que mantener el avión nivelado y a la misma altura todo el camino.' },
          { h: 'El traslape', t: 'Cada imagen tenía que cubrir una parte de la imagen anterior. La parte que comparten se llama traslape. Sin traslape quedan huecos, y las imágenes no se pueden unir una con otra.' },
          { h: '¿Cuánto?', t: 'Ives da dos números. Para un mapa sencillo, el traslape usual era de 20 por ciento. Las imágenes que se iban a ver en 3D necesitaban mucho más. En un lugar escribe «por lo menos 60 por ciento» y en otro «de 50 a 75 por ciento».' },
          { h: 'Medir el tiempo', t: 'El observador no medía el traslape en el aire. Medía el tiempo. Con la altura del avión y su velocidad sobre el terreno, calculaba cuántos segundos esperar entre una imagen y la siguiente.' },
          { h: 'El mosaico', t: 'En tierra, las copias se ponían sobre un mapa de contornos, se movían hasta que coincidían y se sujetaban con alfileres. Luego se pegaban. El mapa unido se llama mosaico. Ives escribió que era mejor rasgar los bordes que cortarlos, porque un borde recto puede parecer un camino que no existe.' }
        ],
        guess: 'Lo que viene de las fuentes: los números. Son de un ejemplo resuelto en el libro de Ives: altura de 2,000 metros, velocidad de 200 kilómetros por hora, una placa de 18 por 24 centímetros y un lente de 50 centímetros. Con esos números, una imagen cubre unos 960 por 720 metros de terreno. Lo que es decisión nuestra: pusimos el lado largo de la placa a lo largo de la línea, e inventamos el paisaje.',
        mc: [{ q: 'En el libro de Ives, ¿qué imágenes necesitan el traslape más grande?', o: ['Imágenes para un mapa sencillo', 'Imágenes para ver en 3D', 'Imágenes tomadas en días con bruma', 'Imágenes de caminos y de puentes'], why: 'Un mapa sencillo usaba por lo general 20 por ciento. Un par en 3D necesitaba de 50 a 75 por ciento, porque las dos imágenes deben mostrar el mismo terreno.' }],
        wq: [{ q: 'Vuela la línea por lo menos dos veces con tiempos distintos. ¿Qué le pasó a la tira cuando esperaste demasiado entre imágenes? ¿Qué costó tomar imágenes muy seguido?', s: ['Cuando esperé demasiado, ...', 'Cuando tomé imágenes muy seguido, ...'] }]
      },
      { id: 'stereo', nav: 'En 3D', h: 'Dos imágenes, una colina', dq: '¿Cómo pueden dos imágenes planas mostrar la altura?',
        blocks: [
          { h: 'Dos ojos', t: 'Tus dos ojos ven el mundo desde dos lugares, un poco separados. Tu cerebro une las dos vistas. Así es como ves la profundidad.' },
          { h: 'Dos imágenes', t: 'Un avión toma una imagen, sigue volando y toma otra. La misma colina está ahora en las dos imágenes, vista desde dos lugares. Ives escribió que es como mirar con los ojos de un gigante, separados por muchos metros.' },
          { h: 'El estereoscopio', t: 'Un estereoscopio es un visor con dos lentes. Cada ojo mira una imagen. Las colinas y los techos se levantan, y las trincheras se hunden. La fotografía muestra uno de un tipo común.' },
          { h: 'Por qué importaba', t: 'Desde arriba, una colina baja y un campo plano pueden verse iguales. Ives escribió que a las fotografías aéreas en 3D las habían llamado «el peor enemigo del camuflaje». Su ejemplo es un puente pintado para parecerse al río. En un par en 3D, el puente sigue viéndose por encima del agua.' }
        ],
        guess: 'Aquí no tienes un estereoscopio, así que este modelo se mece entre las dos imágenes. Las cosas que se levantan parecen inclinarse a un lado y luego al otro. El terreno bajo casi no se mueve. El modelo hace que las alturas se vean más grandes de lo que son, para que puedas verlas. Ives escribió que los pares en 3D tomados desde puntos muy separados también hacían que las alturas se vieran más grandes, y que muchas veces eso no era un problema.',
        mc: [{ q: '¿De dónde salen las dos imágenes de un par en 3D?', o: ['De dos cámaras en las puntas de las alas', 'De una cámara con un espejo debajo', 'De dos aviones que vuelan lado a lado', 'De un avión en dos lugares'], why: 'El avión toma una imagen, sigue volando y toma la siguiente. La distancia que vuela entre las dos hace el trabajo del espacio entre dos ojos.' }],
        wq: []
      },
      { id: 'read', nav: 'Lee el terreno', h: 'Leer el terreno', dq: '¿Qué buscaban las personas que leían las fotografías?',
        blocks: [
          { h: 'Un trabajo nuevo', t: 'Leer fotografías aéreas se volvió un trabajo aparte, que se enseñaba en escuelas del ejército. Ives escribió que exigía «un estudio minucioso y una deducción dignos de un Sherlock Holmes».' },
          { h: 'Trincheras y alambre', t: 'Desde arriba, una trinchera es una línea oscura y delgada con esquinas marcadas. Edward Steichen escribió en una fotografía que el borde blanco junto a una trinchera es la tierra que se sacó al cavar. Ives escribió que el alambre de púas se ve como franjas grises.' },
          { h: 'Senderos', t: 'La gente que camina todos los días por el mismo lugar deja un sendero. Ives escribió que los senderos se ven como líneas claras y finas, y que las plantas los vuelven a cubrir cuando ya no se usan. Por eso una línea clara y nueva merece una segunda mirada.' },
          { h: 'Sombras', t: 'Una sombra muestra que algo se levanta del suelo. Una sombra más larga quiere decir una cosa más alta. Ives da primero una regla: sostén la fotografía de modo que las sombras caigan hacia ti. Si la sostienes al revés, las colinas pueden parecer hoyos.' },
          { h: 'Antes y ahora', t: 'Una historia del Ejército de EE. UU. dice que el oficial que leía las fotografías comparaba las nuevas con otras más viejas del mismo terreno. Buscaba posiciones de cañones que se habían movido, tráfico en caminos y ferrocarriles, excavaciones nuevas y soldados que se reunían.' },
          { h: 'Esconderse de la cámara', t: 'Los dos bandos trataban de engañar a la cámara con pintura, ramas cortadas y señuelos, como aviones de lona en un campo vacío. Ives enumera formas de descubrirlo. Las ramas cortadas se secan y se ponen más claras que los árboles vivos. Un señuelo no tiene senderos ni huellas frescas a su alrededor. Y un par en 3D muestra lo que de verdad se levanta.' }
        ],
        figNote: 'Una fotografía aérea real del libro de Ives. Él dice que muestra dos líneas de trincheras, las trincheras en zigzag que las unen, puestos pequeños y alambre de púas.',
        taskH: 'Tu turno: lee la fotografía de hoy',
        taskD: 'Esta fotografía de modelo muestra el terreno detrás de las líneas de trincheras. Tres cosas son nuevas desde la semana pasada. Encuentra cada una y elige su cuadro. Toca un cuadro para mirarlo de cerca. Tienes un intento.',
        marks: [
          { k: 'track', label: 'Un sendero nuevo', ok: 'Sí. Esta línea clara y delgada está en la fotografía de hoy y no en la de la semana pasada. Sale del camino y termina en el bosque.', no: 'Este cuadro no. El sendero nuevo es la línea clara y delgada que sale del camino y termina en el bosque. No está en la fotografía de la semana pasada.' },
          { k: 'cover', label: 'Una posición cubierta', ok: 'Sí. El sendero nuevo termina aquí, en una mancha un poco más clara que los árboles de alrededor. Las ramas cortadas se secan y se aclaran. En la vista 3D la mancha queda más baja que las copas de los árboles.', no: 'Este cuadro no. La posición cubierta está donde termina el sendero nuevo: una mancha un poco más clara que los árboles de alrededor.' },
          { k: 'dummy', label: 'Un señuelo hecho para engañar a la cámara', ok: 'Sí. Estas tres figuras son nuevas, pero ningún sendero llega hasta ellas, y se quedan planas en la vista 3D. En este modelo son lona pintada, sujeta al suelo con estacas.', no: 'Este cuadro no. El señuelo es la fila de tres figuras muy parejas en el campo abierto. Ningún sendero llega hasta él, y se queda plano en la vista 3D.' }
        ],
        marksWhy: 'No todo lo nuevo importa. El campo claro en D3 también es nuevo: lo han arado. Los montones de heno y la granja ya estaban la semana pasada.',
        guess: 'Esta fotografía es inventada. Las pistas son las que describe Ives: senderos frescos, ramas cortadas más claras y lo que se levanta en 3D. Hacer que el señuelo sea lona pintada y plana es decisión nuestra.',
        mc: [{ q: 'Se ve una mancha clara dentro de un bosque oscuro. ¿Por qué miraría dos veces un intérprete?', o: ['Una mancha clara quiere decir que la placa se rayó', 'Las ramas cortadas se secan y se aclaran', 'Un bosque siempre tiene un solo tono parejo de gris', 'Los árboles altos dan sombras muy cortas al mediodía'], why: 'Ives escribió que las ramas cortadas que se usan para esconder cosas cambian de color cuando se secan sus hojas, así que una mancha más clara en un bosque era motivo de sospecha.' }],
        wq: [{ q: '¿De cuál de tus tres marcas estabas más seguro o segura? ¿Qué viste que te dio esa seguridad?', s: ['Estaba más seguro o segura de ... porque vi ...'] }]
      },
      { id: 'source', nav: 'Una real', h: 'Lee una fotografía real', dq: '¿Qué puedes saber por esta imagen, y qué no puedes saber?',
        aLabel: 'La fotografía',
        bLabel: 'El dibujo del intérprete',
        blocks: [
          { h: '', t: 'Esta fotografía y el dibujo están impresos juntos en el libro de Ives. Él llama al par «una fotografía aérea completamente interpretada». Un intérprete estudió la fotografía, dibujó a tinta sus líneas principales y escribió qué era cada una.' },
          { h: '', t: 'La nota en la esquina del dibujo dice «Vicinity of St. Quentin 21-8-17». Vicinity quiere decir los alrededores de un lugar. St. Quentin es un pueblo del norte de Francia. Con el día escrito primero, 21-8-17 es el 21 de agosto de 1917. El libro no dice quién tomó la fotografía.' }
        ],
        stepsH: 'Cómo leerla',
        steps: ['Encuentra el camino en la fotografía. Luego encuentra la línea marcada ROAD en el dibujo.', 'Encuentra las dos líneas marcadas TRENCH (trinchera). ¿Cómo se ven en la fotografía?', 'Encuentra un rótulo que nombre algo que no puedes ver en la fotografía misma.'],
        wordsH: 'Palabras del dibujo',
        words: [['Road, Railway, Station, Path', 'camino, ferrocarril, estación, sendero'], ['Trench', 'trinchera'], ['Barbed wire', 'alambre de púas: alambre con puntas, puesto para frenar a los soldados'], ['Aerial telephone line', 'un cable de teléfono sobre postes'], ['Telephone ditch', 'una zanja para un cable de teléfono bajo tierra'], ['Boyau', 'una palabra francesa; aquí nombra una trinchera angosta'], ['Dir. of light', 'la dirección de donde viene la luz del sol'], ['Light signal station', 'puesto de señales de luz'], ['4000 y F.50', 'el libro no los explica; pueden ser la altura y el lente']],
        hist: 'Mira el rótulo «Telephone central or commanding officer’s post» (central telefónica o puesto del oficial al mando). La palabra «or» (o) importa. La fotografía muestra senderos y una línea de teléfono que se juntan en un punto. No puede mostrar lo que había adentro. Por eso el intérprete anotó dos posibilidades.',
        sortH: 'Clasifica: ¿qué puede mostrar esta fotografía?',
        sortD: 'Pon cada cosa bajo el título correcto. Luego presiona Revisar.',
        sortCols: ['La fotografía lo muestra', 'La fotografía no puede mostrarlo'],
        sort: [
          { t: 'Por dónde va el camino' },
          { t: 'Lo que los oficiales pensaban hacer después' },
          { t: 'Dónde se cavó una trinchera' },
          { t: 'Quién estaba dentro del puesto donde se juntan los senderos' },
          { t: 'De qué lado venía la luz del sol' },
          { t: 'Cómo se veía este terreno una semana antes' }
        ],
        sortWhy: 'Una fotografía muestra lo que había en el suelo en un momento: líneas, formas, luz y sombra. No muestra planes, ni personas bajo techo, ni el pasado. Para el pasado hace falta una fotografía más vieja.',
        mc: [{ q: '¿Por qué escribió «or» (o) el intérprete en un rótulo?', o: ['Al intérprete se le acabó el espacio en el papel', 'El puesto se usaba para los dos trabajos cada día', 'La foto no podía mostrar lo que había adentro', 'El ejército quería esconder la respuesta verdadera'], why: 'Las líneas que se juntaban en un punto mostraban que el lugar importaba. Lo que había adentro había que deducirlo, y el intérprete no estaba seguro.' }],
        wq: [{ q: 'Escoge un rótulo del dibujo. ¿Es algo que el intérprete podía ver en la fotografía, o algo que tuvo que deducir? Explica.', s: ['El rótulo que escogí es ...', 'Creo que el intérprete lo vio / lo dedujo porque ...'] }]
      },
      { id: 'people', nav: 'Personas y costo', h: 'Las personas y el costo', dq: '¿Quién hacía este trabajo, y hasta dónde se podía confiar en las imágenes?',
        blocks: [
          { h: 'Edward Steichen', t: 'Edward Steichen era un conocido fotógrafo de arte estadounidense, nacido en Luxemburgo. Cuando Estados Unidos entró en la guerra en 1917, tenía 38 años. Eso era ocho años más que el límite de edad del Cuerpo de Señales del Ejército. El Ejército lo aceptó de todos modos. Entró en servicio activo como teniente primero en julio de 1917.' },
          { h: 'Su trabajo', t: 'A Steichen lo enviaron a la nueva Sección Fotográfica del servicio aéreo estadounidense en Francia. Dirigió el entrenamiento, los cuartos oscuros, los suministros y el envío de copias. Trabajó para que las placas, las cámaras y los tamaños de las copias fueran iguales en los ejércitos aliados. Terminó la guerra como mayor. El Instituto de Arte de Chicago dice que no hay evidencia de que él mismo tomara las fotografías de guerra desde el aire.' },
          { h: '¿Cuántas fotografías?', t: 'Nuestras fuentes no dan un solo total para la guerra. Ives escribió que, cerca del final, solo los británicos hacían «decenas de miles» de negativos al mes y enviaban cerca de un millón de copias al mes. Wikipedia dice que Alemania, «según se informa», hacía 4,000 imágenes al día en 1918. No encontramos un total comprobado para la sección estadounidense, así que no damos ninguno.' },
          { h: 'Trabajo rápido en lugares difíciles', t: 'Una historia del Ejército de EE. UU. dice que un motociclista llevaba las placas del avión al laboratorio, donde 30 hombres hacían las copias. Las fotografías llegaban en menos de seis horas al oficial que las leía. Ives escribió que las secciones de fotografía se instalaban en sótanos, establos y casetas hechas con cajas de embalaje. La imagen muestra un laboratorio sobre ruedas.' },
          { h: 'El costo', t: 'Estos vuelos eran peligrosos. Un avión que tomaba fotografías tenía que mantener un rumbo recto y nivelado. Los aviones volaban cada vez más alto para alejarse de los cañones, y las tripulaciones llegaron a necesitar oxígeno y ropa con calefacción. Otros aviones los perseguían, así que necesitaban aviones de caza que los cuidaran. Nuestras fuentes no dan una cuenta de las tripulaciones que se perdieron.' },
          { h: 'El clima', t: 'La misma historia del Ejército dice que, al principio, el clima y las fallas mecánicas cancelaron más vuelos de los que se hicieron.' }
        ],
        dis: 'Las fuentes no coinciden. Una página del Instituto de Arte de Chicago llama a Steichen «jefe de la Sección Fotográfica» de 1917 a 1919. Otra dice que la sección la dirigía el mayor James Barnes cuando Steichen llegó, y que los dos hombres la organizaron juntos.',
        casesH: '¿Hasta dónde podía confiar un comandante en una fotografía aérea? Lee las dos posturas antes de decidir.',
        cases: [
          { h: 'La postura de que la cámara daba hechos firmes', p: ['Steichen escribió en 1919 que la cámara no daba «ni opiniones ni prejuicios, sino hechos indiscutibles».', 'Una fotografía mostraba todas las trincheras, caminos y senderos a la vez. Ningún dibujo hecho en un avión en movimiento podía hacer eso.', 'Dos fotografías del mismo terreno, tomadas con días de diferencia, mostraban exactamente qué había cambiado.', 'En una de las fotografías, Steichen anotó que se contó exactamente a los soldados que iban marchando por un camino.', 'Ives escribió que, al final, casi ninguna operación comenzaba sin fotografías aéreas.'] },
          { h: 'La postura de que la cámara podía engañar', p: ['Una fotografía tenía que leerla una persona. Ives llamó a ese trabajo «deducción»: razonar, no ver.', 'El camuflaje y los señuelos se hacían para engañar al intérprete, y una ametralladora era apenas «un simple punto de alfiler».', 'La cámara no podía ver a través de las nubes. Los ejércitos se movían de noche o con mal clima para no ser vistos.', 'La nota de Steichen dice que a esos soldados se les vio solo porque el día estaba gris y no vieron el avión.', 'Wikipedia dice que había pocos intérpretes entrenados, y que algunas fotografías se quedaron archivadas sin usarse.'] }
        ],
        mc: [{ q: '¿Cuál fue el trabajo principal de Edward Steichen en la guerra?', o: ['Volar aviones de fotografía sobre el frente', 'Leer fotografías para los generales', 'Pintar señuelos para engañar a la cámara', 'Organizar la fotografía aérea de EE. UU.'], why: 'Dirigió el entrenamiento, los cuartos oscuros, los suministros y las copias. El Instituto de Arte dice que no hay evidencia de que él mismo tomara las fotografías aéreas.' }],
        wq: [{ q: 'Eres un comandante en 1918. ¿Hasta dónde confiarías en una fotografía aérea? Usa una razón de cada postura.', s: ['Confiaría en ella ... porque ...', 'Pero también recordaría que ...'] }]
      },
      { id: 'after', nav: 'Después', h: 'Después de la guerra: mapas desde el aire', dq: '¿En qué se convirtió la misma destreza en tiempos de paz?',
        blocks: [
          { h: 'Una herramienta para la paz', t: 'El libro de Ives salió en 1920. Él esperaba que los mapas y otros usos de la fotografía aérea en tiempos de paz pronto importaran más que su uso en la guerra.' },
          { h: 'Meses de trabajo en horas', t: 'Escribió que una sola fotografía registra en un instante cada curva de un arroyo y de una costa. Unas pocas horas de vuelo, escribió, podían reunir lo que tomaría meses medir en tierra.' },
          { h: 'Límites, dichos con honestidad', t: 'Ives fue cuidadoso. En 1920, escribió, las fotografías aéreas por sí solas todavía no podían hacer un mapa exacto de una tierra desconocida. El lente, el obturador y el papel deformaban cada uno un poco la imagen. Las fotografías servían mejor para añadir detalles a un mapa cuyos puntos principales ya estaban bien.' },
          { h: 'Una idea para después', t: 'A una idea la llamó solo una «posibilidad teórica»: dibujar las líneas de altura de un mapa a partir de pares de fotografías aéreas en 3D. El artículo de Wikipedia sobre fotogrametría dice que después se usaron pares de fotografías aéreas para construir modelos 3D del terreno.' },
          { h: 'Steichen, después', t: 'Los combates terminaron el 11 de noviembre de 1918. Steichen se quedó en Francia para dirigir las fotografías de los lugares de las batallas. En 1919 puso 83 fotografías aéreas en un álbum, que hoy está en el Instituto de Arte de Chicago. De 1923 a 1937 fue el fotógrafo principal de las revistas de Condé Nast. En la Segunda Guerra Mundial volvió a alistarse y dirigió una unidad fotográfica de la Marina.' }
        ],
        links: [['../sound-rangers/index.html', 'Rastreadores de sonido, 1918: encontrar cañones por el sonido'], ['../convoy-1917/sea/index.html', 'Convoy 1917: En el mar'], ['../chapter5.html', 'Capítulo 5: Hacer el mundo seguro para la democracia']],
        linksH: 'Más tecnología del Capítulo 5',
        mc: [{ q: '¿Qué dijo Ives que las fotografías aéreas todavía NO podían hacer en 1920?', o: ['Hacer solas un mapa exacto de tierra desconocida', 'Mostrar cada curva de un arroyo y de toda una costa', 'Añadir detalles nuevos a un mapa que ya estaba en uso', 'Ayudar a un piloto a encontrar un buen campo para aterrizar'], why: 'Escribió que los pequeños errores del lente, el obturador y el papel eran demasiado grandes para hacer los primeros mapas exactos de una tierra desconocida.' }],
        wq: [{ q: 'Contesta la pregunta del día. ¿Qué te puede decir una fotografía tomada desde el aire, y qué no te puede decir? Usa un ejemplo del modelo o de la fotografía real.', s: ['Una fotografía tomada desde el aire puede mostrar ...', 'No puede mostrar ...', 'Mi ejemplo es ...'] }]
      }
    ]
  }
};
