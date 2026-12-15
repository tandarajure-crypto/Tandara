/*
  TANDARA DIAGRAM ENGINE — COMMON STANDARD 2026-09-18
  Jedini zajednički tehnički motor za svih 5 HR + 5 EN + DE dijagrama.
  Rodoslovni podaci ne pripadaju ovom motoru.
  Funkcije: grane +/−, više brakova i djeca po majci, četveropoljska pretraga,
  zoom/pan, fullscreen, ispis, kartica osobe, HR/EN, N.G., privremeni zapisi
  nepoznatog spola te kći prenositeljica prezimena.
*/
(async () => {
  'use strict';

  // The public supplement patches #diagramData before it is parsed.
  if (window.tandaraPublicRecordsReady) await window.tandaraPublicRecordsReady;

  const dataEl = document.getElementById('diagramData');
  if (!dataEl) {
    console.error('TANDARA diagram: nedostaje #diagramData.');
    return;
  }

  let DATA;
  try {
    DATA = JSON.parse(dataEl.textContent);
  } catch (error) {
    console.error('TANDARA diagram: neispravni podaci dijagrama.', error);
    return;
  }

  // Central photo registry: each image is keyed by the person's unique genealogy code.
  // Public diagrams receive only the public mapping; the private site receives the combined mapping.
  const registeredByCode = {
  "3.1.1.1.4.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/trosic.jpg",
      "alt": "Marijan Jozin",
      "caption": "Marijan Jozin",
      "altEn": "Marijan, son of Jozo",
      "captionEn": "Marijan, son of Jozo",
      "altDe": "Marijan, Sohn von Jozo",
      "captionDe": "Marijan, Sohn von Jozo"
    }
  ],
  "4.1.1.4.4.1.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/matinagrana/ante-marijanov.jpg",
      "alt": "Ante Marijanov",
      "caption": "Ante Marijanov",
      "altEn": "Ante",
      "captionEn": "Ante",
      "captionDe": "Ante",
      "altDe": "Ante"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/matinagrana/ante-marijanov2.jpg",
      "alt": "Ante Marijanov",
      "caption": "Ante Marijanov",
      "altEn": "Ante, son of Marijan",
      "captionEn": "Ante, son of Marijan",
      "altDe": "Ante, Sohn von Marijan",
      "captionDe": "Ante, Sohn von Marijan"
    }
  ],
  "4.1.1.4.4.1.2": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/matinagrana/dinko-marijanov.jpg",
      "alt": "Dinko Marijanov",
      "caption": "Dinko Marijanov",
      "altEn": "Dinko",
      "captionEn": "Dinko",
      "captionDe": "Dinko",
      "altDe": "Dinko"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/matinagrana/dinko-marijanov1.jpg",
      "alt": "Dinko Marijanov",
      "caption": "Dinko Marijanov",
      "altEn": "Dinko",
      "captionEn": "Dinko",
      "captionDe": "Dinko",
      "altDe": "Dinko"
    }
  ],
  "4.1.1.4.4.4": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/matinagrana/cvitanantin.jpg",
      "alt": "Fotografija Cvitan Antin",
      "caption": "Cvitan Antin",
      "altEn": "Photograph of Cvitan Antin",
      "captionEn": "Cvitan Antin"
    }
  ],
  "3.1.1.1.2.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/mirkomarkov1.jpg",
      "alt": "Putovnica Mirka Markova iz 1939.",
      "caption": "Putovnica iz 1939.",
      "altEn": "Mirko, son of Marko passport from 1939",
      "captionEn": "Passport from 1939",
      "captionDe": "Reisepass von 1939",
      "altDe": "Reisepass von 1939"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/mirkomarkov2.jpg",
      "alt": "Izvod iz matične knjige umrlih za Mirka Markova",
      "caption": "Izvod iz matične knjige umrlih",
      "altEn": "Extract from the death register for Mirko, son of Marko",
      "captionEn": "Extract from the death register",
      "captionDe": "Auszug aus dem Sterberegister",
      "altDe": "Auszug aus dem Sterberegister"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/mirkomarkov3.jpg",
      "alt": "Original osmrtnica Mirka Markova",
      "caption": "Original osmrtnica",
      "altEn": "Original death notice of Mirko, son of Marko",
      "captionEn": "Original death notice",
      "captionDe": "Todesanzeige im Original",
      "altDe": "Todesanzeige im Original"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/mirkomarkov4.jpg",
      "alt": "Mirko Markov",
      "caption": "Mirko Markov",
      "altEn": "Mirko, son of Marko",
      "captionEn": "Mirko, son of Marko",
      "captionDe": "Mirko, Sohn von Marko",
      "altDe": "Mirko, Sohn von Marko"
    }
  ],
  "3.1.1.1.2.1.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/milanmirkov.jpg",
      "alt": "Milan Mirkov",
      "caption": "Milan Mirkov",
      "altEn": "Milan Mirkov",
      "captionEn": "Milan Mirkov"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/milansarajevo.jpg",
      "caption": "Milan Mirkov",
      "captionEn": "Milan Mirkov",
      "alt": "Milan Mirkov",
      "altEn": "Milan Mirkov"
    }
  ],
  "3.1.1.1.4.1.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/nikolatrosic.jpg",
      "alt": "Nikola Marijanov",
      "caption": "Nikola Marijanov (1939.–2018.)",
      "altEn": "Nikola, son of Marijan",
      "captionEn": "Nikola, son of Marijan (1939–2018)",
      "altDe": "Nikola, Sohn von Marijan",
      "captionDe": "Nikola, Sohn von Marijan (1939–2018)"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/grobobiteljinikolemarijanova.jpg",
      "alt": "Nikola Marijanov i Marija Lukić",
      "caption": "Nikola Marijanov (1939.–2018.) i Marija Lukić (1939.–2021.)",
      "altEn": "Nikola, son of Marijan and Marija Lukić",
      "captionEn": "Nikola, son of Marijan (1939–2018) and Marija Lukić (1939–2021)",
      "captionDe": "Nikola, Sohn von Marijan (1939–2018) und Marija Lukić (1939–2021)",
      "altDe": "Nikola, Sohn von Marijan (1939–2018) und Marija Lukić (1939–2021)"
    }
  ],
  "3.1.1.1.4.2": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/andalukina.jpg",
      "alt": "Anđa r. Kovač",
      "caption": "Anđa r. Kovač",
      "captionEn": "Anđa née Kovač",
      "captionDe": "Anđa geb. Kovač",
      "altDe": "Anđa geb. Kovač"
    }
  ],
  "3.1.1.2.8.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ-01.jpg",
      "alt": "Josip Jurin i Anica rođ. Dragun",
      "caption": "Josip Jurin i Anica rođ. Dragun",
      "altEn": "Josip, son of Jure and Anica, née Dragun",
      "captionEn": "Josip, son of Jure and Anica, née Dragun",
      "captionDe": "Josip, Sohn von Jure und Anica, geb. Dragun",
      "altDe": "Josip, Sohn von Jure und Anica, geb. Dragun"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ-2-Z.jpg",
      "alt": "Dijagram potomaka Josipa Jurina",
      "caption": "Dijagram potomaka Josipa Jurina",
      "altEn": "Diagram of Josip Jurin's descendants",
      "captionEn": "Diagram of Josip Jurin's descendants",
      "captionDe": "Stammbaum der Nachkommen von Josip Jurin",
      "altDe": "Stammbaum der Nachkommen von Josip Jurin"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ-03.jpg",
      "alt": "Obiteljska grobnica Josipa Jurina",
      "caption": "Obiteljska grobnica Josipa Jurina",
      "altEn": "Family grave of Josip, son of Jure",
      "captionEn": "Family grave of Josip, son of Jure",
      "captionDe": "Familiengrab von Josip, Sohn von Jure",
      "altDe": "Familiengrab von Josip, Sohn von Jure"
    }
  ],
  "3.1.1.2.8.1.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.1-01.jpg",
      "alt": "Ivan Josipov – 1960.",
      "caption": "Ivan Josipov – 1960.",
      "altEn": "Ivan, son of Josip – 1960",
      "captionEn": "Ivan, son of Josip – 1960",
      "captionDe": "Ivan, Sohn von Josip – 1960",
      "altDe": "Ivan, Sohn von Josip – 1960"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.1-03.jpg",
      "altEn": "Ivan, son of Josip and Jure, son of Ivan – 2022",
      "captionEn": "Ivan, son of Josip and Jure, son of Ivan – 2022",
      "alt": "Ivan Josipov i Jure Ivanov – 2022.",
      "caption": "Ivan Josipov i Jure Ivanov – 2022.",
      "captionDe": "Ivan, Sohn von Josip und Jure, Sohn von Ivan – 2022",
      "altDe": "Ivan, Sohn von Josip und Jure, Sohn von Ivan – 2022"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.1-06.jpg",
      "alt": "Fotografija uz šifru 3.1.1.2.8.1.1",
      "caption": "",
      "altEn": "Photo for code 3.1.1.2.8.1.1",
      "captionEn": ""
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.1-05.jpg",
      "alt": "Grob Ivana Josipova",
      "caption": "Grob Ivana Josipova",
      "altEn": "Grave of Ivan, son of Josip",
      "captionEn": "Grave of Ivan, son of Josip",
      "captionDe": "Grab von Ivan, Sohn von Josip",
      "altDe": "Grab von Ivan, Sohn von Josip"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.1-08.jpg",
      "alt": "Fotografija uz šifru 3.1.1.2.8.1.1",
      "caption": "",
      "altEn": "Photo for code 3.1.1.2.8.1.1",
      "captionEn": ""
    }
  ],
  "3.1.1.2.8.1.1.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.1.1-01.jpg",
      "alt": "Jure Ivanov",
      "caption": "Jure Ivanov",
      "altEn": "Jure, son of Ivan",
      "captionEn": "Jure, son of Ivan",
      "captionDe": "Jure, Sohn von Ivan",
      "altDe": "Jure, Sohn von Ivan"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.1.1-04.jpg",
      "altEn": "Jure, son of Ivan skiing",
      "captionEn": "Jure, son of Ivan skiing",
      "captionDe": "Jure, Sohn von Ivan beim Skifahren",
      "altDe": "Jure, Sohn von Ivan beim Skifahren"
    }
  ],
  "3.1.1.2.8.1.2": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.2-01.jpg",
      "alt": "Milan Josipov i Slavka rođ. Budimir",
      "caption": "Milan Josipov i Slavka rođ. Budimir",
      "altEn": "Milan, son of Josip and Slavka, née Budimir",
      "captionEn": "Milan, son of Josip and Slavka, née Budimir",
      "captionDe": "Milan, Sohn von Josip und Slavka, geb. Budimir",
      "altDe": "Milan, Sohn von Josip und Slavka, geb. Budimir"
    }
  ],
  "3.1.1.2.8.1-K2": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ-K2-01.jpg",
      "alt": "Mara Josipova",
      "caption": "Mara Josipova",
      "altEn": "Mara, daughter of Josip",
      "captionEn": "Mara, daughter of Josip",
      "captionDe": "Mara, Tochter von Josip",
      "altDe": "Mara, Tochter von Josip"
    }
  ],
  "3.1.1.2.8.1-K3": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ-K3-02.jpg",
      "alt": "Neda Josipova",
      "caption": "Neda Josipova",
      "altEn": "Neda, daughter of Josip",
      "captionEn": "Neda, daughter of Josip",
      "captionDe": "Neda, Tochter von Josip",
      "altDe": "Neda, Tochter von Josip"
    }
  ],
  "3.1.2.1.1.1.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/ikokum.jpg",
      "alt": "Ivan Marijanov",
      "caption": "Ivan Marijanov",
      "altEn": "Ivan Marijanov",
      "captionEn": "Ivan Marijanov"
    }
  ],
  "3.1.2.5.4.2.3": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/ante-mirkov.jpg",
      "alt": "Ante Mirkov",
      "caption": "Ante Mirkov",
      "altEn": "Ante, son of Mirko",
      "captionEn": "Ante, son of Mirko",
      "captionDe": "Ante, Sohn von Mirko",
      "altDe": "Ante, Sohn von Mirko"
    }
  ],
  "3.3.1.1.3.1.3": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/marijanmatin.jpg",
      "alt": "Marijan Matin",
      "caption": "Marijan Matin",
      "altEn": "Marijan Matin",
      "captionEn": "Marijan Matin"
    }
  ],
  "3.3.1.2.1.4.1.1-K1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/sabina.jpg",
      "alt": "Sabina Ivičina – Sabina Tandara Knezović",
      "caption": "Sabina Ivičina",
      "altEn": "Sabina, daughter of Ivica – Sabina Tandara Knezović",
      "captionEn": "Sabina, daughter of Ivica",
      "captionDe": "Sabina, Tochter von Ivica",
      "altDe": "Sabina, Tochter von Ivica"
    }
  ],
  "3.3.1.2.1.4.5.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/vanjintata.jpg",
      "alt": "Željko Matin",
      "caption": "Željko Matin",
      "altEn": "Željko Matin",
      "captionEn": "Željko Matin"
    }
  ],
  "2.3.1.2.3.3.3": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/jozopiin.jpg",
      "alt": "Jozo Piin",
      "caption": "Jozo Piin",
      "altEn": "Jozo, son of Pio",
      "captionEn": "Jozo, son of Pio",
      "captionDe": "Jozo, Sohn von Pio",
      "altDe": "Jozo, Sohn von Pio"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/jozopiin1.jpg",
      "alt": "Jozo Piin",
      "caption": "Jozo Piin",
      "altEn": "Jozo, son of Pio",
      "captionEn": "Jozo, son of Pio",
      "captionDe": "Jozo, Sohn von Pio",
      "altDe": "Jozo, Sohn von Pio"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/jozopiin3.jpg",
      "alt": "Jozo Piin",
      "caption": "Jozo Piin",
      "altEn": "Jozo Piin",
      "captionEn": "Jozo Piin"
    }
  ],
  "2.3.1.2.3.5": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/matejurin.jpg",
      "alt": "Mate Jurin",
      "caption": "Mate Jurin",
      "altEn": "Mate Jurin",
      "captionEn": "Mate Jurin"
    }
  ],
  "2.3.1.2.3.5.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/tomislavmatin.jpg",
      "alt": "Toma Matin",
      "caption": "Toma Matin",
      "altEn": "Toma Matin",
      "captionEn": "Toma Matin"
    }
  ],
  "2.3.1.2.3.5.1-K1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/martinatomina.jpg",
      "alt": "Martina Tomina",
      "caption": "Martina Tomina",
      "altEn": "Martina Tomina",
      "captionEn": "Martina Tomina"
    }
  ],
  "2.3.4.1.1.4.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/bruno.png",
      "alt": "Dr. Ante Bruno Tandara",
      "caption": "Dr. Ante Bruno Tandara",
      "altEn": "Dr. Ante Bruno Tandara",
      "captionEn": "Dr. Ante Bruno Tandara"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/drbruno-graf.jpeg",
      "alt": "Grafički prikaz grananja prezimena",
      "caption": "Grafički prikaz grananja prezimena",
      "altEn": "Graphic representation of surname branching",
      "captionEn": "Graphic representation of surname branching",
      "captionDe": "Verzweigung des Familiennamens",
      "altDe": "Verzweigung des Familiennamens"
    }
  ],
  "2.3.4.1.3": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/marijanlovrin.jpg",
      "alt": "Marijan Lovrin",
      "caption": "Marijan Lovrin",
      "altEn": "Marijan, son of Lovro",
      "captionEn": "Marijan, son of Lovro",
      "captionDe": "Marijan, Sohn von Lovro",
      "altDe": "Marijan, Sohn von Lovro"
    }
  ],
  "2.3.4.1.3.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/mijomarijanov1908.jpg",
      "alt": "Mijo Marijanov",
      "caption": "Mijo Marijanov",
      "altEn": "Mijo Marijanov",
      "captionEn": "Mijo Marijanov"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/mijomarijanov.jpg",
      "alt": "Mijo i Slavka",
      "caption": "Mijo i Slavka",
      "altEn": "Mijo and Slavka",
      "captionEn": "Mijo and Slavka",
      "captionDe": "Mijo und Slavka",
      "altDe": "Mijo und Slavka"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/mijoslavka.jpg",
      "alt": "Mijo i Slavka",
      "caption": "Mijo i Slavka",
      "altEn": "Mijo and Slavka",
      "captionEn": "Mijo and Slavka",
      "captionDe": "Mijo und Slavka",
      "altDe": "Mijo und Slavka"
    }
  ],
  "2.3.4.1.3.1.3.2": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/zeljkomilanov.jpg",
      "alt": "Željko Milanov",
      "caption": "Željko Milanov",
      "altEn": "Željko Milanov",
      "captionEn": "Željko Milanov"
    }
  ],
  "2.3.4.3": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/mijogrgin.jpg",
      "alt": "Mijo Grgin",
      "caption": "Mijo Grgin",
      "altEn": "Mijo Grgin",
      "captionEn": "Mijo Grgin"
    }
  ],
  "3.1.1.2.7.3.1.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/krizan.jpg",
      "caption": "Ivan Križanov",
      "captionEn": "Ivan Križanov",
      "alt": "Ivan Križanov",
      "altEn": "Ivan Križanov"
    }
  ],
  "3.1.1.2.7.3.1.1.2": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/dinkokrizanov.jpg",
      "caption": "Dinko Križanov",
      "captionEn": "Dinko Križanov",
      "alt": "Dinko Križanov",
      "altEn": "Dinko Križanov"
    }
  ],
  "3.1.1.1.4.1.1-SP-1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/marijanikolina.jpg",
      "caption": "Marija rođ. Lekić",
      "captionEn": "Marija née Lekić",
      "alt": "Marija rođ. Lekić",
      "altEn": "Marija née Lekić",
      "captionDe": "Marija geb. Lekić",
      "altDe": "Marija geb. Lekić"
    }
  ],
  "3.1.1.1.4.2-SP-1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/andalukina.jpg",
      "caption": "Anđa rođ. Kovač",
      "captionEn": "Anđa née Kovač",
      "alt": "Anđa rođ. Kovač",
      "altEn": "Anđa née Kovač",
      "captionDe": "Anđa geb. Kovač",
      "altDe": "Anđa geb. Kovač"
    }
  ],
  "3.1.1.2.8.1.2-SP-1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.2-01.jpg",
      "caption": "Milan Josipov i Slavka rođ. Budimir",
      "captionEn": "Milan Josipov and Slavka née Budimir",
      "alt": "Milan Josipov i Slavka rođ. Budimir",
      "altEn": "Milan Josipov and Slavka née Budimir",
      "captionDe": "Milan Josipov und Slavka geb. Budimir",
      "altDe": "Milan Josipov und Slavka geb. Budimir"
    }
  ],
  "3.1.1.2.8.1-SP-1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ-SP-1-01.jpg",
      "alt": "Fotografija uz šifru 3.1.1.2.8.1-SP-1",
      "caption": "",
      "altEn": "Photo for code 3.1.1.2.8.1-SP-1",
      "captionEn": ""
    }
  ],
  "2.3.1.2.3.3.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/ikopiin.jpg",
      "caption": "Ivan Piin",
      "captionEn": "Ivan Piin",
      "alt": "Ivan Piin",
      "altEn": "Ivan Piin"
    }
  ],
  "3.3.1.2.1.4.4-SP-1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/zlatadrazenkova.jpg",
      "caption": "Zlata rođ. Vučemil",
      "captionEn": "Zlata née Vučemil",
      "alt": "Zlata rođ. Vučemil",
      "altEn": "Zlata née Vučemil",
      "captionDe": "Zlata geb. Vučemil",
      "altDe": "Zlata geb. Vučemil"
    }
  ],
  "4.1.1.4.5-K1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/matinagrana/dragicanikolina.jpg",
      "caption": "Dragica Nikolina",
      "captionEn": "Dragica Nikolina",
      "alt": "Dragica Nikolina",
      "altEn": "Dragica Nikolina"
    }
  ],
  "3.1.2.3.2.2-SP-1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/danicamatina.jpg",
      "caption": "Danica rođ. Malenica",
      "captionEn": "Danica née Malenica",
      "alt": "Danica rođ. Malenica",
      "altEn": "Danica née Malenica",
      "captionDe": "Danica geb. Malenica",
      "altDe": "Danica geb. Malenica"
    }
  ],
  "2.3.4.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/groblovrica.jpg",
      "alt": "Obiteljska grobnica Tandara Lovrić – lijevi dio",
      "caption": "Obiteljska grobnica Tandara Lovrić – lijevi dio",
      "altEn": "Tandara Lovrić family tomb – left section",
      "captionEn": "Tandara Lovrić family tomb – left section",
      "captionDe": "Familiengrab Tandara Lovrić – linker Teil",
      "altDe": "Familiengrab Tandara Lovrić – linker Teil"
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/groblovrica2.jpg",
      "alt": "Obiteljska grobnica Tandara Lovrić – desni dio",
      "caption": "Obiteljska grobnica Tandara Lovrić – desni dio",
      "altEn": "Tandara Lovrić family tomb – right section",
      "captionEn": "Tandara Lovrić family tomb – right section",
      "captionDe": "Familiengrab Tandara Lovrić – rechter Teil",
      "altDe": "Familiengrab Tandara Lovrić – rechter Teil"
    }
  ],
  "2.3.4.1-SP-1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/groblovrica.jpg",
      "alt": "Obiteljska grobnica Tandara Lovrić – lijevi dio",
      "caption": "Obiteljska grobnica Tandara Lovrić – lijevi dio",
      "altEn": "Tandara Lovrić family tomb – left section",
      "captionEn": "Tandara Lovrić family tomb – left section",
      "captionDe": "Familiengrab Tandara Lovrić – linker Teil",
      "altDe": "Familiengrab Tandara Lovrić – linker Teil"
    }
  ],
  "2.3.4.1.3.1.3-SP-1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/petrovagrana/groblovrica.jpg",
      "alt": "Obiteljska grobnica Tandara Lovrić – lijevi dio",
      "caption": "Obiteljska grobnica Tandara Lovrić – lijevi dio",
      "altEn": "Tandara Lovrić family tomb – left section",
      "captionEn": "Tandara Lovrić family tomb – left section",
      "captionDe": "Familiengrab Tandara Lovrić – linker Teil",
      "altDe": "Familiengrab Tandara Lovrić – linker Teil"
    }
  ],
  "3.1.1.2.8.1-K1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ-K1-01.jpg",
      "alt": "Slava Josipova",
      "caption": "Slava Josipova",
      "altEn": "Slava, daughter of Josip",
      "captionEn": "Slava, daughter of Josip",
      "captionDe": "Slava, Tochter von Josip",
      "altDe": "Slava, Tochter von Josip"
    }
  ],
  "3.1.1.2.8.1.1-SP-1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.1-SP-1-01.jpg",
      "alt": "Fotografija uz šifru 3.1.1.2.8.1.1-SP-1",
      "caption": "",
      "altEn": "Photo for code 3.1.1.2.8.1.1-SP-1",
      "captionEn": ""
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.1-SP-1-02.jpg",
      "alt": "Fotografija uz šifru 3.1.1.2.8.1.1-SP-1",
      "caption": "",
      "altEn": "Photo for code 3.1.1.2.8.1.1-SP-1",
      "captionEn": ""
    },
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/JJ.1-SP-1-05.jpg",
      "alt": "Fotografija uz šifru 3.1.1.2.8.1.1-SP-1",
      "caption": "",
      "altEn": "Photo for code 3.1.1.2.8.1.1-SP-1",
      "captionEn": ""
    }
  ],
  "3.1.2.5.2.1": [
    {
      "src": "https://tandarajure-crypto.github.io/tandara-common/slike/antinagrana/ikingrob.jpg",
      "alt": "Ivan Stipanov",
      "caption": "Ivan Stipanov",
      "altEn": "Ivan, son of Stipan",
      "captionEn": "Ivan, son of Stipan",
      "captionDe": "Ivan, Sohn von Stipan",
      "altDe": "Ivan, Sohn von Stipan"
    }
  ]
};

  // Keep the protected public records even after the optional memorial supplement.
  if (document.body.dataset.page === "box2b") {
    const protectedCodes = ["2.3.4.1.1.4.2.2","2.3.4.1.1.4.2-K1","2.3.4.1.3.1.3","2.3.4.1.3.2.5","2.3.4.1.3.2-K1","2.3.4.1.3.2-K3","2.3.4.1.3.2.2.1.1","2.3.4.1.3.3-K2"];
    for (const group of [DATA.nodes, DATA.primary]) for (const code of protectedCodes) {
      const rec = group?.[code];
      if (!rec) continue;
      for (const prop of Object.keys(rec)) if (/^(?:label|father|mother|relation|detail|photo|searchNames)/.test(prop)) delete rec[prop];
      Object.assign(rec, {protected:true, label:"Zaštićeni osobni podaci", labelEn:"Protected personal data", labelDe:"Geschützte personenbezogene Daten"});
    }
  }
  const nodes = DATA.nodes || {};
  const primary = DATA.primary || {};
  const sideByHost = DATA.sideByHost || {};
  const targets = DATA.targets || {};

  function photoSourceKey(photo) {
    try { return new URL(photo.src, window.location.href).href; }
    catch (_) { return String(photo.src || ''); }
  }

  function applyPhotoRegistry(record, code, registeredPhotos) {
    if (!record || record.protected) return;
    const candidates = Array.isArray(record.photos) ? record.photos.slice() : [];
    if (record.photo) {
      candidates.push({
        src: record.photo,
        alt: record.photoAlt || '',
        caption: record.photoCaption || '',
        altEn: record.photoAltEn || '',
        captionEn: record.photoCaptionEn || '',
        altDe: record.photoAltDe || '',
        captionDe: record.photoCaptionDe || ''
      });
    }
    if (Array.isArray(registeredPhotos)) candidates.push(...registeredPhotos);
    const photos = [];
    const knownSources = new Set();
    for (const photo of candidates) {
      if (!photo || !photo.src) continue;
      const key = photoSourceKey(photo);
      if (!key || knownSources.has(key)) continue;
      photos.push(photo);
      knownSources.add(key);
    }
    if (photos.length || Array.isArray(record.photos)) record.photos = photos;
  }

  const isPrivateSite = false;
  for (const [code, photos] of Object.entries(registeredByCode)) {
    applyPhotoRegistry(nodes[code], code, photos);
    if (primary[code] && primary[code] !== nodes[code]) applyPhotoRegistry(primary[code], code, photos);
  }
  const rootCode = (DATA.meta && DATA.meta.rootCode) || document.body.dataset.rootCode || Object.keys(primary)[0] || '';
  // Kronološko sortiranje primjenjuje se samo na Matinu granu.
  const sortMatinaBranch = rootCode === '4.0';

  const LANG = window.TandaraLanguage?.get() || "hr";
  const TXT = LANG === "en" ? {
    missingRoot:"Missing root person", code:"Code", father:"Father", mother:"Mother", missing:"not provided",
    opened:"Opened", closed:"Closed", branch:"branch", enterSearch:"Enter at least one search value.",
    noResults:"No results for the entered data.", found:"Found", fullOn:"Full screen enabled.",
    fullDenied:"The browser did not allow full screen.", openFamily:"Open family", closeFamily:"Close family",
    openSubbranch:"Open sub-branch", privateDates:"Dates are available only on the private website.",
    privateParents:"Family details are available only on the private website.", marriageWord:"marriage"
  } : LANG === "de" ? {
    missingRoot:"Stammperson fehlt", code:"Kennziffer", father:"Vater", mother:"Mutter", missing:"nicht angegeben",
    opened:"Geöffnet", closed:"Geschlossen", branch:"Familienzweig", enterSearch:"Geben Sie mindestens einen Suchwert ein.",
    noResults:"Keine Ergebnisse für die eingegebenen Daten.", found:"Gefunden", fullOn:"Vollbild aktiviert.",
    fullDenied:"Der Browser hat den Vollbildmodus nicht zugelassen.", openFamily:"Familie öffnen", closeFamily:"Familie schließen",
    openSubbranch:"Unterzweig öffnen", privateDates:"Jahresangaben sind nur auf der privaten Website verfügbar.",
    privateParents:"Familiendetails sind nur auf der privaten Website verfügbar.", marriageWord:"Ehe"
  } : {
    missingRoot:"Nedostaje početna osoba", code:"Šifra", father:"Otac", mother:"Majka", missing:"podatak nije naveden",
    opened:"Otvorena", closed:"Zatvorena", branch:"grana", enterSearch:"Upišite barem jedan podatak za pretragu.",
    noResults:"Nema rezultata za zadane podatke.", found:"Pronađeno", fullOn:"Cijeli ekran uključen.",
    fullDenied:"Preglednik nije dopustio cijeli ekran.", openFamily:"Otvori obitelj", closeFamily:"Zatvori obitelj",
    openSubbranch:"Otvori podgranu", privateDates:"Godine su dostupne samo na privatnoj web-stranici.",
    privateParents:"Obiteljski podaci dostupni su samo na privatnoj web-stranici.", marriageWord:"brak"
  };

  function localized(rec, key) {
    if (!rec) return '';
    if (LANG === 'en' || LANG === 'de') {
      const suffix = LANG === "de" ? "De" : "En";
      const localizedValue = rec[`${key}${suffix}`] ?? rec[`${key}En`];
      if (localizedValue != null) return localizedValue;
      // Never expose Croatian narrative text in an non-Croatian diagram.
      // Names may safely retain their original spelling, but descriptions
      // must have an explicit localized field.
      if (key === 'detail') return '';
    }
    return rec[key] == null ? '' : rec[key];
  }
  function recLabel(rec) { return localized(rec, 'label'); }
  function recFather(rec) { return localized(rec, 'father'); }
  function recMother(rec) { return localized(rec, 'mother'); }
  function recDetail(rec) { return localized(rec, 'detail'); }

  const svg = document.getElementById('treeSvg');
  const viewport = document.getElementById('viewport');
  const linksLayer = document.getElementById('links');
  const nodesLayer = document.getElementById('nodesLayer');
  const workspace = document.getElementById('workspace');
  const statusBox = document.getElementById('diagramStatus');
  const resultsBox = document.getElementById('searchResults');
  const resultsTitle = document.getElementById('searchResultsTitle');
  const resultItems = document.getElementById('searchResultItems');
  const searchCode = document.getElementById('searchCode');
  const searchPerson = document.getElementById('searchPerson');
  const searchFather = document.getElementById('searchFather');
  const searchMother = document.getElementById('searchMother');
  const detailsBox = document.getElementById('personDetails');
  const detailsClose = document.getElementById('personDetailsClose');
  const detailsName = document.getElementById('personDetailsName');
  const detailsCode = document.getElementById('personDetailsCode');
  const detailsDates = document.getElementById('personDetailsDates');
  const detailsParents = document.getElementById('personDetailsParents');
  const detailsText = document.getElementById('personDetailsText');
  const detailsImage = document.createElement('figure');
  detailsImage.id = 'personDetailsImage';
  detailsImage.className = 'person-details-image';
  detailsImage.hidden = true;
  if (detailsText && detailsText.parentNode) {
    detailsText.parentNode.insertBefore(detailsImage, detailsText);
  }

  // Every interactive diagram must expose HR, EN and DE.
  // Existing links are preserved; when no German diagram exists yet,
  // the German flag leads to the German home page instead of disappearing.
  function ensureLanguageFlags() {
    const topbar = document.querySelector('.topbar');
    if (!topbar) return;

    const file = window.location.pathname.split('/').pop() || 'index.html';
    const stem = file.replace(/-(?:hr|en|de)(?=\.html$)/i, '').replace(/\.html$/i, '');
    const isEnglishFile = /-en\.html$/i.test(file);
    const isGermanFile = /-de\.html$/i.test(file);
    const baseFile = /-(?:en|de)\.html$/i.test(file) ? file.replace(/-(?:en|de)\.html$/i, '.html') : file;
    const hrHref = document.body.dataset.hrHref || baseFile;
    const enHref = document.body.dataset.enHref || (isEnglishFile ? file : stem + '-en.html');
    const deHref = document.body.dataset.deHref || (isGermanFile ? file : 'index-de.html');
    const flagBase = document.body.dataset.flagBase || '';

    const definitions = [
      { lang: 'hr', href: hrHref, src: 'zastava-hr.png', title: 'Hrvatski' },
      { lang: 'en', href: enHref, src: 'zastava-uk.png', title: 'English' },
      { lang: 'de', href: deHref, src: 'zastava-de.png', title: 'Deutsch' }
    ];

    const allFlags = [...topbar.querySelectorAll('.flag-btn')];
    for (const item of definitions) {
      let link = allFlags.find(node =>
        (node.getAttribute('hreflang') || node.lang || '').trim().toLowerCase().startsWith(item.lang)
      );

      if (!link) {
        link = document.createElement('a');
        link.className = 'icon-btn flag-btn';
        link.target = '_top';
        const img = document.createElement('img');
        link.appendChild(img);
        topbar.appendChild(link);
      }

      link.href = item.href;
      link.lang = item.lang;
      link.hreflang = item.lang;
      link.title = item.title;

      let img = link.querySelector('img');
      if (!img) {
        img = document.createElement('img');
        link.appendChild(img);
      }
      img.src = flagBase + item.src;
      img.alt = item.lang.toUpperCase();

      const active = LANG === item.lang;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }
  ensureLanguageFlags();

  const MIN_SCALE = 0.015;

  // Shared TANDARA geometry: parent on the left, next generation on the right.
  const MAIN_W = 284;
  const MAIN_H = 72;
  const SIDE_W = 270;
  const SIDE_H = 51;
  const SIDE_GAP = 7;
  const SIDE_TOP = 12;
  const MARRIAGE_LABEL_GAP = 18;
  const X_STEP = 390;
  const ROW_GAP = 34;
  const MARGIN_X = 76;
  const MARGIN_Y = 42;

  let expanded = new Set();
  let positions = new Map();
  let bounds = { minX: 0, minY: 0, maxX: 800, maxY: 600, width: 800, height: 600 };
  let scale = 1;
  let panX = 0;
  let panY = 0;
  let selectedCode = '';
  let searchFocus = '';
  let dragging = false;
  let dragStart = null;
  let dragMoved = false;
  let statusTimer = 0;

  if (!primary[rootCode]) {
    showStatus(`${TXT.missingRoot} ${rootCode}`);
    return;
  }

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
  }

  // Case-insensitive and Croatian-diacritic-insensitive search.
  // Đuro / Djuro / Duro are intentionally normalized to the same value.
  function normalize(value) {
    return String(value ?? '')
      .toLocaleLowerCase('hr')
      .replace(/đ/g, 'd')
      .replace(/dj/g, 'd')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[‐‑‒–—−]/g, '-')
      .replace(/[^a-z0-9.-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function labelLines(label, max = 34) {
    const words = String(label || '').trim().split(/\s+/).filter(Boolean);
    const lines = [];
    let line = '';
    for (let i = 0; i < words.length; i += 1) {
      const next = line ? `${line} ${words[i]}` : words[i];
      if (next.length > max && line) {
        lines.push(line);
        line = words[i];
        if (lines.length === 1 && i < words.length - 1) {
          const rest = [line, ...words.slice(i + 1)].join(' ');
          line = rest.length > max ? `${rest.slice(0, Math.max(1, max - 1)).trimEnd()}…` : rest;
          break;
        }
      } else {
        line = next;
      }
    }
    if (line) lines.push(line);
    return lines.slice(0, 2);
  }

  function personName(label) {
    // Dates belong to birth/death fields and are rendered once by inlineDateSvg().
    // Some legacy labels embed a date range, including "G. N." / "N.G." and spaced forms.
    // Remove only a complete parenthesized date range; keep nicknames and other parentheses.
    return String(label || '')
      .replace(/\s*\(\s*(?:★\s*)?(?:(?:oko\s+)?\d{4}\.?|G\.?\s*N\.?|N\.?\s*G\.?|D\.?\s*U\.?)?\s*[–—-]\s*(?:✝\s*)?(?:(?:oko\s+)?\d{4}\.?|G\.?\s*N\.?|N\.?\s*G\.?|D\.?\s*U\.?)?\s*\)\s*/gi, ' ')
      .replace(/\s*\((?:nema podataka za godine|dates unknown|Zaštićeni podaci)\)\s*/ig, ' ')
      .replace(/\s+–\s+nadimak potomaka:\s*/i, ' – ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function yearText(year) {
    if (!year) return isPrivateSite ? 'G. N.' : 'N.G.';
    const value = String(year).trim();
    return /\.$/.test(value) ? value : `${value}.`;
  }

  function birthYearNumber(rec) {
    const match = String(rec && rec.birth != null ? rec.birth : '').match(/\d{4}/);
    return match ? Number(match[0]) : null;
  }

  // U Matinoj grani nepoznate godine idu prve, zatim najstariji prema najmlađem.
  function compareBirthOrder(codeA, codeB) {
    const a = primary[codeA] || nodes[codeA] || {};
    const b = primary[codeB] || nodes[codeB] || {};
    const ay = birthYearNumber(a);
    const by = birthYearNumber(b);
    if (ay == null && by != null) return -1;
    if (ay != null && by == null) return 1;
    if (ay != null && by != null && ay !== by) return ay - by;
    return String(codeA).localeCompare(String(codeB), 'hr', { numeric: true });
  }

  // Only explicitly opted-in public pages omit the genealogy symbols.
  // Private pages retain the original rendering, regardless of their hostname.
  const showDateSymbols = !isPrivateSite && document.body.dataset.dateSymbols !== 'none';

  function birthSymbol() {
    return showDateSymbols ? '★ ' : '';
  }

  function deathSymbol(rec) {
    if (!showDateSymbols) return '';
    const code = String(rec && (rec.code || rec.id) || '');
    const omit = ['3.1.1.1.2.1.1.1', '3.1.1.1.2.1.1.2'].some(root =>
      code === root || code.startsWith(root + '.') || code.startsWith(root + '-')
    );
    return omit ? '' : '✝';
  }

  function dateText(rec) {
    if (rec && rec.dateProtected) return '(Zaštićeni podaci)';
    return `(${birthSymbol()}${yearText(rec && rec.birth)} – ${showDateSymbols ? deathSymbol(rec) + ' ' : ''}${yearText(rec && rec.death)})`;
  }

  function dateHtml(rec) {
    if (rec && rec.dateProtected) return '<span class="life-date">(Zaštićeni podaci)</span>';
    const value = year => year
      ? esc(yearText(year))
      : `<span class="date-ng">${isPrivateSite ? 'G. N.' : 'N.G.'}</span>`;
    return `<span class="life-date">(${birthSymbol()}${value(rec && rec.birth)} – ${showDateSymbols ? deathSymbol(rec) + ' ' : ''}${value(rec && rec.death)})</span>`;
  }

  function formatDetailHtml(text, rec) {
    let out = esc(String(text || ''));
    const value = year => year
      ? esc(yearText(year))
      : `<span class="date-ng">${isPrivateSite ? 'G. N.' : 'N.G.'}</span>`;
    const pair = (birth, death) => `<span class="life-date">(${birthSymbol()}${value(birth)} – ${showDateSymbols ? deathSymbol(rec) + ' ' : ''}${value(death)})</span>`;
    // Already-symbolized date pairs, if any occur in descriptive text.
    out = out.replace(/\(?\s*★\s*(N\.G\.|oko\s+\d{4}\.?|\d{4}\.?)\s*(?:[–—-]\s*)?✝\s*(N\.G\.|\d{4}\.?)\s*\)?/gi, (_, b, d) => pair(/^N\.G\./i.test(b) ? '' : b, /^N\.G\./i.test(d) ? '' : d));
    // Birth-only notes must also use the uniform two-sided date range.
    if (!showDateSymbols) out = out.replace(/\(★\s*(\d{4}\.?)\)/g, (_, b) => pair(b, ''));
    // HR legacy: (1953.- ), (1932.-1936.); EN legacy: (1953– ), (1932–1936).
    out = out.replace(/\((\d{4})\.?\s*(?:\.\s*)?(?:-|–|—)\s*(\d{4})?\.?\s*\)/g, (_, b, d) => pair(b, d || ''));
    return showDateSymbols ? out : out.replace(/[★✝]\s*/g, '');
  }

  function inlineDateSvg(rec, kind = 'node', opts = {}) {
    const isSide = kind === 'side';
    const cls = isSide ? 'side-dates' : 'node-dates';
    const y = opts.y || (isSide ? 36 : 46);
    const openX = opts.openX ?? (isSide ? 148 : 165);
    const starX = opts.starX ?? (openX + 6);
    const birthX = opts.birthX ?? (openX + 18);
    const dashX = opts.dashX ?? (openX + 50);
    const deathSymbolX = opts.deathSymbolX ?? (openX + 61);
    const deathX = opts.deathX ?? (openX + 74);
    const closeX = opts.closeX ?? (openX + 108);
    const badgeW = 23;
    const badgeH = 12;
    const badgeY = y - 10;
    const fontSize = opts.fontSize ? ` font-size="${opts.fontSize}"` : '';
    const naturalWidth = Boolean(opts.naturalWidth);

    if (rec && rec.dateProtected) {
      const width = isSide ? 104 : 108;
      return `<g class="date-inline"><text class="${cls}" x="${openX}" y="${y}"${fontSize} textLength="${width}" lengthAdjust="spacingAndGlyphs">(Zaštićeni podaci)</text></g>`;
    }

    if (!showDateSymbols) {
      const compact = dateText(rec);
      return `<g class="date-inline"><text class="${cls}" x="${openX}" y="${y}"${fontSize} textLength="${Math.max(94, closeX - openX)}" lengthAdjust="spacingAndGlyphs">${esc(compact)}</text></g>`;
    }

    const value = (year, valueX, maxW = 30) => {
      if (year) {
        const txt = yearText(year);
        const fit = !naturalWidth && txt.length > 6 ? ` textLength="${maxW}" lengthAdjust="spacingAndGlyphs"` : '';
        return `<text class="${cls}" x="${valueX}" y="${y}"${fontSize}${fit}>${esc(txt)}</text>`;
      }
      return `<g class="date-unknown"><rect class="date-unknown-box" x="${valueX - 1}" y="${badgeY}" width="${badgeW}" height="${badgeH}" rx="0"></rect><text class="${cls} date-unknown-text" x="${valueX + badgeW / 2 - 1}" y="${y - 1}" text-anchor="middle" font-size="8">N.G.</text></g>`;
    };

    return `<g class="date-inline"><text class="${cls}" x="${openX}" y="${y}"${fontSize}>(</text><text class="${cls}" x="${starX}" y="${y}"${fontSize}>${showDateSymbols ? '★' : ''}</text>${value(rec && rec.birth, birthX, opts.birthW || 30)}<text class="${cls}" x="${dashX}" y="${y}"${fontSize}>-</text><text class="${cls}" x="${deathSymbolX}" y="${y}"${fontSize}>${deathSymbol(rec)}</text>${value(rec && rec.death, deathX, opts.deathW || 30)}<text class="${cls}" x="${closeX}" y="${y}"${fontSize}>)</text></g>`;
  }

  function rootNameAndDatesSvg(displayName, rec) {
    const parts = String(displayName || '').split(/\s+[–—-]\s+/);
    const main = parts.shift() || displayName;
    const sub = parts.join(' – ');
    const mainFit = main.length > 13 ? ' textLength="78" lengthAdjust="spacingAndGlyphs"' : '';
    let out = `<text class="node-label" x="13" y="43"${mainFit}>${esc(main)}</text>`;
    out += inlineDateSvg(rec, 'node', {
      y: 43, openX: 100, starX: 107, birthX: 120, dashX: 171,
      deathSymbolX: 183, deathX: 197, closeX: 230, fontSize: 11,
      naturalWidth: true
    });
    if (sub) out += `<text class="node-label" x="13" y="62" font-size="11.5">${esc(sub)}</text>`;
    return out;
  }

  function inlineNameSvg(name, kind = 'node') {
    const isSide = kind === 'side';
    const x = isSide ? 10 : 13;
    const y = isSide ? 36 : 46;
    const maxWidth = isSide ? 142 : 153;
    const className = isSide ? 'side-label' : 'node-label';
    const approxWidth = String(name || '').length * (isSide ? 6.15 : 6.85);
    const fit = approxWidth > maxWidth ? ` textLength="${maxWidth}" lengthAdjust="spacingAndGlyphs"` : '';
    return `<text class="${className}" x="${x}" y="${y}"${fit}>${esc(name)}</text>`;
  }

  function showPersonDetails(code) {
    if (!detailsBox || !nodes[code]) return;
    const rec = nodes[code];
    detailsName.textContent = personName(recLabel(rec));
    detailsCode.textContent = `${TXT.code}: ${code}`;
    detailsDates.innerHTML = dateHtml(rec);
    detailsParents.textContent = `${TXT.father}: ${recFather(rec) || TXT.missing} · ${TXT.mother}: ${recMother(rec) || TXT.missing}`;
    detailsImage.replaceChildren();
    const photos = Array.isArray(rec.photos) && rec.photos.length ? rec.photos : [{
      src: localized(rec, 'photo'), alt: localized(rec, 'photoAlt'),
      caption: localized(rec, 'photoCaption')
    }];
    const renderedSources = new Set();
    for (const photo of photos) {
      if (!photo || !photo.src) continue;
      let url;
      try {
        url = new URL(photo.src, window.location.href);
        // Family photographs always come from the common repository.
        const imagePath = url.pathname.indexOf('/slike/');
        if (url.hostname === 'tandarajure-crypto.github.io' && imagePath >= 0) {
          url.pathname = '/tandara-common' + url.pathname.slice(imagePath);
        }
        if (url.protocol !== 'https:') continue;
      } catch (_) { continue; }
      if (renderedSources.has(url.href)) continue;
      renderedSources.add(url.href);
      const figure = document.createElement('figure');
      figure.className = 'person-details-photo';
      const link = document.createElement('a');
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const img = document.createElement('img');
      const photoAlt = LANG === 'de'
        ? (photo.altDe || photo.captionDe || photo.caption || recLabel(rec) || detailsName.textContent)
        : LANG === 'en'
        ? (photo.altEn || photo.captionEn || recLabel(rec) || detailsName.textContent)
        : (photo.alt || photo.caption);
      const photoCaption = LANG === 'de'
        ? (photo.captionDe || photo.caption || recLabel(rec) || detailsName.textContent)
        : LANG === 'en'
        ? (photo.captionEn || recLabel(rec) || detailsName.textContent)
        : photo.caption;
      img.alt = String(photoAlt || photoCaption || detailsName.textContent);
      // The selected person's card should load immediately, even while hidden.
      img.loading = 'eager';
      img.decoding = 'async';
      img.src = url.href;
      link.append(img);
      figure.append(link);
      const dinkoPortrait = rec.code === '4.1.1.4.4.1.2' &&
        /\/matinagrana\/dinko(?:-marijanov1?|2)\.jpg$/i.test(url.pathname);
      if (!dinkoPortrait) {
        const caption = document.createElement('figcaption');
        caption.textContent = String(photoCaption || detailsName.textContent);
        figure.append(caption);
      }
      detailsImage.append(figure);
    }
    detailsImage.hidden = !detailsImage.childElementCount;
    const detail = String(recDetail(rec) || '').trim();
    detailsText.innerHTML = formatDetailHtml(detail, rec);
    detailsText.hidden = !detail;
    detailsBox.hidden = false;
  }

  function showStatus(message) {
    clearTimeout(statusTimer);
    statusBox.textContent = message;
    statusBox.classList.add('show');
    statusTimer = setTimeout(() => statusBox.classList.remove('show'), 2200);
  }

  function isTerminalSonCode(code) {
    return /-S\d+$/.test(code);
  }

  function isStructural(code) {
    return Boolean(primary[code]) || (nodes[code] && nodes[code].type === 'son');
  }

  function primaryChildren(code) {
    return (primary[code]?.children || []).filter(child => primary[child]);
  }

  function terminalSons(code) {
    return (sideByHost[code] || []).filter(child => nodes[child]?.type === 'son' && !primary[child]);
  }

  function structuralChildren(code) {
    const children = [...primaryChildren(code), ...terminalSons(code)];
    return sortMatinaBranch ? children.sort(compareBirthOrder) : children;
  }

  function familyExtras(code) {
    const extras = (sideByHost[code] || []).filter(member => nodes[member]?.type !== 'son');
    if (!sortMatinaBranch) return extras;
    // Supružnici ostaju na početku i zadržavaju međusobni red; ostali članovi su kronološki.
    const spouses = extras.filter(member => nodes[member]?.type === 'spouse');
    const otherMembers = extras.filter(member => nodes[member]?.type !== 'spouse').sort(compareBirthOrder);
    return [...spouses, ...otherMembers];
  }

  function spouseCodes(code) {
    return familyExtras(code).filter(member => nodes[member]?.type === 'spouse');
  }

  function isMultiMarriage(code) {
    return spouseCodes(code).length > 1;
  }

  function samePersonName(a, b) {
    const na = normalize(a);
    const nb = normalize(b);
    return Boolean(na && nb && na === nb);
  }

  function marriageGroups(code) {
    const spouses = spouseCodes(code);
    if (spouses.length < 2) return [];
    const children = [
      ...(primary[code]?.children || []),
      ...terminalSons(code),
      ...familyExtras(code).filter(member => nodes[member]?.type !== 'spouse')
    ];
    return spouses.map((spouseCode, index) => {
      const spouse = nodes[spouseCode] || {};
      const childCodes = children.filter(childCode => {
        const child = nodes[childCode] || primary[childCode] || {};
        if (child.protected && Number.isInteger(child.marriageIndex)) return child.marriageIndex === index + 1;
        return [child.mother, child.motherEn].some(mother =>
          [spouse.label, spouse.labelEn].some(name => samePersonName(mother, name))
        );
      });
      return { index: index + 1, spouseCode, childCodes };
    });
  }

  function marriageIndexForChild(hostCode, childCode) {
    const group = marriageGroups(hostCode).find(item => item.childCodes.includes(childCode));
    return group ? group.index : 0;
  }

  function marriageIndexForMember(hostCode, memberCode) {
    const groups = marriageGroups(hostCode);
    const spouseGroup = groups.find(item => item.spouseCode === memberCode);
    if (spouseGroup) return spouseGroup.index;
    return marriageIndexForChild(hostCode, memberCode);
  }

  function marriageLabel(index) {
    if (!index) return '';
    if (LANG === 'de') return index + '. Ehe';
    if (LANG === 'en') {
      if (index === 1) return '1st marriage';
      if (index === 2) return '2nd marriage';
      if (index === 3) return '3rd marriage';
      return `${index}th marriage`;
    }
    return `${index}. brak`;
  }

  function orderedFamilyExtras(code) {
    const extras = familyExtras(code);
    if (!isMultiMarriage(code)) return extras;
    const groups = marriageGroups(code);
    const used = new Set();
    const ordered = [];
    for (const group of groups) {
      if (extras.includes(group.spouseCode)) {
        ordered.push(group.spouseCode);
        used.add(group.spouseCode);
      }
      for (const extraCode of extras) {
        if (used.has(extraCode) || nodes[extraCode]?.type === 'spouse') continue;
        if (group.childCodes.includes(extraCode)) {
          ordered.push(extraCode);
          used.add(extraCode);
        }
      }
    }
    for (const extraCode of extras) {
      if (!used.has(extraCode)) ordered.push(extraCode);
    }
    return ordered;
  }

  function familyExtraLayout(code) {
    const extras = orderedFamilyExtras(code);
    if (!extras.length) return { items: [], totalHeight: 0 };
    const multi = isMultiMarriage(code);
    const items = [];
    let offset = SIDE_TOP;
    for (const extraCode of extras) {
      if (multi && nodes[extraCode]?.type === 'spouse') offset += MARRIAGE_LABEL_GAP;
      items.push({ code: extraCode, offset });
      offset += SIDE_H + SIDE_GAP;
    }
    return { items, totalHeight: offset - SIDE_GAP };
  }

  function structuralParent(code) {
    if (primary[code]) return primary[code].parent || '';
    if (nodes[code]?.type === 'son') return nodes[code].host || '';
    return '';
  }

  function hasFamily(code) {
    return structuralChildren(code).length > 0 || familyExtras(code).length > 0;
  }

  function visibleItemTree() {
    const list = [];
    function visit(code, parent = '', depth = 0) {
      const item = {
        code,
        parent,
        depth,
        children: [],
        x: 0,
        y: 0,
        height: MAIN_H,
        subtreeHeight: 0
      };
      list.push(item);
      const extraLayout = expanded.has(code) ? familyExtraLayout(code) : { items: [], totalHeight: 0 };
      item.height = MAIN_H + extraLayout.totalHeight;
      if (expanded.has(code)) {
        item.children = structuralChildren(code).map(child => visit(child, code, depth + 1));
      }
      return item;
    }
    return { list, root: visit(rootCode) };
  }

  function layout() {
    const tree = visibleItemTree();

    function measure(item) {
      if (!item.children.length) {
        item.subtreeHeight = item.height;
        return item.subtreeHeight;
      }
      const childrenHeight = item.children.reduce((sum, child) => sum + measure(child), 0)
        + ROW_GAP * (item.children.length - 1);
      item.subtreeHeight = Math.max(item.height, childrenHeight);
      return item.subtreeHeight;
    }

    // Align the parent with the first child for the shared TANDARA layout.
    // Remaining children continue downward; the virtual canvas takes the growth.
    function place(item, top) {
      item.x = MARGIN_X + item.depth * X_STEP;
      item.y = top;
      if (!item.children.length) return;
      let next = top;
      for (const child of item.children) {
        place(child, next);
        next += child.subtreeHeight + ROW_GAP;
      }
    }

    measure(tree.root);
    place(tree.root, MARGIN_Y);

    positions = new Map();
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const item of tree.list) {
      positions.set(item.code, {
        code: item.code,
        type: 'structural',
        x: item.x,
        y: item.y,
        w: MAIN_W,
        h: MAIN_H,
        cx: item.x + MAIN_W / 2,
        cy: item.y + MAIN_H / 2,
        parent: item.parent,
        depth: item.depth
      });
      minX = Math.min(minX, item.x);
      minY = Math.min(minY, item.y);
      maxX = Math.max(maxX, item.x + MAIN_W);
      maxY = Math.max(maxY, item.y + MAIN_H);

      if (expanded.has(item.code)) {
        const extras = familyExtraLayout(item.code).items;
        extras.forEach(entry => {
          const code = entry.code;
          const sx = item.x + (MAIN_W - SIDE_W) / 2;
          const sy = item.y + MAIN_H + entry.offset;
          positions.set(code, {
            code,
            type: 'side',
            x: sx,
            y: sy,
            w: SIDE_W,
            h: SIDE_H,
            cx: sx + SIDE_W / 2,
            cy: sy + SIDE_H / 2,
            host: item.code
          });
          minX = Math.min(minX, sx);
          maxX = Math.max(maxX, sx + SIDE_W);
          maxY = Math.max(maxY, sy + SIDE_H);
        });
      }
    }

    if (!Number.isFinite(minX)) {
      minX = 0; minY = 0; maxX = 800; maxY = 600;
    }
    bounds = {
      minX: minX - 55,
      minY: minY - 40,
      maxX: maxX + 70,
      maxY: maxY + 65,
      width: maxX - minX + 125,
      height: maxY - minY + 105
    };
    return tree.list;
  }

  function connectorPath(parent, child) {
    const x1 = parent.x + parent.w;
    const y1 = parent.cy;
    const x2 = child.x;
    const y2 = child.cy;
    const elbow = x1 + (x2 - x1) / 2;
    return `M${x1},${y1} H${elbow} V${y2} H${x2}`;
  }

  function render() {
    const visible = layout();
    let links = '';

    for (const item of visible) {
      if (!item.parent) continue;
      const parent = positions.get(item.parent);
      const child = positions.get(item.code);
      if (!parent || !child) continue;
      const cls = searchFocus === item.code ? 'tree-link focused' : 'tree-link';
      links += `<path class="${cls}" d="${connectorPath(parent, child)}"/>`;
    }

    for (const item of visible) {
      if (!expanded.has(item.code)) continue;
      const host = positions.get(item.code);
      const extras = orderedFamilyExtras(item.code);
      if (!host || !extras.length) continue;
      const last = positions.get(extras[extras.length - 1]);
      if (last) links += `<path class="side-link" d="M${host.cx},${host.y + host.h} V${last.y}"/>`;

      for (const group of marriageGroups(item.code)) {
        const spousePos = positions.get(group.spouseCode);
        if (!spousePos) continue;
        for (const childCode of group.childCodes) {
          const childPos = positions.get(childCode);
          if (!childPos) continue;
          let d = '';
          if (childPos.type === 'side') {
            d = `M${spousePos.cx},${spousePos.y + spousePos.h} V${childPos.y}`;
          } else {
            const x1 = spousePos.x + spousePos.w;
            const y1 = spousePos.cy;
            const x2 = childPos.x;
            const y2 = childPos.cy;
            const elbow = x1 + Math.max(24, (x2 - x1) / 2);
            d = `M${x1},${y1} H${elbow} V${y2} H${x2}`;
          }
          links += `<path class="marriage-link" d="${d}"/>`;
        }
      }
    }

    linksLayer.innerHTML = links;
    let html = '';

    for (const item of visible) {
      const pos = positions.get(item.code);
      const rec = nodes[item.code];
      if (!pos || !rec) continue;
      const isRoot = item.code === rootCode;
      const terminal = isTerminalSonCode(item.code);
      const family = hasFamily(item.code);
      const classes = ['node', isRoot ? 'root' : terminal ? 'terminal' : 'primary'];
      if (rec.carrierDaughter) classes.push('carrier-daughter');
      if (rec.type === 'unknown') classes.push('unknown');
      if (rec.protected) classes.push('protected');
      if (selectedCode === item.code) classes.push('selected');
      if (searchFocus === item.code) classes.push('search-focus');
      const displayName = personName(recLabel(rec));

      html += `<g class="${classes.join(' ')}" data-code="${esc(item.code)}" transform="translate(${pos.x},${pos.y})" role="button" tabindex="0" aria-label="${esc(`${item.code} ${recLabel(rec)}`)}">`;
      html += `<title>${esc(`${personName(recLabel(rec))} · ${dateText(rec)}`)}</title>`;
      const structuralMarriage = item.parent ? marriageIndexForChild(item.parent, item.code) : 0;
      if (structuralMarriage) {
        html += `<text class="marriage-label marriage-child-label" x="${MAIN_W / 2}" y="-8" text-anchor="middle">${esc(marriageLabel(structuralMarriage))}</text>`;
      }
      html += `<rect width="${MAIN_W}" height="${pos.h}" rx="10"/>`;
      html += `<text class="node-code" x="13" y="19">${esc(item.code)}</text>`;
      if (item.code === "2.3.4.1.3") {
        html += `<text class="node-code" x="${MAIN_W / 2}" y="19" text-anchor="middle">LOVRINOVIĆI</text>`;
      }
      if (isRoot && /\s+[–—-]\s+/.test(displayName)) {
        html += rootNameAndDatesSvg(displayName, rec);
      } else {
        html += inlineNameSvg(displayName, 'node');
        html += inlineDateSvg(rec, 'node');
      }
      if (family) {
        html += `<g class="toggle-hit" data-toggle="${esc(item.code)}" transform="translate(${MAIN_W - 18},18)" role="button" aria-label="${expanded.has(item.code) ? TXT.closeFamily : TXT.openFamily}">`;
        html += `<circle class="toggle-circle" r="15"></circle>`;
        html += `<text class="toggle-symbol" text-anchor="middle" y="9">${expanded.has(item.code) ? '−' : '+'}</text></g>`;
      }
      if (targets[item.code]) {
        html += `<g class="branch-link-hit" data-target-code="${esc(item.code)}" transform="translate(${MAIN_W - 52},18)" role="link" aria-label="${TXT.openSubbranch}">`;
        html += `<circle class="branch-link-circle" r="11"></circle><text class="branch-link-symbol" text-anchor="middle" y="5">↗</text></g>`;
      }
      html += '</g>';

      if (!expanded.has(item.code)) continue;
      for (const extraCode of orderedFamilyExtras(item.code)) {
        const side = positions.get(extraCode);
        const sideRec = nodes[extraCode];
        if (!side || !sideRec) continue;
        const allowedSideTypes = new Set(['spouse', 'daughter', 'son', 'unknown']);
        const type = allowedSideTypes.has(sideRec.type) ? sideRec.type : 'daughter';
        const sideClasses = ['side-node', type];
        if (sideRec.carrierDaughter) sideClasses.push('carrier-daughter');
        if (sideRec.protected) sideClasses.push('protected');
        if (selectedCode === extraCode) sideClasses.push('selected');
        if (searchFocus === extraCode) sideClasses.push('search-focus');
        const sideName = personName(recLabel(sideRec));
        html += `<g class="${sideClasses.join(' ')}" data-code="${esc(extraCode)}" transform="translate(${side.x},${side.y})" role="button" tabindex="0" aria-label="${esc(`${extraCode} ${recLabel(sideRec)}`)}">`;
        html += `<title>${esc(`${personName(recLabel(sideRec))} · ${dateText(sideRec)}`)}</title>`;
        const sideMarriage = marriageIndexForMember(item.code, extraCode);
        if (sideMarriage) {
          html += `<text class="marriage-label" x="${SIDE_W / 2}" y="-7" text-anchor="middle">${esc(marriageLabel(sideMarriage))}</text>`;
        }
        html += `<rect width="${SIDE_W}" height="${SIDE_H}" rx="8"/>`;
        html += `<text class="side-code" x="10" y="16">${esc(extraCode)}</text>`;
        html += inlineNameSvg(sideName, 'side');
        html += inlineDateSvg(sideRec, 'side');
        html += '</g>';
      }
    }

    nodesLayer.innerHTML = html;
    bindNodeEvents();
    applyTransform();
  }

  function bindNodeEvents() {
    nodesLayer.querySelectorAll('[data-toggle]').forEach(element => {
      element.addEventListener('click', event => {
        event.stopPropagation();
        if (dragMoved) return;
        toggle(element.dataset.toggle);
      });
      element.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          event.stopPropagation();
          toggle(element.dataset.toggle);
        }
      });
    });

    nodesLayer.querySelectorAll('[data-target-code]').forEach(element => {
      element.addEventListener('click', event => {
        event.stopPropagation();
        if (dragMoved) return;
        const url = targets[element.dataset.targetCode];
        if (url) window.top.location.href = url;
      });
    });

    nodesLayer.querySelectorAll('[data-code]').forEach(element => {
      element.addEventListener('click', event => {
        if (event.target.closest('[data-toggle],[data-target-code]') || dragMoved) return;
        event.stopPropagation();
        focusCode(element.dataset.code, true);
      });
      element.addEventListener('keydown', event => {
        if ((event.key === 'Enter' || event.key === ' ') && !event.target.closest('[data-toggle],[data-target-code]')) {
          event.preventDefault();
          focusCode(element.dataset.code, true);
        }
      });
    });
  }

  function applyTransform() {
    viewport.setAttribute('transform', `translate(${panX},${panY}) scale(${scale})`);
  }

  function fit() {
    const width = workspace.clientWidth;
    const height = workspace.clientHeight;
    if (!width || !height) return;
    const sx = (width - 40) / bounds.width;
    const sy = (height - 40) / bounds.height;
    scale = Math.max(MIN_SCALE, Math.min(1.18, sx, sy));
    panX = (width - (bounds.minX + bounds.maxX) * scale) / 2;
    panY = (height - (bounds.minY + bounds.maxY) * scale) / 2;
    applyTransform();
    if (!phoneBar) showStatus(LANG === 'de' ? 'Das Diagramm wurde an das Fenster angepasst.' : LANG === 'en' ? 'The diagram now fits the window.' : 'Dijagram je uklopljen u prostor.');
  }

  function zoomAt(factor, cx = workspace.clientWidth / 2, cy = workspace.clientHeight / 2) {
    const oldScale = scale;
    scale = Math.max(MIN_SCALE, Math.min(3.5, scale * factor));
    panX = cx - (cx - panX) * (scale / oldScale);
    panY = cy - (cy - panY) * (scale / oldScale);
    applyTransform();
  }

  function center(code, withZoom = true) {
    const pos = positions.get(code);
    if (!pos) return;
    if (withZoom) scale = Math.max(scale, 1.42);
    scale = Math.min(scale, 2.1);
    if (phoneBar) scale = Math.min(scale, (workspace.clientWidth - 32) / MAIN_W);
    panX = workspace.clientWidth / 2 - pos.cx * scale;
    panY = workspace.clientHeight / 2 - pos.cy * scale;
    applyTransform();
  }

  function parentOfStructural(code) {
    return structuralParent(code);
  }

  function expandAncestorsFor(code) {
    const rec = nodes[code];
    if (!rec) return;

    let current;
    if (isStructural(code)) {
      current = code;
    } else {
      current = rec.host || '';
      if (current) expanded.add(current); // reveal spouse/daughter
    }

    const seen = new Set();
    while (current && isStructural(current) && !seen.has(current)) {
      seen.add(current);
      const parent = parentOfStructural(current);
      if (!parent) break;
      expanded.add(parent);
      current = parent;
    }
  }

  // Only install the compact controls on a phone. Keep the existing form and menu.
  const phoneView = matchMedia('screen and (pointer: coarse) and (max-width: 600px), screen and (pointer: coarse) and (max-width: 960px) and (max-height: 520px)');
  const phoneHeader = document.getElementById('diagramHeader');
  let phoneBar;
  function phonePanel(key = '') {
    if (!phoneBar) return;
    document.body.dataset.diagramPanel = key;
    if (key) statusBox.classList.remove('show');
    for (const control of phoneBar.children) {
      control.setAttribute('aria-expanded', String(key === control.dataset.panel));
    }
    if (key !== 'search') {
      if (document.activeElement?.closest('.search-wrap')) document.activeElement.blur();
      closeResults();
    }
  }
  function setupPhone() {
    if (phoneBar) {
      phonePanel();
      phoneBar.remove();
      phoneBar = null;
      delete document.body.dataset.diagramPanel;
    }
    if (!phoneView.matches || !phoneHeader) return;
    phoneBar = document.createElement('div');
    phoneBar.className = 'diagram-phone';
    const labels = LANG === 'de' ? ['Menü','Suche','Ansicht','Hilfe'] :
      LANG === 'en' ? ['Menu','Search','View','Help'] : ['Izbornik','Traži','Prikaz','Upute'];
    ['menu','search','view','help'].forEach((key, index) => {
      const control = document.createElement('button');
      control.type = 'button';
      control.textContent = labels[index];
      control.dataset.panel = key;
      control.setAttribute('aria-expanded','false');
      control.onclick = () => phonePanel(document.body.dataset.diagramPanel === key ? '' : key);
      phoneBar.append(control);
    });
    phoneHeader.querySelector('.topbar').after(phoneBar);
    document.body.dataset.diagramPanel = '';
  }
  setupPhone();
  phoneView.addEventListener('change', setupPhone);
  document.addEventListener('keydown', e => {
    if (phoneBar && e.key === 'Escape') phonePanel();
  });
  document.addEventListener('click', e => {
    if (!phoneBar || !document.body.dataset.diagramPanel || e.target.closest('#zoomIn,#zoomOut')) return;
    if (e.target.closest('.header-collapse-btn,.action-group button,#workspace')) phonePanel();
  });

  function focusCode(code, withZoom) {
    if (phoneBar) phonePanel();
    if (!nodes[code]) return;
    expandAncestorsFor(code);
    selectedCode = code;
    searchFocus = code;
    render();
    requestAnimationFrame(() => center(code, withZoom));
    showPersonDetails(code);
    showStatus(`${personName(recLabel(nodes[code]))} · ${code}`);
  }

  function clearExpandedBelow(code) {
    const stack = [...structuralChildren(code)];
    while (stack.length) {
      const child = stack.pop();
      expanded.delete(child);
      stack.push(...structuralChildren(child));
    }
  }

  function toggle(code) {
    if (!isStructural(code) || !hasFamily(code)) return;
    const beforePos = positions.get(code);
    const anchor = beforePos ? {
      x: panX + beforePos.cx * scale,
      y: panY + beforePos.cy * scale
    } : null;

    if (expanded.has(code)) {
      expanded.delete(code);
      clearExpandedBelow(code);
    } else {
      expanded.add(code);
    }

    selectedCode = code;
    render();

    const afterPos = positions.get(code);
    if (anchor && afterPos) {
      panX = anchor.x - afterPos.cx * scale;
      panY = anchor.y - afterPos.cy * scale;
      applyTransform();
    }
    showStatus(`${expanded.has(code) ? TXT.opened : TXT.closed} ${TXT.branch}: ${personName(recLabel(nodes[code]))}`);
  }

  function structuralDepthMap() {
    const map = new Map();
    function visit(code, depth) {
      if (map.has(code)) return;
      map.set(code, depth);
      structuralChildren(code).forEach(child => visit(child, depth + 1));
    }
    visit(rootCode, 0);
    return map;
  }

  const depths = structuralDepthMap();

  function setDepth(maxDepth) {
    expanded.clear();
    for (const [code, depth] of depths) {
      if (depth < Math.max(0, maxDepth - 1) && hasFamily(code)) expanded.add(code);
    }
    render();
    requestAnimationFrame(fit);
  }

  function closeResults() {
    resultsBox.hidden = true;
    resultItems.innerHTML = '';
  }

  /* ---------- PRETRAGA ---------- */

  // Osnova riječi: uklanja završni samoglasnik (mato/mate/mata/matu -> mat).
  // Kratke riječi (3 znaka i manje) ne diraju se.
  function wordStem(word) {
    return word.length > 3 && /[aeiou]$/.test(word) ? word.slice(0, -1) : word;
  }

  // Dvije riječi se podudaraju ako su iste ili imaju istu osnovu.
  function wordMatches(queryWord, nameWord) {
    return queryWord === nameWord || wordStem(queryWord) === wordStem(nameWord);
  }

  // Svaki upit mora se podudarati s nekom riječi u tekstu (ime, otac ili majka).
  function matchName(value, query) {
    if (!query) return true;
    // Hyphenated given names are searchable by either name; code matching stays unchanged.
    const tokens = normalize(query).replace(/-/g, ' ').split(' ').filter(Boolean);
    if (!tokens.length) return true;
    const words = normalize(value).replace(/-/g, ' ').split(' ').filter(Boolean);
    return tokens.every(token => words.some(word => wordMatches(token, word)));
  }

  // Ime osobe: prije pretrage uklanja godine iz zapisa.
  function matchPersonField(value, query) {
    if (!query) return true;
    // Match complete consecutive name words, never stems or hidden aliases.
    const tokens = normalize(query).replace(/-/g, ' ').split(/\s+/).filter(Boolean);
    if (!tokens.length) return false;
    const words = normalize(personName(value).replace(/\([^)]*\)/g, ' ').split(/\s+[–—]\s+/)[0])
      .replace(/-/g, ' ').split(/\s+/).filter(Boolean);
    return words.some((word, i) => tokens.every((token, j) => words[i + j] === token));
  }

  // Šifra: traži podniz (npr. "3.1.1" nalazi sve što počinje tim kodom).
  function matchField(value, query) {
    if (!query) return true;
    const haystack = normalize(value);
    const tokens = normalize(query).split(' ').filter(Boolean);
    return tokens.every(token => haystack.includes(token));
  }

  function search() {
    // Zajedničko pravilo: svaka nova pretraga zatvara karticu prethodnog rezultata.
    // Time više nije potreban Antina-only antina-search-reset.js.
    if (detailsBox) detailsBox.hidden = true;

    const qCode = searchCode.value.trim();
    const qPerson = searchPerson.value.trim();
    const qFather = searchFather.value.trim();
    const qMother = searchMother.value.trim();

    if (!qCode && !qPerson && !qFather && !qMother) {
      showStatus(TXT.enterSearch);
      return;
    }

    const found = Object.values(nodes).filter(rec =>
      matchField(rec.code, qCode)
      && (matchPersonField(recLabel(rec), qPerson)
        || (Array.isArray(rec.searchNames) && rec.searchNames.some(name => matchPersonField(name, qPerson))))
      && matchName(recFather(rec), qFather)
      && matchName(recMother(rec), qMother)
    );

    found.sort((a, b) => {
      const aExact = normalize(a.code) === normalize(qCode) ? -1 : 0;
      const bExact = normalize(b.code) === normalize(qCode) ? -1 : 0;
      if (aExact !== bExact) return aExact - bExact;

      // U svim glavnim granama: poznate godine rođenja od najstarije prema najmlađoj.
      // Osobe bez poznate godine rođenja prikazuju se nakon osoba s poznatom godinom.
      const ay = birthYearNumber(a);
      const by = birthYearNumber(b);
      if (ay == null && by != null) return 1;
      if (ay != null && by == null) return -1;
      if (ay != null && by != null && ay !== by) return ay - by;

      return String(a.code).localeCompare(String(b.code), 'hr', { numeric: true });
    });

    if (!found.length) {
      closeResults();
      showStatus(TXT.noResults);
      return;
    }

    // If the user entered a complete existing code, open that exact person
    // immediately instead of treating descendants with the same prefix as
    // additional matches (e.g. 2.2.1.1 also matches 2.2.1.1.1, ...).
    const exactCodeMatch = qCode
      ? found.find(rec => normalize(rec.code) === normalize(qCode))
      : null;
    if (exactCodeMatch) {
      closeResults();
      focusCode(exactCodeMatch.code, true);
      return;
    }

    if (found.length === 1) {
      closeResults();
      focusCode(found[0].code, true);
      return;
    }

    resultsTitle.textContent = `${TXT.found}: ${found.length}`;
    resultItems.innerHTML = found.slice(0, 80).map(rec =>
      `<button class="search-result" type="button" data-result="${esc(rec.code)}"><strong>${esc(rec.code)}</strong>${esc(personName(recLabel(rec)))}<small>${dateHtml(rec)} · ${TXT.father}: ${esc(recFather(rec) || '—')} · ${TXT.mother}: ${esc(recMother(rec) || '—')}</small></button>`
    ).join('');
    resultsBox.hidden = false;
    resultItems.querySelectorAll('[data-result]').forEach(button => {
      button.addEventListener('click', () => {
        closeResults();
        focusCode(button.dataset.result, true);
      });
    });
  }

  document.getElementById('findBtn').addEventListener('click', search);
  document.getElementById('searchResultsClose').addEventListener('click', closeResults);
  [searchCode, searchPerson, searchFather, searchMother].forEach(input => {
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter') {
        event.preventDefault();
        search();
      } else if (event.key === 'Escape') {
        closeResults();
      }
    });
  });

  document.getElementById('expandAll').addEventListener('click', () => {
    expanded.clear();
    for (const code of depths.keys()) {
      if (hasFamily(code)) expanded.add(code);
    }
    render();
    requestAnimationFrame(fit);
  });
  document.getElementById('collapse').addEventListener('click', () => {
    expanded.clear();
    selectedCode = '';
    searchFocus = '';
    render();
    requestAnimationFrame(fit);
  });
  document.getElementById('threeLevels').addEventListener('click', () => setDepth(3));
  document.getElementById('fit').addEventListener('click', fit);
  document.getElementById('zoomIn').addEventListener('click', () => zoomAt(1.22));
  document.getElementById('zoomOut').addEventListener('click', () => zoomAt(0.82));

  document.getElementById('fullscreenDiagram').addEventListener('click', () => {
    document.body.classList.toggle('diagram-wide');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event('resize'));
      });
    });
  });
  document.getElementById('printDiagram').addEventListener('click', () => window.print());

  svg.addEventListener('wheel', event => {
    event.preventDefault();
    const rect = svg.getBoundingClientRect();
    zoomAt(event.deltaY < 0 ? 1.12 : 0.89, event.clientX - rect.left, event.clientY - rect.top);
  }, { passive: false });

  svg.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.target.closest('[data-toggle],[data-target-code]')) return;
    dragging = true;
    dragMoved = false;
    dragStart = { x: event.clientX, y: event.clientY, panX, panY };
    workspace.classList.add('dragging');
    try { if (!phoneBar || event.pointerType !== "touch") svg.setPointerCapture(event.pointerId); } catch (_error) { /* no-op */ }
  });

  svg.addEventListener('pointermove', event => {
    if (!dragging) return;
    const dx = event.clientX - dragStart.x;
    const dy = event.clientY - dragStart.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) dragMoved = true;
    if (!dragMoved) return;
    panX = dragStart.panX + dx;
    panY = dragStart.panY + dy;
    applyTransform();
  });

  function endDrag() {
    dragging = false;
    workspace.classList.remove('dragging');
    setTimeout(() => { dragMoved = false; }, 0);
  }
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  if (detailsClose) {
    detailsClose.addEventListener('click', event => {
      event.stopPropagation();
      if (detailsBox) detailsBox.hidden = true;
    });
  }

  window.addEventListener('resize', () => {
    render();
    requestAnimationFrame(fit);
  });

  setDepth(3);
})();


/* Zajednički sloj za skrivanje zaglavlja i sinkronizaciju fullscreen oznake. */
/* Zajednički sloj za skrivanje zaglavlja i stanje širine dijagrama. */
(() => {
  'use strict';

  const header = document.getElementById('diagramHeader');
  const button = document.getElementById('headerCollapse');
  const fullBtn = document.getElementById('fullscreenDiagram');

  const setLayoutState = (isWide) => {
    if (!fullBtn) return;

    const enterLabel = fullBtn.dataset.enterLabel || 'Cijeli ekran';
    const exitLabel = fullBtn.dataset.exitLabel || 'Povratak';
    const label = isWide ? exitLabel : enterLabel;

    fullBtn.textContent = label;
    fullBtn.setAttribute('aria-label', label);
    fullBtn.title = label;
  };

  /* =====================================================
     SAKRIVANJE / PRIKAZ GORNJEG DIJELA DIJAGRAMA
     ===================================================== */

  if (header && button) {
    const symbol = button.querySelector('[data-collapse-symbol]');
    const visibleLabel = button.querySelector('[data-collapse-label]');

    const updateHeader = (collapsed) => {
      button.setAttribute('aria-expanded', collapsed ? 'false' : 'true');

      const label = collapsed ? button.dataset.showLabel : button.dataset.hideLabel;
      if (label) {
        button.setAttribute('aria-label', label);
        button.title = label;
      }

      if (symbol) {
        symbol.textContent = collapsed ? '▼' : '▲';
      }

      if (visibleLabel) {
        visibleLabel.textContent = collapsed ? (button.dataset.showLabel || '') : '';
      }
    };

    updateHeader(false);

    button.addEventListener('click', () => {
      const collapsed = header.classList.toggle('header-collapsed');
      updateHeader(collapsed);

      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          window.dispatchEvent(new Event('resize'));
        })
      );
    });
  }

  /* =====================================================
     PODIJELJENI PRIKAZ <-> CIJELA ŠIRINA DIJAGRAMA
     ===================================================== */

  if (fullBtn) {
    setLayoutState(document.body.classList.contains('diagram-wide'));

    fullBtn.addEventListener('click', () => {
      requestAnimationFrame(() => {
        setLayoutState(document.body.classList.contains('diagram-wide'));
      });
    });
  }

})();


