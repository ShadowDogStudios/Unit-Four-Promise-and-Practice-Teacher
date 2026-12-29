/* The X-ray Car. Unit 4 deep dive data. (c) 2026 ShadowDog Digital Studios. All Rights Reserved.
   Every fact below is tied to a source key in "src". French captions are quoted exactly as printed in 1921. */
window.XRAY = {
  img: {
    cover: { f: 'img/car_crew.jpg', w: 1400, h: 1005,
      en: 'A radiological car and its crew, with the dynamo on the running board, from Marie Curie’s book La radiologie et la guerre, 1921, Plate IV — photograph, Public domain (Internet Archive)',
      es: 'Un auto radiológico y su equipo, con el dínamo en el estribo, del libro de Marie Curie La radiologie et la guerre, 1921, lámina IV — fotografía, Dominio público (Internet Archive)',
      alt: { en: 'An old car with a light box body and a canvas roof stands on grass. One man sits at the wheel and two men in army caps stand beside it.', es: 'Un auto antiguo con una caja clara y techo de lona está sobre la hierba. Un hombre va al volante y dos hombres con gorra militar están de pie al lado.' } },
    purse: { f: 'img/purse_plate.jpg', w: 1500, h: 847,
      en: 'X-ray picture of a leather purse holding coins and keys: the plate (left) and a print made from it (right), from Marie Curie’s book La radiologie et la guerre, 1921, Plate I — photograph, Public domain (Internet Archive)',
      es: 'Imagen de rayos X de un monedero de cuero con monedas y llaves: la placa (izquierda) y una copia hecha con ella (derecha), del libro de Marie Curie La radiologie et la guerre, 1921, lámina I — fotografía, Dominio público (Internet Archive)',
      alt: { en: 'Two X-ray pictures of the same purse. On the left the coins, keys and metal frame are white on black. On the right they are black on white.', es: 'Dos imágenes de rayos X del mismo monedero. A la izquierda las monedas, las llaves y el marco de metal se ven blancos sobre negro. A la derecha se ven negros sobre blanco.' } },
    set: { f: 'img/apparatus.jpg', w: 1400, h: 792,
      en: 'The X-ray set carried by a radiological car, unpacked and ready to use, from Marie Curie’s book La radiologie et la guerre, 1921, Plate IV — photograph, Public domain (Internet Archive)',
      es: 'El equipo de rayos X que llevaba un auto radiológico, desempacado y listo para usar, del libro de Marie Curie La radiologie et la guerre, 1921, lámina IV — fotografía, Dominio público (Internet Archive)',
      alt: { en: 'A bare room with a light table, a stand holding a glass X-ray tube over it, two boxes of electrical equipment on a small table, and packing cases on the floor.', es: 'Un cuarto vacío con una mesa ligera, un soporte que sostiene un tubo de rayos X de vidrio sobre ella, dos cajas de aparatos eléctricos en una mesa pequeña y cajas de embalaje en el piso.' } },
    school: { f: 'img/school_room.jpg', w: 1200, h: 838,
      en: 'A workroom at the school for women X-ray operators, Radium Institute, Paris, from Marie Curie’s book La radiologie et la guerre, 1921, Plate XVI — photograph, Public domain (Internet Archive)',
      es: 'Una sala de trabajo de la escuela de operadoras de rayos X, Instituto del Radio, París, del libro de Marie Curie La radiologie et la guerre, 1921, lámina XVI — fotografía, Dominio público (Internet Archive)',
      alt: { en: 'A dark room with a control board on the wall, an X-ray tube on a tall stand, and a long table. No people are in the picture.', es: 'Un cuarto oscuro con un tablero de control en la pared, un tubo de rayos X en un soporte alto y una mesa larga. No hay personas en la imagen.' } },
    page: { f: 'img/plate4_page.jpg', w: 1000, h: 1703,
      en: 'Plate IV of Marie Curie’s book La radiologie et la guerre (Paris: Félix Alcan, 1921), facing page 36 — book page with two photographs, Public domain (Internet Archive)',
      es: 'Lámina IV del libro de Marie Curie La radiologie et la guerre (París: Félix Alcan, 1921), frente a la página 36 — página de libro con dos fotografías, Dominio público (Internet Archive)',
      alt: { en: 'A page from an old book with two photographs and French captions. The top one shows a car and three men. The bottom one shows X-ray equipment set up in a room.', es: 'Una página de un libro antiguo con dos fotografías y textos en francés. La de arriba muestra un auto y tres hombres. La de abajo muestra un equipo de rayos X instalado en un cuarto.' } }
  },
  src: {
    MC: 'Marie Curie, La radiologie et la guerre (Paris: Librairie Félix Alcan, 1921). Scan: archive.org/details/laradiologieetla00curi. Text: Project Gutenberg ebook 44098, archive.org/details/laradiologieetla44098gut',
    SM: 'Timothy J. Jorgensen, “How Marie Curie Brought X-Ray Machines to the Battlefield,” Smithsonian Magazine (first published by The Conversation), October 11, 2017. smithsonianmag.com/history/how-marie-curie-brought-x-ray-machines-to-battlefield-180965240/',
    AI: 'American Institute of Physics, “Marie Curie and the Science of Radioactivity: War Duty (1914–1919),” two pages. history.aip.org/exhibits/curie/war1.htm and history.aip.org/exhibits/curie/war2.htm',
    NB: 'The Nobel Prize, “Irène Joliot-Curie: Biographical” and “Marie Curie: Biographical.” nobelprize.org/prizes/chemistry/1935/joliot-curie/biographical/ and nobelprize.org/prizes/chemistry/1911/marie-curie/biographical/',
    XM: 'United States Army X-Ray Manual, authorized by the Surgeon General of the Army (New York: Paul B. Hoeber, 1918), pages 44, 150–153, 167–171 and 194–196. archive.org/details/unitedstatesarm00unit',
    H2: 'The Medical Department of the United States Army in the World War, volume II, Administration, American Expeditionary Forces (Washington: Government Printing Office, 1927), pages 366–367 and 639–640. U.S. National Library of Medicine, collections.nlm.nih.gov/catalog/nlm:nlmuid-14120390RX2-mvpart',
    H3: 'The Medical Department of the United States Army in the World War, volume III, Finance and Supply (Washington: Government Printing Office, 1928), pages 580–583. U.S. National Library of Medicine, collections.nlm.nih.gov/catalog/nlm:nlmuid-14120390RX3-mvpart'
  },
  en: {
    title: 'The X-ray Car',
    deck: 'France, 1914. A scientist helps put an X-ray machine into a car, and the car’s engine makes the power.',
    opening: 'In 1914 a surgeon near the front often had to guess where a piece of metal had stopped inside a wounded soldier. An X-ray picture could show it. But the X-ray machines were in city hospitals, far away. In Paris, the scientist Marie Curie helped put X-ray sets into cars that could drive to the hospitals near the fighting.',
    question: 'Was the X-ray car a clear gain, or a gain with a cost?',
    skill: 'Skill: weighing two views',
    skillNote: 'You will run the X-ray set, find hidden metal in a wooden block, read a real photograph printed in 1921, and weigh two views about X-rays near the front.',
    start: 'Start at station 1',
    rec: 'Reconstruction. Not a photograph.',
    stations: [
      { id: 'rays', nav: 'X-rays', h: 'X-rays in 1914', dq: 'What could an X-ray show, and why did hospitals near the front not have one?',
        blocks: [
          { h: 'A new kind of ray', t: 'X-rays were discovered in 1895 by Wilhelm Röntgen. People cannot see them or feel them. Marie Curie explained that they pass easily through light materials, such as leather. Dense metal stops them.' },
          { h: 'The purse test', t: 'Curie showed the idea with a leather purse. Put the purse between an X-ray tube and a photographic plate. The rays go through the leather. The coins and keys inside stop them. On the plate, the metal shows as clear shapes. Her own picture of the purse is on this page.' },
          { h: 'Two ways to look', t: 'There were two ways to use the rays. A screen covered with a special chemical glows green where the rays hit it, so a doctor can look right away in a dark room. A photographic plate keeps the picture, but someone has to develop it in a darkroom first.' },
          { h: 'Why a surgeon wanted one', t: 'Curie wrote that early in the war a wounded man was never examined with X-rays in the first days. A surgeon could see where a piece of metal went in. He could not see where it stopped. She described pieces that were found far from the place they entered.' },
          { h: 'Why the front had none', t: 'When the war began, X-ray machines were found only in city hospitals. An X-ray set needs electric current. Many war hospitals were set up in schools and other borrowed buildings with no electric power. Curie wrote that the first plan was to run the hospitals near the front without X-rays at all.' }
        ],
        fig: 'purse', figNote: 'Metal stops the rays. Leather does not.',
        r: ['MC', 'SM'],
        mc: [
          { q: 'On an X-ray plate of a closed purse, what shows up most clearly?', o: ['The color of the leather outside', 'Metal things inside the purse', 'The sound the machine is making', 'The heat of the lamp in the room'], a: 1, why: 'The rays pass through the leather. The coins and keys stop them, so the metal shows as clear shapes.' },
          { q: 'Why did many hospitals near the front have no X-ray machine in 1914?', o: ['The buildings had no electric power', 'Doctors had not yet heard of X-rays', 'X-ray machines were against army rules', 'Glass plates could not be made in France'], a: 0, why: 'An X-ray set needs electric current. Many war hospitals were in schools and other buildings that had none.' }
        ],
        wq: [{ q: 'Why would a surgeon want an X-ray picture before an operation?', s: ['A surgeon would want a picture first because ...'] }]
      },
      { id: 'car', nav: 'The car', h: 'The car', dq: 'How do you fit an X-ray room into one car?',
        blocks: [
          { h: 'A whole set in one car', t: 'Curie called it a radiological car. It carried a complete X-ray set: the boxes that make high voltage, two or three X-ray tubes, a light table, a stand to hold the tube, plates, a screen and black curtains. She put the weight of a full set at about 250 kilograms. That is about 550 pounds.' },
          { h: 'Power from the engine', t: 'The hard part was electricity. One answer was a separate engine with its own generator, but that weighed 100 kilograms or more. Curie described a lighter way. The car’s own engine turned a dynamo, a machine that makes electric current. The dynamo sat at the front of the car or on the running board. It weighed about half as much, cost less, and was easier to find in 1914.' },
          { h: 'From the car to the room', t: 'The car stayed outside. The crew carried the cases into a room in the hospital. The driver ran a long cable from the dynamo to the machines. Curie wrote that 25 metres, about 82 feet, was usually enough. Black curtains made the room dark. If nothing went wrong, the set was ready in half an hour.' },
          { h: 'The crew', t: 'A crew was three people: a doctor, an operator who ran the machines, and a driver. Curie wrote that in a good crew each person did more than their own job. On a good road the car could travel at 50 kilometres an hour. That is about 31 miles an hour.' },
          { h: 'A darkroom on wheels', t: 'When a car body was built for this job, it was shaped like a large delivery van. With the door shut it was completely dark inside. Plates could be developed there when no other dark room was ready.' },
          { h: 'What it cost to run', t: 'Curie also listed the weak points. The engine had to keep running the whole time the X-ray set was working. That used a lot of gasoline. The engine had to work on the road and again while the car stood still.' }
        ],
        fig: 'set', figNote: 'The real set, unpacked in a room. Compare it with the model.',
        guess: 'From the sources: the dynamo on the running board, the box body with a canvas cover, the packing cases, the long cable, the table, the tube stand, the tube and the boxes of electrical equipment. Our guesses: every color and size, the exact shape of each part, and where each thing sits.',
        r: ['MC'],
        mc: [{ q: 'In this kind of car, what made the electricity for the X-ray tube?', o: ['A row of batteries under the seats', 'A wire to the nearest city power line', 'A hand crank turned by the doctor', 'The car’s engine turning a dynamo'], a: 3, why: 'The engine turned a dynamo on the running board. A long cable carried the current to the X-ray set.' }],
        wq: []
      },
      { id: 'run', nav: 'Run it', h: 'Run the X-ray set', dq: 'What has to happen, in order, before a plate can be made?',
        blocks: [
          { h: 'From gasoline to a picture', t: 'Curie described the moment a set was ready: a sign to the driver, the dynamo starts, and a test current goes to the tube. Follow the same chain. The engine turns the dynamo. The dynamo makes low-voltage current. Boxes in the room change it to high voltage, about 50,000 volts. The high voltage makes the tube give off X-rays.' },
          { h: 'Your test object', t: 'There is no patient in this model. The test object is a closed wooden block with a metal ring hidden inside. Curie used a leather purse in the same way.' }
        ],
        steps: [
          { b: 'Start the engine', m: 'The engine is running. Nothing else happens yet. The dynamo is not connected.' },
          { b: 'Connect the dynamo', m: 'The engine now turns the dynamo. Current flows down the cable to the boxes in the room.' },
          { b: 'Power the tube', m: 'The boxes raise the voltage. The tube is ready to give off X-rays.' },
          { b: 'Slide the plate under the block', m: 'The plate is in place, wrapped in black paper to keep the light out.' },
          { b: 'Make the exposure', m: 'The rays passed through the wood. The metal ring stopped them. Your plate is below.' }
        ],
        stepsH: 'Do the five steps in order',
        plateH: 'Your plate',
        plateD: 'The ring is light because the metal stopped the rays. The small dots are lead tacks on the edges of the block.',
        timeH: 'Time under the beam',
        timeT: 'A plate needs enough rays to make a clear picture. The U.S. Army’s X-ray manual of 1918 gave a rule. When the tube is moved farther from the plate, the time must go up much faster than the distance. Its example: if a plate needs 2 seconds at 15 inches, it needs 8 seconds at 30 inches. Twice the distance needs four times the time.',
        timeRule: 'Curie’s rule for the people in the room was plain: never give the rays one moment longer than is needed. This is history, not medical advice.',
        timeDist: 'Tube to plate:', timeSec: 'Time:', inches: 'inches', seconds: 'seconds',
        timeRes: ['Too pale. The plate did not get enough rays.', 'A clear plate. This is the right time for this distance.', 'Too dark. The plate got more rays than it needed.'],
        orderH: 'Put the chain in order',
        orderD: 'Put these five links in order, from first to last. Use the arrows. Then press Check.',
        order: ['Gasoline burns in the car’s engine.', 'The engine turns the dynamo.', 'Low-voltage current runs down the cable.', 'The boxes raise the voltage.', 'The tube gives off X-rays.'],
        orderStart: [3, 0, 4, 2, 1],
        orderWhy: 'The engine comes first and the tube comes last. Each link feeds the next one.',
        r: ['MC', 'XM'],
        mc: [{ q: 'In the manual’s example a plate needs 2 seconds at 15 inches. How long does it need at 30 inches?', o: ['2 seconds', '4 seconds', '8 seconds', '15 seconds'], a: 2, why: 'Twice the distance needs four times the time: 2 × 4 = 8 seconds.' }],
        wq: []
      },
      { id: 'find', nav: 'Find it', h: 'Find the metal', dq: 'How can two pictures tell you where something is hidden?',
        blocks: [
          { h: 'One picture is not enough', t: 'Curie compared an X-ray picture to a shadow on a wall. A shadow does not tell you how far the object is from the wall. The object could be anywhere along the line from the lamp to the shadow. To find it, she wrote, you need two pictures taken from two different directions.' },
          { h: 'Two lines that cross', t: 'Each picture gives you one line through the block. The object is where the two lines cross. Curie called this the method of axes. Operators also fixed small lead markers to the outside as landmarks, because lead shows on a plate.' },
          { h: 'Your job', t: 'There are three wooden blocks. Each one hides an everyday metal object. Take one picture from above and one from the side. Then say which square the object is under, and how deep it sits.' }
        ],
        blocksN: ['Practice block', 'Block 2', 'Block 3'],
        things: ['a nail', 'a key', 'a coin'],
        topB: 'X-ray from above', sideB: 'X-ray from the side',
        topL: 'From above', sideL: 'From the side',
        topHelp: 'This plate lay under the block. Read the column (A, B, C) and the row (1, 2, 3).',
        sideHelp: 'This plate stood beside the block. Read how deep: near the top, in the middle, or near the bottom.',
        none: 'No plate yet.',
        pickH: 'Where is it?', pickSq: 'Square, seen from above', pickDp: 'How deep',
        depths: ['Near the top', 'In the middle', 'Near the bottom'],
        front: 'front of the block', back: 'back',
        chk: 'Check my answer', again: 'Try again',
        need: 'Take both pictures, then choose a square and a depth.',
        prac1: 'From above, the nail is only a dot. It is under square B1. But how deep? This one picture cannot tell you. The nail could be anywhere on the line in the model.',
        prac2: 'From the side, you see the whole nail. It stands in the middle of the block, in row 1. Now you have two lines, and they cross at one place.',
        right: '✓ Right. The block opens in the model so you can see it.',
        wrong: '✗ Not quite. The answer is ',
        whys: ['The nail stands upright under square B1, in the middle of the block. From above you see only its head.', 'The key lies flat under square C3, near the top. From the side a flat key looks like a thin line.', 'The coin stands on its edge under square A2, near the bottom. From above a coin on its edge looks like a thin line.'],
        guess: 'In this model the plate under the block shows the view from above, and the plate beside the block shows the view from the side. The letters and numbers on the plates were added by us so you can read them. The lead tacks are our way to show the edges of the block.',
        r: ['MC'],
        mc: [],
        wq: [{ q: 'Why is one X-ray picture not enough to find a hidden object?', s: ['One picture is not enough because ...'] }]
      },
      { id: 'crew', nav: 'The crews', h: 'The people who ran them', dq: 'Who learned to do this work, and what did it cost them?',
        blocks: [
          { h: 'Marie Curie learns a new job', t: 'Curie had lectured about X-rays, but she had never worked with them. She taught herself the equipment and some anatomy. She learned to drive and to do simple car repairs. She was put in charge of the X-ray service of the French Red Cross.' },
          { h: 'Irène, age 17', t: 'Her daughter Irène was born in September 1897. She was 17 in the fall of 1914, when she went with her mother to hospitals near the front as her first assistant. After about a year of training, her mother judged that Irène could run an X-ray post on her own. After the war the French government gave Irène a military medal. In 1935 she shared a Nobel Prize in Chemistry.' },
          { h: 'A school for women', t: 'There were never enough trained operators. Curie offered to open a school at the Radium Institute in Paris to train women for the work. Each class had about 20 students. A course lasted six weeks to two months, all day long. The students learned about electricity, the machines, how to read plates, and some anatomy. Curie wrote that the school trained about 150 women by the end of the war. Some of them ran an X-ray service with no doctor present.' },
          { h: 'American students', t: 'In the spring of 1919 Curie also gave X-ray courses to American soldiers who were waiting in France for a ship home. Irène led their practical lessons.' },
          { h: 'The cost to the operators', t: 'X-rays can harm the body. Curie wrote that a strong dose causes skin injuries that act like burns. The person feels no pain as a warning, and the injury shows only later. She wrote that some of these injuries never healed, and that some people had died of them. Lead aprons, gloves and glasses existed. But Curie described what happened in practice: an operator bends over the glowing screen, loses track of time, takes off the stiff glove and works with a bare hand. She called this a serious threat to radiologists and surgeons during the war.' },
          { h: 'Marie Curie’s own health', t: 'One history says Marie and Irène were poorly shielded themselves. Marie Curie died in 1934 of aplastic anemia, a blood illness that high doses of radiation can cause. A Smithsonian article says she blamed her wartime X-ray work. The same article says we will probably never know.' }
        ],
        dis: 'Sources disagree. Curie’s book says the school trained women from 1917. The American Institute of Physics says she began training women by 1916. Both give about 150 women.',
        fig: 'school', figNote: 'Curie’s book shows the room, not the students.',
        r: ['MC', 'AI', 'NB', 'SM'],
        mc: [
          { q: 'About how many women did Curie’s school train as X-ray operators?', o: ['About 20', 'About 150', 'About 900', 'About 10,000'], a: 1, why: 'Curie wrote that the school trained about 150 women. Each class had about 20.' },
          { q: 'Why were X-rays a danger to operators who worked with them all day?', o: ['They gave no pain as a warning', 'The glass tubes often blew apart', 'The plates gave off a poison gas', 'The dark rooms had no air to breathe'], a: 0, why: 'Curie wrote that a person feels nothing while the rays do harm. The injury shows later.' }
        ],
        wq: [{ q: 'The army let Curie train women for a job that men had done. Why do you think it agreed?', s: ['I think the army agreed because ...'] }]
      },
      { id: 'us', nav: 'U.S. Army', h: 'The American side', dq: 'What did the U.S. Army bring to France in 1917 and 1918?',
        blocks: [
          { h: 'A set that makes its own power', t: 'The U.S. Army expected that many hospitals in France would have no electric current. So it ordered a portable X-ray outfit that made its own. A small gasoline engine was joined to a generator. The Army’s official history says the whole outfit weighed less than 1,000 pounds. A 50-foot cable ran from the engine to the box beside the X-ray table.' },
          { h: 'A Chicago link', t: 'The Army’s history names three companies whose engineers worked on it together: General Electric of Schenectady, New York; the Domestic Engineering Company of Dayton, Ohio; and the Victor X-ray Corporation of Chicago. The plans went to the Surgeon General on June 13, 1917. Dr. W. D. Coolidge of General Electric did much of the design.' },
          { h: 'X-rays at the bedside', t: 'A second American machine was the bedside unit, one small cabinet on wheels. It used so little current that it could be plugged into a light socket. It was used for men who could not be moved. It was also used in thousands of chest cases during the influenza epidemic of 1918.' },
          { h: 'What worked and what did not', t: 'The Army’s history says that in evacuation and mobile hospitals 90 to 95 percent of patients were X-rayed. In busy times crews worked in two shifts without stopping. The same history is plain about problems. The large American machines did not suit French electric current. Mobile hospitals were given a French-built X-ray truck with “a number of faults and disadvantages.” A better American truck reached France only near the end of the fighting.' },
          { h: 'Chicago hospitals in France', t: 'Base Hospital No. 12 was formed at the medical school of Northwestern University in Chicago. It left Chicago on May 16, 1917, and took over a British hospital of 2,000 beds at Dannes-Camiers, France. Base Hospital No. 13 was formed at Presbyterian Hospital in Chicago and worked at Limoges. The history we read does not describe their X-ray rooms, so we do not either.' },
          { h: 'The same idea', t: 'The Army’s standard X-ray table let the operator slide the tube 10 or 15 centimetres to one side and take a second view. It is the same two-picture idea you used at station 4.' }
        ],
        r: ['H3', 'H2', 'XM'],
        mc: [{ q: 'Why did the U.S. Army’s portable X-ray outfit carry its own gasoline engine?', o: ['To drive the outfit along the roads', 'To heat the X-ray room in the winter', 'To make current where there was none', 'To pump water for developing the plates'], a: 2, why: 'The Army expected hospitals with no electric current, so the outfit had to make its own.' }],
        wq: []
      },
      { id: 'source', nav: 'Source', h: 'Read a photograph', dq: 'Who made this page, and what does it leave out?',
        blocks: [
          { h: 'The source', t: 'This is a page from Marie Curie’s book La radiologie et la guerre. In English the title is Radiology and the War. It was printed in Paris in 1921. This page is Plate IV. The top photograph shows one of the cars and its crew. The bottom photograph shows the set from the car, unpacked and ready.' },
          { h: 'What we know and do not know', t: 'Curie wrote that this car did very heavy work in the army zone. The book does not name the three men, the photographer, the place or the date. The caption tells you what Curie wanted you to notice.' }
        ],
        capH: 'The printed captions, in French', trH: 'In English (our translation)',
        cap: ['Voiture radiologique et équipe. On voit sur le marchepied de la voiture la dynamo qui peut être entraînée par le moteur.', 'Appareillage transporté par la voiture radiologique, disposé pour le fonctionnement. On voit, dans leurs boîtes, les appareils qui servent pour transformer le courant de basse tension fourni par la dynamo, en courant de haute tension propre à alimenter l’ampoule. On voit, de plus, la table, le pied porte-ampoule, l’ampoule et la soupape, ainsi que les caisses d’emballage.'],
        tr: ['Radiological car and crew. On the running board of the car you can see the dynamo, which can be driven by the engine.', 'Equipment carried by the radiological car, set up for use. In their boxes you can see the devices that change the low-voltage current from the dynamo into high-voltage current fit to power the tube. You can also see the table, the tube stand, the tube and the valve, and the packing cases.'],
        stepsH: 'How to read it',
        steps: ['Look at the whole page before you read the words.', 'Read the caption. What does it point to?', 'List what you can see in each photograph.', 'List what is not in either photograph.'],
        wordsH: 'Words',
        words: [['plate', 'in a book, a page of pictures; in X-ray work, the sheet that records the picture'], ['running board', 'the long step along the side of an old car'], ['dynamo', 'a machine that turns motion into electric current'], ['caption', 'the words printed under a picture']],
        hist: 'A fair reader asks what a picture leaves out. This book was written by the person who built the service, soon after the war. This plate shows no patient, no hospital room in use, and none of the women Curie trained.',
        r: ['MC'],
        mc: [{ q: 'What does the caption under the top photograph tell the reader to look at?', o: ['The names of the three men', 'The red cross painted on the side', 'The road the car is driving along', 'The dynamo on the running board'], a: 3, why: 'The caption says you can see the dynamo on the running board, and that the engine can drive it.' }],
        wq: [
          { q: 'Who made this page, and why might she have chosen these two photographs?', s: ['This page was made by ...', 'She may have chosen these pictures because ...'] },
          { q: 'Name two things this page does not show about the X-ray cars.', s: ['The page does not show ...', 'It also does not show ...'] }
        ]
      },
      { id: 'weigh', nav: 'Two views', h: 'Two views', dq: 'Was X-ray work near the front a clear gain?',
        blocks: [
          { h: 'How big did it get?', t: 'By the end of 1918, Curie counted more than 500 fixed and half-fixed X-ray posts in France, and about 300 mobile sets. About 400 doctors, 800 men operators and 150 women operators ran them.' },
          { h: 'Read the numbers with care', t: 'The people who counted were also the people who built the service. Curie gave her numbers as estimates. Later writers do not always repeat them the same way.' }
        ],
        dis: 'Sources disagree. Cars: Curie wrote that she herself equipped 18; the Smithsonian article and the American Institute of Physics say 20. Fixed posts: Curie wrote that her aid society set up about 200; the Smithsonian article says she oversaw 200 X-ray rooms. Soldiers: Curie estimated about 900,000 wounded men examined in 1917 and 1918 alone; the Smithsonian article says more than one million over the whole war. The first car: Curie wrote that it served Paris in September 1914; the American Institute of Physics says the first car was ready by late October 1914.',
        casesH: 'Two views, side by side',
        cases: [
          { h: 'View 1: a clear gain for patients', p: ['Before, Curie wrote, a wounded man was never X-rayed in the first days, and surgeons worked partly by chance.', 'With two pictures a surgeon could go straight to the metal. Curie told of surgeons amazed to find it exactly where the operator said.', 'Curie judged that X-ray exams saved the lives of many wounded men and kept many others from lasting disability.', 'By 1918 almost every patient in a U.S. evacuation hospital was X-rayed: 90 to 95 percent.'] },
          { h: 'View 2: a gain with limits and risks', p: ['For a long time there were too few. In 1915 one French army had 3 X-ray cars for a front 70 kilometres long.', 'Some hospital chiefs refused the machines at first. They called X-rays a luxury and feared lost time. Badly set machines showed nothing.', 'Operators and surgeons were hurt. Curie called skin injury from the rays a serious threat during the war.', 'Machines did not always fit the job. The U.S. Army’s history says its French-built X-ray truck had faults.'] }
        ],
        sortH: 'Sort the six facts',
        sortD: 'Does each fact show a gain for patients, or a limit or risk? Choose one for each line. Then press Check.',
        sortCols: ['A gain for patients', 'A limit or a risk'],
        sort: [
          { t: 'A surgeon finds the metal exactly where the operator marked it.', c: 0 },
          { t: 'One army has 3 X-ray cars for 70 kilometres of front.', c: 1 },
          { t: 'A man who cannot be moved is X-rayed in his bed.', c: 0 },
          { t: 'An operator works at the glowing screen with bare hands.', c: 1 },
          { t: 'In U.S. evacuation hospitals, 90 to 95 percent of patients are X-rayed.', c: 0 },
          { t: 'The engine must run and burn gasoline the whole time the set is on.', c: 1 }
        ],
        sortWhy: 'Finding the metal, reaching a man in his bed and examining almost every patient are gains. Too few cars, bare hands at the screen and a thirsty engine are limits or risks.',
        r: ['MC', 'SM', 'AI', 'H2', 'H3'],
        mc: [],
        wq: [{ q: 'Weigh the two views. Was the X-ray car a clear gain, or a gain with a cost? Use one fact from each view.', s: ['I think the X-ray car was ...', 'One fact for this is ...', 'A fact for the other view is ...'] }]
      }
    ],
    labels: { engine: 'Engine', dynamo: 'Dynamo on the running board', cases: 'Cases with the X-ray set', cable: 'Cable', roof: 'Canvas cover', tube: 'X-ray tube', stand: 'Tube stand', table: 'Table', boxes: 'Boxes that raise the voltage', block: 'Wooden block', plate: 'Plate' }
  },
  es: {
    title: 'El auto de rayos X',
    deck: 'Francia, 1914. Una científica ayuda a poner una máquina de rayos X en un auto, y el motor del auto produce la energía.',
    opening: 'En 1914, un cirujano cerca del frente muchas veces tenía que adivinar dónde se había detenido un pedazo de metal dentro de un soldado herido. Una imagen de rayos X podía mostrarlo. Pero las máquinas de rayos X estaban en hospitales de las ciudades, muy lejos. En París, la científica Marie Curie ayudó a poner equipos de rayos X en autos que podían ir a los hospitales cercanos a los combates.',
    question: '¿Fue el auto de rayos X un beneficio claro, o un beneficio con un costo?',
    skill: 'Destreza: comparar dos puntos de vista',
    skillNote: 'Vas a hacer funcionar el equipo de rayos X, encontrar metal escondido en un bloque de madera, leer una fotografía real impresa en 1921 y comparar dos puntos de vista sobre los rayos X cerca del frente.',
    start: 'Empieza en la estación 1',
    rec: 'Reconstrucción. No es una fotografía.',
    stations: [
      { nav: 'Rayos X', h: 'Los rayos X en 1914', dq: '¿Qué podía mostrar una imagen de rayos X, y por qué los hospitales cerca del frente no tenían una máquina?',
        blocks: [
          { h: 'Un nuevo tipo de rayo', t: 'Los rayos X fueron descubiertos en 1895 por Wilhelm Röntgen. Las personas no pueden verlos ni sentirlos. Marie Curie explicó que pasan con facilidad por materiales ligeros, como el cuero. El metal denso los detiene.' },
          { h: 'La prueba del monedero', t: 'Curie mostró la idea con un monedero de cuero. Pon el monedero entre un tubo de rayos X y una placa fotográfica. Los rayos pasan por el cuero. Las monedas y las llaves que están adentro los detienen. En la placa, el metal aparece como formas claras. Su propia imagen del monedero está en esta página.' },
          { h: 'Dos maneras de mirar', t: 'Había dos maneras de usar los rayos. Una pantalla cubierta con una sustancia química especial brilla de color verde donde le llegan los rayos, así que un médico puede mirar de inmediato en un cuarto oscuro. Una placa fotográfica guarda la imagen, pero primero alguien tiene que revelarla en un cuarto oscuro.' },
          { h: 'Por qué un cirujano quería una', t: 'Curie escribió que al principio de la guerra a un herido nunca lo examinaban con rayos X en los primeros días. Un cirujano podía ver por dónde había entrado un pedazo de metal. No podía ver dónde se había detenido. Ella describió pedazos que se encontraron lejos del lugar por donde entraron.' },
          { h: 'Por qué el frente no tenía ninguna', t: 'Cuando empezó la guerra, las máquinas de rayos X solo estaban en hospitales de las ciudades. Un equipo de rayos X necesita corriente eléctrica. Muchos hospitales de guerra se instalaron en escuelas y otros edificios prestados que no tenían electricidad. Curie escribió que el primer plan era que los hospitales cerca del frente funcionaran sin rayos X.' }
        ],
        figNote: 'El metal detiene los rayos. El cuero no.',
        mc: [
          { q: 'En una placa de rayos X de un monedero cerrado, ¿qué se ve con más claridad?', o: ['El color del cuero por fuera', 'Las cosas de metal de adentro', 'El sonido que hace la máquina', 'El calor de la lámpara del cuarto'], why: 'Los rayos pasan por el cuero. Las monedas y las llaves los detienen, así que el metal aparece como formas claras.' },
          { q: '¿Por qué muchos hospitales cerca del frente no tenían máquina de rayos X en 1914?', o: ['Los edificios no tenían electricidad', 'Los médicos no conocían los rayos X', 'El ejército prohibía esas máquinas', 'En Francia no se podían hacer placas de vidrio'], why: 'Un equipo de rayos X necesita corriente eléctrica. Muchos hospitales de guerra estaban en escuelas y otros edificios que no la tenían.' }
        ],
        wq: [{ q: '¿Por qué querría un cirujano una imagen de rayos X antes de una operación?', s: ['Un cirujano querría primero una imagen porque ...'] }]
      },
      { nav: 'El auto', h: 'El auto', dq: '¿Cómo se mete un cuarto de rayos X en un solo auto?',
        blocks: [
          { h: 'Un equipo completo en un auto', t: 'Curie lo llamó auto radiológico. Llevaba un equipo completo de rayos X: las cajas que producen alto voltaje, dos o tres tubos de rayos X, una mesa ligera, un soporte para sostener el tubo, placas, una pantalla y cortinas negras. Ella calculó que un equipo completo pesaba unos 250 kilogramos. Eso es unas 550 libras.' },
          { h: 'Energía del motor', t: 'La parte difícil era la electricidad. Una solución era un motor aparte con su propio generador, pero pesaba 100 kilogramos o más. Curie describió una manera más ligera. El mismo motor del auto hacía girar un dínamo, una máquina que produce corriente eléctrica. El dínamo iba al frente del auto o en el estribo. Pesaba como la mitad, costaba menos y era más fácil de conseguir en 1914.' },
          { h: 'Del auto al cuarto', t: 'El auto se quedaba afuera. El equipo de personas cargaba las cajas hasta un cuarto del hospital. El conductor tendía un cable largo desde el dínamo hasta las máquinas. Curie escribió que 25 metros, unos 82 pies, casi siempre eran suficientes. Unas cortinas negras oscurecían el cuarto. Si nada salía mal, el equipo quedaba listo en media hora.' },
          { h: 'Las tres personas', t: 'Un equipo era de tres personas: un médico, un operador que manejaba las máquinas y un conductor. Curie escribió que en un buen equipo cada persona hacía más que su propio trabajo. En un buen camino el auto podía ir a 50 kilómetros por hora. Eso es unas 31 millas por hora.' },
          { h: 'Un cuarto oscuro con ruedas', t: 'Cuando se construía una carrocería para este trabajo, se le daba la forma de una camioneta de reparto grande. Con la puerta cerrada quedaba completamente oscura por dentro. Allí se podían revelar las placas cuando no había otro cuarto oscuro listo.' },
          { h: 'Lo que costaba usarlo', t: 'Curie también anotó los puntos débiles. El motor tenía que seguir encendido todo el tiempo que el equipo de rayos X estaba trabajando. Eso gastaba mucha gasolina. El motor tenía que trabajar en el camino y otra vez con el auto detenido.' }
        ],
        figNote: 'El equipo real, desempacado en un cuarto. Compáralo con el modelo.',
        guess: 'Lo que viene de las fuentes: el dínamo en el estribo, la caja con cubierta de lona, las cajas de embalaje, el cable largo, la mesa, el soporte del tubo, el tubo y las cajas de aparatos eléctricos. Lo que es suposición nuestra: todos los colores y tamaños, la forma exacta de cada parte y el lugar de cada cosa.',
        mc: [{ q: 'En este tipo de auto, ¿qué producía la electricidad para el tubo de rayos X?', o: ['Una fila de baterías bajo los asientos', 'Un cable hasta la red de la ciudad más cercana', 'Una manivela que giraba el médico', 'El motor del auto, que movía un dínamo'], why: 'El motor hacía girar un dínamo en el estribo. Un cable largo llevaba la corriente al equipo de rayos X.' }],
        wq: []
      },
      { nav: 'Enciéndelo', h: 'Haz funcionar el equipo de rayos X', dq: '¿Qué tiene que pasar, en orden, antes de poder hacer una placa?',
        blocks: [
          { h: 'De la gasolina a una imagen', t: 'Curie describió el momento en que un equipo quedaba listo: una seña al conductor, el dínamo arranca y una corriente de prueba va al tubo. Sigue la misma cadena. El motor hace girar el dínamo. El dínamo produce corriente de bajo voltaje. Unas cajas en el cuarto la cambian a alto voltaje, unos 50,000 voltios. El alto voltaje hace que el tubo emita rayos X.' },
          { h: 'Tu objeto de prueba', t: 'En este modelo no hay ningún paciente. El objeto de prueba es un bloque de madera cerrado con un anillo de metal escondido adentro. Curie usó un monedero de cuero de la misma manera.' }
        ],
        steps: [
          { b: 'Enciende el motor', m: 'El motor está encendido. Todavía no pasa nada más. El dínamo no está conectado.' },
          { b: 'Conecta el dínamo', m: 'Ahora el motor hace girar el dínamo. La corriente baja por el cable hasta las cajas del cuarto.' },
          { b: 'Da corriente al tubo', m: 'Las cajas suben el voltaje. El tubo está listo para emitir rayos X.' },
          { b: 'Desliza la placa bajo el bloque', m: 'La placa está en su lugar, envuelta en papel negro para que no le entre luz.' },
          { b: 'Haz la exposición', m: 'Los rayos pasaron por la madera. El anillo de metal los detuvo. Tu placa está abajo.' }
        ],
        stepsH: 'Haz los cinco pasos en orden',
        plateH: 'Tu placa',
        plateD: 'El anillo se ve claro porque el metal detuvo los rayos. Los puntos pequeños son tachuelas de plomo en los bordes del bloque.',
        timeH: 'Tiempo bajo el rayo',
        timeT: 'Una placa necesita suficientes rayos para dar una imagen clara. El manual de rayos X del ejército de Estados Unidos de 1918 daba una regla. Cuando el tubo se aleja de la placa, el tiempo tiene que subir mucho más rápido que la distancia. Su ejemplo: si una placa necesita 2 segundos a 15 pulgadas, necesita 8 segundos a 30 pulgadas. El doble de distancia necesita cuatro veces el tiempo.',
        timeRule: 'La regla de Curie para las personas que estaban en el cuarto era sencilla: nunca dar los rayos ni un momento más de lo necesario. Esto es historia, no un consejo médico.',
        timeDist: 'Del tubo a la placa:', timeSec: 'Tiempo:', inches: 'pulgadas', seconds: 'segundos',
        timeRes: ['Muy pálida. La placa no recibió suficientes rayos.', 'Una placa clara. Este es el tiempo correcto para esta distancia.', 'Muy oscura. La placa recibió más rayos de los que necesitaba.'],
        orderH: 'Pon la cadena en orden',
        orderD: 'Pon estos cinco eslabones en orden, del primero al último. Usa las flechas. Luego presiona Revisar.',
        order: ['La gasolina se quema en el motor del auto.', 'El motor hace girar el dínamo.', 'La corriente de bajo voltaje baja por el cable.', 'Las cajas suben el voltaje.', 'El tubo emite rayos X.'],
        orderWhy: 'El motor va primero y el tubo va al final. Cada eslabón alimenta al siguiente.',
        mc: [{ q: 'En el ejemplo del manual, una placa necesita 2 segundos a 15 pulgadas. ¿Cuánto necesita a 30 pulgadas?', o: ['2 segundos', '4 segundos', '8 segundos', '15 segundos'], why: 'El doble de distancia necesita cuatro veces el tiempo: 2 × 4 = 8 segundos.' }],
        wq: []
      },
      { nav: 'Encuéntralo', h: 'Encuentra el metal', dq: '¿Cómo pueden dos imágenes decirte dónde está escondido algo?',
        blocks: [
          { h: 'Una imagen no basta', t: 'Curie comparó una imagen de rayos X con una sombra en una pared. Una sombra no te dice a qué distancia de la pared está el objeto. El objeto podría estar en cualquier punto de la línea que va de la lámpara a la sombra. Para encontrarlo, escribió, se necesitan dos imágenes tomadas desde dos direcciones distintas.' },
          { h: 'Dos líneas que se cruzan', t: 'Cada imagen te da una línea que atraviesa el bloque. El objeto está donde se cruzan las dos líneas. Curie lo llamó el método de los ejes. Los operadores también fijaban pequeñas marcas de plomo por fuera como puntos de referencia, porque el plomo se ve en una placa.' },
          { h: 'Tu trabajo', t: 'Hay tres bloques de madera. Cada uno esconde un objeto de metal de uso diario. Toma una imagen desde arriba y otra desde un lado. Luego di bajo qué cuadro está el objeto y a qué profundidad.' }
        ],
        blocksN: ['Bloque de práctica', 'Bloque 2', 'Bloque 3'],
        things: ['un clavo', 'una llave', 'una moneda'],
        topB: 'Rayos X desde arriba', sideB: 'Rayos X desde un lado',
        topL: 'Desde arriba', sideL: 'Desde un lado',
        topHelp: 'Esta placa estaba debajo del bloque. Lee la columna (A, B, C) y la fila (1, 2, 3).',
        sideHelp: 'Esta placa estaba de pie junto al bloque. Lee la profundidad: cerca de arriba, en medio o cerca del fondo.',
        none: 'Todavía no hay placa.',
        pickH: '¿Dónde está?', pickSq: 'Cuadro, visto desde arriba', pickDp: 'A qué profundidad',
        depths: ['Cerca de arriba', 'En medio', 'Cerca del fondo'],
        front: 'frente del bloque', back: 'atrás',
        chk: 'Revisar mi respuesta', again: 'Intentar otra vez',
        need: 'Toma las dos imágenes y luego elige un cuadro y una profundidad.',
        prac1: 'Desde arriba, el clavo es solo un punto. Está bajo el cuadro B1. Pero ¿a qué profundidad? Esta sola imagen no te lo puede decir. El clavo podría estar en cualquier punto de la línea del modelo.',
        prac2: 'Desde un lado ves el clavo entero. Está de pie en medio del bloque, en la fila 1. Ahora tienes dos líneas, y se cruzan en un solo lugar.',
        right: '✓ Correcto. El bloque se abre en el modelo para que lo veas.',
        wrong: '✗ No del todo. La respuesta es ',
        whys: ['El clavo está de pie bajo el cuadro B1, en medio del bloque. Desde arriba solo se ve su cabeza.', 'La llave está acostada bajo el cuadro C3, cerca de arriba. Desde un lado, una llave acostada parece una línea delgada.', 'La moneda está de canto bajo el cuadro A2, cerca del fondo. Desde arriba, una moneda de canto parece una línea delgada.'],
        guess: 'En este modelo, la placa que está debajo del bloque muestra la vista desde arriba, y la placa que está junto al bloque muestra la vista desde un lado. Las letras y los números de las placas los agregamos nosotros para que puedas leerlas. Las tachuelas de plomo son nuestra manera de mostrar los bordes del bloque.',
        mc: [],
        wq: [{ q: '¿Por qué una sola imagen de rayos X no basta para encontrar un objeto escondido?', s: ['Una imagen no basta porque ...'] }]
      },
      { nav: 'Los equipos', h: 'Las personas que los manejaban', dq: '¿Quién aprendió a hacer este trabajo, y qué le costó?',
        blocks: [
          { h: 'Marie Curie aprende un trabajo nuevo', t: 'Curie había dado clases sobre los rayos X, pero nunca había trabajado con ellos. Aprendió por su cuenta a usar los aparatos y algo de anatomía. Aprendió a manejar y a hacer reparaciones sencillas de un auto. La pusieron a cargo del servicio de rayos X de la Cruz Roja francesa.' },
          { h: 'Irène, 17 años', t: 'Su hija Irène nació en septiembre de 1897. Tenía 17 años en el otoño de 1914, cuando fue con su madre a hospitales cerca del frente como su primera ayudante. Después de más o menos un año de preparación, su madre juzgó que Irène podía dirigir sola un puesto de rayos X. Después de la guerra, el gobierno francés le dio a Irène una medalla militar. En 1935 compartió un Premio Nobel de Química.' },
          { h: 'Una escuela para mujeres', t: 'Nunca había suficientes operadores preparados. Curie ofreció abrir una escuela en el Instituto del Radio de París para preparar a mujeres para este trabajo. Cada grupo tenía unas 20 alumnas. Un curso duraba de seis semanas a dos meses, todo el día. Las alumnas aprendían sobre electricidad, las máquinas, cómo leer las placas y algo de anatomía. Curie escribió que la escuela preparó a unas 150 mujeres hasta el final de la guerra. Algunas dirigieron un servicio de rayos X sin ningún médico presente.' },
          { h: 'Alumnos estadounidenses', t: 'En la primavera de 1919, Curie también dio cursos de rayos X a soldados estadounidenses que esperaban en Francia un barco para volver a casa. Irène dirigió sus clases prácticas.' },
          { h: 'El costo para los operadores', t: 'Los rayos X pueden dañar el cuerpo. Curie escribió que una dosis fuerte causa lesiones en la piel que actúan como quemaduras. La persona no siente dolor que le avise, y la lesión aparece solo después. Escribió que algunas de estas lesiones nunca sanaban, y que algunas personas habían muerto por ellas. Existían delantales, guantes y lentes de plomo. Pero Curie describió lo que pasaba en la práctica: un operador se inclina sobre la pantalla brillante, pierde la noción del tiempo, se quita el guante rígido y trabaja con la mano descubierta. Ella lo llamó una amenaza seria para los radiólogos y los cirujanos durante la guerra.' },
          { h: 'La salud de Marie Curie', t: 'Una historia dice que Marie e Irène tampoco estaban bien protegidas. Marie Curie murió en 1934 de anemia aplásica, una enfermedad de la sangre que pueden causar las dosis altas de radiación. Un artículo del Smithsonian dice que ella culpaba a su trabajo con rayos X durante la guerra. El mismo artículo dice que probablemente nunca lo sabremos.' }
        ],
        dis: 'Las fuentes no coinciden. El libro de Curie dice que la escuela preparó a mujeres desde 1917. El American Institute of Physics dice que ella empezó a preparar a mujeres hacia 1916. Las dos fuentes dicen que fueron unas 150 mujeres.',
        figNote: 'El libro de Curie muestra el cuarto, no a las alumnas.',
        mc: [
          { q: '¿A cuántas mujeres, más o menos, preparó la escuela de Curie como operadoras de rayos X?', o: ['Unas 20', 'Unas 150', 'Unas 900', 'Unas 10,000'], why: 'Curie escribió que la escuela preparó a unas 150 mujeres. Cada grupo tenía unas 20.' },
          { q: '¿Por qué los rayos X eran un peligro para los operadores que trabajaban con ellos todo el día?', o: ['No daban dolor como aviso', 'Los tubos de vidrio explotaban', 'Las placas soltaban un gas venenoso', 'Los cuartos oscuros no tenían aire para respirar'], why: 'Curie escribió que la persona no siente nada mientras los rayos hacen daño. La lesión aparece después.' }
        ],
        wq: [{ q: 'El ejército dejó que Curie preparara a mujeres para un trabajo que habían hecho hombres. ¿Por qué crees que aceptó?', s: ['Creo que el ejército aceptó porque ...'] }]
      },
      { nav: 'EE. UU.', h: 'El lado estadounidense', dq: '¿Qué llevó a Francia el ejército de Estados Unidos en 1917 y 1918?',
        blocks: [
          { h: 'Un equipo que produce su propia energía', t: 'El ejército de Estados Unidos esperaba que muchos hospitales en Francia no tuvieran corriente eléctrica. Por eso encargó un equipo portátil de rayos X que producía la suya. Un pequeño motor de gasolina estaba unido a un generador. La historia oficial del ejército dice que todo el equipo pesaba menos de 1,000 libras. Un cable de 50 pies iba del motor a la caja que estaba junto a la mesa de rayos X.' },
          { h: 'Un vínculo con Chicago', t: 'La historia del ejército nombra tres compañías cuyos ingenieros trabajaron juntos en él: General Electric, de Schenectady, Nueva York; la Domestic Engineering Company, de Dayton, Ohio; y la Victor X-ray Corporation, de Chicago. Los planos llegaron al Cirujano General el 13 de junio de 1917. El Dr. W. D. Coolidge, de General Electric, hizo gran parte del diseño.' },
          { h: 'Rayos X junto a la cama', t: 'Una segunda máquina estadounidense era la unidad de cabecera, un solo gabinete pequeño con ruedas. Usaba tan poca corriente que se podía enchufar en el portalámparas de un foco. Se usó con hombres que no podían ser movidos. También se usó en miles de casos de enfermedades del pecho durante la epidemia de influenza de 1918.' },
          { h: 'Lo que funcionó y lo que no', t: 'La historia del ejército dice que en los hospitales de evacuación y en los hospitales móviles se examinó con rayos X del 90 al 95 por ciento de los pacientes. En los momentos de más trabajo, los equipos trabajaban en dos turnos sin parar. La misma historia habla con claridad de los problemas. Las máquinas estadounidenses grandes no servían con la corriente eléctrica francesa. A los hospitales móviles les dieron un camión de rayos X hecho en Francia que tenía, según la historia, varias fallas y desventajas. Un camión estadounidense mejor llegó a Francia apenas cerca del final de los combates.' },
          { h: 'Hospitales de Chicago en Francia', t: 'El Hospital de Base número 12 se formó en la escuela de medicina de la Universidad Northwestern, en Chicago. Salió de Chicago el 16 de mayo de 1917 y se hizo cargo de un hospital británico de 2,000 camas en Dannes-Camiers, Francia. El Hospital de Base número 13 se formó en el Hospital Presbyterian de Chicago y trabajó en Limoges. La historia que leímos no describe sus salas de rayos X, así que nosotros tampoco lo hacemos.' },
          { h: 'La misma idea', t: 'La mesa de rayos X estándar del ejército permitía al operador deslizar el tubo 10 o 15 centímetros hacia un lado y tomar una segunda vista. Es la misma idea de las dos imágenes que usaste en la estación 4.' }
        ],
        mc: [{ q: '¿Por qué el equipo portátil de rayos X del ejército de Estados Unidos llevaba su propio motor de gasolina?', o: ['Para mover el equipo por los caminos', 'Para calentar el cuarto en el invierno', 'Para producir corriente donde no había', 'Para bombear agua para revelar las placas'], why: 'El ejército esperaba hospitales sin corriente eléctrica, así que el equipo tenía que producir la suya.' }],
        wq: []
      },
      { nav: 'Fuente', h: 'Lee una fotografía', dq: '¿Quién hizo esta página, y qué deja fuera?',
        blocks: [
          { h: 'La fuente', t: 'Esta es una página del libro de Marie Curie La radiologie et la guerre. En español el título es La radiología y la guerra. Se imprimió en París en 1921. Esta página es la lámina IV. La fotografía de arriba muestra uno de los autos y su equipo de personas. La fotografía de abajo muestra el equipo del auto, desempacado y listo.' },
          { h: 'Lo que sabemos y lo que no', t: 'Curie escribió que este auto hizo un trabajo muy intenso en la zona de los ejércitos. El libro no da los nombres de los tres hombres, ni del fotógrafo, ni el lugar ni la fecha. El texto de abajo de la foto te dice en qué quería Curie que te fijaras.' }
        ],
        capH: 'Los textos impresos, en francés', trH: 'En español (traducción nuestra)',
        tr: ['Auto radiológico y equipo. En el estribo del auto se ve el dínamo, que puede ser movido por el motor.', 'Aparatos que lleva el auto radiológico, colocados para funcionar. Se ven, en sus cajas, los aparatos que sirven para transformar la corriente de bajo voltaje que da el dínamo en corriente de alto voltaje adecuada para alimentar el tubo. Se ven, además, la mesa, el soporte del tubo, el tubo y la válvula, así como las cajas de embalaje.'],
        stepsH: 'Cómo leerla',
        steps: ['Mira toda la página antes de leer las palabras.', 'Lee el texto de abajo de la foto. ¿Qué señala?', 'Haz una lista de lo que ves en cada fotografía.', 'Haz una lista de lo que no está en ninguna de las dos.'],
        wordsH: 'Palabras',
        words: [['lámina', 'en un libro, una página de imágenes'], ['estribo', 'el escalón largo al costado de un auto antiguo'], ['dínamo', 'una máquina que convierte el movimiento en corriente eléctrica'], ['pie de foto', 'las palabras impresas debajo de una imagen']],
        hist: 'Un lector justo pregunta qué deja fuera una imagen. Este libro lo escribió la persona que organizó el servicio, poco después de la guerra. Esta lámina no muestra a ningún paciente, ni un cuarto de hospital en uso, ni a ninguna de las mujeres que Curie preparó.',
        mc: [{ q: '¿En qué le dice al lector que se fije el texto de abajo de la fotografía de arriba?', o: ['Los nombres de los tres hombres', 'La cruz roja pintada en el costado', 'El camino por donde va el auto', 'El dínamo que va en el estribo'], why: 'El texto dice que en el estribo se ve el dínamo, y que el motor puede moverlo.' }],
        wq: [
          { q: '¿Quién hizo esta página, y por qué habrá elegido estas dos fotografías?', s: ['Esta página la hizo ...', 'Quizá eligió estas imágenes porque ...'] },
          { q: 'Nombra dos cosas que esta página no muestra sobre los autos de rayos X.', s: ['La página no muestra ...', 'Tampoco muestra ...'] }
        ]
      },
      { nav: 'Dos opiniones', h: 'Dos puntos de vista', dq: '¿Fue el trabajo con rayos X cerca del frente un beneficio claro?',
        blocks: [
          { h: '¿Qué tan grande llegó a ser?', t: 'Para fines de 1918, Curie contaba más de 500 puestos de rayos X fijos y semifijos en Francia, y unos 300 equipos móviles. Los manejaban unos 400 médicos, 800 operadores hombres y 150 operadoras mujeres.' },
          { h: 'Lee los números con cuidado', t: 'Las personas que contaron eran también las personas que organizaron el servicio. Curie dio sus números como cálculos aproximados. Los autores posteriores no siempre los repiten igual.' }
        ],
        dis: 'Las fuentes no coinciden. Autos: Curie escribió que ella misma equipó 18; el artículo del Smithsonian y el American Institute of Physics dicen 20. Puestos fijos: Curie escribió que su sociedad de ayuda instaló unos 200; el artículo del Smithsonian dice que ella supervisó 200 salas de rayos X. Soldados: Curie calculó unos 900,000 heridos examinados solo en 1917 y 1918; el artículo del Smithsonian dice que fueron más de un millón en toda la guerra. El primer auto: Curie escribió que sirvió en París en septiembre de 1914; el American Institute of Physics dice que el primer auto estuvo listo a fines de octubre de 1914.',
        casesH: 'Dos puntos de vista, lado a lado',
        cases: [
          { h: 'Punto de vista 1: un beneficio claro para los pacientes', p: ['Antes, escribió Curie, a un herido nunca le hacían rayos X en los primeros días, y los cirujanos trabajaban en parte al azar.', 'Con dos imágenes, un cirujano podía ir directo al metal. Curie contó de cirujanos asombrados de hallarlo justo donde dijo el operador.', 'Curie juzgó que los exámenes de rayos X salvaron la vida de muchos heridos y evitaron a muchos otros una discapacidad duradera.', 'En 1918, a casi todos los pacientes de un hospital de evacuación de EE. UU. les hacían rayos X: del 90 al 95 por ciento.'] },
          { h: 'Punto de vista 2: un beneficio con límites y riesgos', p: ['Durante mucho tiempo hubo muy pocos. En 1915, un ejército francés tenía 3 autos de rayos X para un frente de 70 kilómetros.', 'Algunos jefes de hospital rechazaron las máquinas al principio. Las llamaban un lujo y temían perder tiempo. Las máquinas mal ajustadas no mostraban nada.', 'Operadores y cirujanos sufrieron daños. Curie llamó a las lesiones de la piel por los rayos una amenaza seria durante la guerra.', 'Las máquinas no siempre servían para el trabajo. La historia del ejército de EE. UU. dice que su camión de rayos X hecho en Francia tenía fallas.'] }
        ],
        sortH: 'Clasifica los seis hechos',
        sortD: '¿Cada hecho muestra un beneficio para los pacientes, o un límite o riesgo? Elige uno en cada línea. Luego presiona Revisar.',
        sortCols: ['Un beneficio para los pacientes', 'Un límite o un riesgo'],
        sort: [
          { t: 'Un cirujano halla el metal justo donde lo marcó el operador.' },
          { t: 'Un ejército tiene 3 autos de rayos X para 70 kilómetros de frente.' },
          { t: 'A un hombre que no puede ser movido le hacen rayos X en su cama.' },
          { t: 'Un operador trabaja ante la pantalla brillante con las manos descubiertas.' },
          { t: 'En los hospitales de evacuación de EE. UU., al 90 a 95 por ciento de los pacientes les hacen rayos X.' },
          { t: 'El motor tiene que estar encendido y gastar gasolina todo el tiempo que el equipo funciona.' }
        ],
        sortWhy: 'Hallar el metal, llegar hasta un hombre en su cama y examinar a casi todos los pacientes son beneficios. Muy pocos autos, manos descubiertas ante la pantalla y un motor que gasta mucho son límites o riesgos.',
        mc: [],
        wq: [{ q: 'Compara los dos puntos de vista. ¿Fue el auto de rayos X un beneficio claro, o un beneficio con un costo? Usa un hecho de cada punto de vista.', s: ['Creo que el auto de rayos X fue ...', 'Un hecho que lo apoya es ...', 'Un hecho del otro punto de vista es ...'] }]
      }
    ],
    labels: { engine: 'Motor', dynamo: 'Dínamo en el estribo', cases: 'Cajas con el equipo de rayos X', cable: 'Cable', roof: 'Cubierta de lona', tube: 'Tubo de rayos X', stand: 'Soporte del tubo', table: 'Mesa', boxes: 'Cajas que suben el voltaje', block: 'Bloque de madera', plate: 'Placa' }
  }
};
