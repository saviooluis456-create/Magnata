/* Magnata — dados centrais: países, eras, gêneros, formatos, orçamentos, marketing, tecnologia, eventos */
'use strict';
const D = window.D = {};

// Índice de preços (CPI EUA, 2025 = 1). Valores internos em dólar nominal do ano.
D.CPI = [[1950, .075], [1955, .083], [1960, .092], [1965, .098], [1970, .121], [1975, .168], [1980, .256], [1985, .334], [1990, .406], [1995, .473], [2000, .533], [2005, .605], [2010, .678], [2015, .734], [2019, .792], [2020, .802], [2021, .840], [2022, .907], [2023, .944], [2024, .972], [2025, 1], [2026, 1.028], [2040, 1.43], [2060, 2.35]];

D.COUNTRIES = {
  BR: {
    name: 'Brasil', flag: '🇧🇷', lang: 'pt', cur: 'BRL', sym: 'R$', locale: 'pt-BR',
    fx: [[1950, 1], [1993, 1], [1994, .85], [1998, 1.16], [1999, 1.8], [2002, 2.9], [2004, 2.9], [2005, 2.4], [2008, 1.8], [2011, 1.67], [2013, 2.15], [2015, 3.3], [2019, 3.95], [2020, 5.15], [2021, 5.4], [2022, 5.16], [2023, 5.0], [2024, 5.4], [2025, 5.5], [2026, 5.4]],
    pop: [[1950, 52], [1960, 72], [1970, 95], [1980, 121], [1990, 149], [2000, 175], [2010, 196], [2020, 213], [2026, 213]],
    adm: [[1950, 200], [1960, 300], [1970, 200], [1975, 275], [1980, 165], [1985, 90], [1990, 95], [1995, 85], [2000, 72], [2005, 90], [2010, 134], [2015, 172], [2019, 176], [2020, 39], [2021, 53], [2022, 96], [2023, 114], [2024, 125.3], [2025, 109.6], [2026, 112]],
    tkRatio: [[1950, .3], [1990, .5], [2000, .45], [2010, .7], [2013, .6], [2015, .4], [2020, .33], [2026, .34]],
    screens: [[1950, 2500], [1975, 3276], [1985, 1700], [1995, 1033], [2005, 2045], [2010, 2206], [2019, 3507], [2021, 3300], [2025, 3544], [2026, 3560]], wideFrac: .6,
    tvHH: [[1950, 0], [1951, .003], [1955, .1], [1960, .6], [1965, 1.6], [1970, 4.3], [1975, 9], [1980, 15], [1985, 21], [1990, 28], [1995, 33], [2000, 40], [2010, 55], [2020, 70], [2026, 74]],
    mainHH: [[1951, .003], [1960, .2], [1970, 1.0], [1980, 2.4], [1990, 3.5], [2000, 4.5], [2010, 6.0], [2024, 7.2279], [2025, 7.7488], [2026, 7.8781]], mainMarket: 'Grande São Paulo',
    cpp: 8500, tv: 1950, color: 1972, pay: 1991, svod: 2011, corpTax: .34, tkTax: .10, nationalShare: .101, englishMarket: false, intlAppeal: .45,
    awardsHome: ['grandeotelo', 'melhoresano', 'imprensa', 'gramado'],
    capital: 'São Paulo'
  },
  US: {
    name: 'Estados Unidos', flag: '🇺🇸', lang: 'en', cur: 'USD', sym: 'US$', locale: 'en-US',
    fx: [[1950, 1], [2030, 1]],
    pop: [[1950, 152], [1960, 181], [1970, 205], [1980, 227], [1990, 250], [2000, 282], [2010, 309], [2020, 331], [2026, 342]],
    adm: [[1950, 3000], [1955, 2100], [1960, 1300], [1965, 1030], [1970, 920], [1975, 1030], [1980, 1020], [1985, 1060], [1990, 1190], [1995, 1260], [2000, 1420], [2002, 1570], [2005, 1380], [2010, 1340], [2015, 1320], [2019, 1230], [2020, 220], [2021, 470], [2022, 810], [2023, 820], [2024, 760.8], [2025, 769], [2026, 790]],
    tkRatio: [[1950, 1], [2030, 1]],
    screens: [[1950, 19000], [1970, 14000], [1980, 17500], [1990, 23700], [2000, 37400], [2010, 39500], [2019, 41000], [2025, 39000], [2026, 39000]], wideFrac: .105,
    tvHH: [[1950, 3.9], [1955, 30], [1960, 46], [1970, 59], [1980, 76], [1990, 92], [2000, 102], [2010, 115], [2020, 121], [2026, 125]],
    mainHH: [[1950, 3.9], [1955, 30], [1960, 46], [1970, 59], [1980, 76], [1990, 92], [2000, 102], [2010, 115], [2020, 121], [2026, 125]], mainMarket: 'EUA (Nielsen nacional)',
    cpp: 26000, tv: 1941, color: 1954, pay: 1972, svod: 2007, corpTax: .21, tkTax: 0, nationalShare: .95, englishMarket: true, intlAppeal: 1,
    awardsHome: ['oscar', 'globo', 'sag', 'emmy', 'critics', 'spirit', 'gotham', 'annie'],
    capital: 'Los Angeles'
  },
  UK: {
    name: 'Reino Unido', flag: '🇬🇧', lang: 'en', cur: 'GBP', sym: '£', locale: 'en-GB',
    fx: [[1950, .357], [1967, .357], [1968, .417], [1972, .40], [1976, .55], [1980, .43], [1985, .78], [1990, .56], [2000, .66], [2007, .50], [2009, .64], [2014, .61], [2016, .74], [2020, .78], [2022, .81], [2024, .78], [2026, .75]],
    pop: [[1950, 50], [1960, 52], [1970, 55], [1980, 56], [1990, 57], [2000, 59], [2010, 63], [2020, 67], [2026, 69]],
    adm: [[1950, 1395], [1955, 1180], [1960, 500], [1965, 327], [1970, 193], [1975, 116], [1980, 101], [1984, 54], [1990, 98], [1995, 115], [2000, 143], [2005, 165], [2010, 169], [2015, 172], [2019, 176], [2020, 44], [2021, 74], [2022, 117], [2023, 124], [2024, 126.5], [2025, 125], [2026, 125]],
    tkRatio: [[1950, .5], [1990, .8], [2026, .88]],
    screens: [[1950, 4500], [1970, 1500], [1984, 1271], [2000, 3017], [2019, 4300], [2026, 4400]], wideFrac: .17,
    tvHH: [[1950, .35], [1955, 4.5], [1960, 10.5], [1970, 16], [1980, 19], [1990, 22], [2000, 24], [2010, 26], [2026, 28]],
    mainHH: [[1950, .35], [1955, 4.5], [1960, 10.5], [1970, 16], [1980, 19], [1990, 22], [2000, 24], [2010, 26], [2026, 28]], mainMarket: 'Reino Unido (BARB)',
    cpp: 12000, tv: 1936, color: 1967, pay: 1989, svod: 2012, corpTax: .25, tkTax: .167, nationalShare: .069, englishMarket: true, intlAppeal: .8,
    awardsHome: ['bafta', 'baftatv'],
    capital: 'Londres'
  },
  MX: {
    name: 'México', flag: '🇲🇽', lang: 'es', cur: 'MXN', sym: 'MX$', locale: 'es-MX',
    fx: [[1950, .0086], [1955, .0125], [1976, .0125], [1977, .0225], [1982, .057], [1985, .26], [1988, 2.27], [1990, 2.8], [1993, 3.1], [1995, 6.4], [2000, 9.5], [2008, 11.1], [2010, 12.6], [2015, 15.8], [2020, 21.5], [2022, 20.1], [2023, 17.7], [2024, 18.3], [2025, 19.2], [2026, 18.5]],
    pop: [[1950, 28], [1960, 38], [1970, 52], [1980, 69], [1990, 84], [2000, 98], [2010, 113], [2020, 126], [2026, 131]],
    adm: [[1950, 200], [1960, 300], [1970, 250], [1980, 260], [1990, 190], [1995, 62], [2000, 130], [2005, 160], [2010, 190], [2015, 285], [2019, 342], [2020, 63], [2021, 107], [2022, 196], [2023, 230], [2024, 217], [2025, 210], [2026, 215]],
    tkRatio: [[1950, .25], [2000, .4], [2026, .34]],
    screens: [[1950, 1500], [1990, 1900], [2000, 2700], [2010, 4800], [2019, 7500], [2026, 7700]], wideFrac: .5,
    tvHH: [[1950, .01], [1960, .7], [1970, 2.5], [1980, 7], [1990, 13], [2000, 20], [2010, 27], [2026, 36]],
    mainHH: [[1950, .01], [1960, .7], [1970, 2.5], [1980, 7], [1990, 13], [2000, 20], [2010, 27], [2026, 36]], mainMarket: 'México (Nielsen IBOPE)',
    cpp: 4000, tv: 1950, color: 1963, pay: 1990, svod: 2011, corpTax: .30, tkTax: .138, nationalShare: .06, englishMarket: false, intlAppeal: .5,
    awardsHome: ['ariel'],
    capital: 'Cidade do México'
  },
  FR: {
    name: 'França', flag: '🇫🇷', lang: 'fr', cur: 'EUR', sym: '€', locale: 'fr-FR',
    fx: [[1950, .9], [1998, .9], [2000, 1.08], [2002, 1.06], [2008, .68], [2010, .75], [2015, .9], [2020, .88], [2022, .95], [2024, .92], [2026, .86]],
    pop: [[1950, 42], [1960, 46], [1970, 51], [1980, 54], [1990, 57], [2000, 59], [2010, 63], [2020, 65], [2026, 66]],
    adm: [[1950, 370], [1957, 411], [1960, 355], [1970, 184], [1980, 175], [1990, 122], [1995, 130], [2000, 166], [2005, 175], [2010, 207], [2015, 205], [2019, 213], [2020, 65], [2021, 96], [2022, 152], [2023, 181], [2024, 181.5], [2025, 165], [2026, 170]],
    tkRatio: [[1950, .6], [2000, .8], [2026, .71]],
    screens: [[1950, 5800], [1980, 4500], [2000, 5100], [2019, 6100], [2026, 6300]], wideFrac: .14,
    tvHH: [[1950, .004], [1955, .26], [1960, 1.9], [1970, 11], [1980, 17], [1990, 21], [2000, 23], [2010, 27], [2026, 29]],
    mainHH: [[1950, .004], [1955, .26], [1960, 1.9], [1970, 11], [1980, 17], [1990, 21], [2000, 23], [2010, 27], [2026, 29]], mainMarket: 'França (Médiamétrie)',
    cpp: 10000, tv: 1949, color: 1967, pay: 1984, svod: 2014, corpTax: .25, tkTax: .15, nationalShare: .448, englishMarket: false, intlAppeal: .6,
    awardsHome: ['cesar'],
    capital: 'Paris'
  },
  KR: {
    name: 'Coreia do Sul', flag: '🇰🇷', lang: 'ko', cur: 'KRW', sym: '₩', locale: 'ko-KR',
    fx: [[1950, 6], [1960, 65], [1965, 270], [1970, 310], [1980, 607], [1990, 708], [1997, 951], [1998, 1400], [2000, 1130], [2008, 1100], [2010, 1156], [2015, 1131], [2020, 1180], [2022, 1292], [2024, 1364], [2025, 1420], [2026, 1450]],
    pop: [[1950, 20], [1960, 25], [1970, 32], [1980, 38], [1990, 43], [2000, 47], [2010, 49], [2020, 52], [2026, 51]],
    adm: [[1950, 30], [1960, 95], [1969, 173], [1975, 75], [1980, 54], [1990, 53], [1995, 45], [2000, 64], [2005, 145], [2010, 149], [2015, 217], [2019, 227], [2020, 60], [2021, 61], [2022, 112], [2023, 125], [2024, 123.1], [2025, 106], [2026, 110]],
    tkRatio: [[1950, .3], [2000, .6], [2026, .63]],
    screens: [[1950, 300], [1970, 700], [1995, 577], [2005, 1648], [2019, 3079], [2026, 3200]], wideFrac: .7,
    tvHH: [[1956, .001], [1961, .02], [1970, .4], [1975, 2], [1980, 6.3], [1990, 10], [2000, 14], [2010, 17], [2026, 21]],
    mainHH: [[1956, .001], [1961, .02], [1970, .4], [1975, 2], [1980, 6.3], [1990, 10], [2000, 14], [2010, 17], [2026, 21]], mainMarket: 'Coreia do Sul (Nielsen Korea)',
    cpp: 5000, tv: 1961, color: 1980, pay: 1995, svod: 2016, corpTax: .24, tkTax: .10, nationalShare: .58, englishMarket: false, intlAppeal: .55,
    awardsHome: ['bluedragon', 'baeksang'],
    capital: 'Seul'
  },
  IT: {
    name: 'Itália', flag: '🇮🇹', lang: 'it', cur: 'EUR', sym: '€', locale: 'it-IT',
    fx: [[1950, .9], [1998, .9], [2000, 1.08], [2002, 1.06], [2008, .68], [2010, .75], [2015, .9], [2020, .88], [2022, .95], [2024, .92], [2026, .86]],
    pop: [[1950, 47], [1960, 50], [1970, 54], [1980, 56], [1990, 57], [2000, 57], [2010, 59], [2020, 59], [2026, 59]],
    adm: [[1950, 662], [1955, 819], [1960, 745], [1970, 525], [1975, 513], [1980, 242], [1985, 123], [1990, 90], [1995, 90], [2000, 104], [2005, 106], [2010, 110], [2015, 99], [2019, 97], [2020, 28], [2021, 25], [2022, 44], [2023, 70], [2024, 69.7], [2025, 72], [2026, 72]],
    tkRatio: [[1950, .5], [2000, .75], [2026, .68]],
    screens: [[1950, 10000], [1980, 8000], [2000, 3000], [2019, 3500], [2026, 3400]], wideFrac: .3,
    tvHH: [[1954, .09], [1960, 2.1], [1970, 9.5], [1980, 14], [1990, 19], [2000, 21], [2010, 24], [2026, 25]],
    mainHH: [[1954, .09], [1960, 2.1], [1970, 9.5], [1980, 14], [1990, 19], [2000, 21], [2010, 24], [2026, 25]], mainMarket: 'Itália (Auditel)',
    cpp: 8000, tv: 1954, color: 1977, pay: 1991, svod: 2015, corpTax: .24, tkTax: .10, nationalShare: .257, englishMarket: false, intlAppeal: .55,
    awardsHome: ['david'],
    capital: 'Roma'
  },
  PT: {
    name: 'Portugal', flag: '🇵🇹', lang: 'pt', cur: 'EUR', sym: '€', locale: 'pt-PT',
    fx: [[1950, .9], [1998, .9], [2000, 1.08], [2002, 1.06], [2008, .68], [2010, .75], [2015, .9], [2020, .88], [2022, .95], [2024, .92], [2026, .86]],
    pop: [[1950, 8.4], [1960, 8.9], [1970, 8.7], [1980, 9.8], [1990, 10], [2000, 10.3], [2010, 10.6], [2020, 10.3], [2026, 10.6]],
    adm: [[1950, 25], [1960, 27], [1970, 28], [1980, 30], [1990, 10], [1995, 12], [2000, 19], [2005, 16], [2010, 16.6], [2015, 14.6], [2019, 15.5], [2020, 4], [2021, 5.5], [2022, 10], [2023, 12], [2024, 11.8], [2025, 11.5], [2026, 11.5]],
    tkRatio: [[1950, .35], [2000, .6], [2026, .6]],
    screens: [[1950, 450], [1980, 470], [2000, 450], [2019, 580], [2026, 590]], wideFrac: .3,
    tvHH: [[1957, .01], [1965, .2], [1970, .5], [1980, 1.8], [1990, 3], [2000, 3.6], [2010, 3.9], [2026, 4.1]],
    mainHH: [[1957, .01], [1965, .2], [1970, .5], [1980, 1.8], [1990, 3], [2000, 3.6], [2010, 3.9], [2026, 4.1]], mainMarket: 'Portugal (GfK/CAEM)',
    cpp: 1500, tv: 1957, color: 1980, pay: 1994, svod: 2015, corpTax: .21, tkTax: .06, nationalShare: .04, englishMarket: false, intlAppeal: .3,
    awardsHome: ['sophia', 'globosouro'],
    capital: 'Lisboa'
  }
};
D.COUNTRY_ORDER = ['BR', 'US', 'UK', 'MX', 'FR', 'KR', 'IT', 'PT'];

// Territórios de distribuição internacional (fatia do mercado internacional e afinidade)
D.TERRITORIES = [
  { id: 'US', name: 'EUA e Canadá', flag: '🇺🇸', share: 0 },
  { id: 'BR', name: 'Brasil', flag: '🇧🇷', share: .025 },
  { id: 'UK', name: 'Reino Unido', flag: '🇬🇧', share: .07 },
  { id: 'MX', name: 'México', flag: '🇲🇽', share: .04 },
  { id: 'FR', name: 'França', flag: '🇫🇷', share: .05 },
  { id: 'KR', name: 'Coreia do Sul', flag: '🇰🇷', share: .035 },
  { id: 'IT', name: 'Itália', flag: '🇮🇹', share: .03 },
  { id: 'PT', name: 'Portugal', flag: '🇵🇹', share: .003 },
  { id: 'DE', name: 'Alemanha', flag: '🇩🇪', share: .05 },
  { id: 'ES', name: 'Espanha', flag: '🇪🇸', share: .035 },
  { id: 'JP', name: 'Japão', flag: '🇯🇵', share: .07 },
  { id: 'CN', name: 'China', flag: '🇨🇳', share: .14, from: 1994 },
  { id: 'AU', name: 'Austrália', flag: '🇦🇺', share: .04 },
  { id: 'AR', name: 'Argentina', flag: '🇦🇷', share: .01 },
  { id: 'IN', name: 'Índia', flag: '🇮🇳', share: .02 },
  { id: 'RU', name: 'Rússia', flag: '🇷🇺', share: .035, to: 2021 },
  { id: 'ROW', name: 'Resto do mundo', flag: '🌍', share: .27 }
];

// Distribuidoras estrangeiras reais por território (com ano de fundação aproximado)
D.DISTRIBUTORS = {
  US: [['Lionsgate', 1997], ['A24', 2012], ['Neon', 2017], ['Sony Pictures Classics', 1992], ['Focus Features', 2002], ['IFC Films', 2000], ['Magnolia Pictures', 2001], ['Searchlight Pictures', 1994], ['Miramax', 1979], ['United Artists', 1950], ['Allied Artists', 1950], ['New Line Cinema', 1967], ['Orion Pictures', 1978], ['Samuel Goldwyn Films', 1978]],
  BR: [['Paris Filmes', 1962], ['Downtown Filmes', 2006], ['Imagem Filmes', 1988], ['California Filmes', 1996], ['Diamond Films Brasil', 2011], ['Vitrine Filmes', 2010], ['Embrafilme', 1969, 1990], ['Art Films', 1950], ['H2O Films', 2013]],
  UK: [['Entertainment Film', 1978], ['Altitude Films', 2012], ['Curzon', 1934], ['Vertigo Releasing', 2002], ['StudioCanal UK', 2008], ['Rank Organisation', 1950, 1996], ['Momentum Pictures', 2000], ['Pathé UK', 1998]],
  MX: [['Videocine', 1979], ['Corazón Films', 2005], ['Diamond Films México', 2011], ['Gussi', 2004], ['Películas Nacionales', 1950, 1991], ['Cinépolis Distribución', 2010]],
  FR: [['Pathé', 1950], ['Gaumont', 1950], ['Le Pacte', 2007], ['Wild Bunch', 2002], ['SND', 2002], ['Metropolitan Filmexport', 1977], ['Mars Films', 2007], ['UGC Distribution', 1971]],
  KR: [['CJ ENM', 1995], ['Lotte Entertainment', 1999], ['Showbox', 1999], ['NEW', 2008], ['Cinema Service', 1993]],
  IT: [['01 Distribution', 2001], ['Medusa Film', 1964], ['Lucky Red', 1987], ['Eagle Pictures', 1986], ['Titanus', 1950], ['Lux Film', 1950, 1964]],
  PT: [['NOS Audiovisuais', 2014], ['Lusomundo', 1953, 2014], ['Cinemundo', 2007], ['Leopardo Filmes', 1995]],
  DE: [['Constantin Film', 1950], ['Leonine', 2019], ['Weltkino', 2005], ['Tobis', 1950], ['Concorde Filmverleih', 1993]],
  ES: [['A Contracorriente', 2005], ['DeAPlaneta', 2001], ['Vértigo Films', 2002], ['Filmax', 1953], ['eOne Films Spain', 2010]],
  JP: [['Toho', 1950], ['Toei', 1951], ['Gaga', 1986], ['Shochiku', 1950], ['Kadokawa', 1975]],
  CN: [['China Film Group', 1999], ['Huaxia Film', 2003], ['Bona Film', 1999], ['Wanda Pictures', 2011]],
  AU: [['Roadshow Films', 1950], ['Madman Entertainment', 1996], ['Transmission Films', 2008], ['Hoyts Distribution', 1950]],
  AR: [['Distribution Company', 2005], ['Diamond Films Argentina', 2011], ['Aries Cinematográfica', 1956]],
  IN: [['PVR Pictures', 2005], ['Yash Raj Films', 1970], ['Eros International', 1977]],
  RU: [['Central Partnership', 1996], ['Volga', 2011], ['Karoprokat', 2005]],
  ROW: [['Diamond Films Internacional', 2011], ['Sony Pictures Releasing International', 1990], ['Universal Pictures International', 1990], ['Warner Bros. International', 1990], ['Columbia International', 1950]]
};

// Redes de cinema (contratos limitam salas no lançamento)
D.CHAINS = {
  BR: [['Cinemark Brasil', 1997], ['Kinoplex (Severiano Ribeiro)', 1950], ['Cinépolis Brasil', 2010], ['UCI Cinemas', 1997], ['Cinesystem', 2003], ['Moviecom', 1990]],
  US: [['AMC Theatres', 1950], ['Regal Cinemas', 1989], ['Cinemark', 1984], ['Loews Cineplex', 1950, 2006], ['General Cinema', 1950, 2002], ['Marcus Theatres', 1950], ['Harkins', 1950]],
  UK: [['Odeon', 1950], ['Cineworld', 1995], ['Vue', 1999], ['Picturehouse', 1989], ['ABC Cinemas', 1950, 2000]],
  MX: [['Cinépolis', 1971], ['Cinemex', 1995], ['Cinemark México', 1995, 2013], ['Organización Ramírez', 1950, 1971]],
  FR: [['Pathé Cinémas', 1950], ['UGC', 1971], ['CGR Cinémas', 1966], ['Gaumont (salas)', 1950], ['MK2', 1974]],
  KR: [['CGV', 1998], ['Lotte Cinema', 1999], ['Megabox', 2000], ['Dansungsa', 1950]],
  IT: [['UCI Italia', 1998], ['The Space Cinema', 2009], ['Giometti Cinema', 1950], ['Circuito Cinema', 1980]],
  PT: [['NOS Cinemas', 1950], ['Cinema City', 2002], ['UCI Portugal', 1999], ['Castello Lopes', 1950]]
};

// Gêneros (20). pop: multiplicador por década [1950..2020]
D.GENRES = [
  { id: 'acao', name: 'Ação', cost: 1.35, intl: 1.25, merch: .9, critic: -4, aud: 4, drop: .52, legs: .92, pop: [.8, .9, 1.0, 1.3, 1.3, 1.2, 1.15, 1.1], pal: ['#FF4D2E', '#1B1B1F', '#F5A524'], kw: ['explos', 'persegui', 'tiro', 'luta', 'missão', 'resgate', 'assalto', 'agente', 'mercenário', 'vingança', 'bomba', 'fuga', 'combate'] },
  { id: 'aventura', name: 'Aventura', cost: 1.3, intl: 1.25, merch: 1.0, critic: 0, aud: 4, drop: .48, legs: 1, pop: [1.0, 1.1, 1.0, 1.3, 1.2, 1.25, 1.2, 1.15], pal: ['#F5A524', '#123B5E', '#2EC4B6'], kw: ['tesouro', 'expedição', 'viagem', 'ilha', 'selva', 'mapa', 'jornada', 'descobr', 'pirata', 'explorador', 'aventura'] },
  { id: 'comedia', name: 'Comédia', cost: .8, intl: .75, merch: .5, critic: -2, aud: 3, drop: .45, legs: 1.05, pop: [1.2, 1.15, 1.1, 1.25, 1.2, 1.15, .95, .85], pal: ['#FFD23F', '#EE4266', '#3BCEAC'], kw: ['confus', 'trapalh', 'engraçad', 'casamento', 'férias', 'família', 'desastrad', 'piada', 'golpe', 'herança', 'sogra', 'vizinh'] },
  { id: 'drama', name: 'Drama', cost: .75, intl: .7, merch: .15, critic: 6, aud: -2, drop: .40, legs: 1.15, pop: [1.2, 1.15, 1.15, 1.0, 1.0, .95, .85, .8], pal: ['#4A5568', '#C9A27E', '#0F172A'], kw: ['luto', 'perda', 'família', 'doença', 'memória', 'culpa', 'redenção', 'solidão', 'pai', 'mãe', 'filho', 'segredo', 'perdão', 'sonho'] },
  { id: 'terror', name: 'Terror', cost: .55, intl: 1.0, merch: .4, critic: -6, aud: -1, drop: .60, legs: .82, pop: [.8, .9, 1.15, 1.15, .95, 1.05, 1.2, 1.2], pal: ['#8B0000', '#0A0A0A', '#5B5B5B'], kw: ['demônio', 'possess', 'fantasma', 'assombr', 'maldição', 'sangue', 'morte', 'ritual', 'casa', 'espírito', 'monstro', 'serial', 'pesadelo'] },
  { id: 'suspense', name: 'Suspense', cost: .85, intl: .95, merch: .2, critic: 2, aud: 1, drop: .46, legs: 1, pop: [1.1, 1.15, 1.05, 1.0, 1.15, 1.05, 1.0, 1.0], pal: ['#1F2937', '#38BDF8', '#E11D48'], kw: ['assassin', 'mistério', 'investiga', 'detetive', 'segredo', 'conspira', 'sequestr', 'desapare', 'perseg', 'chantagem', 'testemunha'] },
  { id: 'scifi', name: 'Ficção Científica', cost: 1.45, intl: 1.2, merch: 1.0, critic: 2, aud: 2, drop: .52, legs: .95, pop: [.9, .85, 1.1, 1.2, 1.15, 1.15, 1.15, 1.05], pal: ['#22E1FF', '#0B1026', '#A855F7'], kw: ['espaço', 'planeta', 'alien', 'robô', 'futuro', 'tempo', 'nave', 'galáxia', 'inteligência artificial', 'clone', 'distopia', 'viagem no tempo', 'marte'] },
  { id: 'fantasia', name: 'Fantasia', cost: 1.45, intl: 1.2, merch: 1.2, critic: 0, aud: 3, drop: .50, legs: 1, pop: [.8, .8, .85, 1.0, .95, 1.35, 1.15, 1.05], pal: ['#7C3AED', '#10B981', '#FDE68A'], kw: ['magia', 'dragão', 'reino', 'feiticeir', 'bruxa', 'profecia', 'elfo', 'mágic', 'encantad', 'rei', 'rainha', 'espada', 'lenda'] },
  { id: 'romance', name: 'Romance', cost: .7, intl: .75, merch: .15, critic: 1, aud: 1, drop: .42, legs: 1.1, pop: [1.2, 1.1, 1.0, .95, 1.05, .95, .85, .85], pal: ['#F472B6', '#7F1D1D', '#FECDD3'], kw: ['amor', 'paixão', 'casal', 'coração', 'beijo', 'proibido', 'reencontro', 'apaixon', 'carta', 'destino'] },
  { id: 'romcom', name: 'Comédia Romântica', cost: .75, intl: .85, merch: .2, critic: -1, aud: 4, drop: .42, legs: 1.1, pop: [1.0, 1.05, .95, 1.0, 1.25, 1.15, .8, .85], pal: ['#FB7185', '#FDBA74', '#FFFFFF'], kw: ['amor', 'casamento', 'encontro', 'noiv', 'ex-', 'aposta', 'confus', 'cupido', 'namor'] },
  { id: 'animacao', name: 'Animação', cost: 1.25, intl: 1.35, merch: 1.4, critic: 4, aud: 6, drop: .36, legs: 1.25, pop: [1.05, 1.0, .85, .9, 1.2, 1.3, 1.3, 1.3], pal: ['#38BDF8', '#FACC15', '#F97316'], kw: ['animal', 'brinquedo', 'amizade', 'criança', 'princesa', 'mágic', 'monstr', 'floresta', 'cachorro', 'gato', 'peixe'] },
  { id: 'musical', name: 'Musical', cost: 1.05, intl: .9, merch: .6, critic: 3, aud: 3, drop: .40, legs: 1.15, pop: [1.35, 1.3, .95, .85, .75, .95, .9, .9], pal: ['#EAB308', '#BE123C', '#111827'], kw: ['canção', 'música', 'cantor', 'banda', 'palco', 'dança', 'broadway', 'show', 'samba', 'turnê'] },
  { id: 'policial', name: 'Policial', cost: .9, intl: .95, merch: .2, critic: 3, aud: 2, drop: .46, legs: 1, pop: [1.05, 1.05, 1.2, 1.05, 1.05, 1.0, .95, .95], pal: ['#2563EB', '#111827', '#F59E0B'], kw: ['polícia', 'crime', 'máfia', 'tráfico', 'gangue', 'facção', 'corrup', 'delegado', 'favela', 'milícia', 'bope', 'cartel', 'roubo'] },
  { id: 'biografia', name: 'Biografia', cost: .9, intl: .8, merch: .2, critic: 6, aud: 1, drop: .40, legs: 1.15, pop: [.95, .95, .95, .95, 1.0, 1.05, 1.1, 1.1], pal: ['#D4AF37', '#1F2937', '#E5E7EB'], kw: ['vida de', 'história real', 'baseado', 'carreira', 'lenda', 'ícone', 'trajetória', 'cantora', 'jogador', 'presidente'] },
  { id: 'guerra', name: 'Guerra', cost: 1.35, intl: 1.0, merch: .3, critic: 5, aud: 0, drop: .44, legs: 1.05, pop: [1.25, 1.2, 1.0, .95, 1.0, .9, .9, .85], pal: ['#4D5B3A', '#1C1917', '#B45309'], kw: ['guerra', 'soldado', 'batalha', 'exército', 'nazista', 'trincheira', 'front', 'missão', 'resistência', 'pelotão'] },
  { id: 'faroeste', name: 'Faroeste', cost: 1.0, intl: .8, merch: .3, critic: 3, aud: 0, drop: .45, legs: 1.0, pop: [1.4, 1.25, .85, .6, .7, .6, .65, .65], pal: ['#C2410C', '#78350F', '#FDE68A'], kw: ['xerife', 'cowboy', 'pistoleiro', 'cangaço', 'cangaceiro', 'sertão', 'deserto', 'duelo', 'rancho', 'bandido', 'velho oeste'] },
  { id: 'heroi', name: 'Super-herói', cost: 1.6, intl: 1.35, merch: 1.6, critic: -1, aud: 5, drop: .60, legs: .85, pop: [.4, .45, .7, .9, .9, 1.2, 1.5, 1.2], pal: ['#DC2626', '#1D4ED8', '#FACC15'], kw: ['herói', 'poder', 'vilão', 'superpoder', 'mutante', 'uniforme', 'salvar o mundo', 'identidade secreta', 'liga', 'vingador'] },
  { id: 'documentario', name: 'Documentário', cost: .3, intl: .6, merch: .05, critic: 8, aud: -3, drop: .38, legs: 1.2, pop: [.5, .5, .6, .6, .7, .9, .9, .9], pal: ['#64748B', '#F8FAFC', '#0EA5E9'], kw: ['real', 'entrevista', 'arquivo', 'investigação', 'denúncia', 'natureza', 'música', 'esporte', 'história'] },
  { id: 'historico', name: 'Drama Histórico', cost: 1.15, intl: .85, merch: .2, critic: 6, aud: 0, drop: .40, legs: 1.15, pop: [1.3, 1.3, 1.0, .95, 1.05, 1.0, .95, .9], pal: ['#92400E', '#FDE68A', '#1C1917'], kw: ['império', 'rei', 'rainha', 'século', 'revolução', 'escravidão', 'colônia', 'ditadura', 'imperador', 'época', 'corte'] },
  { id: 'familia', name: 'Infantil/Família', cost: .95, intl: 1.1, merch: 1.1, critic: 0, aud: 6, drop: .36, legs: 1.25, pop: [1.1, 1.1, 1.0, 1.05, 1.15, 1.1, 1.05, 1.05], pal: ['#22C55E', '#FDE047', '#3B82F6'], kw: ['criança', 'família', 'cachorro', 'natal', 'escola', 'amizade', 'férias', 'irmãos', 'avó', 'magia'] }
];
D.G = Object.fromEntries(D.GENRES.map(g => [g.id, g]));

// Formatos (12)
D.FORMATS = [
  { id: 'filme', name: 'Filme', icon: '🎬', kind: 'film', eps: 1, runtime: 115, outlets: ['cinema', 'streaming', 'tv'], perEp: false, budgetCol: 'film', weeks: [24, 10, 8, 20] },
  { id: 'serie', name: 'Série', icon: '📺', kind: 'series', eps: 10, runtime: 50, outlets: ['streaming', 'tv', 'paytv'], perEp: true, budgetCol: 'series', weeks: [20, 8, 16, 14] },
  { id: 'minisserie', name: 'Minissérie', icon: '🎞️', kind: 'series', eps: 6, runtime: 55, outlets: ['streaming', 'tv', 'paytv'], perEp: true, budgetCol: 'series', weeks: [18, 8, 12, 12] },
  { id: 'animada', name: 'Série animada', icon: '✏️', kind: 'series', eps: 12, runtime: 24, outlets: ['streaming', 'tv', 'paytv'], perEp: true, budgetCol: 'series', budgetMul: .6, weeks: [20, 10, 30, 10] },
  { id: 'docserie', name: 'Série documental', icon: '🎥', kind: 'series', eps: 5, runtime: 50, outlets: ['streaming', 'tv', 'paytv'], perEp: true, budgetCol: 'series', budgetMul: .25, weeks: [14, 6, 10, 12] },
  { id: 'novela', name: 'Novela', icon: '💞', kind: 'novela', eps: 160, runtime: 45, outlets: ['tv', 'streaming'], perEp: true, budgetCol: 'novela', weeks: [20, 10, 6, 0] },
  { id: 'reality', name: 'Reality show', icon: '🏠', kind: 'show', eps: 100, runtime: 60, outlets: ['tv', 'streaming'], perEp: true, budgetCol: 'show', budgetMul: 1.4, weeks: [12, 8, 0, 0] },
  { id: 'humor', name: 'Programa de humor', icon: '😂', kind: 'show', eps: 40, runtime: 45, outlets: ['tv', 'streaming'], perEp: true, budgetCol: 'show', budgetMul: .9, weeks: [8, 4, 0, 0] },
  { id: 'telejornal', name: 'Telejornal', icon: '🗞️', kind: 'show', eps: 300, runtime: 40, outlets: ['tv'], perEp: true, budgetCol: 'show', budgetMul: .6, weeks: [6, 4, 0, 0] },
  { id: 'auditorio', name: 'Auditório / Variedades', icon: '🎤', kind: 'show', eps: 52, runtime: 120, outlets: ['tv'], perEp: true, budgetCol: 'show', budgetMul: 1.1, weeks: [8, 4, 0, 0] },
  { id: 'talk', name: 'Talk show', icon: '🛋️', kind: 'show', eps: 150, runtime: 50, outlets: ['tv', 'streaming'], perEp: true, budgetCol: 'show', budgetMul: .7, weeks: [6, 4, 0, 0] },
  { id: 'infantil', name: 'Infantil', icon: '🧸', kind: 'show', eps: 200, runtime: 60, outlets: ['tv', 'streaming'], perEp: true, budgetCol: 'show', budgetMul: .6, weeks: [8, 4, 0, 0] }
];
D.F = Object.fromEntries(D.FORMATS.map(f => [f.id, f]));

// Faixas de orçamento em US$ milhões de 2025 (film: total; series/novela/show: por episódio)
D.TIERS = [
  { id: 'micro', name: 'Micro', film: [.2, 1], series: [.1, .5], novela: [.012, .027], show: [.005, .03] },
  { id: 'baixo', name: 'Baixo', film: [1, 15], series: [.5, 3], novela: [.027, .073], show: [.03, .12] },
  { id: 'medio', name: 'Médio', film: [15, 60], series: [3, 8], novela: [.073, .145], show: [.12, .4] },
  { id: 'alto', name: 'Alto', film: [60, 150], series: [8, 15], novela: [.145, .27], show: [.4, 1.2] },
  { id: 'blockbuster', name: 'Blockbuster', film: [150, 300], series: [15, 25], novela: [.27, .4], show: [1.2, 3] }
];

// Divisão do orçamento por departamento (padrão drama)
D.DEPTS = [
  { id: 'atl', name: 'Acima da linha (elenco, direção, roteiro)', base: .28 },
  { id: 'crew', name: 'Equipe de filmagem e locações', base: .26 },
  { id: 'art', name: 'Arte e cenografia', base: .10 },
  { id: 'costume', name: 'Figurino e maquiagem', base: .05 },
  { id: 'camera', name: 'Fotografia e equipamento', base: .06 },
  { id: 'post', name: 'Pós (montagem, som, cor)', base: .08 },
  { id: 'vfx', name: 'Efeitos visuais', base: .05 },
  { id: 'music', name: 'Música', base: .02 },
  { id: 'insurance', name: 'Seguro e contingência', base: .10 }
];

// Ações de marketing (15) — custo como fração do orçamento de referência de mídia
D.MARKETING = [
  { id: 'teaser', name: 'Teaser', from: 1960, cost: .03, aw: .06, hype: 6, icon: '👀' },
  { id: 'trailer', name: 'Trailer oficial', from: 1950, cost: .05, aw: .10, hype: 8, icon: '🎞️' },
  { id: 'trailer2', name: 'Trailer final', from: 1985, cost: .04, aw: .07, hype: 5, icon: '🎬' },
  { id: 'posters', name: 'Cartazes e outdoors', from: 1950, cost: .10, aw: .12, hype: 3, icon: '🪧' },
  { id: 'tvads', name: 'Comerciais de TV', from: 1955, cost: .30, aw: .22, hype: 6, icon: '📺' },
  { id: 'radio', name: 'Spots de rádio', from: 1950, cost: .06, aw: .07, hype: 2, icon: '📻' },
  { id: 'digital', name: 'Campanha digital com influenciadores', from: 2008, cost: .12, aw: .14, hype: 8, icon: '📱' },
  { id: 'presale', name: 'Pré-venda de ingressos', from: 1995, cost: .02, aw: .03, hype: 6, icon: '🎟️' },
  { id: 'premiere', name: 'Première de gala', from: 1950, cost: .04, aw: .05, hype: 7, icon: '✨' },
  { id: 'presstour', name: 'Press tour internacional', from: 1960, cost: .08, aw: .06, hype: 5, intl: .25, icon: '✈️' },
  { id: 'comiccon', name: 'Painel na Comic-Con / CCXP', from: 1975, cost: .03, aw: .05, hype: 10, geek: true, icon: '🦸' },
  { id: 'brands', name: 'Parcerias com marcas (pagam você)', from: 1977, cost: -.06, aw: .06, hype: 3, icon: '🤝' },
  { id: 'immersive', name: 'Ativações imersivas', from: 2016, cost: .05, aw: .05, hype: 7, icon: '🕶️' },
  { id: 'fyc', name: 'Campanha para premiações (FYC)', from: 1950, cost: .06, aw: .01, hype: 1, awards: .18, icon: '🏆' },
  { id: 'festival', name: 'Estreia em festival', from: 1950, cost: .02, aw: .03, hype: 4, festival: true, icon: '🌴' }
];

// Tecnologias de filmagem por era (etapa 7)
D.TECH = [
  { id: 'tech35', name: '35 mm Technicolor', from: 1950, to: 1985, q: 1.0, cost: 1.0, desc: 'Cores saturadas, processo caro de três tiras.' },
  { id: 'scope', name: 'CinemaScope / VistaVision', from: 1953, to: 1975, q: 1.08, cost: 1.08, desc: 'Tela larga para competir com a TV.' },
  { id: '3danag', name: '3D anáglifo', from: 1952, to: 1983, q: .98, cost: 1.05, hype: 6, desc: 'Óculos vermelho/azul: moda passageira.' },
  { id: 'live', name: 'TV ao vivo e cinescópio', from: 1950, to: 1965, q: .9, cost: .7, tv: true, desc: 'Produção ao vivo, gravada em filme do monitor.' },
  { id: 'arri', name: 'Câmeras leves Arriflex 16/35 mm', from: 1960, to: 2012, q: 1.05, cost: .9, desc: 'Câmera na mão, locações reais, estilo Nouvelle Vague.' },
  { id: 'panavision', name: 'Panavision anamórfico', from: 1972, to: 2040, q: 1.1, cost: 1.1, desc: 'O visual dos grandes estúdios.' },
  { id: 'steadicam', name: 'Steadicam', from: 1976, to: 2040, q: 1.06, cost: 1.03, desc: 'Planos-sequência fluidos.' },
  { id: 'videotape', name: 'Videoteipe', from: 1960, to: 2005, q: .95, cost: .65, tv: true, desc: 'Gravação barata e rápida para TV.' },
  { id: 'super35', name: 'Super 35', from: 1982, to: 2015, q: 1.06, cost: 1.0, desc: 'Flexível para cinema e vídeo.' },
  { id: 'imax', name: 'IMAX', from: 1990, to: 2040, q: 1.18, cost: 1.35, hype: 8, desc: 'Escala máxima, ingresso premium.' },
  { id: 'avid', name: 'Montagem não linear (Avid)', from: 1992, to: 2040, q: 1.04, cost: .97, desc: 'Pós mais rápida e barata.' },
  { id: 'hdcam', name: 'Digital HD (Sony HDCAM/Viper)', from: 2000, to: 2012, q: 1.0, cost: .85, desc: 'Primeiros longas digitais.' },
  { id: 'red', name: 'RED One digital 4K', from: 2007, to: 2040, q: 1.08, cost: .9, desc: 'Digital 4K acessível.' },
  { id: '3ddig', name: '3D digital estereoscópico', from: 2009, to: 2040, q: 1.04, cost: 1.15, hype: 7, desc: 'Sobretaxa no ingresso, febre pós-Avatar.' },
  { id: 'alexa', name: 'ARRI Alexa', from: 2010, to: 2040, q: 1.12, cost: 1.0, desc: 'Padrão da indústria em cinema e séries premium.' },
  { id: 'drone', name: 'Drones e captura de performance', from: 2012, to: 2040, q: 1.06, cost: 1.04, desc: 'Planos aéreos e personagens digitais.' },
  { id: 'led', name: 'Produção virtual (volume de LED)', from: 2019, to: 2040, q: 1.12, cost: 1.12, desc: 'Custo fixo alto, menos viagens de locação.' }
];

// Hábito de TV (televisores ligados, % dos domicílios) por hora — dia útil, sábado, domingo
D.HUT = {
  wd: [12, 12, 14, 16, 20, 22, 24, 28, 32, 34, 33, 33, 34, 38, 46, 54, 62, 64, 58, 44, 28, 18],
  sa: [10, 12, 16, 20, 24, 26, 28, 30, 31, 32, 33, 35, 38, 44, 50, 56, 60, 58, 54, 44, 32, 22],
  su: [9, 10, 14, 20, 26, 30, 34, 38, 42, 44, 46, 48, 52, 56, 60, 62, 64, 60, 52, 40, 26, 16]
};
D.HOURS = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0, 1, 2, 3];
D.SLOT_NAMES = h => h >= 6 && h < 12 ? 'Manhã' : h >= 12 && h < 17 ? 'Tarde' : h >= 17 && h < 19 ? 'Fim de tarde' : h >= 19 && h < 23 ? 'Nobre' : h === 23 ? 'Noite' : 'Madrugada';
// adequação de cada tipo de programa à faixa horária
D.SLOT_FIT = {
  novela: h => h >= 18 && h <= 22 ? 1.15 : h >= 14 && h < 18 ? .9 : .55,
  telejornal: h => (h >= 6 && h <= 8) || (h >= 12 && h <= 13) || (h >= 19 && h <= 20) ? 1.2 : h === 23 || h === 0 ? .95 : .6,
  auditorio: h => h >= 12 && h <= 20 ? 1.1 : .7,
  reality: h => h >= 21 && h <= 23 ? 1.2 : .75,
  talk: h => h >= 22 || h <= 1 ? 1.2 : .7,
  humor: h => h >= 20 && h <= 23 ? 1.1 : .75,
  infantil: h => h >= 7 && h <= 11 ? 1.3 : h >= 14 && h <= 17 ? 1.0 : .4,
  serie: h => h >= 20 ? 1.05 : .8,
  filme: h => h >= 21 || h <= 1 ? 1.1 : h >= 13 && h <= 16 ? 1.0 : .75,
  esporte: h => 1.1,
  enlatado: h => h >= 13 ? 1.0 : .8,
  religioso: h => h <= 6 || h >= 0 && h < 6 ? 1 : .3,
  reprise: h => .55
};

// Eventos mundiais reais que afetam o mercado
D.WORLD = [
  [1950, 25, 'TV Tupi inaugura a televisão no Brasil, em São Paulo.', { tvBoost: 1 }],
  [1950, 28, 'Maracanaço: Uruguai vence o Brasil na final da Copa no Maracanã.', {}],
  [1953, 38, '"O Manto Sagrado" estreia em CinemaScope; estúdios apostam em tela larga.', {}],
  [1954, 34, 'Morte de Getúlio Vargas comove o Brasil.', {}],
  [1955, 20, 'Disneyland abre na Califórnia.', {}],
  [1958, 26, 'Brasil campeão mundial na Suécia; Pelé surge para o mundo.', {}],
  [1959, 45, 'Nouvelle Vague: "Os Incompreendidos" e "Acossado" mudam o cinema.', {}],
  [1960, 16, 'Inauguração de Brasília.', {}],
  [1962, 24, '"O Pagador de Promessas" ganha a Palma de Ouro em Cannes.', {}],
  [1963, 46, 'Assassinato de John F. Kennedy; cobertura ao vivo marca a TV.', { tvBoost: 1 }],
  [1964, 13, 'Golpe militar no Brasil.', { censorship: 'BR' }],
  [1964, 6, 'Beatlemania: The Beatles no The Ed Sullivan Show.', {}],
  [1965, 17, 'TV Globo é inaugurada no Rio de Janeiro.', {}],
  [1968, 50, 'AI-5 endurece a censura no Brasil.', { censorship: 'BR' }],
  [1969, 29, 'Apollo 11: a chegada do homem à Lua é a maior audiência da história da TV.', { tvBoost: 1 }],
  [1970, 25, 'Brasil tricampeão no México, na primeira Copa transmitida ao vivo em cores.', {}],
  [1972, 8, '"O Poderoso Chefão" vira a maior bilheteria da história.', {}],
  [1973, 41, 'Crise do petróleo: inflação dispara no mundo.', { inflation: 1 }],
  [1975, 25, '"Tubarão" inventa o blockbuster de verão.', {}],
  [1977, 21, '"Star Wars" redefine efeitos e licenciamento.', {}],
  [1980, 29, 'TV Tupi tem a concessão cassada.', {}],
  [1981, 31, 'MTV estreia nos EUA; videoclipes mudam o marketing.', {}],
  [1982, 23, 'Videocassete se populariza: nasce a janela de home video.', {}],
  [1985, 11, 'Redemocratização no Brasil; "Roque Santeiro" estreia livre da censura.', {}],
  [1985, 28, 'Live Aid é transmitido para 1,9 bilhão de pessoas.', {}],
  [1989, 45, 'Queda do Muro de Berlim.', {}],
  [1990, 11, 'Plano Collor extingue a Embrafilme; cinema brasileiro quase para.', { brFilmCrash: 1 }],
  [1993, 29, 'Lei do Audiovisual cria incentivos para o cinema brasileiro.', {}],
  [1994, 26, 'Plano Real estabiliza a moeda brasileira.', {}],
  [1994, 29, 'Brasil tetracampeão nos EUA.', {}],
  [1995, 47, '"Toy Story", o primeiro longa todo em computação gráfica.', {}],
  [1997, 51, '"Titanic" estreia e se torna a maior bilheteria da história.', {}],
  [1998, 10, 'DVD chega ao mercado e vira a principal receita dos estúdios.', {}],
  [2001, 37, 'Ataques de 11 de setembro; estreias são adiadas.', { cinemaShock: .9 }],
  [2002, 26, 'Brasil pentacampeão na Coreia/Japão.', {}],
  [2005, 7, 'YouTube é lançado.', {}],
  [2007, 2, 'iPhone é apresentado; Netflix lança o streaming nos EUA.', {}],
  [2007, 44, 'Greve dos roteiristas (WGA) para Hollywood por 100 dias.', { strike: 'WGA', weeks: 14 }],
  [2008, 37, 'Crise financeira global derruba crédito e publicidade.', { adShock: .88 }],
  [2009, 51, '"Avatar" popularizou o 3D digital.', {}],
  [2011, 36, 'Netflix chega ao Brasil e à América Latina.', {}],
  [2013, 5, '"House of Cards" inaugura a era dos originais do streaming.', {}],
  [2014, 23, 'Copa do Mundo no Brasil.', {}],
  [2016, 31, 'Olimpíadas do Rio de Janeiro.', {}],
  [2019, 17, '"Vingadores: Ultimato" vira a maior bilheteria da história.', {}],
  [2019, 46, 'Disney+ é lançado; começa a guerra dos streamings.', {}],
  [2020, 11, 'Pandemia de covid-19: cinemas fecham no mundo inteiro.', { cinemaShock: .22, weeks: 40, prodHalt: 14 }],
  [2021, 50, '"Homem-Aranha: Sem Volta para Casa" prova que o público voltou aos cinemas.', {}],
  [2022, 16, 'Netflix perde assinantes pela primeira vez e anuncia plano com anúncios.', {}],
  [2023, 19, 'Greve dos roteiristas (WGA) paralisa Hollywood.', { strike: 'WGA', weeks: 21 }],
  [2023, 28, 'Greve dos atores (SAG-AFTRA): 118 dias sem filmagens.', { strike: 'SAG', weeks: 17 }],
  [2023, 29, '"Barbenheimer": "Barbie" e "Oppenheimer" estreiam no mesmo dia.', {}],
  [2024, 45, '"Ainda Estou Aqui" estreia e leva milhões aos cinemas brasileiros.', {}],
  [2025, 9, '"Ainda Estou Aqui" ganha o Oscar de Melhor Filme Internacional.', {}],
  [2025, 26, '"KPop Demon Hunters" vira o filme mais visto da história da Netflix.', {}],
  [2025, 49, 'Netflix anuncia acordo para comprar os estúdios e o streaming da Warner Bros.', {}],
  [2026, 23, 'Copa do Mundo nos EUA, México e Canadá.', {}]
];

// Veículos de imprensa reais (manchetes)
D.OUTLETS = {
  trade: ['Variety', 'Deadline', 'The Hollywood Reporter', 'IndieWire', 'Screen Daily', 'TheWrap'],
  BR: ['Folha de S.Paulo', 'O Globo', 'Estadão', 'Omelete', 'Notícias da TV', 'Tela Viva', 'Meio & Mensagem', 'Veja'],
  US: ['The New York Times', 'Los Angeles Times', 'Entertainment Weekly', 'Rolling Stone', 'Vulture'],
  UK: ['The Guardian', 'BBC News', 'Empire', 'Sight and Sound', 'The Telegraph'],
  MX: ['El Universal', 'Reforma', 'Milenio', 'El Financiero'],
  FR: ['Le Monde', 'Le Figaro', 'Cahiers du Cinéma', 'Première', 'Libération'],
  KR: ['The Korea Herald', 'Korea JoongAng Daily', 'Yonhap', 'Cine21'],
  IT: ['Corriere della Sera', 'La Repubblica', 'Ciak', 'Il Sole 24 Ore'],
  PT: ['Público', 'Expresso', 'Diário de Notícias', 'Observador'],
  critics: ['Rotten Tomatoes', 'Metacritic', 'Letterboxd', 'IMDb', 'AdoroCinema']
};
// Críticos reais (assinaturas de resenhas)
D.CRITICS = [['A. O. Scott', 'The New York Times'], ['Manohla Dargis', 'The New York Times'], ['Peter Bradshaw', 'The Guardian'], ['Justin Chang', 'The New Yorker'], ['David Ehrlich', 'IndieWire'], ['Peter Debruge', 'Variety'], ['Owen Gleiberman', 'Variety'], ['David Rooney', 'The Hollywood Reporter'], ['Inácio Araújo', 'Folha de S.Paulo'], ['Isabela Boscov', 'Veja'], ['Pablo Villaça', 'Cinema em Cena'], ['Rubens Ewald Filho', 'Estadão'], ['Mark Kermode', 'BBC'], ['Roger Ebert', 'Chicago Sun-Times'], ['Pauline Kael', 'The New Yorker'], ['Jean-Michel Frodon', 'Le Monde'], ['Paulo Portugal', 'Expresso'], ['Kim Young-jin', 'Cine21']];

// Anunciantes reais por setor
D.ADVERTISERS = {
  'Bebidas': ['Coca-Cola', 'Ambev', 'Heineken', 'Pepsi', 'Guaraná Antarctica', 'Red Bull'],
  'Varejo': ['Casas Bahia', 'Magazine Luiza', 'Mercado Livre', 'Americanas', 'Amazon', 'Shopee', 'Carrefour'],
  'Bancos': ['Itaú', 'Bradesco', 'Banco do Brasil', 'Caixa', 'Santander', 'Nubank', 'Inter'],
  'Automóveis': ['Volkswagen', 'Fiat', 'Chevrolet', 'Toyota', 'Hyundai', 'Honda', 'BYD', 'Jeep'],
  'Beleza': ['Natura', 'O Boticário', "L'Oréal", 'Avon', 'Nivea', 'Dove', 'Unilever'],
  'Telecom': ['Vivo', 'Claro', 'TIM', 'Oi', 'AT&T', 'Verizon'],
  'Alimentos': ['Nestlé', 'Sadia', 'Seara', 'Friboi', 'Danone', "McDonald's", 'Burger King', 'iFood'],
  'Tecnologia': ['Samsung', 'Apple', 'Motorola', 'LG', 'Google', 'Microsoft'],
  'Higiene': ['Procter & Gamble', 'Colgate', 'Johnson & Johnson', 'Ypê', 'OMO'],
  'Apostas e jogos': ['Loterias Caixa', 'Tele Sena', 'Betano', 'Superbet']
};

// Temas visuais (spec 13.2) + Futuro (padrão moderno)
D.THEMES = [
  { id: 'futuro', name: 'Futuro', bg: '#06070B', surface: '#0E1118', accent: '#7C5CFF', accent2: '#22E1FF', text: '#EEF1F8' },
  { id: 'ouro', name: 'Ouro', bg: '#0E0E10', surface: '#1A1A1F', accent: '#D4AF37', accent2: '#F5D77A', text: '#F2EEE6' },
  { id: 'neon', name: 'Neon', bg: '#0A0614', surface: '#160E26', accent: '#FF2E88', accent2: '#22E1FF', text: '#EDE7FF' },
  { id: 'pb', name: 'Clássico P&B', bg: '#111111', surface: '#1E1E1E', accent: '#FFFFFF', accent2: '#A3A3A3', text: '#E6E6E6' },
  { id: 'tapete', name: 'Tapete Vermelho', bg: '#140607', surface: '#24090B', accent: '#E0193A', accent2: '#F7C873', text: '#F7EDE2' },
  { id: 'oceano', name: 'Oceano', bg: '#061A24', surface: '#0D2A38', accent: '#2EC4B6', accent2: '#7DD3FC', text: '#E6F4F1' },
  { id: 'lenda', name: 'Lenda', bg: '#0B0B0B', surface: '#1C1710', accent: '#E8C770', accent2: '#E5E4E2', text: '#FFF8E7' }
];

D.MODES = [
  { id: 'studio', name: 'Estúdio completo', icon: '🏛️', desc: 'Tudo: estúdio de cinema, emissora aberta, canais pagos, streaming, selo musical e editora.', minYear: 1950 },
  { id: 'producer', name: 'Só produtora', icon: '🎬', desc: 'Uma produtora que vende projetos para emissoras, streamings e estúdios e atua como showrunner.', minYear: 1950 },
  { id: 'streaming', name: 'Só streaming', icon: '▶️', desc: 'Um serviço de streaming: catálogo, originais, assinantes e expansão global.', minYear: 2007 },
  { id: 'tv', name: 'Só emissora de TV', icon: '📡', desc: 'Uma emissora com grade de 24 horas, programas, diretores e audiência minuto a minuto.', minYear: 'tv' },
  { id: 'author', name: 'Autor de novelas e séries', icon: '✍️', desc: 'A carreira de um roteirista: sinopses, capítulos, audiência e pedidos da emissora.', minYear: 'tv' },
  { id: 'heroes', name: 'Empresa Marvel / DC', icon: '🦸', desc: 'Uma empresa de franquia com personagens, arcos e universos compartilhados.', minYear: 1950 }
];
