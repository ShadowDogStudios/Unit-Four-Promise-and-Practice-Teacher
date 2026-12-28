/* The War in a Backyard Tank. Unit 4 deep dive data. (c) 2026 ShadowDog Digital Studios. All Rights Reserved.
   Every fact below is tied to a source key in "src". Period advertisements are quoted exactly as printed. */
window.TANK = {
  img: {
    cover: { f: 'img/clipper_p302.jpg', w: 1400, h: 1681,
      en: 'Advertisements for battle films in The New York Clipper, July 2, 1898, page 302 — newspaper page (detail), Public domain (Internet Archive)',
      es: 'Anuncios de películas de batallas en The New York Clipper, 2 de julio de 1898, página 302 — página de periódico (detalle), Dominio público (Internet Archive)',
      alt: { en: 'Part of an 1898 newspaper page with two large advertisements for battle films', es: 'Parte de una página de periódico de 1898 con dos anuncios grandes de películas de batallas' } },
    war: { f: 'img/ad_war_films.jpg', w: 1500, h: 779,
      en: 'Advertisement headed “War Films,” The New York Clipper, July 16, 1898, page 331 — newspaper advertisement, Public domain (Internet Archive)',
      es: 'Anuncio titulado «War Films», The New York Clipper, 16 de julio de 1898, página 331 — anuncio de periódico, Dominio público (Internet Archive)',
      alt: { en: 'An 1898 newspaper advertisement with the headline War Films and a list of four naval battle films', es: 'Un anuncio de periódico de 1898 con el título War Films y una lista de cuatro películas de batallas navales' } },
    mat: { f: 'img/ad_matanzas.jpg', w: 2000, h: 650,
      en: 'Advertisement for the film “Bombardment of Matanzas” (the printer spelled it “Mantanzas”), The New York Clipper, July 2, 1898, page 302 — newspaper advertisement, Public domain (Internet Archive)',
      es: 'Anuncio de la película «Bombardment of Matanzas» (el impresor escribió «Mantanzas»), The New York Clipper, 2 de julio de 1898, página 302 — anuncio de periódico, Dominio público (Internet Archive)',
      alt: { en: 'An 1898 newspaper advertisement in small type with the headline Bombardment of Mantanzas', es: 'Un anuncio de periódico de 1898 en letra pequeña con el título Bombardment of Mantanzas' } },
    manila: { f: '../images/ch1_wreck-manila-bay.jpg', w: 1200, h: 1128,
      en: 'The sunken Spanish warship Don Antonio de Ulloa in Manila Bay after Dewey’s attack — stereograph (one frame), Strohmeyer & Wyman, 1899, No known copyright restrictions (Library of Congress)',
      es: 'El buque de guerra español Don Antonio de Ulloa, hundido en la bahía de Manila después del ataque de Dewey — estereografía (un cuadro), Strohmeyer & Wyman, 1899, Sin restricciones de derechos de autor conocidas (Library of Congress)',
      alt: { en: 'The masts and frame of a sunken warship above the water', es: 'Los mástiles y la estructura de un buque de guerra hundido sobre el agua' } },
    yellow: { f: '../images/ch1_yellow-kids-cartoon.jpg', w: 1200, h: 800,
      en: '“The big type war of the yellow kids”: publishers Joseph Pulitzer and William Randolph Hearst, each dressed as the comic-strip Yellow Kid, push on blocks that spell WAR — cartoon by Leon Barritt, Vim magazine, June 29, 1898, No known copyright restrictions (Library of Congress)',
      es: '«La guerra de letras grandes de los chicos amarillos»: los dueños de periódicos Joseph Pulitzer y William Randolph Hearst, cada uno vestido como el Yellow Kid de las tiras cómicas, empujan bloques que forman la palabra WAR — caricatura de Leon Barritt, revista Vim, 29 de junio de 1898, Sin restricciones de derechos de autor conocidas (Library of Congress)',
      alt: { en: 'A color cartoon of two men in yellow nightshirts pushing against toy blocks that spell the word WAR', es: 'Una caricatura a color de dos hombres con camisones amarillos que empujan bloques de juguete que forman la palabra WAR' } }
  },
  src: {
    D1: 'Diana Dretske, “Edward Amet’s Films, 1896-1898,” Lake County History blog, Bess Bower Dunn Museum of Lake County, September 2, 2010. lakecountyhistory.blogspot.com/2010/09/edward-amets-films-1896-1898.html',
    D2: 'Diana Dretske, “Edward Hill Amet (1860-1948),” Lake County History blog, Bess Bower Dunn Museum of Lake County, August 25, 2010. lakecountyhistory.blogspot.com/2010/08/edward-hill-amet-1860-1948.html',
    DH: '“Five memorable items at the Dunn Museum in Libertyville,” Daily Herald, May 29, 2020. dailyherald.com',
    MU: 'Charles Musser, “Commercial Warfare and the Spanish-American War: 1897–1898,” in History of the American Cinema, volume 1, as reprinted on Encyclopedia.com.',
    C2: 'The New York Clipper, July 2, 1898, page 302. Internet Archive. archive.org/details/per_new-york-clipper_new-york-clipper_1898-07-02_46_18',
    C16: 'The New York Clipper, July 16, 1898, page 331. Internet Archive. archive.org/details/per_new-york-clipper_new-york-clipper_1898-07-16_46_20',
    WG: 'Advertisement, Waukegan Weekly Gazette, November 11, 1898 (scan on the Internet Archive; the Dunn Museum blog names the same newspaper and date).',
    CA: 'James Castonguay, “Early Cinema and the Spanish-American War,” in The Spanish-American War in United States Media Culture, Roy Rosenzweig Center for History and New Media. chnm.gmu.edu/aq/war/film1.htm',
    WA: '“Edward H. Amet,” Wikipedia. en.wikipedia.org/wiki/Edward_H._Amet',
    WS: '“Spanish–American War,” Wikipedia (dates only). en.wikipedia.org/wiki/Spanish–American_War',
    SE: '“Bombardment of Matanzas (1898),” Progressive Silent Film List, silentera.com.',
    CH: 'Unit 4, Chapter 1 of this course, “Cuba and the rise of yellow journalism.”'
  },
  en: {
    title: 'The War in a Backyard Tank',
    deck: 'Waukegan, 1898. A film of a sea battle, made behind a house on North Avenue.',
    opening: 'In 1898 the United States fought a war with Spain. Most of the fighting at sea happened far from any camera. That summer, showmen could buy moving pictures of the sea battles anyway. Some of those pictures were made in Waukegan, in a tank of water behind an inventor’s house.',
    question: 'Is a fake battle film news?',
    skill: 'Skill: reading a source',
    skillNote: 'You will read two real advertisements from 1898. You will ask who wrote them, who they were for, and what they wanted the reader to believe.',
    start: 'Start at station 1',
    stations: [
      { id: 'waukegan', nav: 'Waukegan', h: 'Waukegan, 1898, and the Magniscope', dq: 'Why did an inventor in Waukegan start making films?',
        blocks: [
          { h: 'An inventor on North Avenue', t: 'Edward Amet lived at 421 North Avenue in Waukegan. He was born in 1860 and died in 1948. He was an electrical engineer, and he called himself a “consulting inventor.”' },
          { h: 'One viewer at a time', t: 'In 1894 Amet saw Thomas Edison’s Kinetoscope in Chicago. It was a box with a small hole. One person at a time looked in and saw a moving picture. Amet wanted to throw the picture onto a wall, so a whole room could watch together.' },
          { h: 'The Magniscope', t: 'Amet built a projector and named it the Magniscope. The Dunn Museum says it was finished in late 1894. A person turned it with a hand crank. Its light could be electric or gas, so it worked in towns that had no electric power. Magniscopes were made at the Electrical Recording Scale Company in Waukegan from about 1895 to 1899. Each one sold for $100. The museum says Amet sold at least 200, mostly to travelling showmen.' },
          { h: 'A partner', t: 'George K. Spoor helped run the Phoenix Opera House in Waukegan in 1894. Years later Spoor said that Amet came to him for money to finish the machine. Historians do not agree that Spoor paid for it. Most agree that Spoor later managed Amet’s film business.' },
          { h: 'A projector needs films', t: 'A showman with a new projector needed something to show. There were few films to buy. So Amet made films too. His first ones were two or three minutes long: a parade, a sleigh ride, a fire wagon, prize pigs at the county fair.' }
        ],
        dis: 'Sources disagree. The Dunn Museum says the Magniscope weighed about 90 pounds. Wikipedia says about 70 pounds.',
        r: ['D2', 'D1', 'WA'],
        mc: [{ q: 'What could the Magniscope do that Edison’s Kinetoscope could not?', o: ['Record sound along with the picture', 'Show a film to a whole room', 'Take moving pictures in full color', 'Send pictures over a telephone wire'], a: 1, why: 'The Kinetoscope let one person look through a small hole. The Magniscope threw the picture on a wall for a group.' }],
        wq: []
      },
      { id: 'nocamera', nav: 'No camera', h: 'Why no camera was at the real battles', dq: 'If nobody filmed the battles, what did the films show?',
        blocks: [
          { h: 'A fast war, far away', t: 'The battleship Maine blew up in Havana harbor on February 15, 1898. The United States declared war on Spain on April 25. On May 1 an American fleet won a battle in Manila Bay in the Philippines. On July 3 another American fleet destroyed a Spanish fleet near Santiago, Cuba. The fighting stopped on August 12.' },
          { h: 'People wanted to see it', t: 'Paid film shows were only about three years old. People had read about the war in the newspapers. Now many of them wanted to see it move.' },
          { h: 'Cameras could not get close', t: 'Cameras in 1898 were big. One cameraman, Billy Bitzer, wrote that his camera ran on a motor with more than two thousand pounds of batteries. New guns fired from far away, so camera crews had to stay far back. One film historian writes that no moving pictures were made of the fighting in Cuba. Crews filmed soldiers marching, ships leaving port and life in camp.' },
          { h: 'Amet asks, and is told no', t: 'The Dunn Museum says Amet “allegedly” asked the U.S. War Department to let him go to Cuba and film the battles. The answer was no. The word “allegedly” means the museum is not sure the story is true.' },
          { h: 'So companies staged the battles', t: 'Several film companies acted out the war and sold the films. Historians name Lubin, Biograph, Edison, Vitagraph and Amet. Vitagraph filmed small model ships for its “Battle of Manila Bay.” Amet did something like it in Waukegan, on a larger scale.' }
        ],
        fig: 'manila',
        figNote: 'A real photograph from Manila Bay. It was taken after the battle, not during it.',
        r: ['WS', 'D2', 'CA', 'D1', 'MU'],
        mc: [{ q: 'Why were there no films of the real fighting in Cuba, according to this station?', o: ['The Navy bought every film and locked them away', 'Film was not invented until after the war ended', 'Newspapers paid the camera crews to stay home', 'Cameras were heavy, and guns kept crews back'], a: 3, why: 'One camera needed more than two thousand pounds of batteries, and long-range guns kept crews at a distance.' }],
        wq: [{ q: 'People could already read about the war in the newspaper. Why do you think they also wanted to see it on a screen?', s: ['I think people wanted to see the war because ...'] }]
      },
      { id: 'tank', nav: 'The tank', h: 'The backyard tank', dq: 'How do you make a sea battle behind a house?',
        blocks: [
          { h: 'A shallow tank and a painted coast', t: 'In 1898 Amet built a shallow tank of water in his backyard. Behind it he set up a painted picture of the coast of Cuba. The Dunn Museum says he used newspaper reports to plan each battle.' },
          { h: 'Ships made of sheet metal', t: 'The museum says Amet built five or six model warships out of sheet metal. Each model was 3½ to 5½ feet long, at 1/70 the size of the real ship. The models stood for ships such as the USS Olympia, the USS New York and the USS Oregon. They had flags, smokestacks and gun turrets.' },
          { h: 'Smoke, flashes and waves', t: 'Smoke came from cotton soaked in camphor, lit by an electric wire. Small charges made flashes. Amet ran these effects from a board of electric switches that the camera could not see. Jets under the water and a large fan made waves.' },
          { h: 'A question about the Olympia', t: 'The real Olympia was Commodore George Dewey’s ship at Manila Bay, in the Philippines. It was not at Santiago, Cuba. The museum says Amet built its Olympia model for his war films. We do not know which film he used it in.' }
        ],
        dis: 'Sources disagree about the size of the tank. The Dunn Museum’s 2010 history says 18 by 24 feet. A 2020 Daily Herald article about the museum says 18 by 14 feet. Wikipedia says only that the models were filmed “in a bathtub.” We do not know which is right. Use the two buttons under the model to see both sizes.',
        r: ['D1', 'DH', 'WA', 'WS'],
        mc: [
          { q: 'Two sources give two different sizes for the tank. What should a careful reader do?', o: ['Say that the sources disagree', 'Choose the bigger number as the safe one', 'Add the numbers and divide by two', 'Trust whichever source was printed last'], a: 0, why: 'When sources disagree and you cannot check, the honest answer is to say so.' },
          { q: 'What were Amet’s model ships made of?', o: ['Carved wood', 'Thick cardboard', 'Sheet metal', 'Poured concrete'], a: 2, why: 'The Dunn Museum says the models were sheet metal, 3½ to 5½ feet long.' }
        ],
        wq: []
      },
      { id: 'film', nav: 'Film it', h: 'Film the battle', dq: 'What does the camera see, and what does it leave out?',
        blocks: [
          { h: 'Your turn behind the camera', t: 'A film shows only what is inside the frame. The person with the camera chooses the frame. Try it. Choose a spot for the camera. Move a ship. Make smoke. Then roll the camera and look at your film.' },
          { h: 'What we do not know', t: 'No source we found says how Amet moved the models across the water. In this activity you slide the ship yourself.' }
        ],
        r: ['D1'],
        mc: [{ q: 'Why does a low, close camera make a model look more like a real ship?', o: ['It makes the film run at a much slower speed', 'It turns the grey metal a darker shade on film', 'It lets the camera record the sound of waves', 'It hides the tank’s edge and the yard'], a: 3, why: 'From low and close, the frame holds only water, ships and the painted coast. Nothing shows how small they are.' }],
        wq: [{ q: 'Look at your film. What did you keep out of the picture? Why?', s: ['I kept ... out of the picture because ...'] }]
      },
      { id: 'show', nav: 'The show', h: 'How the film reached a paying audience', dq: 'Who sold the films, and who paid to see them?',
        blocks: [
          { h: 'Films were sold by the foot', t: 'In 1898 there were no movie theaters. A showman bought a projector and some films and carried them from town to town. Films were priced by length. An advertisement of July 2, 1898 offered “Bombardment of Matanzas,” 100 feet long, for $30, and a 50-foot film for $15.' },
          { h: 'An agent in Chicago', t: 'The advertisement was signed by W. B. Moore, an agent at 225 Dearborn Street in Chicago, for the American War Film Company. It does not name Amet. It does offer the Magniscope for sale. The film historian Charles Musser lists these films as Amet’s.' },
          { h: 'On the road', t: 'Musser writes that a Magniscope began showing war scenes at the Clark Street Museum in Chicago on May 2, 1898, and stayed into the fall. He says it is not known whether Spoor ran it. In the fall of 1898 a well-known travelling showman, Lyman Howe, showed Amet’s battle films. Howe ended that part of his show with “Bombardment of Matanzas.”' },
          { h: 'At home in Waukegan', t: 'On Monday evening, November 14, 1898, an “Amet Magniscope Entertainment” was held at the First Congregational Church in Waukegan. Adults paid 25 cents and children paid 15 cents.' },
          { h: 'Great Lakes, 1911', t: 'The Dunn Museum says Amet was asked to show his “war movies” at the opening of the naval training station at Great Lakes in 1911.' }
        ],
        dis: 'What we could not find: no source we opened says that the war films were shown at the Phoenix Opera House.',
        r: ['C2', 'MU', 'WG', 'D2', 'D1'],
        mc: [{ q: 'Who bought most Magniscopes and the films to show on them?', o: ['Officers at the U.S. Navy’s schools', 'Travelling showmen', 'Owners of the big city newspapers', 'Teachers in the public high schools'], a: 1, why: 'The Dunn Museum says Amet sold at least 200 Magniscopes, mostly to travelling showmen.' }],
        wq: []
      },
      { id: 'source', nav: 'Read the ad', h: 'Read the source', dq: 'What did the seller want a showman to believe?',
        blocks: [
          { h: 'Source A: an ad for showmen', t: 'This advertisement ran in The New York Clipper on July 16, 1898. The Clipper was a newspaper for people in show business. The ad was written to sell films to showmen. The Battle of Santiago had happened 13 days before.' },
          { h: 'Source B: an ad for neighbors', t: 'This advertisement ran in the Waukegan Weekly Gazette on November 11, 1898. It was written to sell tickets to people in Waukegan, the town where the films were made.' }
        ],
        aLabel: 'Source A. The New York Clipper, July 16, 1898',
        aRead: 'Read it in plain type',
        aText: ['WAR FILMS.', 'Naval Battles taken with Telescopic Lens, Marvel of the Present Century.', 'BOMBARDMENT OF MATANZAS. Flagship “New York,” Monitor “Puritan” and Spanish batteries in full action.', 'FLAGSHIP NEW YORK under way, firing broadside at Cabanas. Spanish fort vigorously returning the fire.', 'DYNAMITE CRUISER VESUVIUS in action; creates sensation of an earthquake at Santiago, with her shells containing 200 pounds of gun cotton.', 'SPANISH FLEET DESTROYED. Cruiser Vizcaya under heavy fire, beached and burned. Fine smoke and water effect, shells bursting in air and in the water, combined make these films the greatest money makers on the market.', 'FOR SALE ONLY BY AMERICAN WAR FILM CO. or their authorized agents in London, Paris and Chicago. Send for descriptive circulars. Many other new films. MAGNISCOPE, a combined Stereopticon and Moving Picture Machine; best machine on the market.', 'W. B. MOORE, Agent, 225 Dearborn St., Chicago, Ill.'],
        aMore: 'Two weeks earlier, on July 2, the same agent ran a longer ad for one of these films. It said: “The new TELESCOPIC LENS is a triumph of modern photography. It is possible to obtain accurate pictures at very long range.” It also said: “600 feet of this engagement was taken and it has been cut down to 100 feet.”',
        bLabel: 'Source B. Waukegan Weekly Gazette, November 11, 1898',
        bNote: 'Set in type from the newspaper. Not the original page.',
        bText: ['See Something Fine!', 'REALISTIC PICTORIAL INTERPRETATIONS OF THE', 'WAR! ...AND OTHER... PICTURES', 'AMET', 'Magniscope Entertainment,', 'FIRST CONGREGATIONAL CHURCH.', 'MONDAY, EVEN’G NOV. 14,', 'EIGHT O’CLOCK P. M.', 'Don’t Miss the Opportunity!', 'Admission—Adults ... 25c', 'Admission—Children ... 15c'],
        words: [['telescopic lens', 'a lens that makes far things look near'], ['engagement', 'here, a fight between ships or armies'], ['interpretation', 'one person’s way of showing or explaining something'], ['genuine', 'real; not a copy']],
        wordsH: 'Words to know',
        steps: ['Who wrote it?', 'Who was it written for?', 'What does it want the reader to do?', 'What does it not say?'],
        stepsH: 'Four questions for any source',
        hist: 'What a historian says: Charles Musser writes that advertisements like Source A “strongly implied” that the films showed real battles.',
        r: ['C16', 'C2', 'WG', 'D2', 'MU', 'WS'],
        mc: [
          { q: 'In Source A, what do the words “taken with Telescopic Lens” suggest to a showman?', o: ['The ships were small models in a water tank', 'The films were drawings by an artist', 'A camera filmed real ships from far away', 'The battles took place late at night'], a: 2, why: 'A telescopic lens is for things far away. The words suggest a camera at a real battle.' },
          { q: 'Source B calls the films “realistic pictorial interpretations of the war.” What does “interpretations” suggest?', o: ['The pictures are one person’s version', 'The pictures were taken by Navy sailors', 'The pictures came by ship from Havana', 'The pictures have Spanish words on them'], a: 0, why: 'An interpretation is someone’s way of showing an event. The word does not claim a camera was at the battle.' }
        ],
        wq: [
          { q: 'Find one phrase in Source A that makes the films sound real. Copy it. Why would a seller use these words?', s: ['The phrase is “...”.', 'A seller would use these words because ...'] },
          { q: 'Source A says “taken with Telescopic Lens.” Source B says “realistic pictorial interpretations.” Why might the words be different in Waukegan?', s: ['The words may be different in Waukegan because ...'] }
        ]
      },
      { id: 'news', nav: 'Is it news?', h: 'Is it news?', dq: 'Is a fake battle film news?',
        blocks: [
          { h: 'Next to yellow journalism', t: 'In Chapter 1 you read about yellow journalism. That is news written to shock and to sell, with little care for checking facts. Some of what those newspapers printed was accurate, some was exaggerated and some was false. Amet’s films came out the same summer. The museum says he planned them from newspaper reports.' },
          { h: 'Did people believe the films?', t: 'We do not know. We found no letter or review from 1898 in which a viewer says what he or she believed. The Dunn Museum calls the effects convincing. Charles Musser writes that the flicker of early projectors helped hide some signs that the films were staged. Neither statement tells us what one person in a seat thought.' }
        ],
        fig: 'yellow',
        link: 'Open Chapter 1: Cuba and the rise of yellow journalism',
        casesH: 'Two cases. Read both before you decide.',
        cases: [
          { h: 'The case that the films informed people', p: ['The battles were real. The Spanish fleet really was destroyed near Santiago on July 3, 1898.', 'The museum says Amet built his scenes from newspaper reports of the battles.', 'No camera filmed the real sea fights. Without a staged film, people had only words and drawings.', 'In Waukegan the films were sold openly as “interpretations,” not as the real thing.', 'A model can teach. A viewer could see how the ships moved and fired from far away.'] },
          { h: 'The case that the films misled people', p: ['The trade ads said the battles were “taken with Telescopic Lens.” No lens took them at sea.', 'The ad promised “accurate pictures at very long range” of a fight that was staged.', 'A historian says such ads strongly implied real battles. Showmen could repeat that to a crowd.', 'A viewer in a dark hall had no way to check what was on the screen.', 'The filmmaker chose every detail. He could make a battle look cleaner than it was.'] }
        ],
        sortH: 'Sort it: evidence for which case?',
        sortD: 'Put each piece of evidence under the case it supports best. Then press Check.',
        sortCols: ['Informed people', 'Misled people'],
        sort: [
          { t: 'The Waukegan ad called the films “interpretations.”', c: 0 },
          { t: 'The trade ad said “taken with Telescopic Lens.”', c: 1 },
          { t: 'Amet planned the scenes from newspaper reports.', c: 0 },
          { t: 'The trade ad said “accurate pictures at very long range.”', c: 1 },
          { t: 'No camera filmed the real sea battles.', c: 0 },
          { t: 'Flicker on the screen hid signs that the film was staged.', c: 1 }
        ],
        sortWhy: 'Three items give reasons a staged film could still tell people something true. Three show ways the films or the ads could give a false idea.',
        r: ['CH', 'D1', 'MU', 'C16', 'C2', 'WG', 'WS'],
        mc: [{ q: 'Which fact best supports the case that the films informed people?', o: ['The trade ad named a new telescopic lens', 'The low camera hid the edge of the tank', 'Showmen paid thirty dollars for one film', 'Amet built the scenes from news reports'], a: 3, why: 'If the scenes followed reports of real battles, a viewer could learn something true from them.' }],
        wq: [
          { q: 'Is a fake battle film news? Choose yes, no, or partly. Give one reason. Then say what the other side would answer.', s: ['I think the film was / was not / was partly news because ...', 'The other side would say ...'] },
          { q: 'How is Amet’s film like a yellow-journalism headline? How is it different?', s: ['It is like a headline because ...', 'It is different because ...'] }
        ]
      },
      { id: 'next', nav: 'What next', h: 'What happened next', dq: 'What is left of the backyard war?',
        blocks: [
          { h: 'Edison’s lawyers', t: 'Thomas Edison sued Amet and other film makers. The sources tell the result in different ways. The Dunn Museum says the lawsuit meant Amet could no longer make the Magniscope. Charles Musser writes that Amet fought the suit and that it never came to a hearing. Wikipedia says Amet stopped making the Magniscope in 1900 and sold his share to Spoor.' },
          { h: 'Spoor and Essanay', t: 'In 1907 George Spoor and the cowboy actor G. M. “Bronco Billy” Anderson founded Essanay Studios in Chicago.' },
          { h: 'Amet goes west', t: 'Amet moved to California and kept inventing. The museum’s own two histories give two dates for the move: “around 1904” and “sometime after 1913.” He died at Redondo Beach, California, in August 1948. He was 87.' },
          { h: 'What survives', t: 'Most of Amet’s films are lost. The Dunn Museum shows about 20 seconds of film that it identifies as his “Battle of Santiago Bay.” One list of silent films says a print of “Bombardment of Matanzas” exists, but it does not say where. The museum, now in Libertyville, keeps the Olympia model, a Magniscope and photographs of Amet at work.' },
          { h: 'The house', t: 'In 2010 the museum wrote that Amet’s house at 421 North Avenue was still standing. The small laboratory behind it was torn down in 1966.' }
        ],
        dis: 'Why there is no photograph of the tank here: the Dunn Museum holds an 1898 photograph of Amet standing beside his tank. We could not confirm that we may copy it, so we built a model for you to turn. You can see the photograph on the museum’s history blog.',
        r: ['D2', 'MU', 'WA', 'D1', 'SE', 'DH'],
        mc: [{ q: 'Where is one of Amet’s model ships kept today?', o: ['The Smithsonian in Washington, D.C.', 'The Dunn Museum in Libertyville', 'The Field Museum in Chicago, Illinois', 'The Navy’s museum at Great Lakes'], a: 1, why: 'The Dunn Museum of Lake County keeps the model of the Olympia.' }],
        orderH: 'Put it in order',
        orderD: 'Put these five events in order, from first to last. Use the arrows. Then press Check.',
        order: ['The battleship Maine blows up in Havana harbor.', 'The United States declares war on Spain.', 'A Spanish fleet is destroyed near Santiago, Cuba.', 'A trade ad offers the film “Spanish Fleet Destroyed.”', 'Amet’s war pictures are shown at a church in Waukegan.'],
        orderStart: [3, 0, 4, 2, 1],
        orderWhy: 'February 15, April 25, July 3, July 16 and November 14, all in 1898.',
        wq: []
      }
    ],
    labels: { tank: 'Tank of water', back: 'Painted coast of Cuba', ship: 'Sheet-metal ship', cam: 'Camera', board: 'Switch board', fan: 'Fan for waves', pole: 'Pole, 6 feet tall' },
    guess: 'What is from the sources: the tank, the painted coast, sheet-metal ships 3½ to 5½ feet long, smoke, a switch board, a fan. What is our guess: every colour, the shape of each object, and where each thing stood in the yard.'
  },
  es: {
    title: 'La guerra en un tanque del patio',
    deck: 'Waukegan, 1898. Una película de una batalla naval, hecha detrás de una casa en North Avenue.',
    opening: 'En 1898 Estados Unidos peleó una guerra contra España. Casi todas las batallas en el mar ocurrieron lejos de cualquier cámara. Aun así, ese verano los empresarios de espectáculos podían comprar películas de las batallas navales. Algunas de esas películas se hicieron en Waukegan, en un tanque de agua detrás de la casa de un inventor.',
    question: '¿Es noticia una película de una batalla fingida?',
    skill: 'Destreza: leer una fuente',
    skillNote: 'Vas a leer dos anuncios reales de 1898. Vas a preguntar quién los escribió, para quién eran y qué querían que creyera el lector.',
    start: 'Empieza en la estación 1',
    stations: [
      { id: 'waukegan', nav: 'Waukegan', h: 'Waukegan, 1898, y el Magniscope', dq: '¿Por qué un inventor de Waukegan empezó a hacer películas?',
        blocks: [
          { h: 'Un inventor en North Avenue', t: 'Edward Amet vivía en el 421 de North Avenue, en Waukegan. Nació en 1860 y murió en 1948. Era ingeniero eléctrico y se llamaba a sí mismo «inventor consultor».' },
          { h: 'Una persona a la vez', t: 'En 1894 Amet vio en Chicago el Kinetoscopio de Thomas Edison. Era una caja con un agujero pequeño. Una sola persona a la vez miraba por él y veía una imagen en movimiento. Amet quería proyectar la imagen en una pared para que toda una sala la viera junta.' },
          { h: 'El Magniscope', t: 'Amet construyó un proyector y lo llamó Magniscope. El Museo Dunn dice que lo terminó a finales de 1894. Una persona lo hacía girar con una manivela. Su luz podía ser eléctrica o de gas, así que funcionaba en pueblos sin electricidad. Los Magniscope se fabricaron en la Electrical Recording Scale Company de Waukegan entre 1895 y 1899, más o menos. Cada uno se vendía por 100 dólares. El museo dice que Amet vendió al menos 200, sobre todo a empresarios ambulantes.' },
          { h: 'Un socio', t: 'George K. Spoor ayudaba a dirigir la Phoenix Opera House de Waukegan en 1894. Años después, Spoor dijo que Amet le pidió dinero para terminar la máquina. Los historiadores no están de acuerdo en que Spoor la pagara. La mayoría está de acuerdo en que Spoor dirigió más tarde el negocio de películas de Amet.' },
          { h: 'Un proyector necesita películas', t: 'Un empresario con un proyector nuevo necesitaba algo que mostrar. Había pocas películas a la venta. Por eso Amet también hizo películas. Las primeras duraban dos o tres minutos: un desfile, un paseo en trineo, un carro de bomberos, cerdos premiados en la feria del condado.' }
        ],
        dis: 'Las fuentes no coinciden. El Museo Dunn dice que el Magniscope pesaba unas 90 libras. Wikipedia dice que unas 70 libras.',
        mc: [{ q: '¿Qué podía hacer el Magniscope que el Kinetoscopio de Edison no podía?', o: ['Grabar el sonido junto con la imagen', 'Mostrar una película a toda una sala', 'Tomar imágenes en movimiento a todo color', 'Enviar imágenes por un cable de teléfono'], why: 'El Kinetoscopio dejaba mirar a una sola persona por un agujero pequeño. El Magniscope proyectaba la imagen en una pared para un grupo.' }],
        wq: []
      },
      { id: 'nocamera', nav: 'Sin cámara', h: 'Por qué no hubo cámaras en las batallas reales', dq: 'Si nadie filmó las batallas, ¿qué mostraban las películas?',
        blocks: [
          { h: 'Una guerra rápida y lejana', t: 'El acorazado Maine explotó en el puerto de La Habana el 15 de febrero de 1898. Estados Unidos le declaró la guerra a España el 25 de abril. El 1 de mayo una flota estadounidense ganó una batalla en la bahía de Manila, en Filipinas. El 3 de julio otra flota estadounidense destruyó una flota española cerca de Santiago de Cuba. Los combates terminaron el 12 de agosto.' },
          { h: 'La gente quería verla', t: 'Las funciones de cine con boleto tenían apenas unos tres años. La gente había leído sobre la guerra en los periódicos. Ahora muchos querían verla en movimiento.' },
          { h: 'Las cámaras no podían acercarse', t: 'Las cámaras de 1898 eran grandes. Un camarógrafo, Billy Bitzer, escribió que su cámara funcionaba con un motor y más de dos mil libras de baterías. Los cañones nuevos disparaban desde lejos, así que los equipos de filmación tenían que quedarse muy atrás. Un historiador del cine escribe que no se hicieron películas de los combates en Cuba. Los equipos filmaron soldados marchando, barcos saliendo del puerto y la vida en los campamentos.' },
          { h: 'Amet pregunta y le dicen que no', t: 'El Museo Dunn dice que Amet «supuestamente» le pidió permiso al Departamento de Guerra de Estados Unidos para ir a Cuba y filmar las batallas. La respuesta fue no. La palabra «supuestamente» quiere decir que el museo no está seguro de que la historia sea cierta.' },
          { h: 'Entonces las compañías actuaron las batallas', t: 'Varias compañías de cine representaron la guerra y vendieron las películas. Los historiadores nombran a Lubin, Biograph, Edison, Vitagraph y Amet. Vitagraph filmó barcos pequeños de modelo para su «Batalla de la bahía de Manila». Amet hizo algo parecido en Waukegan, a mayor escala.' }
        ],
        figNote: 'Una fotografía real de la bahía de Manila. Se tomó después de la batalla, no durante ella.',
        mc: [{ q: 'Según esta estación, ¿por qué no hubo películas de los combates reales en Cuba?', o: ['La Marina compró todas las películas y las guardó', 'El cine no se inventó hasta después de la guerra', 'Los periódicos pagaron a los equipos por no ir', 'Cámaras muy pesadas y cañones de largo alcance'], why: 'Una cámara necesitaba más de dos mil libras de baterías, y los cañones de largo alcance mantenían lejos a los equipos.' }],
        wq: [{ q: 'La gente ya podía leer sobre la guerra en el periódico. ¿Por qué crees que también quería verla en una pantalla?', s: ['Creo que la gente quería ver la guerra porque ...'] }]
      },
      { id: 'tank', nav: 'El tanque', h: 'El tanque del patio', dq: '¿Cómo se hace una batalla naval detrás de una casa?',
        blocks: [
          { h: 'Un tanque poco profundo y una costa pintada', t: 'En 1898 Amet construyó en su patio un tanque de agua poco profundo. Detrás puso una pintura de la costa de Cuba. El Museo Dunn dice que usó las noticias de los periódicos para planear cada batalla.' },
          { h: 'Barcos de lámina de metal', t: 'El museo dice que Amet construyó cinco o seis barcos de guerra de modelo con lámina de metal. Cada modelo medía de 3½ a 5½ pies de largo, a 1/70 del tamaño del barco real. Los modelos representaban barcos como el USS Olympia, el USS New York y el USS Oregon. Tenían banderas, chimeneas y torres de cañones.' },
          { h: 'Humo, destellos y olas', t: 'El humo salía de algodón empapado en alcanfor, encendido con un alambre eléctrico. Unas cargas pequeñas hacían destellos. Amet manejaba estos efectos desde un tablero de interruptores eléctricos que la cámara no podía ver. Unos chorros bajo el agua y un ventilador grande hacían las olas.' },
          { h: 'Una pregunta sobre el Olympia', t: 'El Olympia real fue el barco del comodoro George Dewey en la bahía de Manila, en Filipinas. No estuvo en Santiago de Cuba. El museo dice que Amet construyó su modelo del Olympia para sus películas de guerra. No sabemos en qué película lo usó.' }
        ],
        dis: 'Las fuentes no coinciden en el tamaño del tanque. La historia del Museo Dunn de 2010 dice 18 por 24 pies. Un artículo del Daily Herald de 2020 sobre el museo dice 18 por 14 pies. Wikipedia solo dice que los modelos se filmaron «en una bañera». No sabemos cuál es correcto. Usa los dos botones debajo del modelo para ver los dos tamaños.',
        mc: [
          { q: 'Dos fuentes dan dos tamaños distintos para el tanque. ¿Qué debe hacer un lector cuidadoso?', o: ['Decir que las fuentes no coinciden', 'Elegir el número mayor por ser más seguro', 'Sumar los números y dividir entre dos', 'Confiar en la fuente que se imprimió al final'], why: 'Cuando las fuentes no coinciden y no puedes comprobarlo, lo honesto es decirlo.' },
          { q: '¿De qué estaban hechos los barcos de modelo de Amet?', o: ['Madera tallada', 'Cartón muy grueso', 'Lámina de metal', 'Concreto vaciado'], why: 'El Museo Dunn dice que los modelos eran de lámina de metal y medían de 3½ a 5½ pies de largo.' }
        ],
        wq: []
      },
      { id: 'film', nav: 'Fílmala', h: 'Filma la batalla', dq: '¿Qué ve la cámara y qué deja afuera?',
        blocks: [
          { h: 'Tu turno detrás de la cámara', t: 'Una película muestra solo lo que está dentro del cuadro. La persona que tiene la cámara elige el cuadro. Pruébalo. Elige un lugar para la cámara. Mueve un barco. Haz humo. Después echa a andar la cámara y mira tu película.' },
          { h: 'Lo que no sabemos', t: 'Ninguna fuente que encontramos dice cómo movía Amet los modelos sobre el agua. En esta actividad tú deslizas el barco.' }
        ],
        mc: [{ q: '¿Por qué una cámara baja y cercana hace que un modelo se parezca más a un barco real?', o: ['Hace que la película corra a una velocidad menor', 'Vuelve más oscuro el metal gris en la película', 'Permite que la cámara grabe el sonido de las olas', 'Esconde el borde del tanque y el patio'], why: 'Desde abajo y de cerca, en el cuadro solo caben el agua, los barcos y la costa pintada. Nada muestra lo pequeños que son.' }],
        wq: [{ q: 'Mira tu película. ¿Qué dejaste fuera de la imagen? ¿Por qué?', s: ['Dejé ... fuera de la imagen porque ...'] }]
      },
      { id: 'show', nav: 'La función', h: 'Cómo llegó la película a un público que pagaba', dq: '¿Quién vendía las películas y quién pagaba por verlas?',
        blocks: [
          { h: 'Las películas se vendían por pies', t: 'En 1898 no había salas de cine. Un empresario compraba un proyector y algunas películas y los llevaba de pueblo en pueblo. El precio de una película dependía de su largo. Un anuncio del 2 de julio de 1898 ofrecía «Bombardment of Matanzas», de 100 pies de largo, por 30 dólares, y una película de 50 pies por 15 dólares.' },
          { h: 'Un agente en Chicago', t: 'El anuncio lo firmaba W. B. Moore, un agente en el 225 de Dearborn Street, en Chicago, para la American War Film Company. No nombra a Amet. Sí ofrece el Magniscope a la venta. El historiador del cine Charles Musser cuenta estas películas entre las de Amet.' },
          { h: 'De gira', t: 'Musser escribe que un Magniscope empezó a mostrar escenas de guerra en el Clark Street Museum de Chicago el 2 de mayo de 1898 y siguió hasta el otoño. Dice que no se sabe si Spoor lo manejaba. En el otoño de 1898 un conocido empresario ambulante, Lyman Howe, mostró las películas de batallas de Amet. Howe terminaba esa parte de su función con «Bombardment of Matanzas».' },
          { h: 'En casa, en Waukegan', t: 'La noche del lunes 14 de noviembre de 1898 hubo una «Amet Magniscope Entertainment» en la First Congregational Church de Waukegan. Los adultos pagaban 25 centavos y los niños 15 centavos.' },
          { h: 'Great Lakes, 1911', t: 'El Museo Dunn dice que a Amet le pidieron mostrar sus «películas de guerra» en la inauguración de la estación de entrenamiento naval de Great Lakes, en 1911.' }
        ],
        dis: 'Lo que no pudimos encontrar: ninguna fuente que abrimos dice que las películas de guerra se mostraran en la Phoenix Opera House.',
        mc: [{ q: '¿Quiénes compraron la mayoría de los Magniscope y las películas para mostrar en ellos?', o: ['Oficiales de las escuelas de la Marina', 'Empresarios ambulantes', 'Dueños de los periódicos de las ciudades', 'Maestros de las escuelas públicas'], why: 'El Museo Dunn dice que Amet vendió al menos 200 Magniscope, sobre todo a empresarios ambulantes.' }],
        wq: []
      },
      { id: 'source', nav: 'Lee el anuncio', h: 'Lee la fuente', dq: '¿Qué quería el vendedor que creyera un empresario?',
        blocks: [
          { h: 'Fuente A: un anuncio para empresarios', t: 'Este anuncio salió en The New York Clipper el 16 de julio de 1898. El Clipper era un periódico para la gente del mundo del espectáculo. El anuncio se escribió para vender películas a los empresarios. La batalla de Santiago había ocurrido 13 días antes.' },
          { h: 'Fuente B: un anuncio para los vecinos', t: 'Este anuncio salió en el Waukegan Weekly Gazette el 11 de noviembre de 1898. Se escribió para vender boletos a la gente de Waukegan, el pueblo donde se hicieron las películas.' }
        ],
        aLabel: 'Fuente A. The New York Clipper, 16 de julio de 1898',
        aRead: 'Léelo en letra clara (en español)',
        aText: ['PELÍCULAS DE GUERRA.', 'Batallas navales tomadas con lente telescópico, maravilla del siglo presente.', 'BOMBARDEO DE MATANZAS. El buque insignia «New York», el monitor «Puritan» y las baterías españolas en plena acción.', 'EL BUQUE INSIGNIA NEW YORK en marcha, disparando una andanada contra Cabañas. El fuerte español responde al fuego con vigor.', 'EL CRUCERO DINAMITERO VESUVIUS en acción; crea la sensación de un terremoto en Santiago, con sus proyectiles que contienen 200 libras de algodón pólvora.', 'LA FLOTA ESPAÑOLA DESTRUIDA. El crucero Vizcaya bajo fuego intenso, varado y quemado. Buen efecto de humo y agua, proyectiles que estallan en el aire y en el agua; todo junto hace de estas películas las que más dinero dan en el mercado.', 'A LA VENTA SOLO POR LA AMERICAN WAR FILM CO. o sus agentes autorizados en Londres, París y Chicago. Pida las circulares descriptivas. Muchas otras películas nuevas. MAGNISCOPE, una máquina que une estereopticón y proyector de imágenes en movimiento; la mejor máquina del mercado.', 'W. B. MOORE, agente, 225 Dearborn St., Chicago, Ill.'],
        aNote: 'Traducción nuestra. El anuncio original está en inglés.',
        aMore: 'Dos semanas antes, el 2 de julio, el mismo agente publicó un anuncio más largo de una de estas películas. Decía (traducción nuestra): «El nuevo LENTE TELESCÓPICO es un triunfo de la fotografía moderna. Es posible obtener imágenes exactas a muy larga distancia». También decía: «Se tomaron 600 pies de este combate y se han reducido a 100 pies».',
        bLabel: 'Fuente B. Waukegan Weekly Gazette, 11 de noviembre de 1898',
        bNote: 'Compuesto en letra de imprenta a partir del periódico, y traducido por nosotros. No es la página original.',
        bText: ['¡Vea algo magnífico!', 'INTERPRETACIONES PICTÓRICAS REALISTAS DE LA', '¡GUERRA! ...Y OTRAS... IMÁGENES', 'AMET', 'Función de Magniscope,', 'FIRST CONGREGATIONAL CHURCH.', 'LUNES 14 DE NOV., POR LA NOCHE,', 'A LAS OCHO P. M.', '¡No pierda la oportunidad!', 'Entrada—Adultos ... 25c', 'Entrada—Niños ... 15c'],
        words: [['lente telescópico (telescopic lens)', 'un lente que hace que lo lejano se vea cerca'], ['combate (engagement)', 'aquí, una pelea entre barcos o ejércitos'], ['interpretación (interpretation)', 'la manera en que una persona muestra o explica algo'], ['genuino (genuine)', 'real; no es una copia']],
        wordsH: 'Palabras clave',
        steps: ['¿Quién lo escribió?', '¿Para quién se escribió?', '¿Qué quiere que haga el lector?', '¿Qué no dice?'],
        stepsH: 'Cuatro preguntas para cualquier fuente',
        hist: 'Lo que dice un historiador: Charles Musser escribe que anuncios como la Fuente A daban a entender con fuerza que las películas mostraban batallas reales.',
        mc: [
          { q: 'En la Fuente A, ¿qué le sugieren a un empresario las palabras «tomadas con lente telescópico»?', o: ['Los barcos eran modelos pequeños en un tanque', 'Las películas eran dibujos de un artista', 'Una cámara filmó barcos reales desde lejos', 'Las batallas ocurrieron muy tarde en la noche'], why: 'Un lente telescópico sirve para cosas lejanas. Las palabras sugieren una cámara en una batalla real.' },
          { q: 'La Fuente B llama a las películas «interpretaciones pictóricas realistas de la guerra». ¿Qué sugiere «interpretaciones»?', o: ['Las imágenes son la versión de una persona', 'Las imágenes las tomaron marineros de la Marina', 'Las imágenes llegaron en barco desde La Habana', 'Las imágenes tienen palabras en español escritas'], why: 'Una interpretación es la manera en que alguien muestra un hecho. La palabra no afirma que hubiera una cámara en la batalla.' }
        ],
        wq: [
          { q: 'Busca en la Fuente A una frase que haga que las películas parezcan reales. Cópiala. ¿Por qué usaría esas palabras un vendedor?', s: ['La frase es «...».', 'Un vendedor usaría esas palabras porque ...'] },
          { q: 'La Fuente A dice «tomadas con lente telescópico». La Fuente B dice «interpretaciones pictóricas realistas». ¿Por qué podrían ser distintas las palabras en Waukegan?', s: ['Las palabras podrían ser distintas en Waukegan porque ...'] }
        ]
      },
      { id: 'news', nav: '¿Es noticia?', h: '¿Es noticia?', dq: '¿Es noticia una película de una batalla fingida?',
        blocks: [
          { h: 'Junto al periodismo amarillo', t: 'En el Capítulo 1 leíste sobre el periodismo amarillo. Son noticias escritas para impactar y vender, con poco cuidado por comprobar los hechos. Parte de lo que publicaban esos periódicos era exacto, parte era exagerado y parte era falso. Las películas de Amet salieron ese mismo verano. El museo dice que las planeó a partir de las noticias de los periódicos.' },
          { h: '¿La gente creyó las películas?', t: 'No lo sabemos. No encontramos ninguna carta ni reseña de 1898 en la que un espectador diga qué creyó. El Museo Dunn dice que los efectos eran convincentes. Charles Musser escribe que el parpadeo de los primeros proyectores ayudaba a esconder algunas señales de que las películas eran actuadas. Ninguna de las dos afirmaciones nos dice qué pensó una persona en su asiento.' }
        ],
        link: 'Abre el Capítulo 1: Cuba y el auge del periodismo amarillo',
        casesH: 'Dos argumentos. Lee los dos antes de decidir.',
        cases: [
          { h: 'El argumento de que las películas informaron a la gente', p: ['Las batallas fueron reales. La flota española de verdad fue destruida cerca de Santiago el 3 de julio de 1898.', 'El museo dice que Amet armó sus escenas a partir de las noticias de las batallas.', 'Ninguna cámara filmó los combates reales en el mar. Sin una película actuada, la gente solo tenía palabras y dibujos.', 'En Waukegan las películas se vendieron abiertamente como «interpretaciones», no como algo real.', 'Un modelo puede enseñar. Un espectador podía ver cómo se movían y disparaban los barcos desde lejos.'] },
          { h: 'El argumento de que las películas engañaron a la gente', p: ['Los anuncios comerciales decían que las batallas fueron «tomadas con lente telescópico». Ningún lente las tomó en el mar.', 'El anuncio prometía «imágenes exactas a muy larga distancia» de un combate que fue actuado.', 'Un historiador dice que esos anuncios daban a entender batallas reales. Los empresarios podían repetirlo ante el público.', 'Un espectador en una sala oscura no tenía cómo comprobar lo que había en la pantalla.', 'El cineasta eligió cada detalle. Podía hacer que una batalla se viera más limpia de lo que fue.'] }
        ],
        sortH: 'Clasifica: ¿evidencia para cuál argumento?',
        sortD: 'Pon cada evidencia debajo del argumento que mejor apoya. Luego presiona Revisar.',
        sortCols: ['Informaron', 'Engañaron'],
        sort: [
          { t: 'El anuncio de Waukegan llamó a las películas «interpretaciones».' },
          { t: 'El anuncio comercial decía «tomadas con lente telescópico».' },
          { t: 'Amet planeó las escenas a partir de las noticias de los periódicos.' },
          { t: 'El anuncio comercial decía «imágenes exactas a muy larga distancia».' },
          { t: 'Ninguna cámara filmó las batallas reales en el mar.' },
          { t: 'El parpadeo de la pantalla escondía señales de que la película era actuada.' }
        ],
        sortWhy: 'Tres evidencias dan razones por las que una película actuada podía decir algo cierto. Tres muestran maneras en que las películas o los anuncios podían dar una idea falsa.',
        mc: [{ q: '¿Qué hecho apoya mejor el argumento de que las películas informaron a la gente?', o: ['El anuncio comercial nombraba un lente telescópico', 'La cámara baja escondía el borde del tanque', 'Los empresarios pagaban treinta dólares por una', 'Amet armó las escenas con las noticias'], why: 'Si las escenas seguían las noticias de batallas reales, un espectador podía aprender algo cierto de ellas.' }],
        wq: [
          { q: '¿Es noticia una película de una batalla fingida? Elige sí, no o en parte. Da una razón. Luego di qué contestaría el otro lado.', s: ['Creo que la película sí era / no era / era en parte noticia porque ...', 'El otro lado diría ...'] },
          { q: '¿En qué se parece la película de Amet a un titular del periodismo amarillo? ¿En qué es distinta?', s: ['Se parece a un titular porque ...', 'Es distinta porque ...'] }
        ]
      },
      { id: 'next', nav: 'Después', h: 'Qué pasó después', dq: '¿Qué queda de la guerra del patio?',
        blocks: [
          { h: 'Los abogados de Edison', t: 'Thomas Edison demandó a Amet y a otros fabricantes de películas. Las fuentes cuentan el resultado de maneras distintas. El Museo Dunn dice que por la demanda Amet ya no pudo fabricar el Magniscope. Charles Musser escribe que Amet peleó la demanda y que nunca llegó a una audiencia. Wikipedia dice que Amet dejó de fabricar el Magniscope en 1900 y le vendió su parte a Spoor.' },
          { h: 'Spoor y Essanay', t: 'En 1907 George Spoor y el actor vaquero G. M. «Bronco Billy» Anderson fundaron los Essanay Studios en Chicago.' },
          { h: 'Amet se va al oeste', t: 'Amet se mudó a California y siguió inventando. Las dos historias del propio museo dan dos fechas para la mudanza: «alrededor de 1904» y «algún tiempo después de 1913». Murió en Redondo Beach, California, en agosto de 1948. Tenía 87 años.' },
          { h: 'Lo que queda', t: 'La mayoría de las películas de Amet se perdieron. El Museo Dunn muestra unos 20 segundos de una película que identifica como su «Batalla de la bahía de Santiago». Una lista de películas mudas dice que existe una copia de «Bombardment of Matanzas», pero no dice dónde. El museo, que ahora está en Libertyville, guarda el modelo del Olympia, un Magniscope y fotografías de Amet trabajando.' },
          { h: 'La casa', t: 'En 2010 el museo escribió que la casa de Amet en el 421 de North Avenue seguía en pie. El pequeño laboratorio que había detrás fue demolido en 1966.' }
        ],
        dis: 'Por qué aquí no hay una fotografía del tanque: el Museo Dunn tiene una fotografía de 1898 de Amet de pie junto a su tanque. No pudimos confirmar que podamos copiarla, así que construimos un modelo que puedes girar. Puedes ver la fotografía en el blog de historia del museo.',
        mc: [{ q: '¿Dónde se guarda hoy uno de los barcos de modelo de Amet?', o: ['El Smithsonian, en Washington, D.C.', 'El Museo Dunn, en Libertyville', 'El Field Museum, en Chicago, Illinois', 'El museo de la Marina en Great Lakes'], why: 'El Museo Dunn del condado de Lake guarda el modelo del Olympia.' }],
        orderH: 'Ponlo en orden',
        orderD: 'Pon estos cinco hechos en orden, del primero al último. Usa las flechas. Luego presiona Revisar.',
        order: ['El acorazado Maine explota en el puerto de La Habana.', 'Estados Unidos le declara la guerra a España.', 'Una flota española es destruida cerca de Santiago de Cuba.', 'Un anuncio comercial ofrece la película «Spanish Fleet Destroyed».', 'Las imágenes de guerra de Amet se muestran en una iglesia de Waukegan.'],
        orderWhy: '15 de febrero, 25 de abril, 3 de julio, 16 de julio y 14 de noviembre, todos de 1898.',
        wq: []
      }
    ],
    labels: { tank: 'Tanque de agua', back: 'Costa de Cuba pintada', ship: 'Barco de lámina de metal', cam: 'Cámara', board: 'Tablero de interruptores', fan: 'Ventilador para las olas', pole: 'Poste de 6 pies de alto' },
    guess: 'Lo que viene de las fuentes: el tanque, la costa pintada, barcos de lámina de metal de 3½ a 5½ pies de largo, el humo, un tablero de interruptores, un ventilador. Lo que es suposición nuestra: todos los colores, la forma de cada objeto y el lugar de cada cosa en el patio.'
  }
};
