/* Magnata — locações, obras com direitos, personagens Marvel/DC, nomes para geração, sucessos reais de streaming, mapa */
'use strict';

// Locações: nome|país|tipo|custo(×)|valor de produção|incentivo %|desde|lat|lon
D.LOCATIONS_RAW = `Estúdios de Hollywood (Los Angeles)|US|estudio|1.25|80|20|1950|34.1|-118.3
Burbank Studios|US|estudio|1.2|78|20|1950|34.18|-118.31
Atlanta (Trilith Studios)|US|estudio|.95|76|30|2008|33.75|-84.39
Nova York|US|cidade|1.3|86|30|1950|40.71|-74.0
Nova Orleans|US|cidade|.95|74|30|2002|29.95|-90.07
Albuquerque|US|deserto|.9|72|25|2002|35.08|-106.65
Monument Valley|US|deserto|1.0|88|0|1950|36.99|-110.1
Las Vegas|US|cidade|1.1|78|0|1950|36.17|-115.14
Chicago|US|cidade|1.05|78|30|1950|41.88|-87.63
Miami|US|praia|1.1|78|0|1950|25.76|-80.19
Havaí (Oahu)|US|ilha|1.2|86|22|1960|21.3|-157.85
Alasca|US|neve|1.25|84|0|1950|61.2|-149.9
Yellowstone|US|montanha|1.1|86|0|1950|44.4|-110.6
São Francisco|US|cidade|1.2|82|0|1950|37.77|-122.42
Vancouver|CA|cidade|.92|76|28|1990|49.28|-123.12
Toronto|CA|cidade|.92|74|25|1990|43.65|-79.38
Montreal|CA|cidade|.9|74|25|1990|45.5|-73.57
Rochosas Canadenses (Banff)|CA|montanha|1.0|88|28|1950|51.18|-115.57
Londres|UK|cidade|1.2|86|25|1950|51.51|-0.13
Pinewood Studios|UK|estudio|1.1|82|25|1950|51.55|-0.53
Leavesden (Warner Bros. Studios)|UK|estudio|1.1|84|25|2000|51.69|-0.42
Shepperton Studios|UK|estudio|1.05|78|25|1950|51.41|-0.46
Highlands Escocesas|UK|montanha|1.0|88|25|1950|57.1|-4.7
Edimburgo|UK|cidade|1.0|82|25|1950|55.95|-3.19
Irlanda do Norte (Titanic Studios)|UK|estudio|.9|78|25|2008|54.61|-5.91
Dublin|IE|cidade|.95|76|32|1990|53.35|-6.26
Paris|FR|cidade|1.2|90|30|1950|48.86|2.35
Côte d'Azur (Nice)|FR|praia|1.15|86|30|1950|43.7|7.27
Mont-Saint-Michel|FR|historico|1.0|88|30|1950|48.64|-1.51
Alpes Franceses (Chamonix)|FR|neve|1.1|86|30|1950|45.92|6.87
Roma (Cinecittà)|IT|estudio|.95|84|40|1950|41.85|12.57
Veneza|IT|historico|1.25|92|40|1950|45.44|12.33
Toscana|IT|campo|1.0|88|40|1950|43.4|11.0
Sicília|IT|praia|.9|82|40|1950|37.6|14.0
Costa Amalfitana|IT|praia|1.1|90|40|1950|40.63|14.6
Dolomitas|IT|montanha|1.0|88|40|1950|46.4|11.85
Madri|ES|cidade|.9|78|30|1950|40.42|-3.7
Barcelona|ES|cidade|.95|82|30|1950|41.39|2.17
Ilhas Canárias|ES|ilha|.85|82|50|2015|28.3|-16.6
Almería (deserto de Tabernas)|ES|deserto|.75|78|30|1960|37.05|-2.4
Berlim (Studio Babelsberg)|DE|estudio|.95|80|20|1950|52.39|13.12
Baviera (Neuschwanstein)|DE|historico|1.0|88|20|1950|47.56|10.75
Praga (Barrandov)|CZ|estudio|.75|80|25|1950|50.03|14.4
Budapeste (Origo Studios)|HU|estudio|.7|78|30|2004|47.5|19.04
Malta (Mediterranean Film Studios)|MT|estudio|.85|76|40|1964|35.88|14.51
Dubrovnik|HR|historico|.8|86|25|1950|42.65|18.09
Islândia|IS|neve|1.15|92|35|1950|64.15|-21.94
Noruega (fiordes)|NO|montanha|1.15|90|25|1950|61.0|7.0
Santorini|GR|ilha|1.0|90|40|1950|36.39|25.46
Atenas|GR|historico|.85|84|40|1950|37.98|23.73
Istambul|TR|cidade|.8|86|0|1950|41.01|28.98
Lisboa|PT|cidade|.8|84|30|1950|38.72|-9.14
Porto|PT|cidade|.75|82|30|1950|41.15|-8.61
Sintra|PT|historico|.75|86|30|1950|38.8|-9.39
Algarve|PT|praia|.8|84|30|1950|37.1|-8.2
Ilha da Madeira|PT|ilha|.85|86|30|1950|32.75|-16.95
Açores|PT|ilha|.9|86|30|1950|37.75|-25.66
Rio de Janeiro|BR|cidade|.75|88|0|1950|-22.9|-43.2
São Paulo|BR|cidade|.75|78|0|1950|-23.55|-46.63
Estúdios Globo (Projac)|BR|estudio|.7|76|0|1995|-22.97|-43.4
Vera Cruz (São Bernardo do Campo)|BR|estudio|.6|66|0|1950|-23.69|-46.56
Salvador|BR|historico|.65|84|0|1950|-12.97|-38.5
Recife e Olinda|BR|historico|.6|82|0|1950|-8.05|-34.9
Sertão nordestino|BR|deserto|.55|84|0|1950|-8.8|-39.0
Lençóis Maranhenses|BR|deserto|.8|94|0|1950|-2.5|-43.1
Amazônia (Manaus)|BR|floresta|.95|94|0|1950|-3.1|-60.0
Pantanal|BR|rio|.9|92|0|1950|-18.0|-56.5
Fernando de Noronha|BR|ilha|1.1|94|0|1950|-3.85|-32.42
Foz do Iguaçu|BR|rio|.8|92|0|1950|-25.69|-54.44
Ouro Preto|BR|historico|.6|84|0|1950|-20.39|-43.5
Gramado e Serra Gaúcha|BR|campo|.65|80|0|1950|-29.37|-50.87
Brasília|BR|cidade|.65|78|0|1960|-15.79|-47.88
Chapada Diamantina|BR|montanha|.7|90|0|1950|-12.6|-41.4
Cidade do México|MX|cidade|.65|82|0|1950|19.43|-99.13
Estudios Churubusco|MX|estudio|.6|74|0|1950|19.35|-99.15
Baja Studios (Rosarito)|MX|estudio|.7|74|0|1996|32.36|-117.06
Cancún e Riviera Maya|MX|praia|.8|86|0|1975|21.16|-86.85
Oaxaca|MX|historico|.6|84|0|1950|17.06|-96.73
Durango|MX|deserto|.55|80|0|1950|24.02|-104.66
Seul|KR|cidade|.85|84|25|1950|37.57|126.98
Busan|KR|cidade|.8|80|25|1950|35.18|129.08
Ilha de Jeju|KR|ilha|.85|86|25|1950|33.4|126.55
Tóquio|JP|cidade|1.2|90|0|1950|35.68|139.69
Quioto|JP|historico|1.1|92|0|1950|35.01|135.77
Hong Kong|HK|cidade|1.0|88|0|1950|22.32|114.17
Xangai|CN|cidade|.85|84|0|1980|31.23|121.47
Hengdian World Studios|CN|estudio|.6|76|0|1996|29.15|120.31
Bangkok|TH|cidade|.7|80|20|1950|13.76|100.5
Phi Phi (Tailândia)|TH|ilha|.8|90|20|1970|7.74|98.77
Bali|ID|ilha|.85|90|0|1960|-8.4|115.19
Mumbai (Film City)|IN|estudio|.5|72|0|1977|19.16|72.88
Rajastão|IN|deserto|.55|88|0|1950|26.9|75.8
Dubai|AE|cidade|1.1|86|30|1990|25.2|55.27
Abu Dhabi (deserto de Liwa)|AE|deserto|1.0|90|35|2010|23.1|53.8
Wadi Rum|JO|deserto|.8|92|20|1960|29.57|35.42
Petra|JO|historico|.85|94|20|1960|30.33|35.44
Ouarzazate (Atlas Studios)|MA|deserto|.6|86|20|1983|30.92|-6.91
Marrakech|MA|cidade|.65|84|20|1950|31.63|-7.99
Cairo e Pirâmides de Gizé|EG|historico|.7|94|0|1950|29.98|31.13
Cidade do Cabo|ZA|cidade|.7|86|25|1990|-33.92|18.42
Quênia (savana)|KE|campo|.85|90|0|1950|-1.5|35.1
Gold Coast (Village Roadshow Studios)|AU|estudio|.95|78|30|1991|-27.91|153.31
Sydney|AU|cidade|1.0|84|30|1950|-33.87|151.21
Outback australiano|AU|deserto|.95|90|30|1950|-23.7|133.87
Nova Zelândia (Wellington)|NZ|montanha|1.0|92|40|1990|-41.29|174.78
Patagônia|AR|montanha|.9|94|0|1950|-50.3|-72.9
Buenos Aires|AR|cidade|.6|84|0|1950|-34.6|-58.38
Machu Picchu|PE|historico|.85|96|0|1950|-13.16|-72.55
Deserto do Atacama|CL|deserto|.75|92|0|1950|-24.5|-69.25
Havana|CU|historico|.7|86|0|1950|23.11|-82.37
Antártida|AQ|neve|2.0|98|0|1980|-75.0|0.0
Estúdio virtual (volume de LED)|US|estudio|1.15|84|20|2019|34.0|-118.4`;

D.LOCATIONS = D.LOCATIONS_RAW.split('\n').map((l, i) => {
  const [name, country, type, cost, value, inc, from, lat, lon] = l.split('|');
  return { id: 'loc' + i, name, country, type, cost: +cost, value: +value, inc: +inc / 100, from: +from, lat: +lat, lon: +lon };
});
D.LOC_TYPES = { estudio: '🎬 Estúdio', cidade: '🏙️ Cidade', historico: '🏛️ Histórico', praia: '🏖️ Praia', ilha: '🏝️ Ilha', deserto: '🏜️ Deserto', neve: '❄️ Neve', floresta: '🌳 Floresta', montanha: '⛰️ Montanha', campo: '🌾 Campo', rio: '🌊 Rio' };

// Contornos simplificados dos continentes [lon, lat] para o mapa
D.WORLD_SHAPES = [
  [[-168, 65], [-140, 70], [-95, 72], [-80, 63], [-60, 55], [-53, 47], [-66, 44], [-70, 41], [-76, 35], [-81, 31], [-80, 25], [-83, 29], [-90, 29], [-97, 26], [-97, 22], [-92, 18], [-87, 21], [-88, 16], [-83, 10], [-79, 9], [-82, 8], [-86, 12], [-92, 14], [-105, 20], [-110, 23], [-112, 30], [-117, 32], [-121, 35], [-124, 40], [-124, 48], [-130, 55], [-140, 60], [-152, 58], [-165, 60]],
  [[-50, 60], [-42, 60], [-20, 70], [-20, 80], [-50, 82], [-70, 78], [-55, 70]],
  [[-80, 9], [-72, 12], [-62, 11], [-52, 5], [-35, -5], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-65, -42], [-68, -50], [-72, -53], [-75, -48], [-73, -38], [-71, -30], [-70, -18], [-76, -13], [-81, -5], [-80, 0], [-77, 7]],
  [[-10, 36], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [8, 57], [12, 56], [10, 59], [5, 62], [14, 68], [25, 71], [31, 70], [40, 66], [44, 68], [60, 69], [60, 55], [50, 45], [40, 42], [28, 41], [26, 38], [23, 36], [20, 40], [16, 38], [12, 44], [8, 44], [3, 43], [-1, 37], [-6, 36]],
  [[-5, 50], [1, 51], [2, 53], [-2, 56], [-3, 58], [-6, 58], [-5, 55], [-3, 54], [-5, 52]],
  [[-10, 52], [-6, 52], [-6, 55], [-8, 55], [-10, 54]],
  [[-17, 21], [-16, 28], [-10, 30], [-6, 35], [10, 37], [11, 33], [20, 31], [32, 31], [34, 28], [39, 22], [43, 12], [51, 12], [44, 0], [40, -10], [40, -15], [35, -24], [33, -26], [28, -33], [20, -35], [18, -32], [14, -23], [12, -15], [13, -5], [9, 0], [9, 4], [4, 6], [-5, 5], [-10, 6], [-15, 11], [-17, 15]],
  [[26, 41], [36, 36], [35, 32], [43, 13], [52, 16], [57, 24], [56, 27], [62, 25], [67, 24], [73, 21], [77, 8], [80, 13], [80, 16], [87, 22], [92, 22], [98, 16], [98, 8], [104, 1], [104, 10], [109, 12], [107, 21], [110, 21], [117, 24], [122, 30], [121, 37], [118, 39], [122, 40], [126, 38], [129, 35], [129, 41], [135, 43], [141, 46], [140, 53], [135, 55], [143, 59], [155, 59], [163, 61], [178, 64], [180, 68], [170, 70], [150, 72], [130, 72], [113, 74], [100, 77], [80, 73], [68, 70], [60, 69], [44, 68], [40, 66], [31, 70], [30, 60], [40, 50], [50, 45], [48, 42], [40, 41]],
  [[130, 31], [135, 34], [140, 35], [141, 39], [142, 43], [145, 44], [141, 45], [139, 40], [136, 36], [132, 34]],
  [[95, 5], [100, 2], [106, -6], [103, -5], [97, 1]],
  [[109, 1], [117, 7], [119, 1], [116, -4], [110, -3]],
  [[114, -22], [122, -18], [130, -12], [137, -12], [142, -10], [146, -19], [153, -25], [151, -34], [146, -39], [140, -38], [135, -35], [131, -31], [124, -34], [115, -34], [113, -26]],
  [[172, -34], [178, -38], [175, -41], [171, -44], [167, -46], [170, -41]],
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
  [[-60, -64], [-40, -72], [0, -70], [60, -67], [120, -66], [170, -72], [180, -80], [-180, -80], [-150, -76], [-90, -72]]
];

// Obras com direitos compráveis: título|autor|ano|tipo|gênero|fama|direitos vendidos a (estúdio:ano)|personagens|volumes
D.IP_RAW = `Dom Casmurro|Machado de Assis|1899|livro|drama|70||Bentinho,Capitu,Escobar,José Dias|1
Memórias Póstumas de Brás Cubas|Machado de Assis|1881|livro|comedia|62||Brás Cubas,Virgília,Quincas Borba|1
O Cortiço|Aluísio Azevedo|1890|livro|drama|50||João Romão,Bertoleza,Rita Baiana,Jerônimo|1
Iracema|José de Alencar|1865|livro|romance|52||Iracema,Martim,Poti|1
O Guarani|José de Alencar|1857|livro|aventura|50||Peri,Ceci,Dom Antônio de Mariz|1
Senhora|José de Alencar|1875|livro|romance|48||Aurélia Camargo,Fernando Seixas|1
Vidas Secas|Graciliano Ramos|1938|livro|drama|56||Fabiano,Sinhá Vitória,Baleia|1
Capitães da Areia|Jorge Amado|1937|livro|drama|60||Pedro Bala,Professor,Dora,Sem-Pernas|1
Gabriela, Cravo e Canela|Jorge Amado|1958|livro|romance|74|TV Globo:1975|Gabriela,Nacib,Mundinho Falcão|1
Dona Flor e Seus Dois Maridos|Jorge Amado|1966|livro|comedia|72|Embrafilme:1976|Dona Flor,Vadinho,Teodoro|1
Tieta do Agreste|Jorge Amado|1977|livro|comedia|66|TV Globo:1989|Tieta,Perpétua,Ricardo|1
Grande Sertão: Veredas|Guimarães Rosa|1956|livro|faroeste|68||Riobaldo,Diadorim,Zé Bebelo,Hermógenes|1
O Auto da Compadecida|Ariano Suassuna|1955|peça|comedia|78|Globo Filmes:1999|João Grilo,Chicó,Padre João,O Encourado|1
O Alquimista|Paulo Coelho|1988|livro|aventura|80||Santiago,O Alquimista,Fátima|1
Cidade de Deus|Paulo Lins|1997|livro|policial|70|Globo Filmes:2001|Buscapé,Zé Pequeno,Bené,Mané Galinha|1
Sítio do Picapau Amarelo|Monteiro Lobato|1920|livro|familia|82||Narizinho,Pedrinho,Emília,Visconde de Sabugosa,Dona Benta,Tia Nastácia|23
Turma da Mônica|Mauricio de Sousa|1959|hq|familia|86|Mauricio de Sousa Produções:1982|Mônica,Cebolinha,Cascão,Magali|50
O Pagador de Promessas|Dias Gomes|1960|peça|drama|58|Embrafilme:1962|Zé do Burro,Rosa,Padre Olavo|1
Orgulho e Preconceito|Jane Austen|1813|livro|romance|84||Elizabeth Bennet,Mr. Darcy,Jane Bennet,Mr. Bingley|1
Drácula|Bram Stoker|1897|livro|terror|88||Conde Drácula,Jonathan Harker,Mina Harker,Van Helsing|1
Frankenstein|Mary Shelley|1818|livro|terror|86||Victor Frankenstein,A Criatura,Elizabeth|1
Sherlock Holmes|Arthur Conan Doyle|1887|livro|suspense|92||Sherlock Holmes,Dr. Watson,Professor Moriarty,Irene Adler|9
Os Miseráveis|Victor Hugo|1862|livro|historico|86||Jean Valjean,Javert,Fantine,Cosette|1
O Conde de Monte Cristo|Alexandre Dumas|1844|livro|aventura|84||Edmond Dantès,Mercédès,Fernand Mondego|1
Os Três Mosqueteiros|Alexandre Dumas|1844|livro|aventura|84||D'Artagnan,Athos,Porthos,Aramis,Milady|1
Guerra e Paz|Liev Tolstói|1869|livro|historico|78||Pierre Bezukhov,Natasha Rostova,Andrei Bolkonsky|1
Anna Kariênina|Liev Tolstói|1878|livro|romance|78||Anna Kariênina,Conde Vronsky,Levin|1
Dom Quixote|Miguel de Cervantes|1605|livro|comedia|82||Dom Quixote,Sancho Pança,Dulcineia|2
Moby Dick|Herman Melville|1851|livro|aventura|76||Capitão Ahab,Ishmael,Queequeg|1
A Ilha do Tesouro|Robert Louis Stevenson|1883|livro|aventura|80||Jim Hawkins,Long John Silver,Capitão Flint|1
Peter Pan|J. M. Barrie|1911|livro|fantasia|88||Peter Pan,Wendy,Capitão Gancho,Sininho|1
Alice no País das Maravilhas|Lewis Carroll|1865|livro|fantasia|88||Alice,Chapeleiro Maluco,Rainha de Copas,Gato de Cheshire|2
Pinóquio|Carlo Collodi|1883|livro|familia|86||Pinóquio,Gepeto,Grilo Falante|1
O Pequeno Príncipe|Antoine de Saint-Exupéry|1943|livro|familia|90||O Pequeno Príncipe,O Aviador,A Rosa,A Raposa|1
O Grande Gatsby|F. Scott Fitzgerald|1925|livro|drama|84|Paramount Pictures:1974|Jay Gatsby,Daisy Buchanan,Nick Carraway|1
O Senhor dos Anéis|J. R. R. Tolkien|1954|livro|fantasia|98|United Artists:1969|Frodo,Gandalf,Aragorn,Sam,Gollum,Sauron,Legolas|3
O Hobbit|J. R. R. Tolkien|1937|livro|fantasia|92|United Artists:1969|Bilbo Bolseiro,Gandalf,Thorin,Smaug|1
As Crônicas de Nárnia|C. S. Lewis|1950|livro|fantasia|88|Walt Disney Studios:2001|Aslam,Lúcia,Edmundo,Pedro,Susana,Feiticeira Branca|7
Duna|Frank Herbert|1965|livro|scifi|90|Dino De Laurentiis:1981|Paul Atreides,Lady Jessica,Chani,Barão Harkonnen|6
O Poderoso Chefão|Mario Puzo|1969|livro|policial|88|Paramount Pictures:1969|Vito Corleone,Michael Corleone,Sonny,Kay Adams|1
Tubarão|Peter Benchley|1974|livro|suspense|82|Universal Pictures:1973|Chefe Brody,Quint,Hooper|1
O Iluminado|Stephen King|1977|livro|terror|86|Warner Bros.:1977|Jack Torrance,Wendy Torrance,Danny Torrance|1
It: A Coisa|Stephen King|1986|livro|terror|88|Warner Bros.:1990|Pennywise,Bill Denbrough,Beverly Marsh,Richie Tozier|1
O Exorcista|William Peter Blatty|1971|livro|terror|84|Warner Bros.:1971|Regan,Padre Karras,Padre Merrin|1
Jurassic Park|Michael Crichton|1990|livro|scifi|90|Universal Pictures:1990|Alan Grant,Ellie Sattler,Ian Malcolm,John Hammond|2
Harry Potter|J. K. Rowling|1997|livro|fantasia|99|Warner Bros.:1999|Harry Potter,Hermione Granger,Rony Weasley,Dumbledore,Voldemort,Snape,Hagrid|7
Jogos Vorazes|Suzanne Collins|2008|livro|scifi|90|Lionsgate:2009|Katniss Everdeen,Peeta Mellark,Gale,Presidente Snow|4
Crepúsculo|Stephenie Meyer|2005|livro|romance|86|Summit Entertainment:2004|Bella Swan,Edward Cullen,Jacob Black|4
Cinquenta Tons de Cinza|E. L. James|2011|livro|romance|80|Universal Pictures:2012|Anastasia Steele,Christian Grey|3
Garota Exemplar|Gillian Flynn|2012|livro|suspense|80|20th Century Fox:2012|Amy Dunne,Nick Dunne|1
O Código Da Vinci|Dan Brown|2003|livro|suspense|86|Columbia Pictures / Sony:2004|Robert Langdon,Sophie Neveu,Silas|1
As Crônicas de Gelo e Fogo|George R. R. Martin|1996|livro|fantasia|94|HBO:2007|Jon Snow,Daenerys Targaryen,Tyrion Lannister,Cersei Lannister,Arya Stark|5
The Witcher|Andrzej Sapkowski|1993|livro|fantasia|86|Netflix:2017|Geralt de Rívia,Yennefer,Ciri,Jaskier|8
Percy Jackson|Rick Riordan|2005|livro|fantasia|84|20th Century Fox:2004|Percy Jackson,Annabeth Chase,Grover|5
Wicked|Gregory Maguire|1995|livro|musical|84|Universal Pictures:2003|Elphaba,Glinda,Fiyero|1
Mulherzinhas|Louisa May Alcott|1868|livro|drama|80||Jo March,Meg,Beth,Amy,Laurie|1
Romeu e Julieta|William Shakespeare|1597|peça|romance|94||Romeu,Julieta,Mercúcio,Teobaldo|1
Hamlet|William Shakespeare|1603|peça|drama|90||Hamlet,Ofélia,Cláudio,Gertrudes|1
Cinderela (conto)|Charles Perrault|1697|conto|familia|90||Cinderela,Fada Madrinha,Príncipe,Madrasta|1
Branca de Neve (conto)|Irmãos Grimm|1812|conto|familia|90||Branca de Neve,Rainha Má,Sete Anões|1
A Bela e a Fera (conto)|Jeanne-Marie Leprince de Beaumont|1756|conto|romance|88||Bela,Fera,Gaston|1
O Mágico de Oz|L. Frank Baum|1900|livro|fantasia|88||Dorothy,Espantalho,Homem de Lata,Leão Covarde,Bruxa Má do Oeste|14
1984|George Orwell|1949|livro|scifi|86||Winston Smith,Julia,O'Brien,Grande Irmão|1
Admirável Mundo Novo|Aldous Huxley|1932|livro|scifi|80||Bernard Marx,Lenina Crowne,John Selvagem|1
Fundação|Isaac Asimov|1951|livro|scifi|84|Apple TV+:2018|Hari Seldon,Gaal Dornick,Salvor Hardin|7
O Guia do Mochileiro das Galáxias|Douglas Adams|1979|livro|comedia|82|Walt Disney Studios:2004|Arthur Dent,Ford Prefect,Zaphod,Marvin|5
Asterix|René Goscinny e Albert Uderzo|1959|hq|comedia|88|Pathé:1999|Asterix,Obelix,Panoramix,Ideiafix|40
Tintim|Hergé|1929|hq|aventura|88|Paramount Pictures:2008|Tintim,Milu,Capitão Haddock|24
Watchmen|Alan Moore e Dave Gibbons|1986|hq|heroi|84|Warner Bros.:2004|Rorschach,Dr. Manhattan,Ozymandias,Espectral|1
The Walking Dead|Robert Kirkman|2003|hq|terror|86|AMC:2009|Rick Grimes,Michonne,Negan,Daryl|32
The Boys|Garth Ennis|2006|hq|heroi|84|Amazon MGM Studios:2016|Billy Butcher,Hughie,Capitão Pátria,Starlight|12
Sandman|Neil Gaiman|1989|hq|fantasia|84|Netflix:2019|Sonho,Morte,Lúcifer,Coríntio|10
Akira|Katsuhiro Otomo|1982|manga|scifi|86|Warner Bros.:2002|Kaneda,Tetsuo,Kei|6
Ghost in the Shell|Masamune Shirow|1989|manga|scifi|82|Paramount Pictures:2008|Major Motoko Kusanagi,Batou,O Mestre dos Fantoches|3
One Piece|Eiichiro Oda|1997|manga|aventura|94|Netflix:2020|Monkey D. Luffy,Zoro,Nami,Sanji,Usopp|108
Death Note|Tsugumi Ohba|2003|manga|suspense|88|Warner Bros.:2009|Light Yagami,L,Ryuk,Misa|12
Dragon Ball|Akira Toriyama|1984|manga|acao|94|20th Century Fox:2002|Goku,Vegeta,Bulma,Piccolo,Freeza|42
Naruto|Masashi Kishimoto|1999|manga|acao|92|Lionsgate:2015|Naruto Uzumaki,Sasuke Uchiha,Sakura,Kakashi|72
Attack on Titan|Hajime Isayama|2009|manga|fantasia|90|Warner Bros.:2013|Eren Yeager,Mikasa,Armin,Levi|34
Itaewon Class|Jo Kwang-jin|2016|webtoon|drama|72|JTBC:2019|Park Sae-ro-yi,Jo Yi-seo,Jang Dae-hee|1
Sweet Home|Kim Carnby|2017|webtoon|terror|74|Netflix:2019|Cha Hyun-su,Pyeon Sang-wook,Lee Eun-yu|3
Os Sertões|Euclides da Cunha|1902|livro|historico|60||Antônio Conselheiro,Moreira César|1
O Tempo e o Vento|Erico Verissimo|1949|livro|historico|66|TV Globo:1985|Ana Terra,Capitão Rodrigo,Bibiana|3
Éramos Seis|Maria José Dupré|1943|livro|drama|60|TV Tupi:1958|Dona Lola,Júlio,Carlos,Alfredo|1
A Moreninha|Joaquim Manuel de Macedo|1844|livro|romance|50||Carolina,Augusto|1
Macunaíma|Mário de Andrade|1928|livro|comedia|64|Embrafilme:1969|Macunaíma,Jiguê,Maanape,Venceslau Pietro Pietra|1
A Hora da Estrela|Clarice Lispector|1977|livro|drama|64|Embrafilme:1985|Macabéa,Olímpico,Rodrigo S.M.|1
Torto Arado|Itamar Vieira Junior|2019|livro|drama|72||Bibiana,Belonísia,Zeca Chapéu Grande|1
Ensaio sobre a Cegueira|José Saramago|1995|livro|drama|80|Miramax:2005|A mulher do médico,O médico,O primeiro cego|1
Os Maias|Eça de Queirós|1888|livro|drama|72||Carlos da Maia,Maria Eduarda,João da Ega|1
O Primo Basílio|Eça de Queirós|1878|livro|romance|66||Luísa,Basílio,Juliana,Jorge|1
Como Água para Chocolate|Laura Esquivel|1989|livro|romance|74|Miramax:1992|Tita,Pedro,Mamá Elena|1
Cem Anos de Solidão|Gabriel García Márquez|1967|livro|fantasia|88|Netflix:2019|José Arcadio Buendía,Úrsula Iguarán,Coronel Aureliano Buendía|1
O Amor nos Tempos do Cólera|Gabriel García Márquez|1985|livro|romance|78|New Line Cinema:2006|Florentino Ariza,Fermina Daza,Dr. Juvenal Urbino|1
O Perfume|Patrick Süskind|1985|livro|suspense|78|Constantin Film:2001|Jean-Baptiste Grenouille,Laura Richis|1
O Nome da Rosa|Umberto Eco|1980|livro|suspense|80|Constantin Film:1985|Guilherme de Baskerville,Adso de Melk,Jorge de Burgos|1
O Leopardo|Giuseppe Tomasi di Lampedusa|1958|livro|historico|76|Titanus:1962|Príncipe de Salina,Tancredi,Angelica|1
A Amiga Genial|Elena Ferrante|2011|livro|drama|78|HBO:2016|Lenù,Lila,Nino Sarratore|4
Pachinko|Min Jin Lee|2017|livro|historico|76|Apple TV+:2018|Sunja,Hansu,Isak,Mozasu|1
`;

// Personagens Marvel/DC: nome|universo|tipo|equipe|fama|estreia nos quadrinhos|CGI 0-3|ator original (live-action)
D.HEROES_RAW = `Superman|DC|herói|Liga da Justiça|99|1938|2|Christopher Reeve
Batman|DC|herói|Liga da Justiça|99|1939|1|Adam West
Mulher-Maravilha|DC|herói|Liga da Justiça|94|1941|1|Lynda Carter
Flash|DC|herói|Liga da Justiça|86|1956|3|John Wesley Shipp
Lanterna Verde|DC|herói|Liga da Justiça|80|1959|3|Ryan Reynolds
Aquaman|DC|herói|Liga da Justiça|82|1941|3|Jason Momoa
Ciborgue|DC|herói|Jovens Titãs|66|1980|3|Ray Fisher
Caçador de Marte|DC|herói|Liga da Justiça|60|1955|3|David Harewood
Supergirl|DC|herói|Família Superman|74|1959|2|Helen Slater
Batgirl|DC|herói|Família Batman|70|1961|1|Yvonne Craig
Robin|DC|herói|Família Batman|80|1940|1|Burt Ward
Asa Noturna|DC|herói|Jovens Titãs|72|1984|1|Brenton Thwaites
Arqueiro Verde|DC|herói|Liga da Justiça|74|1941|1|Stephen Amell
Shazam|DC|herói|Família Marvel (DC)|72|1940|2|Tom Tyler
Constantine|DC|anti-herói|Liga da Justiça Sombria|68|1985|2|Keanu Reeves
Monstro do Pântano|DC|anti-herói|Liga da Justiça Sombria|58|1971|3|Dick Durock
Besouro Azul|DC|herói|—|58|1966|3|Xolo Maridueña
Gavião Negro|DC|herói|Sociedade da Justiça|56|1940|2|Aldis Hodge
Adão Negro|DC|anti-herói|Sociedade da Justiça|62|1945|3|Dwayne Johnson
Arlequina|DC|anti-herói|Esquadrão Suicida|90|1992|1|Margot Robbie
Pacificador|DC|anti-herói|Esquadrão Suicida|60|1966|1|John Cena
Pistoleiro|DC|anti-herói|Esquadrão Suicida|62|1950|1|Will Smith
Mulher-Gato|DC|anti-herói|—|86|1940|1|Julie Newmar
Coringa|DC|vilão|—|99|1940|1|Cesar Romero
Lex Luthor|DC|vilão|Legião do Mal|88|1940|1|Gene Hackman
Pinguim|DC|vilão|—|80|1941|1|Burgess Meredith
Charada|DC|vilão|—|76|1948|1|Frank Gorshin
Bane|DC|vilão|—|78|1993|1|Tom Hardy
Duas-Caras|DC|vilão|—|74|1942|2|Tommy Lee Jones
Espantalho|DC|vilão|—|66|1941|1|Cillian Murphy
Hera Venenosa|DC|vilão|—|72|1966|2|Uma Thurman
Ra's al Ghul|DC|vilão|Liga das Sombras|70|1971|1|Liam Neeson
Darkseid|DC|vilão|Apokolips|84|1970|3|Ray Porter
Zod|DC|vilão|Kryptonianos|74|1961|2|Terence Stamp
Brainiac|DC|vilão|—|66|1958|3|Blake Ritson
Apocalypse (Doomsday)|DC|vilão|—|70|1992|3|Robin Atkin Downes
Sinestro|DC|vilão|Tropa Sinestro|62|1961|3|Mark Strong
Flash Reverso|DC|vilão|—|60|1963|3|Tom Cavanagh
Exterminador (Deathstroke)|DC|vilão|—|70|1980|1|Joe Manganiello
Homem-Aranha|Marvel|herói|Vingadores|99|1962|2|Tobey Maguire
Homem de Ferro|Marvel|herói|Vingadores|96|1963|3|Robert Downey Jr.
Capitão América|Marvel|herói|Vingadores|94|1941|1|Chris Evans
Thor|Marvel|herói|Vingadores|92|1962|2|Chris Hemsworth
Hulk|Marvel|herói|Vingadores|92|1962|3|Lou Ferrigno
Viúva Negra|Marvel|herói|Vingadores|88|1964|1|Scarlett Johansson
Gavião Arqueiro|Marvel|herói|Vingadores|72|1964|1|Jeremy Renner
Pantera Negra|Marvel|herói|Vingadores|88|1966|2|Chadwick Boseman
Doutor Estranho|Marvel|herói|Vingadores|84|1963|3|Benedict Cumberbatch
Capitã Marvel|Marvel|herói|Vingadores|78|1968|3|Brie Larson
Homem-Formiga|Marvel|herói|Vingadores|74|1962|3|Paul Rudd
Vespa|Marvel|herói|Vingadores|64|1963|3|Evangeline Lilly
Feiticeira Escarlate|Marvel|herói|Vingadores|82|1964|3|Elizabeth Olsen
Visão|Marvel|herói|Vingadores|72|1968|3|Paul Bettany
Falcão|Marvel|herói|Vingadores|72|1969|2|Anthony Mackie
Soldado Invernal|Marvel|anti-herói|Vingadores|76|1941|1|Sebastian Stan
Wolverine|Marvel|anti-herói|X-Men|96|1974|1|Hugh Jackman
Professor Xavier|Marvel|herói|X-Men|84|1963|1|Patrick Stewart
Ciclope|Marvel|herói|X-Men|74|1963|2|James Marsden
Tempestade|Marvel|herói|X-Men|78|1975|2|Halle Berry
Jean Grey|Marvel|herói|X-Men|80|1963|2|Famke Janssen
Vampira|Marvel|herói|X-Men|72|1981|1|Anna Paquin
Noturno|Marvel|herói|X-Men|66|1975|2|Alan Cumming
Fera|Marvel|herói|X-Men|62|1963|2|Kelsey Grammer
Gambit|Marvel|herói|X-Men|66|1990|1|Taylor Kitsch
Deadpool|Marvel|anti-herói|X-Force|94|1991|1|Ryan Reynolds
Cable|Marvel|anti-herói|X-Force|60|1990|2|Josh Brolin
Senhor das Estrelas|Marvel|herói|Guardiões da Galáxia|84|1976|3|Chris Pratt
Gamora|Marvel|herói|Guardiões da Galáxia|74|1975|3|Zoe Saldaña
Groot|Marvel|herói|Guardiões da Galáxia|82|1960|3|Vin Diesel
Rocket Raccoon|Marvel|herói|Guardiões da Galáxia|80|1976|3|Bradley Cooper
Drax|Marvel|herói|Guardiões da Galáxia|68|1973|2|Dave Bautista
Demolidor|Marvel|herói|Defensores|80|1964|1|Ben Affleck
Justiceiro|Marvel|anti-herói|—|80|1974|1|Dolph Lundgren
Jessica Jones|Marvel|herói|Defensores|62|2001|1|Krysten Ritter
Luke Cage|Marvel|herói|Defensores|62|1972|1|Mike Colter
Punho de Ferro|Marvel|herói|Defensores|54|1974|1|Finn Jones
Motoqueiro Fantasma|Marvel|anti-herói|—|72|1972|3|Nicolas Cage
Blade|Marvel|anti-herói|—|76|1973|1|Wesley Snipes
Quarteto Fantástico (Sr. Fantástico)|Marvel|herói|Quarteto Fantástico|78|1961|3|Ioan Gruffudd
Mulher Invisível|Marvel|herói|Quarteto Fantástico|70|1961|3|Jessica Alba
Tocha Humana|Marvel|herói|Quarteto Fantástico|70|1961|3|Chris Evans
Coisa|Marvel|herói|Quarteto Fantástico|72|1961|3|Michael Chiklis
Surfista Prateado|Marvel|herói|—|72|1966|3|Doug Jones
Miles Morales|Marvel|herói|—|84|2011|2|Shameik Moore
Ms. Marvel|Marvel|herói|—|62|2013|2|Iman Vellani
Shang-Chi|Marvel|herói|—|66|1973|2|Simu Liu
Mulher-Hulk|Marvel|herói|—|64|1980|3|Tatiana Maslany
Cavaleiro da Lua|Marvel|anti-herói|—|66|1975|2|Oscar Isaac
Venom|Marvel|anti-herói|—|88|1984|3|Topher Grace
Thanos|Marvel|vilão|Ordem Negra|96|1973|3|Josh Brolin
Loki|Marvel|vilão|—|90|1949|2|Tom Hiddleston
Magneto|Marvel|vilão|Irmandade de Mutantes|90|1963|2|Ian McKellen
Doutor Destino|Marvel|vilão|—|90|1962|2|Julian McMahon
Duende Verde|Marvel|vilão|Sexteto Sinistro|86|1964|2|Willem Dafoe
Doutor Octopus|Marvel|vilão|Sexteto Sinistro|80|1963|3|Alfred Molina
Caveira Vermelha|Marvel|vilão|Hidra|74|1941|2|Hugo Weaving
Ultron|Marvel|vilão|—|78|1968|3|James Spader
Kang, o Conquistador|Marvel|vilão|—|72|1964|2|Jonathan Majors
Galactus|Marvel|vilão|—|82|1966|3|Ralph Ineson
Mística|Marvel|vilão|Irmandade de Mutantes|74|1978|2|Rebecca Romijn
Dentes-de-Sabre|Marvel|vilão|Irmandade de Mutantes|64|1977|1|Tyler Mane
Apocalipse|Marvel|vilão|—|72|1986|3|Oscar Isaac
Carnificina|Marvel|vilão|—|74|1992|3|Woody Harrelson
Kraven|Marvel|vilão|Sexteto Sinistro|62|1964|1|Aaron Taylor-Johnson
Mefisto|Marvel|vilão|—|60|1968|3|Peter Fonda
Rei do Crime|Marvel|vilão|—|78|1967|1|Michael Clarke Duncan
Hela|Marvel|vilão|—|70|1964|3|Cate Blanchett
Killmonger|Marvel|vilão|—|74|1973|1|Michael B. Jordan`;

// Arcos dos quadrinhos: nome|universo|ano|formato ideal|personagens-chave
D.ARCS_RAW = `A Morte do Superman|DC|1992|filme|Superman,Apocalypse (Doomsday),Lex Luthor
O Cavaleiro das Trevas|DC|1986|filme|Batman,Superman,Coringa
A Piada Mortal|DC|1988|filme|Batman,Coringa,Batgirl
Batman: Ano Um|DC|1987|filme|Batman,Mulher-Gato
O Longo Dia das Bruxas|DC|1996|série|Batman,Duas-Caras,Mulher-Gato
A Corte das Corujas|DC|2011|série|Batman,Asa Noturna
Crise nas Infinitas Terras|DC|1985|evento|Flash,Superman,Mulher-Maravilha,Supergirl
Ponto de Ignição (Flashpoint)|DC|2011|filme|Flash,Batman,Flash Reverso
Reino do Amanhã|DC|1996|filme|Superman,Batman,Mulher-Maravilha
Superman: Entre a Foice e o Martelo|DC|2003|filme|Superman,Lex Luthor
A Guerra de Darkseid|DC|2015|evento|Darkseid,Superman,Batman,Mulher-Maravilha
Liga da Justiça: Origem|DC|2011|filme|Superman,Batman,Mulher-Maravilha,Flash,Aquaman,Ciborgue,Lanterna Verde
Esquadrão Suicida: Prisão|DC|1987|filme|Arlequina,Pistoleiro,Pacificador
A Saga da Fênix Negra|Marvel|1980|filme|Jean Grey,Ciclope,Wolverine,Professor Xavier
Dias de um Futuro Esquecido|Marvel|1981|filme|Wolverine,Professor Xavier,Magneto,Mística
Guerra Civil|Marvel|2006|evento|Homem de Ferro,Capitão América,Homem-Aranha,Pantera Negra
Desafio Infinito|Marvel|1991|evento|Thanos,Capitão América,Homem de Ferro,Thor,Hulk
Guerras Secretas|Marvel|1984|evento|Doutor Destino,Homem-Aranha,Wolverine,Thor
A Última Caçada de Kraven|Marvel|1987|filme|Homem-Aranha,Kraven
Spider-Verse|Marvel|2014|filme|Homem-Aranha,Miles Morales
Planeta Hulk|Marvel|2006|filme|Hulk,Thor
Velho Logan|Marvel|2008|filme|Wolverine,Gavião Arqueiro
Demolidor: A Queda de Murdock|Marvel|1986|série|Demolidor,Rei do Crime
Invasão Secreta|Marvel|2008|série|Capitão Marvel,Viúva Negra,Homem de Ferro
A Trilogia da Galáctus|Marvel|1966|filme|Quarteto Fantástico (Sr. Fantástico),Galactus,Surfista Prateado
Ultron Ilimitado|Marvel|1993|filme|Ultron,Visão,Feiticeira Escarlate
Casa de M|Marvel|2005|série|Feiticeira Escarlate,Magneto,Wolverine
Guerreiros Imortais (Punho de Ferro)|Marvel|2006|série|Punho de Ferro,Luke Cage
O Retorno do Soldado Invernal|Marvel|2005|filme|Capitão América,Soldado Invernal,Caveira Vermelha
Dinastia Kang|Marvel|2001|evento|Kang, o Conquistador,Capitão América,Thor`;

// Sucessos reais do streaming (para o Top 10 da concorrência): título|ano|serviço|tipo|língua|views na 1ª semana (mi)
D.STREAM_HITS_RAW = `House of Cards T1|2013|netflix|serie|en|4
Orange Is the New Black|2013|netflix|serie|en|4
Narcos|2015|netflix|serie|en|5
Stranger Things|2016|netflix|serie|en|9
The Crown|2016|netflix|serie|en|5
La Casa de Papel|2017|netflix|serie|other|8
13 Reasons Why|2017|netflix|serie|en|6
Bird Box|2018|netflix|filme|en|26
You|2018|netflix|serie|en|7
Stranger Things 3|2019|netflix|serie|en|20
The Witcher|2019|netflix|serie|en|18
The Mandalorian|2019|disney|serie|en|10
Tiger King|2020|netflix|serie|en|19
Extraction|2020|netflix|filme|en|30
The Queen's Gambit|2020|netflix|serie|en|15
Bridgerton|2020|netflix|serie|en|18
Lupin|2021|netflix|serie|other|15
Squid Game|2021|netflix|serie|other|35
Red Notice|2021|netflix|filme|en|40
Arcane|2021|netflix|serie|en|8
WandaVision|2021|disney|serie|en|9
Stranger Things 4|2022|netflix|serie|en|38
Wednesday|2022|netflix|serie|en|50
Dahmer|2022|netflix|serie|en|28
House of the Dragon|2022|max|serie|en|20
The Last of Us|2023|max|serie|en|12
The Night Agent|2023|netflix|serie|en|20
Beef|2023|netflix|serie|en|6
Extraction 2|2023|netflix|filme|en|33
One Piece|2023|netflix|serie|en|18
Fool Me Once|2024|netflix|serie|en|25
3 Body Problem|2024|netflix|serie|en|11
Baby Reindeer|2024|netflix|serie|en|13
Bridgerton T3|2024|netflix|serie|en|22
Fallout|2024|prime|serie|en|15
Shōgun|2024|disney|serie|en|9
The Bear|2024|disney|serie|en|5
Squid Game T2|2024|netflix|serie|other|68
Senna|2024|netflix|serie|other|6
Adolescence|2025|netflix|serie|en|24
Squid Game T3|2025|netflix|serie|other|60
KPop Demon Hunters|2025|netflix|filme|en|26
Wednesday T2|2025|netflix|serie|en|50
Stranger Things 5|2025|netflix|serie|en|59
Severance T2|2025|apple|serie|en|6
The White Lotus T3|2025|max|serie|en|8
Andor T2|2025|disney|serie|en|6
O Agente Noturno T3|2026|netflix|serie|en|15
Bridgerton T4|2026|netflix|serie|en|22`;

// Listas de nomes por país para gerar ~centenas de milhares de profissionais fictícios
D.NAMES = {
  BR: {
    m: 'João Pedro Lucas Gabriel Rafael Gustavo Felipe Bruno Rodrigo Thiago Mateus Leonardo Eduardo Daniel Marcelo Ricardo André Fernando Carlos Paulo Luiz Antônio José Marcos Vinícius Henrique Caio Diego Igor Murilo Otávio Renato Sérgio Fábio Alexandre Roberto Davi Heitor Arthur Bernardo Miguel Enzo Samuel Rogério Wellington Cláudio Jorge Raul Hugo'.split(' '),
    f: 'Ana Maria Juliana Fernanda Camila Beatriz Larissa Mariana Gabriela Letícia Amanda Bruna Carolina Patrícia Aline Vanessa Renata Luana Isabela Natália Rafaela Débora Cristina Sandra Helena Lúcia Alice Laura Manuela Valentina Sofia Lívia Clara Cecília Bianca Daniela Priscila Tatiana Viviane Simone Márcia Regina Eliane Raquel Yasmin Lorena Heloísa Giovanna Carla Paula'.split(' '),
    s: 'Silva Santos Oliveira Souza Rodrigues Ferreira Alves Pereira Lima Gomes Costa Ribeiro Martins Carvalho Almeida Lopes Soares Fernandes Vieira Barbosa Rocha Dias Nascimento Andrade Moreira Nunes Marques Machado Mendes Freitas Cardoso Ramos Gonçalves Santana Teixeira Araújo Moura Cavalcanti Monteiro Campos Pinto Batista Correia Brandão Tavares Queiroz Prado Peixoto Fonseca Bezerra Leão Duarte Siqueira'.split(' ')
  },
  US: {
    m: 'James John Robert Michael William David Richard Joseph Thomas Charles Christopher Daniel Matthew Anthony Mark Steven Paul Andrew Joshua Kenneth Kevin Brian George Timothy Ryan Jacob Gary Nicholas Eric Jonathan Stephen Larry Justin Scott Brandon Benjamin Samuel Gregory Alexander Patrick Frank Jack Dennis Jerry Tyler Aaron Henry Nathan Ethan Caleb'.split(' '),
    f: 'Mary Patricia Jennifer Linda Elizabeth Barbara Susan Jessica Sarah Karen Lisa Nancy Betty Sandra Margaret Ashley Kimberly Emily Donna Michelle Carol Amanda Melissa Deborah Stephanie Rebecca Sharon Laura Cynthia Kathleen Amy Angela Shirley Anna Brenda Emma Olivia Hannah Madison Abigail Chloe Grace Natalie Samantha Rachel Lauren Julia Megan Brooke Hailey'.split(' '),
    s: 'Smith Johnson Williams Brown Jones Miller Davis Garcia Wilson Anderson Taylor Thomas Moore Martin Jackson Thompson White Harris Clark Lewis Robinson Walker Young Allen King Wright Scott Hill Green Adams Baker Nelson Carter Mitchell Roberts Turner Phillips Campbell Parker Evans Edwards Collins Stewart Morris Murphy Cook Rogers Morgan Cooper Reed Bailey Bell Kelly Howard Ward Cox Brooks Bennett Hayes Foster'.split(' ')
  },
  UK: {
    m: 'Oliver Harry George Jack Charlie Thomas James William Henry Alfie Joshua Daniel Samuel Edward Arthur Benjamin Alexander Lewis Callum Liam Ryan Connor Matthew Luke Adam Jamie Nathan Owen Rhys Ewan Alistair Rupert Hugh Nigel Graham Ian Neil Colin Simon Martin Stuart Gareth Dylan Finn Theo Rory Archie Freddie'.split(' '),
    f: 'Olivia Amelia Isla Ava Emily Sophie Grace Lily Chloe Charlotte Jessica Ellie Hannah Lucy Holly Katie Megan Rebecca Eleanor Harriet Imogen Poppy Florence Freya Alice Daisy Rosie Phoebe Victoria Abigail Georgia Bethany Gemma Zoe Fiona Helen Joanne Claire Nicola Siobhan Kirsty Amber Ruby Matilda Esme Maisie'.split(' '),
    s: 'Smith Jones Taylor Brown Williams Wilson Johnson Davies Robinson Wright Thompson Evans Walker White Roberts Green Hall Wood Jackson Clarke Hughes Edwards Turner Harris Lewis Hill Cooper Ward Morris Moore King Watson Baker Harrison Morgan Patel Young Allen Mitchell James Anderson Phillips Lee Bell Parker Davis Fletcher Bennett Pearce Lloyd Russell Ashworth Pemberton'.split(' ')
  },
  MX: {
    m: 'José Juan Luis Carlos Jorge Miguel Alejandro Fernando Ricardo Eduardo Francisco Javier Roberto Manuel Antonio Arturo Sergio Raúl Héctor Rafael Pedro Diego Santiago Emiliano Mateo Sebastián Leonardo Andrés Gerardo Óscar Enrique Rodrigo Salvador Ramón Ignacio Gustavo Alberto Joaquín Octavio Mauricio'.split(' '),
    f: 'María Guadalupe Juana Margarita Verónica Leticia Rosa Patricia Alejandra Gabriela Fernanda Daniela Sofía Valentina Regina Ximena Camila Mariana Andrea Paola Lucía Carmen Elena Isabel Adriana Claudia Mónica Silvia Lorena Araceli Itzel Renata Natalia Diana Karla Brenda Jimena Paulina Susana Teresa'.split(' '),
    s: 'Hernández García Martínez López González Pérez Rodríguez Sánchez Ramírez Cruz Flores Gómez Morales Vázquez Reyes Jiménez Torres Díaz Gutiérrez Ruiz Mendoza Aguilar Ortiz Moreno Castillo Romero Álvarez Méndez Chávez Rivera Juárez Ramos Domínguez Herrera Medina Castro Vargas Guzmán Velázquez Salazar Rojas Contreras Navarro Delgado Ríos'.split(' ')
  },
  FR: {
    m: 'Jean Pierre Michel Philippe Alain Nicolas Christophe Patrick Daniel Bernard Thomas Julien Lucas Hugo Louis Gabriel Arthur Raphaël Léo Antoine Maxime Mathieu Sébastien Olivier François Laurent Vincent Guillaume Romain Paul Jacques Henri Étienne Clément Baptiste Benoît Cédric Damien Emmanuel Théo'.split(' '),
    f: 'Marie Nathalie Isabelle Sylvie Catherine Françoise Sophie Valérie Christine Sandrine Camille Léa Manon Chloé Emma Jade Louise Alice Inès Juliette Charlotte Pauline Céline Aurélie Claire Élodie Mathilde Margaux Anaïs Lucie Audrey Laure Hélène Agathe Clémence Adèle Zoé Océane Justine Mélanie'.split(' '),
    s: 'Martin Bernard Dubois Thomas Robert Richard Petit Durand Leroy Moreau Simon Laurent Lefebvre Michel Garcia David Bertrand Roux Vincent Fournier Morel Girard André Lefèvre Mercier Dupont Lambert Bonnet François Martinez Legrand Garnier Faure Rousseau Blanc Guérin Muller Henry Roussel Nicolas Perrin Morin Mathieu Clément Gauthier Dumont Lopez Fontaine Chevalier Robin'.split(' ')
  },
  KR: {
    m: 'Min-jun Seo-jun Do-yun Ye-jun Si-woo Ha-jun Joo-won Ji-ho Ji-hoon Jun-seo Hyun-woo Dong-hyun Sung-min Jae-hyun Tae-yang Woo-jin Seung-hoon Jin-woo Kyung-soo Sang-woo Young-ho Chul-soo Jong-su Byung-chul Hyuk Joon-young Dae-sung Ki-tae Yoon-ho Jae-won'.split(' '),
    f: 'Seo-yeon Seo-yun Ji-woo Seo-hyun Min-seo Ha-eun Ha-yoon Ji-yoo Chae-won Su-ah Ji-min Yu-na Eun-ji Hye-jin Soo-jin Ji-eun Min-ji Yeon-woo Da-eun So-yeon Hyun-joo Mi-kyung Eun-young Jung-hee Young-mi Sun-hee Na-yeon Ye-jin Bo-ra Hae-won'.split(' '),
    s: 'Kim Lee Park Choi Jung Kang Cho Yoon Jang Lim Han Oh Seo Shin Kwon Hwang Ahn Song Jeon Hong Yoo Ko Moon Yang Son Bae Baek Heo Nam Noh Ha Kwak Sung Cha Joo Woo Min Ryu Na Jin'.split(' ')
  },
  IT: {
    m: 'Marco Giuseppe Giovanni Antonio Francesco Luca Andrea Alessandro Matteo Lorenzo Davide Simone Federico Riccardo Stefano Paolo Roberto Fabio Massimo Gabriele Leonardo Tommaso Edoardo Pietro Salvatore Vincenzo Emanuele Claudio Daniele Michele Enrico Filippo Carlo Nicola Alberto Sergio Gianluca Mattia Diego Bruno'.split(' '),
    f: 'Giulia Francesca Sara Chiara Martina Valentina Alessia Elisa Federica Silvia Laura Elena Anna Sofia Aurora Alice Giorgia Ginevra Beatrice Camilla Arianna Ilaria Roberta Paola Monica Cristina Barbara Simona Alessandra Claudia Serena Veronica Noemi Rebecca Matilde Gaia Viola Bianca Lucia Carla'.split(' '),
    s: 'Rossi Russo Ferrari Esposito Bianchi Romano Colombo Ricci Marino Greco Bruno Gallo Conti De Luca Mancini Costa Giordano Rizzo Lombardi Moretti Barbieri Fontana Santoro Mariani Rinaldi Caruso Ferrara Galli Martini Leone Longo Gentile Martinelli Vitale Lombardo Serra Coppola De Santis Marchetti Parisi Villa Conte Ferri Fabbri Bellini'.split(' ')
  },
  PT: {
    m: 'João Francisco Afonso Duarte Tomás Rodrigo Martim Santiago Gonçalo Diogo Miguel Tiago Pedro Rui Nuno Bruno Ricardo Paulo Luís António José Manuel Jorge Carlos Hugo Sérgio Vasco Bernardo Gustavo Henrique Filipe André Fernando Rafael Simão Lourenço Salvador Dinis Guilherme Vicente'.split(' '),
    f: 'Maria Ana Beatriz Leonor Matilde Carolina Inês Mariana Sofia Margarida Joana Catarina Rita Sara Teresa Marta Patrícia Sónia Cláudia Raquel Andreia Filipa Helena Isabel Luísa Madalena Mafalda Francisca Constança Benedita Laura Alice Clara Diana Daniela Vera Susana Paula Rosa Inês'.split(' '),
    s: 'Silva Santos Ferreira Pereira Oliveira Costa Rodrigues Martins Jesus Sousa Fernandes Gonçalves Gomes Lopes Marques Alves Almeida Ribeiro Pinto Carvalho Teixeira Moreira Correia Mendes Nunes Soares Vieira Monteiro Cardoso Rocha Raposo Neves Coelho Cruz Cunha Pires Ramos Reis Simões Antunes Matos Fonseca Machado Araújo Barbosa Tavares Lourenço Castro Figueiredo'.split(' ')
  }
};

// Cenários construíveis (centenas de combinações: base × variações)
D.SET_BASES = ['Mansão', 'Apartamento de luxo', 'Favela cenográfica', 'Cidade cenográfica', 'Delegacia', 'Hospital', 'Escola', 'Redação de jornal', 'Bar', 'Restaurante', 'Boate', 'Igreja', 'Fazenda', 'Palácio', 'Castelo', 'Navio', 'Nave espacial', 'Laboratório', 'Tribunal', 'Escritório corporativo', 'Prisão', 'Hotel', 'Cassino', 'Estação de metrô', 'Aeroporto', 'Bunker', 'Floresta cenográfica', 'Rua de época', 'Saloon', 'Templo antigo', 'Cabana', 'Mercado popular', 'Quartel', 'Estúdio de TV', 'Palco de show', 'Parque de diversões', 'Cemitério', 'Casarão colonial', 'Cortiço', 'Vila operária'];
D.SET_STYLES = ['contemporâneo', 'anos 50', 'anos 70', 'anos 80', 'futurista', 'medieval', 'colonial', 'imperial', 'pós-apocalíptico', 'art déco'];
