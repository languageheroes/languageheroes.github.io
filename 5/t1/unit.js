// All content of the Theme 1 online page.
window.UNIT={
id:'lh5-t1',book:'Language Heroes 5',name:'Theme 1',title:'School Life',
open:['noah-2', 'ela-1', 'leo-1', 'emma-2', 'sofia-9'],props:['chess', 'palette', 'guitar', 'masks', 'microscope'], // cover:'open-t1' takes their place when the book's opening picture is ready
intro:'Coach Davis counts the students. Twenty-three, twenty-four … One student isn’t here! She’s new and she’s lost. Play five games, win five stars and find out: where is she from?',
heroes:[
 {id:'noah',face:'noah-9',name:'Noah',power:'Eagle Eye',color:'#0B7FB5',game:'match',title:'Picture pairs',how:'Find the pictures and their words.',clue:'I can see a small flag on her bag. It’s red and white.'},
 {id:'ela',face:'ela-9',name:'Ela',power:'Word Wizard',color:'#7B2D8E',game:'spell',title:'Magic letters',how:'Tap the letters and spell the words.',clue:'I can understand her! She says, “I don’t know the way.”'},
 {id:'leo',face:'leo-1',name:'Leo',power:'Speed Star',color:'#2A8A37',game:'clock',title:'Fast gaps',how:'Choose the missing word. You have got 60 seconds!',clue:'There isn’t a star on her flag.'},
 {id:'emma',face:'emma-1',name:'Emma',power:'Super Voice',color:'#D1006F',game:'order',title:'Say it right',how:'Put the words in order.',clue:'There isn’t a leaf on her flag.'},
 {id:'sofia',face:'sofia-1',name:'Sofia',power:'Star Actor',color:'#B85C00',game:'reply',title:'What’s my line?',how:'Read the scene. Choose the best answer.',clue:'In her country, students have got special indoor shoes for school.'}],
mystery:{pics:1,q:'Where is the lost student from?',o:[['flag-ca','Canada'],['flag-tr','Türkiye'],['flag-jp','Japan'],['flag-br','Brazil']],a:'flag-jp',end:'key',
 yes:'You’ve got it! She’s Aiko and she’s from Japan. She isn’t lost now. She’s with the heroes!',more:'Look! Mr Baker has got an old key for the heroes. Which door is it for?',no:'Look at the clues again. What is on the flag?'},
audio:[],   // when the recordings are ready: ['audio/T1.1.mp3','Track T1.1','School clubs']
videos:[],  // when the videos are ready: ['https://youtu.be/...','To be, a / an / the']
words:[['chess','Chess Club'],['palette','Art Club'],['clapper','Film Club'],['herb','Environment Club'],['robot','Technology Club'],['masks','Drama Club'],['guitar','Music Club'],['microscope','Science Club'],['key','an old key'],['flag-tr','Türkiye'],['flag-gb','the UK'],['flag-jp','Japan'],['flag-br','Brazil'],['flag-ca','Canada'],['flag-az','Azerbaijan'],['flag-it','Italy'],['shh','Be quiet!'],['nophone','No phones!']],
spell:[['chess','chess'],['guitar','guitar'],['robot','robot'],['key','key'],['masks','drama'],['microscope','science'],['flag-jp','Japan'],['flag-br','Brazil'],['flag-ca','Canada'],['flag-it','Italy']],
speed:[['___ is that girl? — She’s Aiko.','Who','What','Where'],['___ is the canteen? — It’s next to the gym.','Where','Who','What'],['___ is in your bag? — A book and a ball.','What','Where','Who'],['___ are you from? — I’m from Spain.','Where','Who','What'],['___ is your name? — I’m Tom.','What','Where','Who'],['___ is your coach? — Coach Davis.','Who','What','Where'],['It’s ___ interesting club.','an','a','are'],['Noah has got ___ camera.','a','an','is'],['She has got ___ orange bag.','an','a','am'],['There is a cat here. ___ cat is black.','The','A','An'],['I ___ in the Film Club.','am','is','are'],['Pedro ___ from Brazil.','is','are','am'],['We ___ a very good team.','are','is','am'],['My friends ___ late.','aren’t','isn’t','am not'],['Leo ___ in the library.','isn’t','aren’t','am not'],['You ___ run in the corridor.','mustn’t','aren’t','isn’t'],['Do you like ___?','drawing','draw','draws'],['___ touch the old door!','Don’t','Doesn’t','Isn’t'],['Does Ela like ___?','dancing','dances','dance'],['Can I ___ the club?','join','joins','joining']],
order:['Where are you from?','I’m a new student here.','You mustn’t run in the corridor.','Do you like playing chess?','Don’t use your phone in class!','Who is your favourite teacher?','She isn’t in the Drama Club.','We can’t eat in the lab.','Does he like taking photos?','The canteen is next to the hall.'],
reply:[
 ['ela-1','Nice to meet you!',['Nice to meet you, too!','No, thanks!','I’m in the gym.']],
 ['green','Welcome to our school! Where are you from?',['I’m from Canada.','I’m in the hall.','I’m eleven.']],
 ['noah-1','Can I join your club?',['Of course!','Excuse me!','Yes, you are.']],
 ['johnson','How do you spell your name?',['T, O, M.','I’m Tom.','He’s my friend.']],
 ['davis','Line up, please!',['OK, Coach!','It’s a line.','I like lines.']],
 ['sofia-7','Do you like acting?',['Yes, I do. It’s fun!','Yes, I am.','Yes, you can.']],
 ['baker','Stop! You mustn’t run here.',['Sorry, Mr Baker!','You’re welcome!','Good morning!']],
 ['emma-7','Who is that man on the stage?',['He’s the headteacher.','It’s the hall.','He’s from the UK.']],
 ['leo-9','Come with me! Let’s play football.',['No, thanks! I’m tired.','No, it isn’t.','At three o’clock.']],
 ['ela-2','What’s your favourite club?',['Art Club. I love drawing!','In the art room.','Mrs Green is.']]],
test:[
{name:'Rising Hero',q:[
 {pic:'chess',q:'Which club is this?',o:['Chess Club','Film Club','Music Club'],a:0},
 {pic:'flag-br',q:'Which country is this?',o:['Italy','Brazil','Japan'],a:1},
 {q:'We eat lunch in the ___.',o:['library','office','canteen'],a:2},
 {q:'I ___ a student.',o:['am','is','are'],a:0},
 {q:'Emma eats ___ apple every day.',o:['a','an','are'],a:1},
 {q:'“I help you find books.” Who is it?',o:['the coach','the cook','the librarian'],a:2},
 {pic:'nophone',q:'What does the sign say?',o:['Don’t use your phone!','Don’t run!','Be quiet!'],a:0},
 {q:'A: “___ are you from?”  B: “I’m from Türkiye.”',o:['Who','Where','What'],a:1},
 {q:'A: “Nice to meet you!”  B: “___”',o:['No, thanks!','Excuse me!','You too!'],a:2},
 {q:'We draw and paint pictures in ___.',o:['Art Club','Drama Club','Science Club'],a:0}]},
{name:'Super Hero',q:[
 {q:'A: “___ is the headteacher?”  B: “Mr Khan is.”',o:['Where','Who','What'],a:1},
 {q:'Leo and Noah ___ in the lab. They’re on the sports field.',o:['isn’t','am not','aren’t'],a:2},
 {q:'“Don’t shout!” is the same as “___”',o:['You mustn’t shout.','You can shout.','You like shouting.'],a:0},
 {q:'A: “Does Sofia like acting?”  B: “___”',o:['Yes, she is.','Yes, she does.','Yes, she can.'],a:1},
 {q:'He opens the doors and repairs things. He’s the ___.',o:['secretary','cook','caretaker'],a:2},
 {q:'There’s a card on the desk. ___ card has got a star on it.',o:['The','A','An'],a:0},
 {q:'We plant trees and clean the park. Which club are we in?',o:['Technology Club','Environment Club','Folk Dance Club'],a:1},
 {q:'A: “___”  B: “A, I, K, O.”',o:['What is your name?','Who is Aiko?','How do you spell your name?'],a:2},
 {q:'Do you like ___ photos?',o:['taking','take','takes'],a:0},
 {q:'“Put on your goggles, please!” Where are the students?',o:['in the canteen','in the science lab','in the office'],a:1}]},
{name:'Language Hero',q:[
 {text:'My name is Marta and I’m from Spain. I’m in the Folk Dance Club. We meet in the hall on Tuesdays. There are twelve students in our club. We dance for one hour. You must wear soft shoes and you mustn’t be late!',q:'Where does the club meet?',o:['on Tuesdays','in Spain','in the hall'],a:2},
 {text:'My name is Marta and I’m from Spain. I’m in the Folk Dance Club. We meet in the hall on Tuesdays. There are twelve students in our club. We dance for one hour. You must wear soft shoes and you mustn’t be late!',q:'Which question can you NOT answer?',o:['Who is the teacher?','How many students are there?','What is Marta’s club?'],a:0},
 {q:'A: “Is Pedro from Italy?”  B: “___ He’s from Brazil.”',o:['No, he doesn’t.','No, he isn’t.','No, he can’t.'],a:1},
 {q:'Which sentence is correct?',o:['It’s an uniform.','It’s an club.','It’s an old school.'],a:2},
 {q:'You are new. You want to be in the Music Club. What do you say?',o:['Can I join the club?','Line up, please!','How do you spell it?'],a:0},
 {q:'Which one is NOT a rule?',o:['Be kind!','I’m in the hall.','You mustn’t eat here.'],a:1},
 {q:'Ela likes ___ and writing stories.',o:['reads','read','reading'],a:2},
 {q:'A: “Can I speak to the headteacher, please?”  B: “Yes. He’s in ___.”',o:['the office','a office','office'],a:0},
 {q:'Tom likes drama, ___ he doesn’t like wearing costumes.',o:['and','but','an'],a:1},
 {q:'A: “___?”  B: “Yes, I do. I play with my grandad every weekend.”',o:['Are you a chess player','Where is the Chess Club','Do you like playing chess'],a:2}]}],
write:[
{name:'Rising Hero',q:[
 {pic:'flag-jp',q:'Which country is this? Write the word.',a:['Japan','it’s Japan','it is Japan']},
 {pic:'guitar',q:'What is this? Write the word.',a:['a guitar','guitar','it’s a guitar','it is a guitar']},
 {q:'Write am, is or are: We ______ in the hall.',a:['are','we are in the hall']},
 {q:'Write a, an or the: It’s ______ interesting idea.',a:['an','it’s an interesting idea','it is an interesting idea']},
 {q:'Complete: Do you like ______? (swim)',a:['swimming','do you like swimming']},
 {q:'Write about you: Where are you from?',free:'I’m from Türkiye.'}]},
{name:'Super Hero',q:[
 {q:'Put in order: your / who / teacher / is',a:['who is your teacher','who’s your teacher']},
 {q:'Put in order: phone / can’t / your / you / use',a:['you can’t use your phone','you cannot use your phone']},
 {q:'Write the rule with You mustn’t: Don’t run in the corridor.',a:['you mustn’t run in the corridor','you must not run in the corridor']},
 {q:'Write the negative: He is in the library.',a:['he isn’t in the library','he is not in the library','he’s not in the library']},
 {q:'It’s your first day at Chess Club. You want to be a member. What do you ask?',a:['can I join the club','can I join','can I join your club','can I join the Chess Club','can I join Chess Club']},
 {q:'Write about you: What is your favourite club? Why?',free:'My favourite club is Art Club because I love drawing.'}]},
{name:'Language Hero',q:[
 {q:'Write the question. — “______?”  — “I’m from Canada.”',a:['where are you from']},
 {q:'Write the short answer. — “Does Leo like singing?”  — “No, ______.”',a:['he doesn’t','no, he doesn’t','he does not','no, he does not']},
 {q:'Complete with a, an or the: I’ve got a key. ______ key is very old.',a:['the','the key is very old']},
 {q:'Write the question: she / like / dance / ?',a:['does she like dancing']},
 {q:'Write two rules for the science lab.',free:'You mustn’t eat in the lab. Put on your goggles!'},
 {q:'Write three sentences about your school. Write about people and places.',free:'My school is big and it has got a nice library. Our headteacher is very friendly. My favourite place is the sports field because I like playing football.'}]}],
sheets:[['LH5-Theme1-Test1.pdf','Rising Hero','Clubs, countries and easy rules'],['LH5-Theme1-Test2.pdf','Super Hero','Questions, rules and reading'],['LH5-Theme1-Test3.pdf','Language Hero','Longer texts and your own sentences']]
};
