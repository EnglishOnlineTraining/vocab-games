/**
 * EnglishOnline.training — Level Test results handler
 * Bound to its own "Level Test Results" Google Sheet — NOT the shared
 * apps-script.gs. level-test.html posts here only when a student asks for
 * extra feedback by email.
 *
 * Install: open the sheet → Extensions → Apps Script → paste → Deploy →
 * New deployment → Web app (Execute as: Me, Who has access: Anyone).
 * Put the /exec URL into SHEET_URL in level-test.html.
 * To update later: Deploy → Manage deployments → edit → New version.
 */

// Abuse limits: anyone can POST to a web app, so cap how much mail it sends.
var MAX_PER_DAY     = 80;  // all addresses together (stays under MailApp's quota)
var MAX_PER_ADDRESS = 3;   // per address per day

function doPost(e) {
  try {
    var raw = (e.parameter && e.parameter.payload)
      ? e.parameter.payload
      : (e.postData ? e.postData.contents : '');
    var data = JSON.parse(raw);
    if (data.unit !== 'level-test') return text('Ignored');
    // The page shows an error unless this says OK, so a request that sent no mail must not.
    var status = handleLevelTest(data);
    return text(status === 'yes' ? 'OK' : 'Not sent: ' + status);
  } catch (err) {
    return text('Error: ' + err.message);
  }
}

function text(s) {
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.TEXT);
}

function handleLevelTest(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Results');
  if (!sheet) {
    sheet = ss.insertSheet('Results');
    sheet.appendRow(['Timestamp', 'Email', 'Level', 'Score', 'Breakdown', 'Sent']);
  }

  var email = String(data.email || '').trim().toLowerCase();
  var result = scoreAnswers(data);
  var status;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    status = 'no — invalid email';
  } else if (!result) {
    status = 'no — malformed answers';
  } else {
    status = allowSend(email);
    if (status === 'yes') sendFeedback(email, result);
  }
  // The email is the only submitted value written as-is (it can start with =,
  // and the regex above allows it); the rest is computed here.
  sheet.appendRow([new Date(), safeCell(cap(email, 254)),
    result ? result.level.code : '', result ? result.score : '', result ? result.breakdown : '', status]);
  return status;
}

// Daily counters in script properties, keyed by date; old days are cleared.
function allowSend(email) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var props = PropertiesService.getScriptProperties();
    var today = Utilities.formatDate(new Date(), 'Europe/Berlin', 'yyyy-MM-dd');
    var counts = JSON.parse(props.getProperty('counts') || '{}');
    if (counts.day !== today) counts = { day: today, total: 0, by: {} };
    if (counts.total >= MAX_PER_DAY) return 'no — daily limit reached';
    if ((counts.by[email] || 0) >= MAX_PER_ADDRESS) return 'no — address limit reached';
    counts.total++;
    counts.by[email] = (counts.by[email] || 0) + 1;
    props.setProperty('counts', JSON.stringify(counts));
    return 'yes';
  } finally {
    lock.releaseLock();
  }
}

function cap(v, n) { return String(v || '').substring(0, n); }

// Formula injection: a leading apostrophe makes Sheets store the value as text.
// Same rule as safeCell() in apps-script.gs.
function safeCell(v) {
  return (typeof v === 'string' && /^[=+\-@\t\r]/.test(v)) ? "'" + v : v;
}

// ─── Question pool and level advice ───────────────────────────────
// Copied verbatim from level-test.html. The page sends only question ids and
// the options chosen; every word of the email comes from here, so the public
// endpoint can't be made to mail text a caller wrote. Keep in sync with the
// page — tests/placement-quiz.spec.js fails if the two copies differ.
var POOL = {
  A1: [
    { id:'a1_01', stem:'She ___ to school by bus every day.', options:['go','goes','went'], correct:'goes', topic:'present-simple', why:'Third person singular in the present simple takes -s: she goes.' },
    { id:'a1_02', stem:'There ___ three books on the table.', options:['is','am','are'], correct:'are', topic:'there-is-are', why:'"There are" for plurals; "there is" is only for singular or uncountable nouns.' },
    { id:'a1_03', stem:'My birthday is ___ July.', options:['on','in','at'], correct:'in', topic:'prepositions-time', why:'Months take "in": in July. "On" is for days, "at" for clock times.' },
    { id:'a1_04', stem:'___ you like coffee?', options:['Does','Are','Do'], correct:'Do', topic:'do-does', why:'Questions in the present simple use do/does; "you" takes "do".' },
    { id:'a1_05', stem:'I have two ___.', options:['children','childs','child'], correct:'children', topic:'irregular-plurals', why:'"Child" has the irregular plural "children" — never "childs".' },
    { id:'a1_06', stem:'He ___ a student at this school.', options:['am','is','are'], correct:'is', topic:'to-be', why:'"He" is third person singular, so use "is".' },
    { id:'a1_07', stem:'We always ___ breakfast at 7 o\'clock.', options:['has','have','having'], correct:'have', topic:'have-has', why:'"We" takes "have"; "has" is only for he/she/it.' },
    { id:'a1_08', stem:'Please give ___ the book.', options:['I','me','my'], correct:'me', topic:'object-pronouns', why:'After a verb we need the object pronoun: give me (not "give I").' },
    { id:'a1_09', stem:'That is ___ umbrella.', options:['a','an','the'], correct:'an', topic:'articles', why:'"Umbrella" starts with a vowel sound, so use "an".' },
    { id:'a1_10', stem:'My sister ___ not like spiders.', options:['do','does','is'], correct:'does', topic:'present-simple-neg', why:'Third person singular negative: does not like.' },
    { id:'a1_11', stem:'___ cat is black and white.', options:['They','Their','There'], correct:'Their', topic:'possessive-adj', why:'"Their" shows possession — the cat belonging to them.' },
    { id:'a1_12', stem:'We ___ from Germany.', options:['is','am','are'], correct:'are', topic:'to-be', why:'"We" is plural, so use "are".' },
    { id:'a1_13', stem:'I can ___ English and German.', options:['to speak','speak','speaking'], correct:'speak', topic:'can-modal', why:'After "can" use the base form: can speak (no "to").' },
    { id:'a1_14', stem:'The shops ___ at 9 o\'clock every morning.', options:['opens','open','opening'], correct:'open', topic:'present-simple', why:'"The shops" is plural, so no -s: they open.' },
    { id:'a1_15', stem:'She ___ a dog and two cats.', options:['have','has','is'], correct:'has', topic:'have-has', why:'Third person singular: she has (not "she have").' },
    { id:'a1_16', stem:'She ___ a sandwich right now.', options:['eats','is eating','eat'], correct:'is eating', topic:'present-cont-basic', why:'"Right now" signals the present continuous: is eating.' },
    { id:'a1_17', stem:'___ the window, please. It\'s cold.', options:['Close','Closes','To close'], correct:'Close', topic:'imperatives', why:'Instructions and requests use the base form: Close the window.' },
    { id:'a1_18', stem:'___ am very happy today.', options:['I','Me','My'], correct:'I', topic:'subject-pronouns', why:'"I" is the subject pronoun; "me" only comes after verbs and prepositions.' },
    { id:'a1_19', stem:'___ are my new shoes.', options:['This','These','That'], correct:'These', topic:'this-these', why:'"Shoes" is plural, so "these"; "this/that" are singular.' },
    { id:'a1_20', stem:'___ is your name? — My name is Anna.', options:['What','Who','Where'], correct:'What', topic:'question-words', why:'Asking about a name uses "What".' },
    { id:'a1_21', stem:'Let\'s ___ to the park after school.', options:['go','goes','going'], correct:'go', topic:'lets-base-form', why:'"Let\'s" is followed by the base form: let\'s go.' },
    { id:'a1_22', stem:'I can see three ___ in the garden.', options:['bird','birds','birdes'], correct:'birds', topic:'regular-plurals', why:'Regular plurals add -s: three birds.' },
    { id:'a1_23', stem:'We meet ___ 3 o\'clock.', options:['at','on','in'], correct:'at', topic:'prepositions-clock', why:'Clock times take "at": at 3 o\'clock.' },
    { id:'a1_24', stem:'___ you ride a bike? — Yes, I can.', options:['Can','Do','Are'], correct:'Can', topic:'can-questions', why:'Ability questions use "Can you …?"' },
    { id:'a1_25', stem:'That is ___ bike over there.', options:['Tom\'s','Tom','Toms'], correct:'Tom\'s', topic:'possessive-s', why:'Ownership adds \'s: Tom\'s bike.' },
    { id:'a1_26', stem:'___ are the rules for our classroom.', options:['This','These','That'], correct:'These', topic:'this-these', why:'"Rules" is plural, so use "these are".' },
    { id:'a1_27', stem:'My aunt is ___ engineer.', options:['a','an','the'], correct:'an', topic:'articles-jobs', why:'Jobs need an article, and "engineer" starts with a vowel sound: an engineer.' },
    { id:'a1_28', stem:'I am very good ___ animals.', options:['with','by','of'], correct:'with', topic:'prepositions-good-with', why:'We say "good with" animals or people.' },
    { id:'a1_29', type:'choose', stem:'Which sentence is correct?', options:['I am good at cooking.','I can good at cooking.','I be good at cooking.'], correct:'I am good at cooking.', topic:'be-not-can', why:'An adjective like "good" needs "be": I am good. "Can" needs a verb.' },
    { id:'a1_30', type:'choose', stem:'Which sentence is correct?', options:['She can swim very well.','She can swims very well.','She can to swim very well.'], correct:'She can swim very well.', topic:'modal-base', why:'After "can" use the base form: no -s and no "to".' },
    { id:'a1_31', type:'choose', stem:'Which sentence is correct?', options:['There are a lot of people here.','There is a lot of people here.','There are a lot of peoples here.'], correct:'There are a lot of people here.', topic:'people-plural', why:'"People" is already plural: there are a lot of people.' },
    { id:'a1_32', type:'spot', stem:'Which part has a mistake? "My brother work in a hotel."', options:['My brother','work','in a hotel.'], correct:'work', topic:'third-person-s', why:'"My brother" is he, so the verb takes -s: works.' },
    { id:'a1_33', type:'spot', stem:'Which part has a mistake? "I would like to be a doctor, because i like helping."', options:['I would like','to be','a doctor, because i like helping.'], correct:'a doctor, because i like helping.', topic:'capital-i', why:'The pronoun "I" is always a capital letter.' },
  ],
  A2: [
    { id:'a2_01', stem:'I ___ my keys yesterday.', options:['losed','lost','lose'], correct:'lost', topic:'past-simple-irreg', why:'"Lose" is irregular: the past form is "lost", never "losed".' },
    { id:'a2_02', stem:'My brother is ___ than me.', options:['more tall','tallest','taller'], correct:'taller', topic:'comparatives', why:'Short adjectives form the comparative with -er: tall → taller.' },
    { id:'a2_03', stem:'We ___ visit our grandparents next weekend.', options:['are going to','going to','will to'], correct:'are going to', topic:'going-to', why:'"Going to" needs the verb "be": we are going to visit.' },
    { id:'a2_04', stem:'There isn\'t ___ milk in the fridge.', options:['some','a','any'], correct:'any', topic:'some-any', why:'Negatives take "any", not "some": there isn\'t any milk.' },
    { id:'a2_05', stem:'Look! It ___.', options:['rains','is raining','rained'], correct:'is raining', topic:'present-cont', why:'"Look!" signals right now, so use the present continuous: is raining.' },
    { id:'a2_06', stem:'She ___ to Paris last summer.', options:['goed','went','has gone'], correct:'went', topic:'past-simple-irreg', why:'"Go" is irregular: the past form is "went". "Last summer" signals past simple.' },
    { id:'a2_07', stem:'This is the ___ building in the city.', options:['taller','most tall','tallest'], correct:'tallest', topic:'superlatives', why:'Short adjectives form the superlative with -est: tall → tallest.' },
    { id:'a2_08', stem:'You ___ eat so much sugar. It\'s bad for you.', options:['shouldn\'t','don\'t should','mustn\'t to'], correct:'shouldn\'t', topic:'modal-advice', why:'"Should" forms its negative as "shouldn\'t" — no "do" or "to".' },
    { id:'a2_09', stem:'I ___ TV when the phone rang.', options:['watched','was watching','am watching'], correct:'was watching', topic:'past-cont', why:'An ongoing action interrupted by another uses past continuous: was watching.' },
    { id:'a2_10', stem:'He runs ___ than his brother.', options:['more fast','faster','more faster'], correct:'faster', topic:'comparatives', why:'Short adjectives: fast → faster. Never "more faster" (double comparative).' },
    { id:'a2_11', stem:'___ you ever been to London?', options:['Did','Have','Are'], correct:'Have', topic:'present-perf', why:'"Ever" with life experience takes the present perfect: have you ever been.' },
    { id:'a2_12', stem:'She ___ to play the piano when she was young.', options:['use','used','was used'], correct:'used', topic:'used-to', why:'"Used to" describes a past habit: she used to play.' },
    { id:'a2_13', stem:'If it rains, I ___ stay at home.', options:['would','will','am'], correct:'will', topic:'first-conditional', why:'First conditional: if + present → will + base form.' },
    { id:'a2_14', stem:'Tom is tall ___ to reach the shelf.', options:['too','enough','very'], correct:'enough', topic:'enough-too', why:'"Enough" comes after the adjective: tall enough.' },
    { id:'a2_15', stem:'I don\'t have ___ friends in this city.', options:['much','many','a lot'], correct:'many', topic:'much-many', why:'"Friends" is countable, so use "many" (not "much").' },
    { id:'a2_16', stem:'We ___ our homework last night.', options:['finish','finished','finishes'], correct:'finished', topic:'past-simple-reg', why:'Regular past simple adds -ed: finished.' },
    { id:'a2_17', stem:'I think it ___ rain tomorrow.', options:['will','is','does'], correct:'will', topic:'will-future', why:'"I think + will" makes a prediction about the future.' },
    { id:'a2_18', stem:'He ___ late for school.', options:['is never','never is','isn\'t never'], correct:'is never', topic:'adverbs-frequency', why:'Frequency adverbs go after "be": is never late.' },
    { id:'a2_19', stem:'Would you like ___ water?', options:['some','any','many'], correct:'some', topic:'some-any-offer', why:'Offers and requests use "some", even in questions.' },
    { id:'a2_20', stem:'Where ___ you yesterday evening?', options:['were','was','are'], correct:'were', topic:'past-to-be', why:'"You" takes "were" in the past: where were you.' },
    { id:'a2_21', stem:'There are ___ people here than yesterday.', options:['more','most','much'], correct:'more', topic:'comparatives-quant', why:'The comparative of "many/much" is "more".' },
    { id:'a2_22', stem:'I ___ just finished my homework.', options:['have','has','am'], correct:'have', topic:'present-perf-just', why:'"Just" signals the present perfect: have just finished.' },
    { id:'a2_23', stem:'I don\'t like olives. I don\'t ___.', options:['either','too','neither'], correct:'either', topic:'too-either', why:'Negative "also" at the end of a sentence is "either".' },
    { id:'a2_24', stem:'It\'s a lovely day, ___?', options:['isn\'t it','is it','it is'], correct:'isn\'t it', topic:'question-tags', why:'A positive statement takes a negative tag: isn\'t it.' },
    { id:'a2_25', stem:'You ___ wear a seatbelt — it\'s the law.', options:['must','can','might'], correct:'must', topic:'must-obligation', why:'"Must" for a strong rule or obligation.' },
    { id:'a2_26', stem:'I didn\'t ___ the answer.', options:['knew','know','known'], correct:'know', topic:'did-base', why:'After "didn\'t" use the base form: didn\'t know.' },
    { id:'a2_27', stem:'You work really ___ in a team.', options:['good','well','goodly'], correct:'well', topic:'adverb-adjective', why:'A verb is described by an adverb: work well.' },
    { id:'a2_28', stem:'Please ___ someone where you are going.', options:['say','tell','speak'], correct:'tell', topic:'say-tell', why:'"Tell" takes a person directly: tell someone. "Say" does not.' },
    { id:'a2_29', type:'choose', stem:'Which sentence is correct?', options:['You must swim between the flags.','You must be swim between the flags.','You must to swim between the flags.'], correct:'You must swim between the flags.', topic:'modal-base', why:'After "must" use only the base form: must swim.' },
    { id:'a2_30', type:'choose', stem:'Which sentence is correct?', options:['It\'s important to take your water with you.','Its important to take you\'re water with you.','It\'s important to take you\'re water with you.'], correct:'It\'s important to take your water with you.', topic:'its-your', why:'"It\'s" = it is; "your" shows who something belongs to.' },
    { id:'a2_31', type:'choose', stem:'Which sentence is correct?', options:['I would like to apply for a job at your hotel.','I would like apply for a job at your hotel.','I would like applying for a job at your hotel.'], correct:'I would like to apply for a job at your hotel.', topic:'would-like-to', why:'"Would like" is followed by "to" + base form.' },
    { id:'a2_32', type:'spot', stem:'Which part has a mistake? "If you will see a snake, stay away from it."', options:['If you','will see a snake,','stay away from it.'], correct:'will see a snake,', topic:'if-present', why:'In the if-clause use the present, not "will": if you see a snake.' },
    { id:'a2_33', type:'spot', stem:'Which part has a mistake? "There were much rules at the beach."', options:['There were','much rules','at the beach.'], correct:'much rules', topic:'much-many', why:'"Rules" is countable, so use "many rules" or "a lot of rules".' },
  ],
  B1: [
    { id:'b1_01', stem:'I have never ___ to Japan.', options:['be','was','been'], correct:'been', topic:'present-perfect', why:'The present perfect is have + past participle; the participle of "be" is "been".' },
    { id:'b1_02', stem:'If I ___ rich, I would travel the world.', options:['were','am','would be'], correct:'were', topic:'second-conditional', why:'Second conditional: if + past simple, and "were" for all persons after "if".' },
    { id:'b1_03', stem:'This house ___ in 1920.', options:['built','was built','has built'], correct:'was built', topic:'passive', why:'Past simple passive: was/were + past participle — was built.' },
    { id:'b1_04', stem:'I enjoy ___ books.', options:['to read','reading','read'], correct:'reading', topic:'gerund', why:'"Enjoy" is always followed by the gerund (-ing), never the infinitive.' },
    { id:'b1_05', stem:'She ___ here since 2019.', options:['has lived','lives','is living'], correct:'has lived', topic:'present-perf-since', why:'"Since" with a start point takes the present perfect: has lived.' },
    { id:'b1_06', stem:'He might ___ at the office right now.', options:['be','is','being'], correct:'be', topic:'modal-deduction', why:'After a modal verb use the base form: might be.' },
    { id:'b1_07', stem:'I want ___ a new language.', options:['learning','to learn','learn'], correct:'to learn', topic:'infinitive', why:'"Want" is followed by the to-infinitive: want to learn.' },
    { id:'b1_08', stem:'___ you mind opening the window?', options:['Do','Would','Are'], correct:'Would', topic:'polite-request', why:'"Would you mind" is the standard polite request form.' },
    { id:'b1_09', stem:'The film was ___ boring ___ I fell asleep.', options:['so … that','such … that','too … that'], correct:'so … that', topic:'so-such', why:'"So" + adjective + "that": so boring that I fell asleep.' },
    { id:'b1_10', stem:'I ___ this book for three hours. I\'m on page 200.', options:['read','have been reading','am reading'], correct:'have been reading', topic:'present-perf-cont', why:'An action that started in the past and is still going: have been reading.' },
    { id:'b1_11', stem:'You ___ be tired — you\'ve been working all day.', options:['can','must','should'], correct:'must', topic:'modal-deduction', why:'"Must" for strong deduction based on evidence: you must be tired.' },
    { id:'b1_12', stem:'The dog ___ by its owner every morning.', options:['walks','is walked','walked'], correct:'is walked', topic:'passive-present', why:'Present simple passive: the dog is walked (by someone).' },
    { id:'b1_13', stem:'He stopped ___ when his daughter was born.', options:['to smoke','smoking','smoke'], correct:'smoking', topic:'gerund-infinitive', why:'"Stop doing" = quit the habit. "Stop to do" = pause in order to do something else.' },
    { id:'b1_14', stem:'She asked me ___ I wanted to join them.', options:['that','if','do'], correct:'if', topic:'reported-questions', why:'Reported yes/no questions use "if" or "whether": she asked me if.' },
    { id:'b1_15', stem:'I\'ll call you ___ I arrive.', options:['until','as soon as','by the time'], correct:'as soon as', topic:'time-clauses', why:'"As soon as" means immediately when — I\'ll call the moment I arrive.' },
    { id:'b1_16', stem:'I haven\'t finished my essay ___.', options:['yet','already','ever'], correct:'yet', topic:'yet-already', why:'Negative present perfect with "yet": haven\'t finished yet.' },
    { id:'b1_17', stem:'___ the window ___ by the cat yesterday?', options:['Was … broken','Did … broke','Is … broken'], correct:'Was … broken', topic:'passive-past-question', why:'Past simple passive question: was the window broken (by the cat)?' },
    { id:'b1_18', stem:'The exam was ___ difficult ___ I expected.', options:['as … as','as … than','such … as'], correct:'as … as', topic:'as-as', why:'Equal comparison is "as + adjective + as"; "than" belongs with comparatives (more difficult than).' },
    { id:'b1_19', stem:'Don\'t worry — we still have ___ minutes before the train leaves.', options:['a few','few','little'], correct:'a few', topic:'few-a-few', why:'"A few" means some (positive); "few" means almost none.' },
    { id:'b1_20', stem:'The teacher told us ___ quiet.', options:['to be','be','being'], correct:'to be', topic:'reported-commands', why:'Reported instructions use "tell + object + to-infinitive".' },
    { id:'b1_21', stem:'At 3 p.m. tomorrow we ___ over the Atlantic.', options:['will be flying','will have flown','have flown'], correct:'will be flying', topic:'future-continuous', why:'An action in progress at a future moment: will be flying.' },
    { id:'b1_22', stem:'I wish I ___ taller.', options:['were','am','will be'], correct:'were', topic:'wish-present', why:'Wishes about the present take past simple: I wish I were taller.' },
    { id:'b1_23', stem:'I need to ___ my hair cut before the wedding.', options:['get','make','do'], correct:'get', topic:'causative-get', why:'"Get something done" = arrange for someone to do it.' },
    { id:'b1_24', stem:'She looks ___ her little brother when her parents are out.', options:['after','for','at'], correct:'after', topic:'phrasal-look', why:'"Look after" means take care of.' },
    { id:'b1_25', stem:'I don\'t mind ___ up early.', options:['getting','get','to get'], correct:'getting', topic:'verb-gerund-mind', why:'"Mind" is followed by the gerund: mind getting up.' },
    { id:'b1_26', stem:'If we ___ more water, we would not have been so thirsty.', options:['had bought','would buy','had buy'], correct:'had bought', topic:'third-conditional', why:'Past regret: if + had + past participle. "Buy" becomes "bought".' },
    { id:'b1_27', stem:'Can you give me some ___ about the interview?', options:['advices','advice','advise'], correct:'advice', topic:'uncountable-advice', why:'"Advice" is a noun with no plural; "advise" is the verb.' },
    { id:'b1_28', stem:'I look forward to ___ from you.', options:['hear','hearing','be heard'], correct:'hearing', topic:'look-forward-ing', why:'In "look forward to", "to" is a preposition, so use -ing.' },
    { id:'b1_29', type:'choose', stem:'Which sentence is correct?', options:['If I went to Australia again, I would visit the reef.','If I would go to Australia again, I would visit the reef.','If I will go to Australia again, I would visit the reef.'], correct:'If I went to Australia again, I would visit the reef.', topic:'second-conditional', why:'No "would" or "will" in this if-clause: if + past, would + base form.' },
    { id:'b1_30', type:'choose', stem:'Which sentence is correct?', options:['If you touch a jellyfish, you can get stung.','If you touch a jellyfish, you can get stinged.','If you touch a jellyfish, you can be sting.'], correct:'If you touch a jellyfish, you can get stung.', topic:'irregular-participle', why:'"Sting" is irregular: sting, stung, stung.' },
    { id:'b1_31', type:'choose', stem:'Which sentence is correct?', options:['In week eight the team is very busy.','In week eight is the team very busy.','In week eight the team very busy is.'], correct:'In week eight the team is very busy.', topic:'word-order', why:'The subject still comes before the verb after a time phrase.' },
    { id:'b1_32', type:'spot', stem:'Which part has a mistake? "She is looking for a job who she can work with people."', options:['She is looking for a job','who','she can work with people.'], correct:'who', topic:'relative-where', why:'For a place or situation use "where": a job where she can …' },
    { id:'b1_33', type:'spot', stem:'Which part has a mistake? "If you drive more slow, you will see the kangaroos."', options:['If you drive','more slow,','you will see the kangaroos.'], correct:'more slow,', topic:'adverb-comparative', why:'A verb needs an adverb: drive more slowly.' },
  ],
  B2: [
    { id:'b2_01', stem:'When I arrived, the film ___ already ___.', options:['has … started','had … started','did … start'], correct:'had … started', topic:'past-perfect', why:'The earlier of two past actions takes the past perfect: had started.' },
    { id:'b2_02', stem:'If you had studied, you ___ the exam.', options:['would pass','had passed','would have passed'], correct:'would have passed', topic:'third-conditional', why:'Third conditional: if + past perfect, would have + past participle.' },
    { id:'b2_03', stem:'He said he ___ the next day.', options:['will come','would come','comes'], correct:'would come', topic:'reported-speech', why:'Reported speech shifts "will" back to "would".' },
    { id:'b2_04', stem:'That\'s the man ___ dog bit me.', options:['who','which','whose'], correct:'whose', topic:'relative-clauses', why:'Possession in a relative clause needs "whose" — the man\'s dog.' },
    { id:'b2_05', stem:'I wish I ___ harder when I was at school.', options:['studied','had studied','would study'], correct:'had studied', topic:'wish-past', why:'Wishes about the past take the past perfect: I wish I had studied.' },
    { id:'b2_06', stem:'By this time next year, I ___ my degree.', options:['will finish','will have finished','am finishing'], correct:'will have finished', topic:'future-perfect', why:'An action completed before a future point: will have finished.' },
    { id:'b2_07', stem:'She denied ___ the money.', options:['to take','taking','take'], correct:'taking', topic:'gerund-after-deny', why:'"Deny" is followed by the gerund: denied taking.' },
    { id:'b2_08', stem:'Had I known about the problem, I ___ you.', options:['would tell','had told','would have told'], correct:'would have told', topic:'inverted-conditional', why:'Inverted third conditional: Had I known … I would have told.' },
    { id:'b2_09', stem:'The report, ___ was due on Friday, is still unfinished.', options:['that','which','what'], correct:'which', topic:'non-defining-rel', why:'Non-defining relative clauses (with commas) take "which", not "that".' },
    { id:'b2_10', stem:'He ___ have left already — his car is gone.', options:['can','must','should'], correct:'must', topic:'modal-past-deduction', why:'"Must have" for a confident deduction about the past.' },
    { id:'b2_11', stem:'I regret ___ you that the position has been filled.', options:['to inform','informing','inform'], correct:'to inform', topic:'regret-to-do', why:'"Regret to do" = sorry to say now; "regret doing" = sorry about a past action.' },
    { id:'b2_12', stem:'I\'d rather you ___ that again.', options:['don\'t do','didn\'t do','won\'t do'], correct:'didn\'t do', topic:'would-rather', why:'"Would rather + subject" takes past simple: I\'d rather you didn\'t do.' },
    { id:'b2_13', stem:'It\'s high time we ___ about the future.', options:['think','thought','will think'], correct:'thought', topic:'its-time', why:'"It\'s (high) time" + past simple: it\'s time we thought.' },
    { id:'b2_14', stem:'The project is expected ___ by December.', options:['finishing','to be finished','being finished'], correct:'to be finished', topic:'passive-infinitive', why:'Passive infinitive after "expected": expected to be finished.' },
    { id:'b2_15', stem:'___ what happens, I\'ll support you.', options:['However','No matter','Despite'], correct:'No matter', topic:'no-matter', why:'"No matter what" = regardless of what; "however" needs an adjective/adverb after it.' },
    { id:'b2_16', stem:'If I had taken that job, I ___ in Berlin now.', options:['would live','would have lived','will live'], correct:'would live', topic:'mixed-conditional', why:'Mixed conditional: past condition, present result — would live.' },
    { id:'b2_17', stem:'That\'s the house ___ I grew up.', options:['where','which','that'], correct:'where', topic:'relative-adverbs', why:'Places take "where" (or "in which") — not "which" alone.' },
    { id:'b2_18', stem:'___ for the bus, he realized he had left his wallet at home.', options:['Running','Ran','Runs'], correct:'Running', topic:'participle-ing', why:'A simultaneous action uses the -ing participle: running for the bus.' },
    { id:'b2_19', stem:'It was my brother ___ broke the vase.', options:['who','which','whom'], correct:'who', topic:'cleft-sentences', why:'Cleft sentences about people use "It was … who".' },
    { id:'b2_20', stem:'You ___ the word up — I had just explained it.', options:['needn\'t have looked','mustn\'t have looked','shouldn\'t look'], correct:'needn\'t have looked', topic:'neednt-have', why:'"Needn\'t have done" = it was unnecessary.' },
    { id:'b2_21', stem:'It was ___ a boring film that I left early.', options:['such','so','too'], correct:'such', topic:'such-noun', why:'"Such" + a + noun: such a boring film; "so" takes just the adjective.' },
    { id:'b2_22', stem:'You\'ll fail the exam ___ you start revising soon.', options:['unless','if','until'], correct:'unless', topic:'unless', why:'"Unless" = if not: you\'ll fail if you don\'t start.' },
    { id:'b2_23', stem:'I\'d rather ___ at home tonight.', options:['stay','stayed','to stay'], correct:'stay', topic:'would-rather-inf', why:'"Would rather" + base form when there is no new subject: I\'d rather stay.' },
    { id:'b2_24', stem:'We ___ to leave at six, but the train was cancelled.', options:['were going','went','had been'], correct:'were going', topic:'future-in-past', why:'A past plan uses "was/were going to": we were going to leave.' },
    { id:'b2_25', stem:'He left the room without ___ goodbye.', options:['saying','to say','say'], correct:'saying', topic:'preposition-gerund', why:'After a preposition use the -ing form: without saying goodbye.' },
    { id:'b2_26', stem:'Who is responsible ___ booking the buses?', options:['of','for','to'], correct:'for', topic:'dependent-preposition', why:'We say "responsible for".' },
    { id:'b2_27', stem:'Please send me the report ___ Friday at the latest.', options:['until','by','to'], correct:'by', topic:'by-until', why:'A deadline takes "by"; "until" is for something that continues.' },
    { id:'b2_28', stem:'Without the insurance, the whole launch is ___ risk.', options:['in a','at','on'], correct:'at', topic:'fixed-phrases', why:'The fixed phrase is "at risk".' },
    { id:'b2_29', type:'choose', stem:'Which sentence is correct?', options:['Although the situation is difficult, we have found a solution.','Although the situation is difficult, but we have found a solution.','Despite the situation is difficult, we have found a solution.'], correct:'Although the situation is difficult, we have found a solution.', topic:'although-but', why:'Use "although" without "but"; "despite" cannot take a full clause.' },
    { id:'b2_30', type:'choose', stem:'Which sentence is correct?', options:['If I had read the signs, I would not have stood on the coral.','If I would have read the signs, I would not have stood on the coral.','If I had read the signs, I would not stood on the coral.'], correct:'If I had read the signs, I would not have stood on the coral.', topic:'third-conditional', why:'Third conditional: if + had + participle, would have + participle.' },
    { id:'b2_31', type:'choose', stem:'Which sentence is correct?', options:['I told my boss where I was going.','I told my boss where was I going.','I said my boss where I was going.'], correct:'I told my boss where I was going.', topic:'indirect-question', why:'Indirect questions keep statement word order, and "say" cannot take a person directly.' },
    { id:'b2_32', type:'spot', stem:'Which part has a mistake? "She should have been involved and should have approved the plan before he decide."', options:['She should have been involved and','should have approved','the plan before he decide.'], correct:'the plan before he decide.', topic:'past-agreement', why:'The story is in the past: before he decided.' },
    { id:'b2_33', type:'spot', stem:'Which part has a mistake? "We need to make a research before we sign the contract."', options:['We need to','make a research','before we sign the contract.'], correct:'make a research', topic:'collocation-research', why:'"Research" is uncountable and goes with "do": do some research.' },
  ],
  C1: [
    { id:'c1_01', stem:'Rarely ___ such a talented singer.', options:['I have heard','I heard','have I heard'], correct:'have I heard', topic:'inversion', why:'After negative adverbs like "rarely", subject and auxiliary invert: rarely have I heard.' },
    { id:'c1_02', stem:'___ the report, she sent it to her manager.', options:['Having finished','Being finished','To finish'], correct:'Having finished', topic:'participle-clause', why:'A perfect participle clause shows the first action was complete: having finished.' },
    { id:'c1_03', stem:'The teacher suggested that he ___ the essay again.', options:['writes','write','to write'], correct:'write', topic:'subjunctive', why:'After "suggest that", use the base subjunctive — "write", no -s.' },
    { id:'c1_04', stem:'___ it not for your help, I would have failed.', options:['If it was','Had','Were'], correct:'Were', topic:'formal-inversion', why:'Formal inversion replaces "if it were not for": were it not for.' },
    { id:'c1_05', stem:'Scarcely had I arrived ___ the phone rang.', options:['than','when','then'], correct:'when', topic:'correlatives', why:'The pair is "scarcely … when"; "than" belongs with "no sooner".' },
    { id:'c1_06', stem:'No sooner had I sat down ___ someone knocked on the door.', options:['when','than','that'], correct:'than', topic:'correlatives', why:'The pair is "no sooner … than"; "when" belongs with "scarcely/hardly".' },
    { id:'c1_07', stem:'Only after reading the report ___ the seriousness of the situation.', options:['I understood','did I understand','I did understand'], correct:'did I understand', topic:'inversion', why:'After "only after …" the main clause inverts: did I understand.' },
    { id:'c1_08', stem:'She had her car ___ at the garage.', options:['repair','repaired','repairing'], correct:'repaired', topic:'causative', why:'Causative "have something done": had her car repaired (by someone).' },
    { id:'c1_09', stem:'It ___ that the company will close next year.', options:['is said','says','is saying'], correct:'is said', topic:'impersonal-passive', why:'Impersonal passive for reporting: "it is said that …".' },
    { id:'c1_10', stem:'He ___ have taken the earlier train — he arrived too late.', options:['should','must','could'], correct:'should', topic:'modal-criticism', why:'"Should have done" expresses criticism of a past action: he should have taken it.' },
    { id:'c1_11', stem:'Little ___ he know what was about to happen.', options:['does','did','was'], correct:'did', topic:'inversion', why:'Inverted narrative: "little did he know" — past tense, inversion after "little".' },
    { id:'c1_12', stem:'The more you practise, ___ you become.', options:['better','the better','more better'], correct:'the better', topic:'double-comparative', why:'The correlative comparative: "the more … the better" — both need "the".' },
    { id:'c1_13', stem:'I\'d sooner you ___ mention this to anyone.', options:['don\'t','didn\'t','won\'t'], correct:'didn\'t', topic:'sooner', why:'"I\'d sooner + subject" takes past simple, like "I\'d rather": didn\'t mention.' },
    { id:'c1_14', stem:'It is essential that every employee ___ the training.', options:['attends','attend','will attend'], correct:'attend', topic:'subjunctive', why:'After "it is essential that", use the base subjunctive: attend, no -s.' },
    { id:'c1_15', stem:'Nowhere ___ such beautiful scenery as in Scotland.', options:['you will find','will you find','you find'], correct:'will you find', topic:'inversion', why:'Negative adverb fronting: "Nowhere will you find" — subject-auxiliary inversion.' },
    { id:'c1_16', stem:'The colleague ___ I was working had resigned.', options:['with whom','whom','who'], correct:'with whom', topic:'relative-preposition', why:'In formal English the preposition moves before the relative pronoun: with whom (or: whom I was working with).' },
    { id:'c1_17', stem:'___ by the critics, the play ran for a year.', options:['Praised','Praising','To praise'], correct:'Praised', topic:'participle-passive', why:'A passive meaning takes the past participle: praised by the critics.' },
    { id:'c1_18', stem:'Under no circumstances ___ the door to strangers.', options:['should you open','you should open','open you'], correct:'should you open', topic:'inversion-negative-fronting', why:'Negative fronting ("under no circumstances") forces inversion: should you open.' },
    { id:'c1_19', stem:'___ I to resign, the project would lose its lead developer.', options:['Were','Had','Should'], correct:'Were', topic:'were-to', why:'"Were I to …" is the formal form of "if I were to …".' },
    { id:'c1_20', stem:'___ hard he tried, he could not solve the equation.', options:['However','Whatever','Whichever'], correct:'However', topic:'concessive-however', why:'"However" + adjective: however hard he tried.' },
    { id:'c1_21', stem:'By June, she ___ at the company for twenty years.', options:['will have been working','will work','will be working'], correct:'will have been working', topic:'future-perf-cont', why:'Duration up to a future point: will have been working.' },
    { id:'c1_22', stem:'He didn\'t want to apologise, but I persuaded him ___.', options:['to','so','it'], correct:'to', topic:'ellipsis-to', why:'A repeated infinitive is reduced to "to": persuaded him to (apologise).' },
    { id:'c1_23', stem:'The president ___ to address the nation tonight.', options:['is','will be','would be'], correct:'is', topic:'be-to-formal', why:'Formal arrangements use "be + to-infinitive": the president is to address.' },
    { id:'c1_24', stem:'___ I admire his courage, I cannot support his methods.', options:['Much as','As much','How much'], correct:'Much as', topic:'much-as', why:'"Much as" = although (formal concession).' },
    { id:'c1_25', stem:'There is ___ point in arguing — the decision is final.', options:['little','a little','few'], correct:'little', topic:'quantifiers-formal', why:'"Little point" = almost no point; "a little" would mean some.' },
    { id:'c1_26', stem:'The client has not replied. I have ___ called him twice.', options:['nevertheless','therefore','on the other hand'], correct:'therefore', topic:'linkers-result', why:'The second action is a result, so "therefore"; the others signal contrast.' },
    { id:'c1_27', stem:'This delay ___ that more people will ask for refunds.', options:['insures','ensures','assures'], correct:'ensures', topic:'confusables-ensure', why:'"Ensure" = make certain; "insure" = buy insurance; "assure" needs a person.' },
    { id:'c1_28', stem:'We are short of time today, so let\'s ___ to the budget next week.', options:['circle back','carry out','come up'], correct:'circle back', topic:'business-phrasal', why:'"Circle back" means return to a topic later.' },
    { id:'c1_29', type:'choose', stem:'Which sentence is correct?', options:['I would appreciate it if you could let me know.','I would appreciate if you will let me know.','I will appreciate it, if you would let me know.'], correct:'I would appreciate it if you could let me know.', topic:'appreciate-it', why:'"Appreciate" needs "it" before an if-clause, with no comma and no "will".' },
    { id:'c1_30', type:'choose', stem:'Which sentence is correct?', options:['The client, who has not paid since May, is reviewing the contract.','The client, that has not paid since May, is reviewing the contract.','The client who has not paid since May, is reviewing the contract.'], correct:'The client, who has not paid since May, is reviewing the contract.', topic:'non-defining-relative', why:'Extra information takes two commas and "who", never "that".' },
    { id:'c1_31', type:'choose', stem:'Which sentence is correct?', options:['Someone has to be held accountable for the delay.','Someone has to be hold accountable for the delay.','Someone has to be held accountable of the delay.'], correct:'Someone has to be held accountable for the delay.', topic:'passive-accountable', why:'Passive "be held" (past participle), and the pattern is "accountable for".' },
    { id:'c1_32', type:'spot', stem:'Which part has a mistake? "Our team will do everything possible to prevent that the client leaves."', options:['Our team will','do everything possible to prevent that','the client leaves.'], correct:'the client leaves.', topic:'prevent-from', why:'The pattern is "prevent someone from doing": prevent the client from leaving.' },
    { id:'c1_33', type:'spot', stem:'Which part has a mistake? "I am writing to inform you about a problem which arose in the duration of the setup."', options:['I am writing to inform you','about a problem which','arose in the duration of the setup.'], correct:'arose in the duration of the setup.', topic:'during', why:'Use "during the setup"; "in the duration of" is not idiomatic.' },
  ]
};
var LEVEL_ORDER = ['A1','A2','B1','B2','C1'];

// ─── Reading part: two texts per level, all written for this site ──
// Five questions a text: three words in context (`word` is marked in the text),
// then two on meaning. `text` paragraphs are split on \n.
var DONT_KNOW = 'I don’t know';
var READING = {
  A1: [
    { id:'r_a1_1', title:'Mia’s Morning', text:'Mia gets up at seven o’clock. She is hungry, so she eats bread and cheese in the kitchen. Her brother Ben is still in bed. He is always late.\nMia puts her lunch in her bag and walks to the bus stop. It is cold today, so she wears a hat. The bus comes at eight. Ben runs to the bus stop, but the bus is gone. Now he has to walk.', qs:[
      { id:'r_a1_1_1', word:'hungry', options:['She wants to eat.','She wants to sleep.','She wants to drink.','She wants to play.'], correct:'She wants to eat.', why:'She is hungry, so she eats bread and cheese.' },
      { id:'r_a1_1_2', word:'late', options:['after the right time','before the right time','at the right time','for a short time'], correct:'after the right time', why:'Ben comes to the bus stop after the bus has gone.' },
      { id:'r_a1_1_3', word:'wears', options:['has on her head','has in her bag','buys in a shop','gives to a friend'], correct:'has on her head', why:'You wear clothes on your body. A hat goes on your head.' },
      { id:'r_a1_1_4', stem:'Why does Ben walk?', options:['He misses the bus.','He likes walking.','The bus is full.','He has no money.'], correct:'He misses the bus.', why:'Ben runs to the bus stop, but the bus is gone.' },
      { id:'r_a1_1_5', stem:'Where does Mia eat her bread and cheese?', options:['at home','on the bus','at school','at the bus stop'], correct:'at home', why:'She eats in the kitchen.' } ] },
    { id:'r_a1_2', title:'The New Neighbours', text:'There is a new family in the house next to Tom. They have a small garden and a big black dog. The dog is friendly, but it is very loud. At night Tom can’t sleep.\nOn Saturday Tom goes to the house. A girl opens the door. “Hello, I’m Lena,” she says. “Is it our dog? I am sorry!” Now the dog sleeps inside, and Tom and Lena walk it every day after school.', qs:[
      { id:'r_a1_2_1', word:'friendly', options:['nice to people','afraid of people','angry with people','bigger than people'], correct:'nice to people', why:'A friendly dog likes people and is nice to them.' },
      { id:'r_a1_2_2', word:'loud', options:['It makes a lot of noise.','It eats a lot of food.','It runs very fast.','It sleeps all day.'], correct:'It makes a lot of noise.', why:'The dog is loud, so Tom can’t sleep at night.' },
      { id:'r_a1_2_3', word:'inside', options:['in the house','in the garden','on the street','at Tom’s school'], correct:'in the house', why:'“Inside” means in a building, not outdoors.' },
      { id:'r_a1_2_4', stem:'Why does Tom go to the house?', options:['He can’t sleep because of the dog.','He wants to buy the dog.','He wants to see the garden.','He is a friend of Lena’s brother.'], correct:'He can’t sleep because of the dog.', why:'The dog is loud, and Tom can’t sleep at night.' },
      { id:'r_a1_2_5', stem:'What do Tom and Lena do after school?', options:['They go out with the dog.','They watch TV.','They work in the garden.','They do their homework.'], correct:'They go out with the dog.', why:'Tom and Lena walk the dog every day after school.' } ] }
  ],
  A2: [
    { id:'r_a2_1', title:'A Lost Phone', text:'Last Friday Sara took the train to visit her aunt. When she arrived, she noticed that her phone was missing. She was worried because all her photos were on it.\nHer aunt called the number, and an old man answered. He had found the phone on a seat and wanted to return it. They met at the station café an hour later. Sara thanked him and offered him ten euros, but he refused. “Just buy me a coffee,” he said with a smile. They talked until his train left.', qs:[
      { id:'r_a2_1_1', word:'noticed', options:['saw that something was true','forgot something important','asked someone a question','told someone a secret'], correct:'saw that something was true', why:'To notice something is to see it or become aware of it.' },
      { id:'r_a2_1_2', word:'return', options:['give back','keep','sell','repair'], correct:'give back', why:'The man wanted Sara to have her phone again.' },
      { id:'r_a2_1_3', word:'refused', options:['said no','said yes','said thank you','said nothing'], correct:'said no', why:'He did not take the money. He asked for a coffee.' },
      { id:'r_a2_1_4', stem:'How did Sara get her phone back?', options:['She met the man who found it.','Her aunt found it at home.','The train company sent it.','She found it on her seat.'], correct:'She met the man who found it.', why:'They met at the station café an hour later.' },
      { id:'r_a2_1_5', stem:'What did the man want from Sara?', options:['a drink','some money','a photo','a train ticket'], correct:'a drink', why:'He said: “Just buy me a coffee.”' } ] },
    { id:'r_a2_2', title:'The Cooking Club', text:'Our school started a cooking club in September. At first only four people joined, and our first soup was awful. It was much too salty, and nobody could finish it. But we practised every week, and slowly our food got better.\nIn December we invited our parents to dinner. We prepared three dishes, and we were all nervous. My father hardly ever eats vegetables, but he asked for more. Now the club is full, and new members have to wait until summer.', qs:[
      { id:'r_a2_2_1', word:'awful', options:['very bad','very hot','very cheap','very healthy'], correct:'very bad', why:'The soup was too salty, and nobody could finish it.' },
      { id:'r_a2_2_2', word:'nervous', options:['worried about what might happen','tired after a lot of work','bored because it took so long','angry with the other people'], correct:'worried about what might happen', why:'They did not know if their parents would like the food.' },
      { id:'r_a2_2_3', word:'hardly ever', options:['almost never','almost always','once a day','only at school'], correct:'almost never', why:'“Hardly ever” means very, very rarely.' },
      { id:'r_a2_2_4', stem:'What happened to the club?', options:['It became popular.','It moved to another school.','It lost most of its members.','It stopped after the dinner.'], correct:'It became popular.', why:'Only four people joined at first, and now the club is full.' },
      { id:'r_a2_2_5', stem:'What do we learn about the father?', options:['He enjoyed the food.','He cooked one of the dishes.','He left the dinner early.','He wanted meat, not vegetables.'], correct:'He enjoyed the food.', why:'He hardly ever eats vegetables, but he asked for more.' } ] }
  ],
  B1: [
    { id:'r_b1_1', title:'The Repair Café', text:'Once a month, the old library in our town turns into a repair café. People bring broken lamps, radios and chairs, and volunteers help to fix them for free. The organiser, Nadia, got the idea when her toaster broke. A new one would have cost less than the repair, and she thought that was ridiculous.\nNot everything can be saved, of course. About a third of the things still end up in the bin. Nadia doesn’t mind. What matters to her is that visitors learn to open a machine and look inside instead of giving up immediately. Some of them have since become volunteers themselves.', qs:[
      { id:'r_b1_1_1', word:'volunteers', options:['people who work without pay','people who sell used things','people who work in a library','people who are learning a job'], correct:'people who work without pay', why:'They help “for free”.' },
      { id:'r_b1_1_2', word:'ridiculous', options:['not sensible at all','very generous','completely normal','difficult to explain'], correct:'not sensible at all', why:'Nadia thinks it makes no sense that a repair costs more than a new toaster.' },
      { id:'r_b1_1_3', word:'giving up', options:['stopping trying','paying more','asking for help','starting again'], correct:'stopping trying', why:'If you give up, you stop trying to do something.' },
      { id:'r_b1_1_4', stem:'What is most important to Nadia?', options:['People try to repair things.','Every object is saved.','The library earns some money.','New machines become cheaper.'], correct:'People try to repair things.', why:'What matters to her is that visitors learn to open a machine and look inside.' },
      { id:'r_b1_1_5', stem:'What have some visitors done?', options:['They have started to help others.','They have bought new machines.','They have opened their own cafés.','They have complained about the results.'], correct:'They have started to help others.', why:'Some of them have become volunteers themselves.' } ] },
    { id:'r_b1_2', title:'Night Shift', text:'When Daniel started working nights at the bakery, his friends felt sorry for him. He had to get up at midnight, and he missed most of their parties. What they didn’t realise was how much he enjoyed it. The streets were silent when he cycled to work, and by four the whole building smelled of fresh bread.\nLast month his boss offered him a day shift with the same pay. Everyone assumed he would accept. Daniel thought about it over the weekend and turned it down. He finishes at eight, sleeps until the early afternoon and still has hours of daylight to himself.', qs:[
      { id:'r_b1_2_1', word:'realise', options:['understand a fact','change a plan','tell a friend','tell a lie'], correct:'understand a fact', why:'His friends did not know or understand that he enjoyed the job.' },
      { id:'r_b1_2_2', word:'assumed', options:['believed without checking','wanted very much','said in public','found out later'], correct:'believed without checking', why:'Everyone thought he would say yes, but nobody knew.' },
      { id:'r_b1_2_3', word:'turned it down', options:['said no to the offer','asked for more money','waited a little longer','told all his friends'], correct:'said no to the offer', why:'To turn down an offer is to say no to it.' },
      { id:'r_b1_2_4', stem:'Why does Daniel keep the night shift?', options:['The hours suit him.','It is better paid.','His boss needs him at night.','He can go to more parties.'], correct:'The hours suit him.', why:'He enjoys the quiet nights and has free time in daylight. The pay is the same.' },
      { id:'r_b1_2_5', stem:'What did his friends think at first?', options:['His job was hard on him.','His job was well paid.','He was a lazy person.','He would soon be the boss.'], correct:'His job was hard on him.', why:'They felt sorry for him.' } ] }
  ],
  B2: [
    { id:'r_b2_1', title:'Four Days', text:'When the software firm announced a four-day week, critics predicted that deadlines would slip and customers would complain. Twelve months on, the results are more subtle. Sales have held steady, and sick leave has fallen sharply. Yet the change has come at a price. To squeeze the same work into fewer hours, teams have cut back on informal conversation, and newer employees say they find it harder to get advice.\nManagers have begun to address this by keeping one morning a week free of meetings. Staff are reluctant to return to the old pattern, but few would now describe the scheme as a simple win. Its success, they argue, depends less on the number of days than on what people stop doing.', qs:[
      { id:'r_b2_1_1', word:'subtle', options:['not obvious or simple','worse than expected','easy to measure','kept secret'], correct:'not obvious or simple', why:'The results are neither a clear success nor a clear failure.' },
      { id:'r_b2_1_2', word:'address', options:['try to deal with','write about','refuse to discuss','blame others for'], correct:'try to deal with', why:'To address a problem is to start working on it.' },
      { id:'r_b2_1_3', word:'reluctant', options:['not willing','not allowed','very keen','well prepared'], correct:'not willing', why:'Staff do not want to go back to the old pattern.' },
      { id:'r_b2_1_4', stem:'What problem has the four-day week caused?', options:['New staff get less informal help.','Customers complain about late work.','More employees are off sick.','The firm is selling less.'], correct:'New staff get less informal help.', why:'Newer employees say they find it harder to get advice.' },
      { id:'r_b2_1_5', stem:'According to staff, what makes the scheme work?', options:['dropping unnecessary tasks','adding more meetings','working longer days','hiring experienced people'], correct:'dropping unnecessary tasks', why:'Success depends “on what people stop doing”.' } ] },
    { id:'r_b2_2', title:'The Map in the Attic', text:'The map had been lying in the attic for decades before Helen came across it. At first glance it was worthless: a faded sketch of the village, stained with coffee and torn along one edge. What caught her attention was a narrow path that no longer existed. It ran straight from the church to the river, crossing land that a developer was about to build on. If the path had once been public, the plans might have to be altered.\nThe local archive was sceptical, since anybody could have drawn the map. Helen was undeterred. She spent the winter going through old letters, and in March she found one that mentioned “the usual walk to the water”. It wasn’t proof, but it was enough to delay the project.', qs:[
      { id:'r_b2_2_1', word:'came across', options:['found by chance','threw away','searched for','paid for'], correct:'found by chance', why:'To come across something is to find it without looking for it.' },
      { id:'r_b2_2_2', word:'sceptical', options:['doubtful','excited','offended','unaware'], correct:'doubtful', why:'The archive was not convinced, because anybody could have drawn the map.' },
      { id:'r_b2_2_3', word:'undeterred', options:['still determined to continue','deeply disappointed','unsure what to do next','unable to understand why'], correct:'still determined to continue', why:'The archive’s doubts did not stop her. She searched all winter.' },
      { id:'r_b2_2_4', stem:'Why did the path matter?', options:['It could affect the building plans.','It was the quickest way to the church.','It showed who had drawn the map.','It made the map worth a lot of money.'], correct:'It could affect the building plans.', why:'If the path had been public, the plans might have to be altered.' },
      { id:'r_b2_2_5', stem:'What did the letter achieve?', options:['It gained time but settled nothing.','It proved that the path was public.','It showed that the map was false.','It ended the project for good.'], correct:'It gained time but settled nothing.', why:'It wasn’t proof, but it was enough to delay the project.' } ] }
  ],
  C1: [
    { id:'r_c1_1', title:'The Expert’s Blind Spot', text:'Expertise is usually regarded as an unqualified advantage, yet in teaching it can become a liability. The more fluent we are in a skill, the less aware we become of the steps it involves. Ask an experienced driver how to change gear and the account will be oddly sparse; decisions that once demanded full attention have sunk below the surface. Novices, meanwhile, are left to infer what has been omitted, and tend to blame themselves when they cannot.\nNone of this means that beginners make better teachers. What it does suggest is that experts need to recover a perspective they have lost, and that doing so takes deliberate effort. Watching a learner fail, patiently and without stepping in, may be the most instructive thing they can do.', qs:[
      { id:'r_c1_1_1', word:'unqualified', options:['complete, without any limits','lacking official training','open to serious doubt','lasting only a short time'], correct:'complete, without any limits', why:'Here “unqualified” means total: an advantage with no “but”. It does not mean “without a qualification”.' },
      { id:'r_c1_1_2', word:'liability', options:['a disadvantage','a legal contract','a rare talent','a reliable method'], correct:'a disadvantage', why:'“Yet” signals the contrast with “advantage”.' },
      { id:'r_c1_1_3', word:'infer', options:['work out from clues','write down in detail','ask about directly','accept without question'], correct:'work out from clues', why:'Novices must guess the missing steps from what they are told.' },
      { id:'r_c1_1_4', stem:'What is the writer’s main point?', options:['Experts often leave out steps without noticing.','Beginners should be taught by other beginners.','Experienced drivers make poor teachers.','Learners should take less responsibility.'], correct:'Experts often leave out steps without noticing.', why:'The more fluent we are, the less aware we are of the steps.' },
      { id:'r_c1_1_5', stem:'What does the writer recommend to experts?', options:['observing mistakes without helping at once','explaining every step more slowly','learning a completely new skill','correcting errors as early as possible'], correct:'observing mistakes without helping at once', why:'“Watching a learner fail, patiently and without stepping in …”' } ] },
    { id:'r_c1_2', title:'The Dark Square', text:'When the restorers unveiled the chapel ceiling, the reaction was anything but unanimous. Some visitors were enthralled by colours that had lain beneath centuries of soot. Others were dismayed, insisting that the gloom they had grown up with was an integral part of the work. The restorers conceded that both camps had a point. Any cleaning is irreversible, and what one generation dismisses as dirt the next may regard as evidence.\nFor that reason they had left a small dark square untouched in one corner, ostensibly for future researchers. Privately, one of them admitted to another motive: the patch spared them from having to argue. Anyone who doubted that the work had been necessary needed only to look up.', qs:[
      { id:'r_c1_2_1', word:'unanimous', options:['shared by everybody','expressed in anger','expected in advance','reported in public'], correct:'shared by everybody', why:'Some visitors loved it and others did not, so the reaction was not unanimous.' },
      { id:'r_c1_2_2', word:'conceded', options:['admitted','denied','proved','complained'], correct:'admitted', why:'To concede a point is to accept that the other side is partly right.' },
      { id:'r_c1_2_3', word:'ostensibly', options:['according to the stated reason','as the result of an accident','without official permission','at considerable expense'], correct:'according to the stated reason', why:'The official reason was research. The next sentence gives the private one.' },
      { id:'r_c1_2_4', stem:'Why were some visitors unhappy?', options:['They felt the darkness belonged to the work.','They thought the new colours were wrong.','They believed the soot had harmed the ceiling.','They had not been told about the plans.'], correct:'They felt the darkness belonged to the work.', why:'They saw the gloom as “an integral part of the work”.' },
      { id:'r_c1_2_5', stem:'What was the unofficial purpose of the dark square?', options:['to show how much the cleaning had changed','to hide a mistake made by the restorers','to mark the place where work would continue','to please the visitors who liked the gloom'], correct:'to show how much the cleaning had changed', why:'Anyone who doubted the work could compare the square with the rest.' } ] }
  ]
};


var LEVELS = [
  { code:'C1', name:'Advanced',
    text:'You handle complex grammar like inversion and participle clauses. Keep pushing with the hardest material on the site.',
    links:[
      ['quiz-grammar-hardest.html','Grammar Quiz — Hardest'],
      ['abitur-activities.html','Abitur exam practice'],
      ['uni-activities.html','University & academic English']
    ]},
  { code:'B2', name:'Upper intermediate',
    text:'Your grammar is solid, including past perfect and third conditional. Time to polish the advanced structures.',
    links:[
      ['quiz-grammar-hard.html','Grammar Quiz — Hard'],
      ['themen/if-saetze.html','Conditionals — explanation & exercises'],
      ['themen/passiv.html','Passive — explanation & exercises']
    ]},
  { code:'B1', name:'Intermediate',
    text:'You have a good base: present perfect, passive and second conditional are on their way. Strengthen them now.',
    links:[
      ['quiz-grammar-medium.html','Grammar Quiz — Medium'],
      ['themen/present-perfect.html','Present perfect — explanation & exercises'],
      ['themen/gerund-infinitiv.html','Gerund or infinitive — explanation & exercises']
    ]},
  { code:'A2', name:'Elementary',
    text:'The basics are there. Focus on past tenses, comparatives and articles — they carry you to the next level.',
    links:[
      ['themen/simple-past.html','Simple past — explanation & exercises'],
      ['quiz-grammar-easy.html','Grammar Quiz — Easy'],
      ['themen/present-tenses.html','Present tenses — explanation & exercises']
    ]},
  { code:'A1', name:'Beginner',
    text:'Start with the foundations: present tenses, to be and basic word order. Small daily practice beats long rare sessions.',
    links:[
      ['themen/present-tenses.html','Present tenses — explanation & exercises'],
      ['quiz-grammar-easy.html','Grammar Quiz — Easy'],
      ['themen/index.html','All grammar topics']
    ]}
];

var QUESTIONS = {};   // id → { q, level }
LEVEL_ORDER.forEach(function(l) {
  POOL[l].forEach(function(q) { QUESTIONS[q.id] = { q: q, level: l }; });
  READING[l].forEach(function(t) {
    t.qs.forEach(function(q) { QUESTIONS[q.id] = { q: q, level: l, text: t.title }; });
  });
});

// Validates the page's { level, answers: [[id, selected], ...] } against the
// pool. Returns null for anything the page itself would never send.
function scoreAnswers(data) {
  var level = null;
  LEVELS.forEach(function(lv) { if (lv.code === data.level) level = lv; });
  var answers = data.answers;
  if (!level || !Array.isArray(answers) || answers.length < 1 || answers.length > 30) return null;

  var seen = {}, items = [], correct = 0, per = {};
  LEVEL_ORDER.forEach(function(l) { per[l] = { correct: 0, total: 0 }; });
  for (var i = 0; i < answers.length; i++) {
    var a = answers[i];
    var entry = Array.isArray(a) && QUESTIONS.hasOwnProperty(a[0]) ? QUESTIONS[a[0]] : null;
    if (!entry || seen[a[0]] || (a[1] !== DONT_KNOW && entry.q.options.indexOf(a[1]) === -1)) return null;
    seen[a[0]] = true;
    var ok = a[1] === entry.q.correct;
    if (ok) correct++;
    per[entry.level].total++;
    if (ok) per[entry.level].correct++;
    items.push({ q: entry.q, text: entry.text, level: entry.level, selected: a[1], correct: ok });
  }
  var breakdown = LEVEL_ORDER.filter(function(l) { return per[l].total > 0; })
    .map(function(l) { return l + ': ' + per[l].correct + '/' + per[l].total; }).join(', ');
  return { level: level, items: items, score: correct + ' / ' + items.length, breakdown: breakdown };
}

// Same as fillGaps() in level-test.html: two-gap answers are "had … started".
function fillGaps(stem, answer) {
  var parts = answer.split(' … ');
  var i = 0;
  return stem.replace(/___/g, function() { return parts[i++] || ''; });
}

function sendFeedback(email, r) {
  var mistakes = r.items.filter(function(it) { return !it.correct; }).map(function(it) {
    return '[' + it.level + '] ' + (it.text ? 'Reading: ' + it.text + '\n   ' + (it.q.stem || 'What does “' + it.q.word + '” mean in this text?') : fillGaps(it.q.stem, it.q.correct))
      + (it.q.type || it.text ? '\n   ' + (it.q.type === 'spot' ? 'Mistake' : 'Correct') + ': ' + it.q.correct : '')
      + '\n   You chose: ' + it.selected + '\n   ' + it.q.why;
  }).join('\n\n');
  var links = r.level.links.map(function(l) {
    return l[1] + ': https://activities.englishonline.training/' + l[0];
  }).join('\n');
  var body = 'Your English level test result\n\n'
    + 'Estimated level: ' + r.level.code + ' — ' + r.level.name + '\n'
    + 'Score: ' + r.score + '\n'
    + 'By level: ' + r.breakdown + '\n\n'
    + r.level.text + '\n\n'
    + (mistakes ? 'Questions you missed:\n\n' + mistakes + '\n\n' : 'You made no mistakes — well done!\n\n')
    + 'Exercises to work on next:\n' + links + '\n\n'
    + 'This is an estimate from grammar and reading, not a full exam. Speaking, listening and writing also count towards your CEFR level.\n\n'
    + 'EnglishOnline.training — https://activities.englishonline.training/level-test.html';
  MailApp.sendEmail({ to: email, subject: 'Your English level test feedback', body: body, name: 'EnglishOnline.training' });
}
