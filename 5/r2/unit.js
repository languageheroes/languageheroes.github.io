// All content of the Revision 2 online page.
window.UNIT={
id:'lh5-r2',book:'Language Heroes 5',name:'Revision 2',title:'The Seaside Trip',
open:['emma-9', 'leo-9', 'ela-9', 'sofia-1', 'noah-1'],props:['sun', 'boat', 'crab', 'beach'], // cover:'open-r2' takes their place when the book's opening picture is ready
intro:'The heroes are at Sandy Bay. Noah can see a plastic bag in the sea, and there’s an animal in it! Play five games, win five stars and find out: what animal is it?',
heroes:[
 {id:'noah',face:'noah-2',name:'Noah',power:'Eagle Eye',color:'#0B7FB5',game:'match',title:'Picture pairs',how:'Find the pictures and their words.',clue:'I can see something green in the bag.'},
 {id:'ela',face:'ela-1',name:'Ela',power:'Word Wizard',color:'#7B2D8E',game:'spell',title:'Magic letters',how:'Tap the letters and spell the words.',clue:'It hasn’t got eight arms.'},
 {id:'leo',face:'leo-8',name:'Leo',power:'Speed Star',color:'#2A8A37',game:'clock',title:'Fast past',how:'Choose the past simple. You have got 60 seconds!',clue:'It’s a good swimmer, but it’s very slow on the sand.'},
 {id:'emma',face:'emma-9',name:'Emma',power:'Super Voice',color:'#D1006F',game:'order',title:'Say it right',how:'Put the words in order.',clue:'It was scared, but now it’s calm. It likes my song!'},
 {id:'sofia',face:'sofia-9',name:'Sofia',power:'Star Actor',color:'#B85C00',game:'reply',title:'What’s my line?',how:'Read the scene. Choose the best answer.',clue:'It’s got a hard shell on its back.'}],
mystery:{pics:1,q:'What animal is in the bag?',o:[['octopus','an octopus'],['dolphin','a dolphin'],['turtle','a sea turtle'],['jellyfish','a jellyfish']],a:'turtle',end:'card',
 yes:'You’ve got it! It’s a sea turtle. The heroes and Dr Lee helped it. Now it’s back in the sea!',more:'Look! There’s a card in Ela’s bag: “Well done, Heroes! H.” Who is H?',no:'Look at the clues again. Which animal has got a shell?'},
audio:[],   // when the recordings are ready: ['audio/R2.1.mp3','Track R2.1','Where are they?']
videos:[],  // when the videos are ready: ['https://youtu.be/...','Past simple']
words:[['farmer','a farmer'],['doctor','a doctor'],['singer','a singer'],['police','a police officer'],['teacher','a teacher'],['firefighter','a firefighter'],['chef','a chef'],['octopus','an octopus'],['crab','a crab'],['dolphin','a dolphin'],['turtle','a sea turtle'],['jellyfish','a jellyfish'],['starfish','a starfish'],['broccoli','broccoli'],['chips','chips'],['chocolate','chocolate'],['egg','an egg'],['salad','green salad'],['burger','a hamburger'],['sweets','sweets'],['grapes','grapes'],['museum','a museum']],
spell:[['farmer','farmer'],['doctor','doctor'],['singer','singer'],['teacher','teacher'],['chef','chef'],['crab','crab'],['octopus','octopus'],['dolphin','dolphin'],['starfish','starfish'],['broccoli','broccoli'],['museum','museum'],['grapes','grapes']],
speed:[['go','went','goed','gone'],['see','saw','seed','seen'],['buy','bought','buyed','brought'],['eat','ate','eated','eat'],['have','had','haved','has'],['take','took','taked','taken'],['find','found','finded','find'],['swim','swam','swimmed','swims'],['get','got','getted','gets'],['do','did','doed','does'],['run','ran','runned','runs'],['sing','sang','singed','sings'],['visit','visited','visitted','visit'],['stop','stopped','stoped','stops'],['carry','carried','carryed','carries'],['like','liked','likeed','likes'],['play','played','plaid','plays'],['cook','cooked','cookied','cooks']],
order:['What did you do yesterday?','We visited the market on Saturday.','Did you see a crab?','I didn’t eat any sweets.','You should drink more water.','You mustn’t swim here today.','We must keep the sea clean!','Noah is the tallest boy here.','She wants to be a vet.','It was the best day ever!'],
reply:[
 ['leo-1','Can I sit here?',['Go ahead!','That’s great!','I went to the beach.']],
 ['emma-4','I can’t find my hat!',['Don’t worry! I can help you.','You must be quiet.','It was the best hat.']],
 ['sofia-9','I won a prize yesterday!',['That’s great!','Oh no!','You shouldn’t go.']],
 ['noah-9','There’s a dolphin next to the boat!',['Amazing! I love dolphins!','At the chemist’s.','You should see a doctor.']],
 ['davis','I’m so tired today.',['You should go to bed early.','You mustn’t go to bed.','I bought a bed.']],
 ['johnson','What did you do last weekend?',['I visited my grandma.','I visit my grandma.','I’m twelve.']],
 ['baker','Where can I buy medicine?',['At the chemist’s.','At the library.','At the cinema.']],
 ['green','What do you want to be?',['I want to be a chef.','I like chocolate.','I was at the park.']],
 ['ela-1','Did you like the film?',['Yes, I did.','Yes, I do.','Yes, I was.']],
 ['leo-5','I ate four hamburgers!',['You shouldn’t eat so much junk food.','You should eat five.','You must buy a hamburger.']]],
test:[
{name:'Rising Hero',q:[
 {pic:'police',q:'What is his job?',o:['a police officer','a farmer','a dentist'],a:0},
 {pic:'jellyfish',q:'What animal is this?',o:['a crab','a jellyfish','a sea turtle'],a:1},
 {q:'You can see old things in a ___.',o:['bakery','chemist’s','museum'],a:2},
 {q:'We ___ a crab on the rocks yesterday.',o:['saw','see','sees'],a:0},
 {pic:'sweets',q:'You ___ eat a lot of sweets.',o:['should','shouldn’t','must'],a:1},
 {q:'“I grow fruit and vegetables.” Who is it?',o:['a vet','a singer','a farmer'],a:2},
 {q:'A: “Can I use your pen?”  B: “___”',o:['Go ahead!','Oh no!','Poor thing!'],a:0},
 {q:'We ___ to the beach last Sunday.',o:['go','went','going'],a:1},
 {q:'Which food is healthy?',o:['chips','chocolate','broccoli'],a:2},
 {q:'It’s a library. You ___ be quiet.',o:['must','mustn’t','didn’t'],a:0}]},
{name:'Super Hero',q:[
 {q:'A: “___?”  B: “I went to the cinema.”',o:['What did you eat','Where did you go','Who did you see'],a:1},
 {q:'Sofia ___ buy bread. She bought grapes.',o:['doesn’t','isn’t','didn’t'],a:2},
 {q:'Mount Everest is ___ mountain in the world.',o:['the highest','the smallest','the fastest'],a:0},
 {q:'“Open your mouth, please. Your teeth are very clean!” Who says it?',o:['a chef','a dentist','a police officer'],a:1},
 {q:'There’s a red flag on the beach. You ___ swim.',o:['should','must','mustn’t'],a:2},
 {q:'Which is the past form of “take”?',o:['took','taked','takes'],a:0},
 {q:'Dad wants apples and tomatoes. He should go to the ___.',o:['cinema','greengrocer’s','chemist’s'],a:1},
 {q:'A: “I lost my favourite book.”  B: “___ We can look for it.”',o:['Amazing!','That’s great!','Don’t worry!'],a:2},
 {q:'This is ___ beach in the town.',o:['the most beautiful','the beautifulest','most beautiful'],a:0},
 {q:'First, we ate lunch. After that, we played volleyball. Finally, we went home. What did we do last?',o:['We ate lunch.','We went home.','We played volleyball.'],a:1}]},
{name:'Language Hero',q:[
 {text:'Rosa is a baker in Sandy Bay. Her grandmother opened the shop sixty years ago. Rosa gets up at four o’clock every day. Yesterday, she made two hundred cakes. She was very tired, but happy.',q:'Who opened the shop?',o:['Rosa','Rosa’s mum','Rosa’s grandmother'],a:2},
 {text:'Rosa is a baker in Sandy Bay. Her grandmother opened the shop sixty years ago. Rosa gets up at four o’clock every day. Yesterday, she made two hundred cakes. She was very tired, but happy.',q:'What did Rosa do yesterday?',o:['She made cakes.','She opened a new shop.','She got up late.'],a:0},
 {q:'“You mustn’t throw rubbish into the sea.” It’s …',o:['good advice for a tired person.','a rule.','a question.'],a:1},
 {q:'Which question is correct?',o:['Did you saw a dolphin?','Do you saw a dolphin?','Did you see a dolphin?'],a:2},
 {q:'My brother is ten, my sister is seven and I’m eleven. I’m ___.',o:['the oldest','the youngest','the shortest'],a:0},
 {q:'A: “Did they visit a zoo?”  B: “___”',o:['No, they don’t.','No, they didn’t.','No, they weren’t.'],a:1},
 {q:'Your friend is sad. What is good advice for you?',o:['You should laugh at your friend.','You mustn’t help your friend.','You should talk to your friend.'],a:2},
 {q:'This animal has got eight arms.',o:['an octopus','a starfish','a crab'],a:0},
 {q:'It was ___ film of the year. Everyone loved it!',o:['the good','the best','the goodest'],a:1},
 {q:'Which sentence is about the past?',o:['I want to be a chef.','You should try this salad.','We found a starfish.'],a:2}]}],
write:[
{name:'Rising Hero',q:[
 {pic:'dolphin',q:'What animal is this? Write the word.',a:['a dolphin','dolphin','it’s a dolphin','it is a dolphin']},
 {pic:'chef',q:'What is his job? Write the word.',a:['a chef','chef','he’s a chef','he is a chef','a cook','cook']},
 {q:'Write the past simple: go',a:['went']},
 {q:'Write the past simple: buy',a:['bought']},
 {q:'Complete: We ______ a crab yesterday. (see)',a:['saw','we saw a crab yesterday']},
 {q:'Write about you: What is your favourite sea animal?',free:'My favourite sea animal is the dolphin.'}]},
{name:'Super Hero',q:[
 {q:'Put in order: you / did / go / where',a:['where did you go']},
 {q:'Put in order: more / you / water / should / drink',a:['you should drink more water']},
 {q:'Write the negative: We visited the museum.',a:['we didn’t visit the museum','we did not visit the museum']},
 {q:'Complete: It’s ______ day of the year. (hot)',a:['the hottest','it’s the hottest day of the year','it is the hottest day of the year']},
 {q:'Your friend can’t find a bag. You can help. What do you say?',a:['don’t worry, i can help you','don’t worry','can i help you','i’ll help you','i will help you','don’t worry, i’ll help you','let’s look for it','don’t worry, let’s look for it','we can look for it','don’t worry i can help','i can help you','i can help']},
 {q:'Write about you: What did you do last weekend?',free:'I went to the cinema with my family.'}]},
{name:'Language Hero',q:[
 {q:'Write the question. — “______?”  — “I bought some apples.” (buy)',a:['what did you buy']},
 {q:'Write the short answer. — “Did you swim yesterday?”  — “No, ______.”',a:['i didn’t','no, i didn’t','i did not','no, i did not']},
 {q:'Complete: This is ______ house in the street. (beautiful)',a:['the most beautiful','this is the most beautiful house in the street']},
 {q:'Write a rule: we / must / the sea / clean / keep',a:['we must keep the sea clean']},
 {q:'Your friend has got a test tomorrow. Write two sentences with should and shouldn’t.',free:'You should study today. You shouldn’t go to bed late.'},
 {q:'Write three sentences about a day at the seaside or in a park. Use the past simple.',free:'Last summer, I went to the seaside with my family. We swam and ate ice cream. It was the best day!'}]}],
sheets:[['LH5-Revision2-Test1.pdf','Rising Hero','Pictures, sea animals and easy verbs'],['LH5-Revision2-Test2.pdf','Super Hero','Questions, rules and reading'],['LH5-Revision2-Test3.pdf','Language Hero','Longer texts and your own sentences']]
};
