/* Magnata — emissoras, streamings, estúdios, premiações, festivais, esportes e enlatados (nomes reais) */
'use strict';

// Emissoras abertas rivais: [nome, de, até, força por ano [[ano, força]], cor]
D.CHANNELS = {
  BR: [
    ['TV Tupi', 1950, 1980, [[1950, 70], [1960, 55], [1965, 45], [1970, 30], [1979, 15]], '#E11D48'],
    ['TV Record', 1953, 2099, [[1953, 45], [1965, 50], [1972, 30], [1985, 15], [1995, 22], [2005, 36], [2010, 38], [2020, 30], [2026, 28]], '#2563EB'],
    ['TV Excelsior', 1960, 1970, [[1960, 50], [1965, 45], [1969, 20]], '#F59E0B'],
    ['TV Globo', 1965, 2099, [[1965, 30], [1969, 60], [1975, 78], [1985, 82], [1995, 75], [2005, 70], [2015, 64], [2026, 60]], '#3B82F6'],
    ['Band', 1967, 2099, [[1967, 28], [1980, 26], [2000, 20], [2026, 14]], '#10B981'],
    ['TV Cultura', 1969, 2099, [[1969, 10], [2026, 8]], '#64748B'],
    ['SBT', 1981, 2099, [[1981, 40], [1990, 45], [2000, 40], [2010, 32], [2026, 28]], '#F97316'],
    ['Rede Manchete', 1983, 1999, [[1983, 28], [1990, 35], [1995, 20], [1998, 10]], '#A855F7'],
    ['RedeTV!', 1999, 2099, [[1999, 14], [2026, 9]], '#06B6D4']
  ],
  US: [
    ['NBC', 1941, 2099, [[1950, 72], [1990, 68], [2026, 58]], '#F59E0B'],
    ['CBS', 1941, 2099, [[1950, 74], [1990, 70], [2026, 60]], '#3B82F6'],
    ['ABC', 1948, 2099, [[1950, 50], [1976, 72], [2026, 58]], '#111827'],
    ['DuMont', 1946, 1956, [[1950, 32], [1955, 18]], '#9CA3AF'],
    ['PBS', 1970, 2099, [[1970, 20], [2026, 18]], '#10B981'],
    ['Univision', 1962, 2099, [[1962, 15], [2026, 28]], '#E11D48'],
    ['FOX', 1986, 2099, [[1986, 35], [1995, 58], [2026, 56]], '#2563EB'],
    ['The CW', 2006, 2099, [[2006, 30], [2026, 22]], '#16A34A']
  ],
  UK: [
    ['BBC One', 1936, 2099, [[1950, 90], [1956, 70], [2026, 66]], '#DC2626'],
    ['ITV', 1955, 2099, [[1955, 70], [1990, 68], [2026, 55]], '#0EA5E9'],
    ['BBC Two', 1964, 2099, [[1964, 35], [2026, 32]], '#9333EA'],
    ['Channel 4', 1982, 2099, [[1982, 38], [2026, 38]], '#64748B'],
    ['Channel 5', 1997, 2099, [[1997, 28], [2026, 28]], '#F97316']
  ],
  MX: [
    ['XEW-TV Canal 2', 1951, 1984, [[1951, 70], [1983, 80]], '#F59E0B'],
    ['Las Estrellas (Televisa)', 1985, 2099, [[1985, 85], [2005, 76], [2026, 62]], '#F59E0B'],
    ['Canal 5', 1952, 2099, [[1952, 50], [2026, 42]], '#2563EB'],
    ['Imevisión', 1983, 1993, [[1983, 30], [1992, 25]], '#9CA3AF'],
    ['Azteca Uno', 1993, 2099, [[1993, 45], [2005, 58], [2026, 50]], '#16A34A'],
    ['Azteca 7', 1993, 2099, [[1993, 30], [2026, 30]], '#E11D48'],
    ['Imagen Televisión', 2016, 2099, [[2016, 16], [2026, 16]], '#A855F7']
  ],
  FR: [
    ['RTF / TF1', 1949, 2099, [[1950, 90], [1975, 75], [1990, 72], [2026, 60]], '#2563EB'],
    ['France 2', 1964, 2099, [[1964, 55], [2026, 52]], '#DC2626'],
    ['France 3', 1972, 2099, [[1972, 42], [2026, 40]], '#0EA5E9'],
    ['Canal+', 1984, 2099, [[1984, 30], [2026, 26]], '#111827'],
    ['M6', 1987, 2099, [[1987, 38], [2026, 44]], '#F59E0B'],
    ['Arte', 1992, 2099, [[1992, 15], [2026, 16]], '#F97316']
  ],
  KR: [
    ['KBS1', 1961, 2099, [[1961, 80], [1980, 65], [2026, 55]], '#2563EB'],
    ['TBC', 1964, 1980, [[1964, 55], [1979, 50]], '#9CA3AF'],
    ['MBC', 1969, 2099, [[1969, 55], [1990, 68], [2026, 50]], '#16A34A'],
    ['KBS2', 1980, 2099, [[1980, 55], [2026, 50]], '#E11D48'],
    ['SBS', 1991, 2099, [[1991, 45], [2026, 52]], '#F59E0B'],
    ['tvN', 2006, 2099, [[2006, 25], [2020, 50], [2026, 52]], '#DC2626'],
    ['JTBC', 2011, 2099, [[2011, 30], [2026, 44]], '#111827']
  ],
  IT: [
    ['Rai 1', 1954, 2099, [[1954, 95], [1980, 75], [2026, 62]], '#2563EB'],
    ['Rai 2', 1961, 2099, [[1961, 50], [2026, 38]], '#DC2626'],
    ['Rai 3', 1979, 2099, [[1979, 35], [2026, 34]], '#16A34A'],
    ['Canale 5', 1980, 2099, [[1980, 60], [1990, 72], [2026, 60]], '#F59E0B'],
    ['Italia 1', 1982, 2099, [[1982, 45], [2026, 36]], '#E11D48'],
    ['Rete 4', 1982, 2099, [[1982, 35], [2026, 30]], '#64748B'],
    ['La7', 2001, 2099, [[2001, 18], [2026, 22]], '#111827']
  ],
  PT: [
    ['RTP1', 1957, 2099, [[1957, 95], [1990, 80], [1995, 50], [2026, 40]], '#2563EB'],
    ['RTP2', 1968, 2099, [[1968, 30], [2026, 16]], '#9CA3AF'],
    ['SIC', 1992, 2099, [[1992, 55], [1996, 70], [2026, 58]], '#F59E0B'],
    ['TVI', 1993, 2099, [[1993, 40], [2001, 70], [2026, 60]], '#16A34A'],
    ['CMTV', 2013, 2099, [[2013, 20], [2026, 34]], '#DC2626']
  ]
};

// Operadoras e canais pagos reais (para licenciamento e canais próprios)
D.PAYTV = {
  BR: ['TVA', 'NET', 'Sky Brasil', 'Claro TV', 'Vivo TV', 'Oi TV'],
  US: ['Comcast Xfinity', 'Charter Spectrum', 'DirecTV', 'Dish Network', 'Cox', 'Time Warner Cable'],
  UK: ['Sky', 'Virgin Media', 'BT TV', 'TalkTalk TV'],
  MX: ['Sky México', 'Izzi', 'Megacable', 'Totalplay', 'Cablevisión'],
  FR: ['Canal+', 'Orange', 'SFR', 'Free', 'Bouygues Telecom'],
  KR: ['SK Broadband', 'KT Olleh TV', 'LG U+', 'CJ HelloVision'],
  IT: ['Sky Italia', 'Mediaset Premium', 'Tele+', 'Tivùsat'],
  PT: ['MEO', 'NOS', 'Vodafone TV', 'TV Cabo']
};
D.PAYCHANNELS = ['HBO', 'Telecine', 'Multishow', 'GNT', 'SporTV', 'ESPN', 'Discovery', 'Cartoon Network', 'Nickelodeon', 'Warner Channel', 'Sony Channel', 'Universal TV', 'AXN', 'FX', 'AMC', 'TNT', 'Fox', 'Canal Brasil', 'GloboNews', 'CNN', 'MTV', 'Disney Channel', 'Showtime', 'Starz', 'Sky Atlantic'];

// Streamings reais: assinantes globais (milhões) por ano; lançamentos por país
D.STREAMERS = [
  { id: 'netflix', name: 'Netflix', color: '#E50914', subs: [[2007, 7], [2010, 20], [2012, 33], [2014, 57], [2016, 94], [2018, 139], [2019, 167], [2020, 204], [2021, 222], [2022, 231], [2023, 260], [2024, 301.6], [2025, 325], [2026, 340]], launch: { US: 2007, BR: 2011, MX: 2011, UK: 2012, FR: 2014, IT: 2015, PT: 2015, KR: 2016 }, ads: 2022 },
  { id: 'prime', name: 'Prime Video', color: '#00A8E1', subs: [[2011, 5], [2014, 30], [2016, 60], [2018, 100], [2020, 150], [2023, 200], [2026, 220]], launch: { US: 2011, UK: 2014, BR: 2016, MX: 2016, FR: 2016, IT: 2016, PT: 2016, KR: 2016 }, ads: 2024 },
  { id: 'disney', name: 'Disney+', color: '#113CCF', subs: [[2019, 26], [2020, 87], [2021, 118], [2022, 164], [2023, 150], [2024, 124], [2025, 131.6], [2026, 130]], launch: { US: 2019, UK: 2020, FR: 2020, IT: 2020, BR: 2020, MX: 2020, PT: 2020, KR: 2021 }, ads: 2022 },
  { id: 'max', name: 'HBO Max', color: '#5822B4', subs: [[2010, 2], [2015, 8], [2020, 41], [2021, 74], [2022, 96], [2023, 98], [2024, 117], [2025, 131.6], [2026, 140]], launch: { US: 2010, BR: 2021, MX: 2021, PT: 2022, FR: 2024, IT: 2026, UK: 2026, KR: 2026 }, ads: 2021 },
  { id: 'paramount', name: 'Paramount+', color: '#0064FF', subs: [[2014, 1], [2018, 4], [2020, 30], [2021, 56], [2022, 77], [2023, 68], [2024, 72], [2025, 79.6], [2026, 81.6]], launch: { US: 2014, BR: 2021, MX: 2021, UK: 2022, IT: 2022, FR: 2022, KR: 2022, PT: 2023 }, ads: 2021 },
  { id: 'apple', name: 'Apple TV+', color: '#A3A3A3', subs: [[2019, 10], [2021, 25], [2023, 30], [2025, 45], [2026, 50]], launch: { US: 2019, BR: 2019, MX: 2019, UK: 2019, FR: 2019, IT: 2019, PT: 2019, KR: 2021 } },
  { id: 'hulu', name: 'Hulu', color: '#1CE783', subs: [[2010, 1], [2015, 9], [2018, 25], [2020, 39], [2022, 47], [2024, 52], [2025, 55], [2026, 56]], launch: { US: 2010 }, ads: 2010 },
  { id: 'peacock', name: 'Peacock', color: '#F6C700', subs: [[2020, 10], [2021, 25], [2022, 20], [2023, 31], [2024, 36], [2025, 41], [2026, 43]], launch: { US: 2020 }, ads: 2020 },
  { id: 'globoplay', name: 'Globoplay', color: '#FB4C2F', subs: [[2015, .5], [2018, 2], [2020, 3.5], [2022, 4.5], [2024, 5], [2026, 5.5]], launch: { BR: 2015, PT: 2018 } },
  { id: 'vix', name: 'ViX', color: '#FF5A00', subs: [[2022, 1], [2024, 6], [2026, 8]], launch: { MX: 2022, US: 2022 } },
  { id: 'tving', name: 'TVING', color: '#FF153C', subs: [[2010, .3], [2018, 1], [2020, 2.5], [2022, 4], [2024, 5], [2026, 5.5]], launch: { KR: 2010 } },
  { id: 'canalplus', name: 'myCanal', color: '#111111', subs: [[2016, 4], [2020, 7], [2026, 9]], launch: { FR: 2016 } },
  { id: 'britbox', name: 'BritBox / ITVX', color: '#3B82F6', subs: [[2019, .5], [2022, 1.5], [2026, 2]], launch: { UK: 2019 } }
];

// Estúdios e grupos reais (concorrentes)
D.STUDIOS = [
  { name: 'Paramount Pictures', c: 'US', from: 1912, tier: 'AAA', color: '#1E40AF' },
  { name: 'Universal Pictures', c: 'US', from: 1912, tier: 'AAA', color: '#0F172A' },
  { name: 'Warner Bros.', c: 'US', from: 1923, tier: 'AAA', color: '#1D4ED8' },
  { name: 'Walt Disney Studios', c: 'US', from: 1923, tier: 'AAA', color: '#2563EB' },
  { name: 'Columbia Pictures / Sony', c: 'US', from: 1918, tier: 'AAA', color: '#B45309' },
  { name: '20th Century Fox', c: 'US', from: 1935, to: 2019, tier: 'AA', color: '#CA8A04' },
  { name: 'MGM', c: 'US', from: 1924, tier: 'A', color: '#B91C1C' },
  { name: 'United Artists', c: 'US', from: 1919, tier: 'A', color: '#7C3AED' },
  { name: 'Lionsgate', c: 'US', from: 1997, tier: 'A', color: '#EA580C' },
  { name: 'A24', c: 'US', from: 2012, tier: 'B', color: '#111827' },
  { name: 'DreamWorks', c: 'US', from: 1994, tier: 'A', color: '#0EA5E9' },
  { name: 'Pixar', c: 'US', from: 1986, tier: 'AA', color: '#0284C7' },
  { name: 'Legendary', c: 'US', from: 2000, tier: 'A', color: '#57534E' },
  { name: 'Blumhouse', c: 'US', from: 2000, tier: 'B', color: '#7F1D1D' },
  { name: 'Netflix', c: 'US', from: 1997, tier: 'AAA', color: '#E50914' },
  { name: 'Amazon MGM Studios', c: 'US', from: 2010, tier: 'AA', color: '#0EA5E9' },
  { name: 'Apple Original Films', c: 'US', from: 2019, tier: 'A', color: '#737373' },
  { name: 'Globo Filmes', c: 'BR', from: 1998, tier: 'A', color: '#3B82F6' },
  { name: 'Vera Cruz', c: 'BR', from: 1949, to: 1954, tier: 'B', color: '#991B1B' },
  { name: 'Atlântida Cinematográfica', c: 'BR', from: 1941, to: 1962, tier: 'B', color: '#0E7490' },
  { name: 'Embrafilme', c: 'BR', from: 1969, to: 1990, tier: 'A', color: '#15803D' },
  { name: 'Paris Filmes', c: 'BR', from: 1962, tier: 'B', color: '#1D4ED8' },
  { name: 'Conspiração Filmes', c: 'BR', from: 1991, tier: 'B', color: '#9333EA' },
  { name: 'O2 Filmes', c: 'BR', from: 1991, tier: 'B', color: '#DC2626' },
  { name: 'Gullane', c: 'BR', from: 1996, tier: 'B', color: '#F59E0B' },
  { name: 'RT Features', c: 'BR', from: 2006, tier: 'B', color: '#0F766E' },
  { name: 'Rank Organisation', c: 'UK', from: 1937, to: 1996, tier: 'A', color: '#B45309' },
  { name: 'Ealing Studios', c: 'UK', from: 1931, tier: 'B', color: '#374151' },
  { name: 'Hammer Films', c: 'UK', from: 1934, tier: 'B', color: '#7F1D1D' },
  { name: 'Working Title', c: 'UK', from: 1983, tier: 'A', color: '#1F2937' },
  { name: 'Film4', c: 'UK', from: 1982, tier: 'B', color: '#64748B' },
  { name: 'Televisa / Videocine', c: 'MX', from: 1973, tier: 'AA', color: '#F59E0B' },
  { name: 'Lemon Studios', c: 'MX', from: 2011, tier: 'B', color: '#EAB308' },
  { name: 'Gaumont', c: 'FR', from: 1895, tier: 'A', color: '#DC2626' },
  { name: 'Pathé', c: 'FR', from: 1896, tier: 'A', color: '#B91C1C' },
  { name: 'StudioCanal', c: 'FR', from: 1988, tier: 'A', color: '#111827' },
  { name: 'EuropaCorp', c: 'FR', from: 1999, tier: 'B', color: '#1E3A8A' },
  { name: 'CJ ENM', c: 'KR', from: 1995, tier: 'AA', color: '#E11D48' },
  { name: 'Showbox', c: 'KR', from: 1999, tier: 'A', color: '#7C3AED' },
  { name: 'Lotte Entertainment', c: 'KR', from: 1999, tier: 'A', color: '#DC2626' },
  { name: 'Titanus', c: 'IT', from: 1904, tier: 'A', color: '#B45309' },
  { name: 'Lux Film', c: 'IT', from: 1934, to: 1964, tier: 'B', color: '#64748B' },
  { name: 'Medusa Film', c: 'IT', from: 1964, tier: 'A', color: '#16A34A' },
  { name: 'Cattleya', c: 'IT', from: 1997, tier: 'B', color: '#9333EA' },
  { name: 'SP Televisão', c: 'PT', from: 2002, tier: 'B', color: '#0EA5E9' },
  { name: 'Plural Entertainment', c: 'PT', from: 1998, tier: 'B', color: '#22C55E' }
];

// Premiações (regras de elegibilidade simplificadas, mas fiéis)
// kind: film | tv | novela | both ; elig: us | home | any | indie | anim | intl-tv | country:XX
D.AWARDS = [
  { id: 'globo', name: 'Globo de Ouro', week: 2, kind: 'both', from: 1944, elig: 'us', prestige: 7, split: true },
  { id: 'critics', name: 'Critics Choice Awards', week: 2, kind: 'both', from: 1996, elig: 'us', prestige: 4 },
  { id: 'goya', name: 'Prêmio Goya (Ibero-Americano)', week: 6, kind: 'film', from: 1987, elig: 'ibero', prestige: 4 },
  { id: 'bafta', name: 'BAFTA', week: 7, kind: 'film', from: 1949, elig: 'ukus', prestige: 7 },
  { id: 'annie', name: 'Annie Awards', week: 7, kind: 'film', from: 1972, elig: 'anim', prestige: 4 },
  { id: 'sag', name: 'SAG Awards (Actor)', week: 8, kind: 'both', from: 1995, elig: 'us', prestige: 6, acting: true },
  { id: 'spirit', name: 'Independent Spirit Awards', week: 9, kind: 'film', from: 1985, elig: 'indie', prestige: 4 },
  { id: 'cesar', name: 'César', week: 9, kind: 'film', from: 1976, elig: 'country:FR', prestige: 6 },
  { id: 'oscar', name: 'Oscar', week: 10, kind: 'film', from: 1950, elig: 'us', prestige: 10, intl: true },
  { id: 'imprensa', name: 'Troféu Imprensa', week: 12, kind: 'tvbr', from: 1958, elig: 'country:BR', prestige: 4 },
  { id: 'baeksang', name: 'Baeksang Arts Awards', week: 18, kind: 'both', from: 1965, elig: 'country:KR', prestige: 6 },
  { id: 'david', name: 'David di Donatello', week: 19, kind: 'film', from: 1956, elig: 'country:IT', prestige: 6 },
  { id: 'baftatv', name: 'BAFTA TV', week: 19, kind: 'tv', from: 1955, elig: 'country:UK', prestige: 5 },
  { id: 'globosouro', name: 'Globos de Ouro (SIC)', week: 21, kind: 'both', from: 1996, elig: 'country:PT', prestige: 4 },
  { id: 'grandeotelo', name: 'Grande Otelo (Grande Prêmio do Cinema Brasileiro)', week: 33, kind: 'film', from: 2000, elig: 'country:BR', prestige: 5 },
  { id: 'emmy', name: 'Emmy (Primetime)', week: 37, kind: 'tv', from: 1949, elig: 'ustv', prestige: 9 },
  { id: 'ariel', name: 'Premio Ariel', week: 38, kind: 'film', from: 1947, elig: 'country:MX', prestige: 5 },
  { id: 'sophia', name: 'Prémios Sophia', week: 40, kind: 'film', from: 2012, elig: 'country:PT', prestige: 3 },
  { id: 'emmyint', name: 'Emmy Internacional', week: 47, kind: 'intltv', from: 1973, elig: 'nonus', prestige: 7 },
  { id: 'bluedragon', name: 'Blue Dragon Film Awards', week: 47, kind: 'film', from: 1963, elig: 'country:KR', prestige: 5 },
  { id: 'gotham', name: 'Gotham Awards', week: 48, kind: 'film', from: 1991, elig: 'indie', prestige: 3 },
  { id: 'melhoresano', name: 'Melhores do Ano', week: 51, kind: 'tvbr', from: 1995, elig: 'country:BR', prestige: 3 }
];

D.FILM_CATS = [
  ['picture', 'Melhor Filme'], ['director', 'Melhor Direção'], ['actor', 'Melhor Ator'], ['actress', 'Melhor Atriz'],
  ['supactor', 'Melhor Ator Coadjuvante'], ['supactress', 'Melhor Atriz Coadjuvante'], ['screenplay', 'Melhor Roteiro'],
  ['cinematography', 'Melhor Fotografia'], ['editing', 'Melhor Montagem'], ['production', 'Melhor Direção de Arte'],
  ['costume', 'Melhor Figurino'], ['vfx', 'Melhores Efeitos Visuais'], ['score', 'Melhor Trilha Sonora'],
  ['animated', 'Melhor Animação'], ['international', 'Melhor Filme Internacional'], ['documentary', 'Melhor Documentário']
];
D.TV_CATS = [
  ['drama', 'Melhor Série Dramática'], ['comedy', 'Melhor Série de Comédia'], ['limited', 'Melhor Minissérie'],
  ['tvactor', 'Melhor Ator em Série'], ['tvactress', 'Melhor Atriz em Série'], ['tvdirector', 'Melhor Direção (TV)'],
  ['tvwriting', 'Melhor Roteiro (TV)'], ['reality', 'Melhor Reality'], ['variety', 'Melhor Programa de Variedades / Talk show'],
  ['telenovela', 'Melhor Novela'], ['novelactor', 'Melhor Ator de Novela'], ['novelactress', 'Melhor Atriz de Novela']
];

// Festivais reais
D.FESTIVALS = [
  { id: 'sundance', name: 'Sundance', week: 4, from: 1985, prize: 'Grande Prêmio do Júri', prestige: 5, indie: true, place: 'Park City' },
  { id: 'berlim', name: 'Berlinale', week: 7, from: 1951, prize: 'Urso de Ouro', prestige: 7, place: 'Berlim' },
  { id: 'cannes', name: 'Festival de Cannes', week: 20, from: 1946, prize: 'Palma de Ouro', prestige: 10, place: 'Cannes' },
  { id: 'annecy', name: 'Annecy', week: 24, from: 1960, prize: 'Cristal', prestige: 4, anim: true, place: 'Annecy' },
  { id: 'gramado', name: 'Festival de Gramado', week: 33, from: 1973, prize: 'Kikito de Ouro', prestige: 4, home: 'BR', place: 'Gramado' },
  { id: 'veneza', name: 'Festival de Veneza', week: 35, from: 1932, prize: 'Leão de Ouro', prestige: 9, place: 'Veneza' },
  { id: 'tiff', name: 'TIFF', week: 37, from: 1976, prize: 'Prêmio do Público', prestige: 6, place: 'Toronto' },
  { id: 'sansebastian', name: 'San Sebastián', week: 38, from: 1953, prize: 'Concha de Ouro', prestige: 5, place: 'San Sebastián' },
  { id: 'busan', name: 'Festival de Busan', week: 41, from: 1996, prize: 'New Currents', prestige: 4, place: 'Busan' },
  { id: 'festrio', name: 'Festival do Rio', week: 41, from: 1999, prize: 'Troféu Redentor', prestige: 3, home: 'BR', place: 'Rio de Janeiro' }
];

// Oscar de Melhor Filme (ano do filme -> vencedor real), usado como concorrente forte
D.OSCAR_WINNERS = { 1950: 'A Malvada (All About Eve)', 1951: 'Sinfonia de Paris', 1952: 'O Maior Espetáculo da Terra', 1953: 'A Um Passo da Eternidade', 1954: 'Sindicato de Ladrões', 1955: 'Marty', 1956: 'A Volta ao Mundo em 80 Dias', 1957: 'A Ponte do Rio Kwai', 1958: 'Gigi', 1959: 'Ben-Hur', 1960: 'Se Meu Apartamento Falasse', 1961: 'Amor, Sublime Amor', 1962: 'Lawrence da Arábia', 1963: 'As Aventuras de Tom Jones', 1964: 'My Fair Lady', 1965: 'A Noviça Rebelde', 1966: 'O Homem Que Não Vendeu Sua Alma', 1967: 'No Calor da Noite', 1968: 'Oliver!', 1969: 'Perdidos na Noite', 1970: 'Patton', 1971: 'Operação França', 1972: 'O Poderoso Chefão', 1973: 'Golpe de Mestre', 1974: 'O Poderoso Chefão: Parte II', 1975: 'Um Estranho no Ninho', 1976: 'Rocky, um Lutador', 1977: 'Noivo Neurótico, Noiva Nervosa', 1978: 'O Franco Atirador', 1979: 'Kramer vs. Kramer', 1980: 'Gente como a Gente', 1981: 'Carruagens de Fogo', 1982: 'Gandhi', 1983: 'Laços de Ternura', 1984: 'Amadeus', 1985: 'Entre Dois Amores', 1986: 'Platoon', 1987: 'O Último Imperador', 1988: 'Rain Man', 1989: 'Conduzindo Miss Daisy', 1990: 'Dança com Lobos', 1991: 'O Silêncio dos Inocentes', 1992: 'Os Imperdoáveis', 1993: 'A Lista de Schindler', 1994: 'Forrest Gump', 1995: 'Coração Valente', 1996: 'O Paciente Inglês', 1997: 'Titanic', 1998: 'Shakespeare Apaixonado', 1999: 'Beleza Americana', 2000: 'Gladiador', 2001: 'Uma Mente Brilhante', 2002: 'Chicago', 2003: 'O Senhor dos Anéis: O Retorno do Rei', 2004: 'Menina de Ouro', 2005: 'Crash: No Limite', 2006: 'Os Infiltrados', 2007: 'Onde os Fracos Não Têm Vez', 2008: 'Quem Quer Ser um Milionário?', 2009: 'Guerra ao Terror', 2010: 'O Discurso do Rei', 2011: 'O Artista', 2012: 'Argo', 2013: '12 Anos de Escravidão', 2014: 'Birdman', 2015: 'Spotlight', 2016: 'Moonlight', 2017: 'A Forma da Água', 2018: 'Green Book', 2019: 'Parasita', 2020: 'Nomadland', 2021: 'No Ritmo do Coração (CODA)', 2022: 'Tudo em Todo o Lugar ao Mesmo Tempo', 2023: 'Oppenheimer', 2024: 'Anora' };

// Direitos esportivos: custo anual em US$ mi de 2025, pontos-base, agenda [tipoDia, hora], semanas da temporada
D.SPORTS = [
  { id: 'brasileirao', name: 'Campeonato Brasileiro (Brasileirão)', c: 'BR', from: 1971, cost: 220, pts: 22, slots: [['wd', 21], ['su', 16]], weeks: [15, 49] },
  { id: 'copabr', name: 'Copa do Brasil', c: 'BR', from: 1989, cost: 60, pts: 20, slots: [['wd', 21]], weeks: [9, 40] },
  { id: 'libertadores', name: 'Copa Libertadores', c: 'BR', from: 1960, cost: 70, pts: 21, slots: [['wd', 21]], weeks: [8, 47] },
  { id: 'paulista', name: 'Campeonato Paulista', c: 'BR', from: 1950, cost: 40, pts: 17, slots: [['su', 16]], weeks: [3, 14] },
  { id: 'carioca', name: 'Campeonato Carioca', c: 'BR', from: 1950, cost: 25, pts: 15, slots: [['su', 17]], weeks: [3, 14] },
  { id: 'f1br', name: 'Fórmula 1', c: 'BR', from: 1973, cost: 30, pts: 14, slots: [['su', 10]], weeks: [10, 48] },
  { id: 'champions', name: 'UEFA Champions League', c: 'BR', from: 1992, cost: 30, pts: 9, slots: [['wd', 16]], weeks: [37, 22] },
  { id: 'ufc', name: 'UFC', c: 'BR', from: 2008, cost: 12, pts: 11, slots: [['sa', 23]], weeks: [1, 52] },
  { id: 'volei', name: 'Superliga de Vôlei', c: 'BR', from: 1994, cost: 3, pts: 6, slots: [['sa', 14]], weeks: [42, 16] },
  { id: 'nfl', name: 'NFL', c: 'US', from: 1950, cost: 2100, pts: 16, slots: [['su', 13], ['su', 16], ['wd', 20]], weeks: [36, 2] },
  { id: 'superbowl', name: 'Super Bowl', c: 'US', from: 1967, cost: 600, pts: 40, slots: [['su', 18]], weeks: [6, 6] },
  { id: 'nba', name: 'NBA', c: 'US', from: 1953, cost: 1200, pts: 5, slots: [['wd', 20], ['sa', 20]], weeks: [43, 24] },
  { id: 'mlb', name: 'MLB (beisebol)', c: 'US', from: 1950, cost: 700, pts: 4, slots: [['sa', 19]], weeks: [13, 43] },
  { id: 'marchmadness', name: 'March Madness (NCAA)', c: 'US', from: 1963, cost: 1100, pts: 8, slots: [['sa', 14], ['su', 14]], weeks: [11, 14] },
  { id: 'cfb', name: 'Futebol americano universitário', c: 'US', from: 1952, cost: 400, pts: 6, slots: [['sa', 15]], weeks: [35, 50] },
  { id: 'premier', name: 'Premier League', c: 'UK', from: 1992, cost: 1500, pts: 10, slots: [['sa', 17], ['su', 16]], weeks: [32, 20] },
  { id: 'firstdiv', name: 'First Division (futebol inglês)', c: 'UK', from: 1950, to: 1991, cost: 200, pts: 12, slots: [['sa', 17]], weeks: [33, 19] },
  { id: 'facup', name: 'FA Cup', c: 'UK', from: 1950, cost: 100, pts: 12, slots: [['sa', 15]], weeks: [1, 20] },
  { id: 'wimbledon', name: 'Wimbledon', c: 'UK', from: 1950, cost: 70, pts: 10, slots: [['wd', 14]], weeks: [26, 28] },
  { id: 'sixnations', name: 'Six Nations (rúgbi)', c: 'UK', from: 1950, cost: 80, pts: 11, slots: [['sa', 15]], weeks: [5, 11] },
  { id: 'ligamx', name: 'Liga MX', c: 'MX', from: 1950, cost: 200, pts: 14, slots: [['sa', 19], ['su', 17]], weeks: [2, 48] },
  { id: 'boxeo', name: 'Boxe (lutas de título)', c: 'MX', from: 1950, cost: 20, pts: 12, slots: [['sa', 22]], weeks: [1, 52] },
  { id: 'ligue1', name: 'Ligue 1', c: 'FR', from: 1950, cost: 500, pts: 8, slots: [['su', 21]], weeks: [32, 21] },
  { id: 'tdf', name: 'Tour de France', c: 'FR', from: 1950, cost: 40, pts: 10, slots: [['wd', 15], ['sa', 15], ['su', 15]], weeks: [27, 30] },
  { id: 'rolandgarros', name: 'Roland-Garros', c: 'FR', from: 1950, cost: 50, pts: 9, slots: [['wd', 14]], weeks: [21, 23] },
  { id: 'kbo', name: 'KBO (beisebol)', c: 'KR', from: 1982, cost: 40, pts: 7, slots: [['wd', 19], ['sa', 17]], weeks: [13, 43] },
  { id: 'kleague', name: 'K League', c: 'KR', from: 1983, cost: 10, pts: 4, slots: [['sa', 16]], weeks: [9, 48] },
  { id: 'seriea', name: 'Serie A', c: 'IT', from: 1950, cost: 900, pts: 12, slots: [['su', 15], ['su', 21]], weeks: [34, 21] },
  { id: 'giro', name: "Giro d'Italia", c: 'IT', from: 1950, cost: 20, pts: 9, slots: [['wd', 15]], weeks: [19, 22] },
  { id: 'ligapt', name: 'Primeira Liga', c: 'PT', from: 1950, cost: 150, pts: 15, slots: [['su', 20]], weeks: [32, 20] },
  { id: 'tacapt', name: 'Taça de Portugal', c: 'PT', from: 1950, cost: 10, pts: 12, slots: [['wd', 20]], weeks: [40, 21] },
  { id: 'worldcup', name: 'Copa do Mundo FIFA', c: '*', from: 1950, cost: 150, pts: 35, slots: [['wd', 16], ['sa', 16], ['su', 16]], weeks: [24, 29], every: 4, base: 1950, skip: [1942, 1946] },
  { id: 'olympics', name: 'Jogos Olímpicos', c: '*', from: 1952, cost: 90, pts: 18, slots: [['wd', 10], ['sa', 10], ['su', 10]], weeks: [30, 32], every: 4, base: 1952 }
];

// Enlatados reais para TV aberta e catálogo: [título, origem, ano, tipo, episódios, apelo 0-100]
D.CANNED_RAW = `I Love Lucy|US|1951|sitcom|180|80
Os Três Patetas (curtas)|US|1950|humor|190|70
Lassie|US|1954|serie|590|66
Zorro|US|1957|serie|78|74
Bonanza|US|1959|serie|431|78
Além da Imaginação (The Twilight Zone)|US|1959|serie|156|72
Os Flintstones|US|1960|animacao|166|80
A Feiticeira (Bewitched)|US|1964|sitcom|254|76
Jeannie É um Gênio|US|1965|sitcom|139|74
Batman (série clássica)|US|1966|serie|120|75
Jornada nas Estrelas (Star Trek)|US|1966|serie|79|70
Missão: Impossível (série)|US|1966|serie|171|72
Scooby-Doo|US|1969|animacao|41|80
Columbo|US|1971|serie|69|74
M*A*S*H|US|1972|sitcom|256|73
Chaves (El Chavo del Ocho)|MX|1973|humor|290|92
Chapolin Colorado|MX|1973|humor|260|85
Mulher Maravilha (série)|US|1975|serie|60|70
As Panteras (Charlie's Angels)|US|1976|serie|115|74
O Incrível Hulk (série)|US|1977|serie|80|72
Dallas|US|1978|serie|357|78
Cheers|US|1982|sitcom|275|68
A Supermáquina (Knight Rider)|US|1982|serie|90|76
Esquadrão Classe A (The A-Team)|US|1983|serie|98|78
MacGyver|US|1985|serie|139|80
Supergatas (The Golden Girls)|US|1985|sitcom|180|66
Os Cavaleiros do Zodíaco|JP|1986|anime|114|86
Changeman|JP|1985|tokusatsu|55|82
Jaspion|JP|1985|tokusatsu|46|84
Carrossel (Carrusel)|MX|1989|novela|340|85
Os Simpsons|US|1989|animacao|780|84
Seinfeld|US|1989|sitcom|180|70
SOS Malibu (Baywatch)|US|1989|serie|242|74
Um Maluco no Pedaço|US|1990|sitcom|148|82
Mr. Bean|UK|1990|humor|15|80
Barrados no Baile (Beverly Hills 90210)|US|1990|serie|293|70
Dragon Ball Z|JP|1989|anime|291|86
Sailor Moon|JP|1992|anime|200|78
Arquivo X|US|1993|serie|218|76
Power Rangers|US|1993|tokusatsu|900|84
Friends|US|1994|sitcom|236|86
Plantão Médico (ER)|US|1994|serie|331|72
Maria do Bairro (María la del Barrio)|MX|1995|novela|95|86
Pokémon|JP|1997|anime|1200|88
A Usurpadora|MX|1998|novela|102|88
Sex and the City|US|1998|serie|94|70
Família Soprano|US|1999|serie|86|75
Bob Esponja|US|1999|animacao|300|86
CSI: Investigação Criminal|US|2000|serie|337|76
24 Horas|US|2001|serie|204|74
Naruto|JP|2002|anime|720|84
Winter Sonata|KR|2002|kdrama|20|74
Dois Homens e Meio|US|2003|sitcom|262|78
Lost|US|2004|serie|121|80
Dr. House|US|2004|serie|177|82
Rubi|MX|2004|novela|115|82
Rebelde (RBD)|MX|2004|novela|440|86
Desperate Housewives|US|2004|serie|180|76
Grey's Anatomy|US|2005|serie|440|82
Prison Break|US|2005|serie|90|82
Todo Mundo Odeia o Chris|US|2005|sitcom|88|84
Mil e Uma Noites (Binbir Gece)|TR|2006|novela|90|74
Dexter|US|2006|serie|96|76
The Big Bang Theory|US|2007|sitcom|279|84
Gossip Girl|US|2007|serie|121|74
Mad Men|US|2007|serie|92|68
Breaking Bad|US|2008|serie|62|86
Glee|US|2009|serie|121|72
Modern Family|US|2009|sitcom|250|78
The Vampire Diaries|US|2009|serie|171|78
The Walking Dead|US|2010|serie|177|82
Downton Abbey|UK|2010|serie|52|74
Sherlock|UK|2010|serie|13|80
Game of Thrones|US|2011|serie|73|92
Fatmagül|TR|2010|novela|80|76
Descendants of the Sun|KR|2016|kdrama|16|78
Crash Landing on You|KR|2019|kdrama|16|82
Moon Embracing the Sun|KR|2012|kdrama|20|74
Os Pinguins de Madagascar|US|2008|animacao|149|76
Peppa Pig|UK|2004|animacao|360|84
Ben 10|US|2005|animacao|52|82
Hora de Aventura|US|2010|animacao|283|78
Galinha Pintadinha|BR|2006|infantil|80|80
Patrulha Canina|CA|2013|animacao|400|84
Bluey|AU|2018|animacao|150|86
Yellowstone|US|2018|serie|53|82
Bridgerton|US|2020|serie|24|84
Este É o Nosso Momento (This Is Us)|US|2016|serie|106|78
The Good Doctor|US|2017|serie|126|80
Chicago Fire|US|2012|serie|250|76
NCIS|US|2003|serie|460|78
Law & Order: SVU|US|1999|serie|560|74
Elas por Elas (versão argentina)|AR|2013|novela|180|60
Ezel|TR|2009|novela|71|72
Sila|TR|2006|novela|85|68
La Casa de Papel|ES|2017|serie|41|88
Elite|ES|2018|serie|64|80
Merlí|ES|2015|serie|40|70
Dark|DE|2017|serie|26|84
Lupin|FR|2021|serie|17|82
Gomorra|IT|2014|serie|58|78
Montalbano|IT|1999|serie|37|72
La Piovra|IT|1984|serie|50|70
Skins|UK|2007|serie|61|74
Doctor Who|UK|1963|serie|870|80
Monty Python's Flying Circus|UK|1969|humor|45|74
Fawlty Towers|UK|1975|sitcom|12|72
Only Fools and Horses|UK|1981|sitcom|64|74
Hospital Playlist|KR|2020|kdrama|24|76
Itaewon Class|KR|2020|kdrama|16|80
Goblin|KR|2016|kdrama|16|82
Reply 1988|KR|2015|kdrama|20|80
Pantanal (Manchete)|BR|1990|novela|216|86
Xica da Silva|BR|1996|novela|231|82
Chiquititas (SBT)|BR|1997|novela|800|80
Os Dez Mandamentos|BR|2015|novela|176|80
Carrossel (SBT)|BR|2012|novela|310|82
Cúmplices de um Resgate|BR|2015|novela|500|78
Castelo Rá-Tim-Bum|BR|1994|infantil|90|88
Sítio do Picapau Amarelo (1977)|BR|1977|infantil|1000|86
Os Trapalhões|BR|1977|humor|600|86
Escolinha do Professor Raimundo|BR|1990|humor|600|84
A Grande Família|BR|2001|sitcom|485|84
Os Normais|BR|2001|sitcom|71|80
Toma Lá, Dá Cá|BR|2007|sitcom|120|74
Sai de Baixo|BR|1996|sitcom|245|84
Chapolin: O Filme|MX|1979|humor|10|70`;

D.CANNED = D.CANNED_RAW.split('\n').map((l, i) => {
  const [title, origin, year, type, eps, appeal] = l.split('|');
  return { id: 'can' + i, title, origin, year: +year, type, eps: +eps, appeal: +appeal };
});
