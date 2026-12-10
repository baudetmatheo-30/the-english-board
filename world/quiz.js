/* Quiz de la carte du monde : questions sur les principaux pays anglophones.
   Chaque question : q (question), c (choix, la bonne réponse en premier), w (explication).
   Les questions sur la capitale, le drapeau, la monnaie, la carte, les États et les villes sont créées automatiquement. */
window.WQUIZ = {
  US: [
    {q: 'How many states are there in the USA?', c: ['50', '52', '48', '51'], w: 'There are 50 states in the USA, one star for each state on the flag.'},
    {q: 'What is the national bird of the USA?', c: ['the bald eagle', 'the turkey', 'the robin', 'the hawk'], w: 'The bald eagle is the national bird of the USA.'},
    {q: 'Which city is home to the Statue of Liberty?', c: ['New York', 'Washington, D.C.', 'Boston', 'Philadelphia'], w: 'The Statue of Liberty stands in New York Harbor. It was a gift from France.'},
    {q: 'When is Independence Day in the USA?', c: ['July 4th', 'July 14th', 'November 4th', 'May 1st'], w: 'Americans celebrate Independence Day on July 4th (1776).'},
    {q: 'Who lives in the White House?', c: ['the President', 'the King', 'the Prime Minister', 'the Governor'], w: 'The President of the United States lives and works in the White House, in Washington, D.C.'},
    {q: 'What is the American flag called?', c: ['the Stars and Stripes', 'the Union Jack', 'the Maple Leaf', 'the Southern Cross'], w: 'The American flag is called the Stars and Stripes (50 stars, 13 stripes).'}
  ],
  GB: [
    {q: 'Which four nations make up the United Kingdom?', c: ['England, Scotland, Wales and Northern Ireland', 'England, Scotland, Wales and Ireland', 'England, Wales, Cornwall and Scotland', 'England, Scotland, Ireland and Cornwall'], w: 'The UK = England, Scotland, Wales and Northern Ireland. The Republic of Ireland is a different country.'},
    {q: 'What is the flag of the UK called?', c: ['the Union Jack', 'the Stars and Stripes', 'the Red Ensign', 'the Saltire'], w: 'The Union Jack mixes the crosses of England, Scotland and Ireland.'},
    {q: 'Who is the head of state of the UK?', c: ['King Charles III', 'Queen Elizabeth II', 'the Prime Minister', 'Prince William'], w: 'King Charles III has been the King since 2022.'},
    {q: 'Where does the British Prime Minister live?', c: ['10 Downing Street', 'Buckingham Palace', 'Big Ben', 'Windsor Castle'], w: 'The Prime Minister lives at 10 Downing Street, in London.'},
    {q: 'What is the national flower of Scotland?', c: ['the thistle', 'the rose', 'the shamrock', 'the daffodil'], w: 'The thistle is the symbol of Scotland (the rose is England, the daffodil Wales).'},
    {q: 'Which river flows through London?', c: ['the Thames', 'the Severn', 'the Seine', 'the Clyde'], w: 'The Thames flows through London.'}
  ],
  IE: [
    {q: 'What is the national symbol of Ireland?', c: ['the shamrock', 'the thistle', 'the rose', 'the maple leaf'], w: 'The shamrock, a small three-leaf clover, is the symbol of Ireland.'},
    {q: "When is St Patrick's Day?", c: ['March 17th', 'March 1st', 'April 23rd', 'November 30th'], w: "St Patrick's Day, Ireland's national day, is on March 17th."},
    {q: 'What are the colours of the Irish flag?', c: ['green, white and orange', 'green, white and red', 'blue, white and red', 'green and yellow'], w: 'The Irish flag is green, white and orange.'},
    {q: 'Which currency is used in Ireland?', c: ['the euro', 'the pound', 'the dollar', 'the Irish franc'], w: 'Ireland is in the European Union and uses the euro.'},
    {q: 'Ireland is often called…', c: ['the Emerald Isle', 'the Big Apple', 'Down Under', 'the Land of the Rising Sun'], w: 'Ireland is called the Emerald Isle because it is so green.'},
    {q: 'Besides English, what is the other official language of Ireland?', c: ['Irish (Gaelic)', 'Welsh', 'Scots', 'French'], w: 'Irish, also called Gaelic, is the first official language of Ireland.'}
  ],
  CA: [
    {q: 'What are the two official languages of Canada?', c: ['English and French', 'English and Spanish', 'English and Inuktitut', 'French and Spanish'], w: 'Canada is bilingual: English and French.'},
    {q: 'What is on the Canadian flag?', c: ['a maple leaf', 'a bear', 'a moose', 'a star'], w: 'The red maple leaf is the symbol of Canada.'},
    {q: "What is Canada's most popular winter sport?", c: ['ice hockey', 'curling', 'skiing', 'basketball'], w: 'Ice hockey is the national winter sport of Canada.'},
    {q: 'Which Canadian province is mostly French-speaking?', c: ['Quebec', 'Ontario', 'Alberta', 'British Columbia'], w: 'Most people in Quebec speak French.'},
    {q: 'Which famous waterfalls are on the border between Canada and the USA?', c: ['Niagara Falls', 'Victoria Falls', 'Iguazu Falls', 'Angel Falls'], w: 'Niagara Falls are between Ontario (Canada) and New York State (USA).'},
    {q: 'Canada is the ___ largest country in the world.', c: ['2nd', '1st', '3rd', '5th'], w: 'Canada is the second largest country in the world, after Russia.'}
  ],
  NZ: [
    {q: 'What do New Zealanders often call themselves?', c: ['Kiwis', 'Aussies', 'Yankees', 'Brits'], w: 'New Zealanders call themselves Kiwis, like the bird.'},
    {q: 'Who are the native people of New Zealand?', c: ['the Māori', 'the Aborigines', 'the Inuit', 'the Sioux'], w: 'The Māori arrived in New Zealand more than 700 years ago.'},
    {q: 'What is the name of the famous dance of the All Blacks (rugby team)?', c: ['the haka', 'the hula', 'the jig', 'the samba'], w: 'The haka is a traditional Māori dance.'},
    {q: 'What are the two main islands of New Zealand?', c: ['the North Island and the South Island', 'the East Island and the West Island', 'Big Island and Little Island', 'Tasmania and Fiji'], w: 'New Zealand has two main islands: the North Island and the South Island.'},
    {q: 'Which famous films were shot in New Zealand?', c: ['The Lord of the Rings', 'Harry Potter', 'Titanic', 'Star Wars'], w: 'The Lord of the Rings and The Hobbit were filmed in New Zealand.'},
    {q: 'The kiwi, symbol of New Zealand, is…', c: ['a bird that cannot fly', 'a small kangaroo', 'a fish', 'a type of tree'], w: 'The kiwi is a bird that cannot fly.'}
  ],
  AU: [
    {q: 'Australia is often called…', c: ['Down Under', 'the Emerald Isle', 'the Big Apple', 'the Rainbow Nation'], w: 'Australia is called Down Under because it is in the southern hemisphere.'},
    {q: 'Which famous red rock is in the middle of Australia?', c: ['Uluru', 'Table Mountain', 'Ben Nevis', 'Mount Cook'], w: 'Uluru (Ayers Rock) is a sacred place for Aboriginal people.'},
    {q: 'Who were the first people to live in Australia?', c: ['Aboriginal and Torres Strait Islander peoples', 'the Māori', 'the Inuit', 'the Celts'], w: 'Aboriginal and Torres Strait Islander peoples have lived in Australia for more than 60,000 years.'},
    {q: 'Which famous building is in Sydney?', c: ['the Opera House', 'Big Ben', 'the Empire State Building', 'the CN Tower'], w: 'The Sydney Opera House is one of the most famous buildings in the world.'},
    {q: 'What is the Great Barrier Reef?', c: ['a coral reef', 'a desert', 'a mountain', 'a river'], w: 'The Great Barrier Reef is the largest coral reef in the world.'},
    {q: 'In Australia, Christmas is in…', c: ['summer', 'winter', 'spring', 'autumn'], w: 'Australia is in the southern hemisphere: December is summer!'}
  ],
  IN: [
    {q: 'How many people live in India?', c: ['more than 1.4 billion', 'about 140 million', 'about 500 million', 'about 14 million'], w: 'India has more than 1.4 billion people: it is the country with the biggest population in the world.'},
    {q: 'Which famous monument is in Agra, India?', c: ['the Taj Mahal', 'the Colosseum', 'the Great Wall', 'the Parthenon'], w: 'The Taj Mahal is a white marble mausoleum in Agra.'},
    {q: 'When did India become independent from Britain?', c: ['1947', '1918', '1962', '1789'], w: 'India became independent in 1947.'},
    {q: "Who led India's non-violent fight for independence?", c: ['Mahatma Gandhi', 'Nelson Mandela', 'Martin Luther King', 'Winston Churchill'], w: 'Mahatma Gandhi led a non-violent movement against British rule.'},
    {q: 'What is the most popular sport in India?', c: ['cricket', 'football', 'rugby', 'baseball'], w: 'Cricket is by far the most popular sport in India.'},
    {q: 'The big film industry based in Mumbai is called…', c: ['Bollywood', 'Hollywood', 'Nollywood', 'Broadway'], w: 'Bollywood (Bombay + Hollywood) makes hundreds of films every year.'}
  ],
  ZA: [
    {q: "Who was South Africa's first Black president?", c: ['Nelson Mandela', 'Mahatma Gandhi', 'Barack Obama', 'Desmond Tutu'], w: 'Nelson Mandela became president in 1994, after 27 years in prison.'},
    {q: 'South Africa is often called…', c: ['the Rainbow Nation', 'the Emerald Isle', 'Down Under', 'the Land of the Free'], w: 'Desmond Tutu called it the Rainbow Nation because of its many peoples and cultures.'},
    {q: 'What was the name of the system of racial segregation in South Africa?', c: ['apartheid', 'segregation law', 'Jim Crow', 'colonialism'], w: 'Apartheid separated people by race from 1948 to 1994.'},
    {q: 'Which famous flat mountain overlooks Cape Town?', c: ['Table Mountain', 'Kilimanjaro', 'Ben Nevis', 'Mount Kenya'], w: 'Table Mountain is flat like a table.'},
    {q: 'How many capital cities does South Africa have?', c: ['three', 'one', 'two', 'four'], w: 'South Africa has three capitals: Pretoria, Cape Town and Bloemfontein.'},
    {q: 'How many official languages does South Africa have?', c: ['12', '2', '5', '1'], w: 'South Africa has 12 official languages, including English, Zulu, Xhosa and Afrikaans.'}
  ]
};
