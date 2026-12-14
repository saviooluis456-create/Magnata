/* Magnata — filmes reais: título|ano|mês|estúdio|gênero|orçamento US$ mi|bilheteria mundial US$ mi|doméstica (EUA) US$ mi|nota crítica|país
 Valores aproximados (The Numbers, Box Office Mojo, Deadline, Variety); orçamentos antigos são estimativas. 0 = desconhecido (2026: simulado). */
'use strict';
D.FILMS_RAW = `
Cinderela|1950|2|Walt Disney Studios|animacao|2.9|85|85|90|US
A Malvada|1950|10|20th Century Fox|drama|1.4|8|8|99|US
Crepúsculo dos Deuses|1950|8|Paramount Pictures|drama|1.7|5|5|98|US
O Cangaceiro|1953|1|Vera Cruz|faroeste|.3|1.5|0|80|BR
Quo Vadis|1951|11|MGM|historico|7.6|30|21|78|US
Cantando na Chuva|1952|3|MGM|musical|2.5|7.2|7.2|100|US
O Manto Sagrado|1953|9|20th Century Fox|historico|4.1|36|36|70|US
A Um Passo da Eternidade|1953|8|Columbia Pictures / Sony|drama|2.4|30|30|90|US
Janela Indiscreta|1954|8|Paramount Pictures|suspense|1|37|37|99|US
Sindicato de Ladrões|1954|7|Columbia Pictures / Sony|drama|.9|9.6|9.6|99|US
Juventude Transviada|1955|10|Warner Bros.|drama|1.5|7.2|7.2|93|US
Os Dez Mandamentos|1956|11|Paramount Pictures|historico|13|122|93|88|US
A Ponte do Rio Kwai|1957|12|Columbia Pictures / Sony|guerra|3|33|27|95|UK
Um Corpo que Cai|1958|5|Paramount Pictures|suspense|2.5|7.8|7.8|94|US
Ben-Hur|1959|11|MGM|historico|15|146|74|86|US
Quanto Mais Quente Melhor|1959|3|United Artists|comedia|2.9|25|25|94|US
A Doce Vida|1960|2|Titanus|drama|.8|20|19.5|96|IT
Psicose|1960|6|Paramount Pictures|terror|.8|50|32|96|US
Spartacus|1960|10|Universal Pictures|historico|12|60|30|93|US
Amor, Sublime Amor|1961|10|United Artists|musical|6.8|44|44|92|US
O Pagador de Promessas|1962|8|Embrafilme|drama|.2|1|0|94|BR
Lawrence da Arábia|1962|12|Columbia Pictures / Sony|historico|15|70|45|98|UK
O Satânico Dr. No|1962|10|United Artists|acao|1.1|60|16|95|UK
Cleópatra|1963|6|20th Century Fox|historico|44|57.8|57.8|55|US
Deus e o Diabo na Terra do Sol|1964|7|Embrafilme|drama|.1|.5|0|90|BR
007 contra Goldfinger|1964|9|United Artists|acao|3|125|51|97|UK
Mary Poppins|1964|8|Walt Disney Studios|musical|6|103|102|96|US
Por um Punhado de Dólares|1964|9|United Artists|faroeste|.2|14.5|3.5|98|IT
A Noviça Rebelde|1965|3|20th Century Fox|musical|8.2|286|163|83|US
Doutor Jivago|1965|12|MGM|romance|11|200|112|85|UK
Três Homens em Conflito|1966|12|United Artists|faroeste|1.2|25|6|97|IT
A Primeira Noite de um Homem|1967|12|United Artists|comedia|3|105|105|87|US
2001: Uma Odisseia no Espaço|1968|4|MGM|scifi|10.5|146|60|92|US
O Bebê de Rosemary|1968|6|Paramount Pictures|terror|3.2|33|33|96|US
Era uma Vez no Oeste|1968|12|Paramount Pictures|faroeste|5|5.3|5.3|95|IT
Butch Cassidy|1969|9|20th Century Fox|faroeste|6|102|102|89|US
Macunaíma|1969|9|Embrafilme|comedia|.3|1|0|86|BR
Love Story|1970|12|Paramount Pictures|romance|2.2|136|106|63|US
Operação França|1971|10|20th Century Fox|policial|1.8|51|51|97|US
O Poderoso Chefão|1972|3|Paramount Pictures|policial|6.5|250|135|97|US
O Exorcista|1973|12|Warner Bros.|terror|12|441|233|84|US
Golpe de Mestre|1973|12|Universal Pictures|policial|5.5|159|159|93|US
Operação Dragão|1973|8|Warner Bros.|acao|.85|350|25|95|HK
O Poderoso Chefão: Parte II|1974|12|Paramount Pictures|policial|13|93|57|96|US
Tubarão|1975|6|Universal Pictures|suspense|9|476|260|97|US
Um Estranho no Ninho|1975|11|United Artists|drama|3|109|109|94|US
Dona Flor e Seus Dois Maridos|1976|11|Embrafilme|comedia|.5|12|0|80|BR
Rocky, um Lutador|1976|12|United Artists|drama|1|225|117|92|US
Taxi Driver|1976|2|Columbia Pictures / Sony|drama|1.9|28|28|99|US
Star Wars|1977|5|20th Century Fox|scifi|11|775|460|93|US
Contatos Imediatos do Terceiro Grau|1977|11|Columbia Pictures / Sony|scifi|20|306|135|95|US
Os Embalos de Sábado à Noite|1977|12|Paramount Pictures|musical|3.5|237|94|82|US
Grease: Nos Tempos da Brilhantina|1978|6|Paramount Pictures|musical|6|396|188|77|US
Superman: O Filme|1978|12|Warner Bros.|heroi|55|300|134|94|US
Halloween|1978|10|Compass International|terror|.33|70|47|96|US
Alien, o Oitavo Passageiro|1979|5|20th Century Fox|scifi|11|184|80|93|UK
Apocalypse Now|1979|8|United Artists|guerra|31.5|150|83|91|US
Pixote|1980|9|Embrafilme|drama|.4|2|1|94|BR
O Império Contra-Ataca|1980|5|20th Century Fox|scifi|18|550|292|95|US
O Iluminado|1980|5|Warner Bros.|terror|19|47|44|83|US
Os Caçadores da Arca Perdida|1981|6|Paramount Pictures|aventura|18|390|248|94|US
E.T.: O Extraterrestre|1982|6|Universal Pictures|scifi|10.5|797|435|99|US
Blade Runner|1982|6|Warner Bros.|scifi|28|41|33|89|US
Gandhi|1982|12|Columbia Pictures / Sony|biografia|22|128|53|85|UK
O Retorno de Jedi|1983|5|20th Century Fox|scifi|32.5|482|309|82|US
Os Caça-Fantasmas|1984|6|Columbia Pictures / Sony|comedia|30|296|243|95|US
O Exterminador do Futuro|1984|10|Orion Pictures|scifi|6.4|78|38|100|US
De Volta para o Futuro|1985|7|Universal Pictures|scifi|19|388|210|96|US
O Beijo da Mulher Aranha|1985|7|Embrafilme|drama|1.5|17|17|86|BR
Top Gun: Ases Indomáveis|1986|5|Paramount Pictures|acao|15|357|180|58|US
Aliens, o Resgate|1986|7|20th Century Fox|scifi|18.5|183|85|97|US
Platoon|1986|12|Orion Pictures|guerra|6|138|138|88|US
Atração Fatal|1987|9|Paramount Pictures|suspense|14|320|156|76|US
Duro de Matar|1988|7|20th Century Fox|acao|28|140|83|94|US
Rain Man|1988|12|United Artists|drama|25|355|173|89|US
Uma Cilada para Roger Rabbit|1988|6|Walt Disney Studios|comedia|70|330|156|97|US
Batman|1989|6|Warner Bros.|heroi|35|411|251|77|US
A Pequena Sereia|1989|11|Walt Disney Studios|animacao|40|235|111|93|US
Esqueceram de Mim|1990|11|20th Century Fox|comedia|18|477|286|66|US
Ghost: Do Outro Lado da Vida|1990|7|Paramount Pictures|romance|22|505|218|74|US
Uma Linda Mulher|1990|3|Walt Disney Studios|romcom|14|463|178|64|US
Os Bons Companheiros|1990|9|Warner Bros.|policial|25|47|47|94|US
O Exterminador do Futuro 2|1991|7|TriStar Pictures|scifi|102|520|205|91|US
O Silêncio dos Inocentes|1991|2|Orion Pictures|suspense|19|273|131|95|US
A Bela e a Fera|1991|11|Walt Disney Studios|animacao|25|425|218|94|US
Aladdin|1992|11|Walt Disney Studios|animacao|28|504|217|95|US
Os Imperdoáveis|1992|8|Warner Bros.|faroeste|14|159|101|96|US
O Guarda-Costas|1992|11|Warner Bros.|romance|25|411|122|38|US
Jurassic Park|1993|6|Universal Pictures|scifi|63|1058|402|91|US
A Lista de Schindler|1993|12|Universal Pictures|guerra|22|322|96|98|US
O Rei Leão|1994|6|Walt Disney Studios|animacao|45|969|422|93|US
Forrest Gump|1994|7|Paramount Pictures|drama|55|678|330|71|US
Pulp Fiction|1994|10|Miramax|policial|8|214|108|92|US
Um Sonho de Liberdade|1994|9|Columbia Pictures / Sony|drama|25|58|28|91|US
Carlota Joaquina, Princesa do Brazil|1995|1|Elimar|historico|.6|1.3|0|72|BR
Toy Story|1995|11|Walt Disney Studios|animacao|30|373|192|100|US
Coração Valente|1995|5|Paramount Pictures|historico|72|213|76|76|US
Apollo 13|1995|6|Universal Pictures|drama|52|355|173|96|US
Independence Day|1996|7|20th Century Fox|scifi|75|817|306|68|US
Missão: Impossível|1996|5|Paramount Pictures|acao|80|457|181|66|US
Pânico|1996|12|Dimension Films|terror|15|173|103|83|US
Titanic|1997|12|Paramount Pictures|romance|200|2264|674|88|US
MIB: Homens de Preto|1997|7|Columbia Pictures / Sony|scifi|90|589|250|92|US
Central do Brasil|1998|4|Videofilmes|drama|2.9|17|5.6|93|BR
Armageddon|1998|7|Walt Disney Studios|acao|140|553|201|42|US
O Resgate do Soldado Ryan|1998|7|Paramount Pictures|guerra|70|482|217|94|US
Matrix|1999|3|Warner Bros.|scifi|63|467|172|83|US
Star Wars: Episódio I|1999|5|20th Century Fox|scifi|115|1027|474|52|US
O Sexto Sentido|1999|8|Walt Disney Studios|suspense|40|673|293|86|US
A Bruxa de Blair|1999|7|Artisan Entertainment|terror|.06|248|140|86|US
O Auto da Compadecida|2000|9|Globo Filmes|comedia|2|8|0|90|BR
Gladiador|2000|5|Universal Pictures|historico|103|465|187|80|US
Náufrago|2000|12|20th Century Fox|drama|90|429|234|89|US
Harry Potter e a Pedra Filosofal|2001|11|Warner Bros.|fantasia|125|1024|318|81|US
O Senhor dos Anéis: A Sociedade do Anel|2001|12|New Line Cinema|fantasia|93|898|315|91|NZ
Shrek|2001|5|DreamWorks|animacao|60|488|268|88|US
Monstros S.A.|2001|11|Walt Disney Studios|animacao|115|577|290|96|US
Cidade de Deus|2002|8|Globo Filmes|policial|3.3|30|7.6|91|BR
Homem-Aranha|2002|5|Columbia Pictures / Sony|heroi|139|825|404|90|US
O Senhor dos Anéis: As Duas Torres|2002|12|New Line Cinema|fantasia|94|947|342|95|NZ
Carandiru|2003|4|Globo Filmes|drama|4|12|0|64|BR
Procurando Nemo|2003|5|Walt Disney Studios|animacao|94|940|380|99|US
Piratas do Caribe: A Maldição do Pérola Negra|2003|7|Walt Disney Studios|aventura|140|654|305|80|US
O Senhor dos Anéis: O Retorno do Rei|2003|12|New Line Cinema|fantasia|94|1138|377|93|NZ
Olga|2004|8|Globo Filmes|biografia|6|10|0|50|BR
Shrek 2|2004|5|DreamWorks|animacao|150|935|441|88|US
A Paixão de Cristo|2004|2|Newmarket|historico|30|612|370|49|US
Os Incríveis|2004|11|Walt Disney Studios|animacao|92|633|261|97|US
2 Filhos de Francisco|2005|8|Columbia Pictures / Sony|biografia|3|22|0|80|BR
Batman Begins|2005|6|Warner Bros.|heroi|150|373|206|85|US
Star Wars: Episódio III|2005|5|20th Century Fox|scifi|113|868|380|80|US
Piratas do Caribe: O Baú da Morte|2006|7|Walt Disney Studios|aventura|225|1066|423|53|US
Os Infiltrados|2006|10|Warner Bros.|policial|90|291|132|91|US
007 Cassino Royale|2006|11|Columbia Pictures / Sony|acao|150|616|167|94|UK
Tropa de Elite|2007|10|Universal Pictures|policial|4|20|0|80|BR
Homem-Aranha 3|2007|5|Columbia Pictures / Sony|heroi|258|895|337|63|US
Transformers|2007|7|Paramount Pictures|acao|150|709|319|58|US
Ratatouille|2007|6|Walt Disney Studios|animacao|150|623|206|96|US
Batman: O Cavaleiro das Trevas|2008|7|Warner Bros.|heroi|185|1006|534|94|US
Homem de Ferro|2008|5|Paramount Pictures|heroi|140|585|318|94|US
Crepúsculo|2008|11|Summit Entertainment|romance|37|408|193|49|US
Mamma Mia!|2008|7|Universal Pictures|musical|52|611|144|55|UK
Se Eu Fosse Você 2|2009|1|Globo Filmes|comedia|4|28|0|60|BR
Avatar|2009|12|20th Century Fox|scifi|237|2923|785|82|US
Up: Altas Aventuras|2009|5|Walt Disney Studios|animacao|175|735|293|98|US
Se Beber, Não Case!|2009|6|Warner Bros.|comedia|35|469|277|78|US
Tropa de Elite 2|2010|10|Zazen Produções|policial|8|63|0|81|BR
Chico Xavier|2010|4|Sony Pictures|biografia|6|25|0|60|BR
Nosso Lar|2010|9|Fox Film|drama|10|23|0|45|BR
A Origem|2010|7|Warner Bros.|scifi|160|839|292|87|US
Toy Story 3|2010|6|Walt Disney Studios|animacao|200|1067|415|98|US
O Discurso do Rei|2010|11|The Weinstein Company|historico|15|484|139|94|UK
Harry Potter e as Relíquias da Morte: Parte 2|2011|7|Warner Bros.|fantasia|125|1342|381|96|US
Intocáveis|2011|11|Gaumont|comedia|11|426|10|75|FR
Os Vingadores|2012|5|Walt Disney Studios|heroi|220|1519|623|91|US
Batman: O Cavaleiro das Trevas Ressurge|2012|7|Warner Bros.|heroi|250|1081|448|87|US
007 Operação Skyfall|2012|11|Columbia Pictures / Sony|acao|200|1109|304|92|UK
Até que a Sorte nos Separe|2012|10|Paris Filmes|comedia|3|15|0|35|BR
Minha Mãe É uma Peça|2013|6|Downtown Filmes|comedia|2|20|0|60|BR
Frozen: Uma Aventura Congelante|2013|11|Walt Disney Studios|animacao|150|1290|401|90|US
Gravidade|2013|10|Warner Bros.|scifi|100|723|274|96|US
Interestelar|2014|11|Paramount Pictures|scifi|165|681|188|73|US
Guardiões da Galáxia|2014|8|Walt Disney Studios|heroi|170|773|333|92|US
Os Dez Mandamentos: O Filme|2016|1|Paris Filmes|historico|5|30|0|25|BR
Que Horas Ela Volta?|2015|8|Pandora Filmes|drama|1|5|0|97|BR
Star Wars: O Despertar da Força|2015|12|Walt Disney Studios|scifi|245|2068|936|93|US
Jurassic World|2015|6|Universal Pictures|scifi|150|1671|653|71|US
Mad Max: Estrada da Fúria|2015|5|Warner Bros.|acao|150|380|154|97|AU
Minha Mãe É uma Peça 2|2016|12|Downtown Filmes|comedia|3|40|0|55|BR
Aquarius|2016|9|Vitrine Filmes|drama|1.5|5|0|96|BR
Capitão América: Guerra Civil|2016|5|Walt Disney Studios|heroi|250|1153|408|90|US
La La Land: Cantando Estações|2016|12|Lionsgate|musical|30|448|151|91|US
Moonlight: Sob a Luz do Luar|2016|10|A24|drama|4|65|28|98|US
Corra!|2017|2|Universal Pictures|terror|4.5|255|176|98|US
It: A Coisa|2017|9|Warner Bros.|terror|35|701|327|86|US
Mulher-Maravilha|2017|6|Warner Bros.|heroi|149|822|412|93|US
Pantera Negra|2018|2|Walt Disney Studios|heroi|200|1349|700|96|US
Vingadores: Guerra Infinita|2018|4|Walt Disney Studios|heroi|325|2052|679|85|US
Bohemian Rhapsody|2018|11|20th Century Fox|biografia|52|911|216|60|UK
Nada a Perder|2018|3|Paris Filmes|biografia|4|20|0|20|BR
Roma|2018|12|Netflix|drama|15|5|1|96|MX
Vingadores: Ultimato|2019|4|Walt Disney Studios|heroi|356|2799|858|94|US
O Rei Leão (2019)|2019|7|Walt Disney Studios|animacao|260|1663|543|52|US
Coringa|2019|10|Warner Bros.|drama|55|1079|335|69|US
Parasita|2019|5|CJ ENM|suspense|11.4|262|53|99|KR
Bacurau|2019|8|Vitrine Filmes|faroeste|1.5|3|0|90|BR
Minha Mãe É uma Peça 3|2019|12|Downtown Filmes|comedia|5|33|0|58|BR
1917|2019|12|Universal Pictures|guerra|95|385|159|88|UK
Tenet|2020|8|Warner Bros.|scifi|205|365|58|69|US
Nomadland|2020|12|Searchlight Pictures|drama|5|39|3.7|93|US
Homem-Aranha: Sem Volta para Casa|2021|12|Columbia Pictures / Sony|heroi|200|1921|814|93|US
Duna|2021|10|Warner Bros.|scifi|165|434|108|83|US
Top Gun: Maverick|2022|5|Paramount Pictures|acao|170|1496|719|96|US
Avatar: O Caminho da Água|2022|12|20th Century Fox|scifi|350|2320|684|76|US
Tudo em Todo o Lugar ao Mesmo Tempo|2022|3|A24|scifi|14.3|143|77|94|US
Barbie|2023|7|Warner Bros.|comedia|145|1447|636|88|US
Oppenheimer|2023|7|Universal Pictures|biografia|100|975|330|93|US
Super Mario Bros.: O Filme|2023|4|Universal Pictures|animacao|100|1361|574|59|US
Anatomia de uma Queda|2023|8|Le Pacte|suspense|6.5|36|4|96|FR
Divertida Mente 2|2024|6|Walt Disney Studios|animacao|200|1699|653|91|US
Deadpool & Wolverine|2024|7|Walt Disney Studios|heroi|200|1338|637|78|US
Duna: Parte Dois|2024|3|Warner Bros.|scifi|190|715|282|92|US
Wicked|2024|11|Universal Pictures|musical|150|756|473|88|US
Moana 2|2024|11|Walt Disney Studios|animacao|150|1059|460|61|US
Anora|2024|10|Neon|comedia|6|57|15|93|US
A Substância|2024|9|Mubi|terror|17.5|77|17|89|FR
Ainda Estou Aqui|2024|11|Sony Pictures|drama|1.5|36|6|97|BR
O Auto da Compadecida 2|2024|12|H2O Films|comedia|6|14|0|65|BR
Red One|2024|11|Amazon MGM Studios|aventura|250|186|97|31|US
Ne Zha 2|2025|1|Beijing Enlight|animacao|80|2200|21|90|CN
Lilo & Stitch (2025)|2025|5|Walt Disney Studios|familia|100|1038|423|71|US
Zootopia 2|2025|11|Walt Disney Studios|animacao|150|1700|420|92|US
Avatar: Fogo e Cinzas|2025|12|20th Century Fox|scifi|400|1400|390|68|US
Um Filme Minecraft|2025|4|Warner Bros.|aventura|150|958|424|48|US
Jurassic World: Recomeço|2025|7|Universal Pictures|scifi|180|868|339|51|US
Como Treinar o Seu Dragão (2025)|2025|6|Universal Pictures|fantasia|150|636|263|77|US
Superman (2025)|2025|7|Warner Bros.|heroi|225|616|354|83|US
F1: O Filme|2025|6|Apple Original Films|acao|250|630|189|83|US
Missão: Impossível – O Acerto Final|2025|5|Paramount Pictures|acao|400|598|197|80|US
Pecadores|2025|4|Warner Bros.|terror|90|366|279|97|US
Wicked: Parte II|2025|11|Universal Pictures|musical|150|520|340|70|US
Quarteto Fantástico: Primeiros Passos|2025|7|Walt Disney Studios|heroi|200|521|274|86|US
Invocação do Mal 4: O Último Ritual|2025|9|Warner Bros.|terror|55|494|177|57|US
Uma Batalha Após a Outra|2025|9|Warner Bros.|drama|130|205|70|95|US
O Agente Secreto|2025|11|Vitrine Filmes|suspense|4|20|3|97|BR
Thunderbolts*|2025|5|Walt Disney Studios|heroi|180|382|190|88|US
Super Mario Galaxy: O Filme|2026|4|Universal Pictures|animacao|110|0|0|0|US
Michael|2026|4|Lionsgate|biografia|155|0|0|0|US
O Diabo Veste Prada 2|2026|5|20th Century Fox|comedia|100|0|0|0|US
O Mandaloriano e Grogu|2026|5|Walt Disney Studios|scifi|166|0|0|0|US
Toy Story 5|2026|6|Walt Disney Studios|animacao|200|0|0|0|US
Supergirl|2026|6|Warner Bros.|heroi|200|0|0|0|US
Minions 3|2026|7|Universal Pictures|animacao|100|0|0|0|US
Moana (live-action)|2026|7|Walt Disney Studios|familia|150|0|0|0|US
A Odisseia|2026|7|Universal Pictures|aventura|250|0|0|0|US
Homem-Aranha: Um Novo Dia|2026|7|Columbia Pictures / Sony|heroi|200|0|0|0|US
Jogos Vorazes: Amanhecer na Colheita|2026|11|Lionsgate|scifi|150|0|0|0|US
Vingadores: Doomsday|2026|12|Walt Disney Studios|heroi|350|0|0|0|US
Duna: Parte Três|2026|12|Warner Bros.|scifi|200|0|0|0|US
Devoradores de Estrelas|2026|3|Amazon MGM Studios|scifi|200|0|0|0|US
Pânico 7|2026|2|Paramount Pictures|terror|45|0|0|0|US
`;

/* Novelas reais: título|ano|faixa|emissora|autor|capítulos|média aprox. (pontos, Grande SP) */
D.NOVELAS_RAW = `
Sua Vida Me Pertence|1951|20h|TV Tupi|Walter Foster|15|0
2-5499 Ocupado|1963|19h|TV Excelsior|Dulce Santucci|42|0
O Direito de Nascer|1964|21h|TV Tupi|Talma de Oliveira|160|0
Redenção|1966|19h|TV Excelsior|Raymundo Lopes|596|0
Beto Rockfeller|1968|20h|TV Tupi|Bráulio Pedroso|319|0
Irmãos Coragem|1970|20h|TV Globo|Janete Clair|328|0
Selva de Pedra|1972|20h|TV Globo|Janete Clair|243|0
O Bem-Amado|1973|22h|TV Globo|Dias Gomes|178|0
Mulheres de Areia|1973|19h|TV Tupi|Ivani Ribeiro|255|0
Pecado Capital|1975|20h|TV Globo|Janete Clair|167|0
Escrava Isaura|1976|18h|TV Globo|Gilberto Braga|100|0
Dancin' Days|1978|20h|TV Globo|Gilberto Braga|174|0
Pai Herói|1979|20h|TV Globo|Janete Clair|178|0
Água Viva|1980|20h|TV Globo|Gilberto Braga|159|0
Baila Comigo|1981|20h|TV Globo|Manoel Carlos|167|0
Guerra dos Sexos|1983|19h|TV Globo|Silvio de Abreu|186|0
Vereda Tropical|1984|19h|TV Globo|Carlos Lombardi|173|0
Roque Santeiro|1985|20h|TV Globo|Dias Gomes|209|67
Ti Ti Ti|1985|19h|TV Globo|Cassiano Gabus Mendes|209|0
Dona Beija|1986|21h30|Rede Manchete|Wilson Aguiar Filho|89|0
Sinhá Moça|1986|18h|TV Globo|Benedito Ruy Barbosa|169|0
Vale Tudo|1988|20h|TV Globo|Gilberto Braga|204|61
Tieta|1989|20h|TV Globo|Aguinaldo Silva|196|63
O Salvador da Pátria|1989|20h|TV Globo|Lauro César Muniz|186|62
Que Rei Sou Eu?|1989|19h|TV Globo|Cassiano Gabus Mendes|185|0
Rainha da Sucata|1990|20h|TV Globo|Silvio de Abreu|185|59
Pantanal|1990|21h30|Rede Manchete|Benedito Ruy Barbosa|216|30
Barriga de Aluguel|1990|18h|TV Globo|Glória Perez|243|0
Vamp|1991|19h|TV Globo|Antonio Calmon|179|0
Pedra sobre Pedra|1992|20h|TV Globo|Aguinaldo Silva|178|0
De Corpo e Alma|1992|20h|TV Globo|Glória Perez|185|0
Renascer|1993|20h|TV Globo|Benedito Ruy Barbosa|213|60
Mulheres de Areia|1993|18h|TV Globo|Ivani Ribeiro|203|0
Fera Ferida|1993|20h|TV Globo|Aguinaldo Silva|210|0
A Viagem|1994|19h|TV Globo|Ivani Ribeiro|160|0
Quatro por Quatro|1994|19h|TV Globo|Carlos Lombardi|209|0
A Próxima Vítima|1995|20h|TV Globo|Silvio de Abreu|203|50
Explode Coração|1995|20h|TV Globo|Glória Perez|161|0
O Rei do Gado|1996|20h|TV Globo|Benedito Ruy Barbosa|209|52
Xica da Silva|1996|22h|Rede Manchete|Walcyr Carrasco|231|0
A Indomada|1997|20h|TV Globo|Aguinaldo Silva|203|0
Por Amor|1997|20h|TV Globo|Manoel Carlos|190|0
Chiquititas|1997|20h|SBT|Íris Abravanel|800|0
Torre de Babel|1998|20h|TV Globo|Silvio de Abreu|203|0
Terra Nostra|1999|20h|TV Globo|Benedito Ruy Barbosa|221|0
Laços de Família|2000|20h|TV Globo|Manoel Carlos|209|0
O Cravo e a Rosa|2000|18h|TV Globo|Walcyr Carrasco|221|0
Uga Uga|2000|19h|TV Globo|Carlos Lombardi|221|0
O Clone|2001|20h|TV Globo|Glória Perez|221|47
Esperança|2002|20h|TV Globo|Benedito Ruy Barbosa|209|0
Mulheres Apaixonadas|2003|20h|TV Globo|Manoel Carlos|203|46
Celebridade|2003|20h|TV Globo|Gilberto Braga|221|0
Chocolate com Pimenta|2003|18h|TV Globo|Walcyr Carrasco|209|0
Senhora do Destino|2004|20h|TV Globo|Aguinaldo Silva|221|50
Da Cor do Pecado|2004|19h|TV Globo|João Emanuel Carneiro|185|0
A Escrava Isaura|2004|20h|TV Record|Tiago Santiago|167|0
América|2005|21h|TV Globo|Glória Perez|203|49
Belíssima|2005|21h|TV Globo|Silvio de Abreu|203|48
Alma Gêmea|2005|18h|TV Globo|Walcyr Carrasco|227|0
Páginas da Vida|2006|21h|TV Globo|Manoel Carlos|203|46
Cobras & Lagartos|2006|19h|TV Globo|João Emanuel Carneiro|179|0
Paraíso Tropical|2007|21h|TV Globo|Gilberto Braga|179|42
Duas Caras|2007|21h|TV Globo|Aguinaldo Silva|210|41
A Favorita|2008|21h|TV Globo|João Emanuel Carneiro|197|40
Os Mutantes|2008|22h|TV Record|Tiago Santiago|240|0
Caminho das Índias|2009|21h|TV Globo|Glória Perez|203|39
Viver a Vida|2009|21h|TV Globo|Manoel Carlos|209|36
Passione|2010|21h|TV Globo|Silvio de Abreu|209|35
Ti Ti Ti|2010|19h|TV Globo|Maria Adelaide Amaral|209|0
Insensato Coração|2011|21h|TV Globo|Gilberto Braga|185|35
Cordel Encantado|2011|18h|TV Globo|Duca Rachid|143|0
Fina Estampa|2011|21h|TV Globo|Aguinaldo Silva|185|39
Avenida Brasil|2012|21h|TV Globo|João Emanuel Carneiro|179|38.7
Cheias de Charme|2012|19h|TV Globo|Filipe Miguez|143|0
Carrossel|2012|20h30|SBT|Íris Abravanel|310|0
Salve Jorge|2012|21h|TV Globo|Glória Perez|179|34
Amor à Vida|2013|21h|TV Globo|Walcyr Carrasco|221|35
Joia Rara|2013|18h|TV Globo|Duca Rachid|173|0
Em Família|2014|21h|TV Globo|Manoel Carlos|143|30
Império|2014|21h|TV Globo|Aguinaldo Silva|203|33
Babilônia|2015|21h|TV Globo|Gilberto Braga|143|25
A Regra do Jogo|2015|21h|TV Globo|João Emanuel Carneiro|167|28
Os Dez Mandamentos|2015|20h30|TV Record|Vivian de Oliveira|176|16
Êta Mundo Bom!|2016|18h|TV Globo|Walcyr Carrasco|190|0
Velho Chico|2016|21h|TV Globo|Benedito Ruy Barbosa|172|28
A Lei do Amor|2016|21h|TV Globo|Maria Adelaide Amaral|149|27
A Força do Querer|2017|21h|TV Globo|Glória Perez|172|36
O Outro Lado do Paraíso|2017|21h|TV Globo|Walcyr Carrasco|172|38
Segundo Sol|2018|21h|TV Globo|João Emanuel Carneiro|155|33
O Sétimo Guardião|2018|21h|TV Globo|Aguinaldo Silva|167|29
Verão 90|2019|19h|TV Globo|Izabel de Oliveira|154|0
A Dona do Pedaço|2019|21h|TV Globo|Walcyr Carrasco|161|35
Amor de Mãe|2019|21h|TV Globo|Manuela Dias|125|31
Gênesis|2021|21h|TV Record|Camilo Pellegrini|220|11
Nos Tempos do Imperador|2021|18h|TV Globo|Thereza Falcão|154|0
Um Lugar ao Sol|2021|21h|TV Globo|Lícia Manzo|107|23
Pantanal|2022|21h|TV Globo|Bruno Luperi|167|29
Travessia|2022|21h|TV Globo|Glória Perez|179|25
Vai na Fé|2023|19h|TV Globo|Rosane Svartman|179|24
Terra e Paixão|2023|21h|TV Globo|Walcyr Carrasco|221|26
Renascer|2024|21h|TV Globo|Bruno Luperi|197|24
Família É Tudo|2024|19h|TV Globo|Daniel Ortiz|179|0
Mania de Você|2024|21h|TV Globo|João Emanuel Carneiro|167|22
Garota do Momento|2024|18h|TV Globo|Alessandra Poggi|190|0
Vale Tudo|2025|21h|TV Globo|Manuela Dias|173|24
Dona de Mim|2025|19h|TV Globo|Rosane Svartman|190|0
Êta Mundo Melhor!|2025|18h|TV Globo|Walcyr Carrasco|180|17.2
Três Graças|2025|21h|TV Globo|Aguinaldo Silva|179|0
`;
