// Card text: **x** = bold target language. Each post: cover, 3 rule cards, quiz/answers, CTA.
const B = 'https://activities.englishonline.training/';
module.exports = [
{ slug:'1-articles', url:B+'esl-articles.html', title:'a/an or the? 3 rules',
  cards:[
  {cover:true, kicker:'English grammar', h:'a, an or the?', p:'Fill the gaps before you swipe:', ex:'I bought ___ book.<br>___ book is about London.', foot:'Answer on card 5'},
  {h:'Rule 1: a / an', p:'Use **a** or **an** when you talk about one thing for the first time.', ex:'I saw <b>a</b> cat.<br><b>an</b> hour · <b>a</b> university', note:'**an** goes before a vowel <i>sound</i>, not a vowel letter.'},
  {h:'Rule 2: the', p:'Use **the** when the listener knows which one you mean.', ex:'I saw a cat. <b>The</b> cat was black.<br><b>the</b> sun · <b>the</b> station near my home'},
  {h:'Rule 3: no article', p:'Use **no article** when you talk about things in general.', ex:'I like cats. <s>I like the cats.</s><br>Music helps me relax.', note:'Chinese has no articles, so this point is hard for many learners. That is normal.'},
  {h:'Answers and more', list:[
    ['I bought <b>a</b> book. <b>The</b> book is about London.','a = first time; the = now you know which book'],
    ['She is <b>an</b> engineer.','an = before the vowel sound /e/'],
    ['<b>(no article)</b> Water is important for life.','general idea, no article']]},
  {cta:true}]},
{ slug:'2-much-many', url:B+'esl-countable-uncountable.html', title:'much or many?',
  cards:[
  {cover:true, kicker:'English grammar', h:'much or many?', p:'Find the mistake before you swipe:', ex:'Can you give me some advices?', foot:'Answer on card 5'},
  {h:'Countable nouns', p:'You can count them: one apple, two apples. Use **many** and **a few**.', ex:'How <b>many</b> apples do we need?<br>I have <b>a few</b> friends in Beijing.'},
  {h:'Uncountable nouns', p:'They have no plural. Use **much** and **a little**.', ex:'advice · information · homework<br>news · luggage · furniture', note:'Say <b>a piece of</b> advice, not <s>an advice</s>.'},
  {h:'Both kinds', p:'**a lot of** works with both.', ex:'<b>a lot of</b> apples · <b>a lot of</b> milk', note:'<b>a few / a little</b> = some (positive)<br><b>few / little</b> = not many, not enough (negative)'},
  {h:'Answers and more', list:[
    ['Can you give me some <b>advice</b>?','advice is uncountable: no -s'],
    ['How <b>much</b> time do we have?','time (here) is uncountable'],
    ['I have <b>a few</b> friends here, so I am not lonely.','a few = some, a positive idea'],
    ['From last time: I need <b>an</b> umbrella.','an = before a vowel sound']]},
  {cta:true}]},
{ slug:'3-present-tenses', url:B+'esl-present-simple-continuous.html', title:'I work or I\'m working?',
  cards:[
  {cover:true, kicker:'English grammar', h:'I work or I\'m working?', p:'Which is right? Decide before you swipe:', ex:'Look! It rains.<br>Look! It is raining.', foot:'Answer on card 5'},
  {h:'Present simple', p:'Use the **present simple** for habits and facts.', ex:'I <b>work</b> in Shanghai.<br>Water <b>boils</b> at 100 °C.', note:'Signal words: every day, usually, often, never'},
  {h:'Present continuous', p:'Use the **present continuous** for actions happening now.', ex:'I <b>am working</b> from home this week.<br>She <b>is cooking</b> now.', note:'Signal words: now, right now, at the moment, Look!'},
  {h:'Not in the continuous', p:'Some verbs describe states, not actions. Use the **present simple**.', ex:'know · like · want · need · believe<br>I <b>know</b>. <s>I am knowing.</s>', note:'In Chinese the verb does not change. In English the verb form shows the time.'},
  {h:'Answers and more', list:[
    ['Look! It <b>is raining</b>.','Look! = it is happening now'],
    ['She usually <b>drinks</b> tea.','usually = a habit'],
    ['I <b>want</b> a coffee.','want is a state verb'],
    ['From last time: Can you give me some <b>information</b>?','uncountable: no -s']]},
  {cta:true}]},
{ slug:'4-ielts-tfng', url:B+'ielts-reading-true-false-not-given.html', title:'False or Not Given?',
  cards:[
  {cover:true, kicker:'IELTS Reading', h:'False or Not Given?', p:'Text: <i>The museum opens at 9 a.m. on weekdays.</i>', ex:'Statement: The museum opens at 9 a.m. on Saturdays.<br>True, False or Not Given?', foot:'Answer on card 5'},
  {h:'TRUE', p:'The text gives the **same information**, often in different words.', ex:'Text: <i>Most visitors are local.</i><br>Statement: The majority of visitors live nearby. → <b>TRUE</b>'},
  {h:'FALSE', p:'The text says the **opposite**.', ex:'Text: <i>Most visitors are local.</i><br>Statement: Few visitors live nearby. → <b>FALSE</b>'},
  {h:'NOT GIVEN', p:'The text says **nothing** about it.', ex:'Text: <i>Most visitors are local.</i><br>Statement: Visitors like the café. → <b>NOT GIVEN</b>', note:'Use only the text. Do not use what you know about the world.'},
  {h:'Answers and more', list:[
    ['Museum on Saturdays → <b>NOT GIVEN</b>','The text talks only about weekdays.'],
    ['Text: <i>Tickets are free for children.</i><br>Children pay for tickets. → <b>FALSE</b>','the opposite'],
    ['Text: <i>The park opened in 2010.</i><br>The park is over ten years old. → <b>TRUE</b>','same idea, different words'],
    ['From last time: Look! The children <b>are playing</b>.','Look! = happening now']]},
  {cta:true, extra:'13 exam-style questions on an original 700-word text'}]},
{ slug:'5-ielts-trends', url:B+'ielts-writing-task1-describing-trends.html', title:'rose sharply, not rised',
  cards:[
  {cover:true, kicker:'IELTS Writing Task 1', h:'Rose sharply or rised sharp?', p:'Find 2 mistakes before you swipe:', ex:'Car use rised sharp from 2014 to 2020.', foot:'Answer on card 5'},
  {h:'Trend verbs', p:'**rise** is irregular: rise – rose – risen.', ex:'rise – <b>rose</b> · fall – <b>fell</b><br>increase · decrease · remain stable', note:'Not <s>rised</s>, not <s>falled</s>.'},
  {h:'Verb + adverb', p:'Two ways to say the same thing:', ex:'Cycling <b>rose sharply</b>.<br>There was <b>a sharp rise</b> in cycling.', note:'rose <b>steadily</b> → a <b>steady</b> rise<br>fell <b>slightly</b> → a <b>slight</b> fall'},
  {h:'Numbers and prepositions', p:'Small words, big difference:', ex:'rose <b>from</b> 12% <b>to</b> 22%<br>rose <b>by</b> 10 percentage points<br>peaked <b>at</b> 41% · a rise <b>of</b> 10%'},
  {h:'Answers and more', list:[
    ['Car use <b>rose sharply</b> from 2014 to 2020.','rose (irregular); sharply (adverb after a verb)'],
    ['There was a <b>steady</b> fall.','adjective before a noun'],
    ['Cycling rose <b>from</b> 12% <b>to</b> 22%.','start and end points'],
    ['From last time: Not Given = the text says <b>nothing</b> about it.','']]},
  {cta:true, extra:'A model report, trend words, prepositions, then write your own'}]},
];
