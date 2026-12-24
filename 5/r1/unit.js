// All content of the Revision 1 online page. To make the next unit, copy this folder and change this file.
window.UNIT={
id:'lh5-r1',book:'Language Heroes 5',name:'Revision 1',title:'A Star in My Bag',
open:['emma-3', 'sofia-8', 'ela-4', 'noah-9', 'leo-8'],props:['backpack', 'star', 'camera'], // cover:'open-r1' takes their place when the book's opening picture is ready
intro:'It’s Show and Tell day. There’s an old photo on the table, but there isn’t a name on it! Play five games, win five stars and solve the mystery.',
heroes:[
 {id:'noah',face:'noah-1',name:'Noah',power:'Eagle Eye',color:'#0B7FB5',game:'match',title:'Picture pairs',how:'Find the pictures and their words.',clue:'The person in the photo was twelve years old.'},
 {id:'ela',face:'ela-7',name:'Ela',power:'Word Wizard',color:'#7B2D8E',game:'spell',title:'Magic letters',how:'Tap the letters and spell the words.',clue:'It was winter. The weather was cold and snowy.'},
 {id:'leo',face:'leo-9',name:'Leo',power:'Speed Star',color:'#2A8A37',game:'clock',title:'Beat the clock',how:'Look at the clocks. You have got 60 seconds!',clue:'The person was short and thin, with long curly hair.'},
 {id:'emma',face:'emma-2',name:'Emma',power:'Super Voice',color:'#D1006F',game:'order',title:'Say it right',how:'Put the words in order.',clue:'The person was very shy and couldn’t sing.'},
 {id:'sofia',face:'sofia-8',name:'Sofia',power:'Star Actor',color:'#B85C00',game:'reply',title:'What’s my line?',how:'Read the scene. Choose the best answer.',clue:'The person could play basketball very well.'}],
mystery:{q:'Who is in the old photo?',o:[['johnson','Ms Johnson','English teacher'],['baker','Mr Baker','school caretaker'],['davis','Coach Davis','P.E. teacher'],['green','Mrs Green','Science teacher']],a:'davis',
 yes:'You’ve got it! It’s Coach Davis. He was twelve in the photo.',more:'But look in your bag. There’s a gold star! Who is it from?',no:'Look at the clues again. Which teacher loves sport?'},
audio:[],   // when the recordings are ready: ['audio/S07.mp3','Track S.07','The Heroes Herald interview']
videos:[],  // when the videos are ready: ['https://youtu.be/...','Telling the time']
words:[['scarf','a scarf'],['gloves','gloves'],['coat','a coat'],['dress','a dress'],['shorts','shorts'],['tshirt','a T-shirt'],['trainers','trainers'],['flipflops','flip-flops'],['boots','boots'],['sunglasses','sunglasses'],['hoodie','a hoodie'],['raincoat','a raincoat'],['projector','a projector'],['bin','a rubbish bin'],['headphones','headphones'],['printer','a printer'],['folder','a folder'],['speaker','a speaker'],['stapler','a stapler'],['calculator','a calculator'],['highlighter','a highlighter']],
spell:[['scarf','scarf'],['gloves','gloves'],['boots','boots'],['shorts','shorts'],['trainers','trainers'],['hoodie','hoodie'],['raincoat','raincoat'],['folder','folder'],['printer','printer'],['speaker','speaker'],['stapler','stapler'],['projector','projector']],
order:['Look at the screen, please!','Talk with your partner, please!','What is your favourite lesson?','What time do you get up?','I like learning new words.','I could swim when I was six.','The weather was cold and snowy.','I prefer wearing shorts in summer.','She has got long curly hair.','We have Drama on Tuesdays.'],
reply:[
 ['leo-5','My cat is ill today.',['I’m sorry to hear that!','It fits like a glove!','Feel free to use this!']],
 ['emma-8','Do you like my new jacket?',['Yes! It fits like a glove!','It’s raining cats and dogs!','Let’s break the ice!']],
 ['noah-9','Look! A new student. She’s alone.',['Let’s break the ice!','I’m sorry to hear that!','It fits like a glove!']],
 ['ela-4','Oh no! I haven’t got a pencil.',['Here! Feel free to use this!','It’s raining cats and dogs!','I had a red pencil.']],
 ['leo-1','Can we play in the garden now?',['No, it’s raining cats and dogs!','No, it fits like a glove!','No, let’s break the ice!']],
 ['davis','What’s your favourite sport?',['I like basketball the most.','I get up at seven.','It’s half past ten.']],
 ['baker','What time is it?',['It’s ten past ten.','It’s cold and snowy.','It’s on Tuesdays.']],
 ['green','What’s your best friend like?',['He’s clever and friendly.','He’s got brown eyes.','He likes Science.']],
 ['sofia-7','What does your teacher look like?',['She’s tall and thin.','She’s kind and calm.','She likes coffee.']],
 ['leo-7','What could you do when you were five?',['I could ride a bike.','I can ride a horse now.','I was very happy.']]],
test:[
{name:'Rising Hero',q:[
 {clock:[7,0],q:'What time is it?',o:['It’s seven o’clock.','It’s twelve o’clock.','It’s half past seven.'],a:0},
 {pic:'printer',q:'What is this?',o:['a stapler','a printer','a projector'],a:1},
 {pic:'boots',q:'What are these?',o:['gloves','sandals','boots'],a:2},
 {q:'Emma: “I love singing songs. My favourite lesson is ___.”',o:['Music','Maths','Science'],a:0},
 {q:'It’s cold and snowy. It’s ___.',o:['summer','winter','the weekend'],a:1},
 {q:'Which word is about personality?',o:['tall','short','kind'],a:2},
 {img:'leo-1',q:'Leo has got short ___ hair.',o:['fair','black','grey'],a:0},
 {clock:[4,30],q:'Leo plays basketball at …',o:['four o’clock.','half past four.','half past six.'],a:1},
 {q:'Ms Johnson: “Check your ___, please!”',o:['screen','weather','answers'],a:2},
 {q:'When I was three, I ___ a small blue bike.',o:['had','was','were'],a:0}]},
{name:'Super Hero',q:[
 {q:'A: “___?”  B: “I have a Drama lesson on Tuesdays.”',o:['What do you do on Tuesdays','What’s the time now','What do you look like'],a:0},
 {clock:[8,45],q:'What time is it?',o:['It’s a quarter past nine.','It’s a quarter to nine.','It’s a quarter to eight.'],a:1},
 {q:'It was summer and it was very hot. I had ___.',o:['a coat and boots','a scarf and gloves','a T-shirt and shorts'],a:2},
 {q:'My friends ___ at the talent show last week.',o:['were','was','is'],a:0},
 {q:'I dislike ___ hats.',o:['wear','wearing','wears'],a:1},
 {img:'emma-1',q:'What does Emma look like?',o:['She’s funny.','She likes Music.','She’s got long curly hair.'],a:2},
 {q:'Noah: “I haven’t got a calculator.”  Ela: “___ Here you are.”',o:['Feel free to use this!','It fits like a glove!','Let’s break the ice!'],a:0},
 {img:'sofia-age5',q:'When Sofia was five, she ___ dance, but she couldn’t read.',o:['had','could','was'],a:1},
 {q:'Which is a classroom instruction?',o:['I like word games.','It was sunny.','Write this down, please!'],a:2},
 {q:'Leo gets up at 07:00. He has breakfast at 07:30. What does he do first?',o:['He gets up.','He has breakfast.','He goes to bed.'],a:0}]},
{name:'Language Hero',q:[
 {text:'Mrs Green is our Science teacher. She has got grey hair and brown eyes. She arrives at school at eight o’clock. She likes wearing hoodies and trainers because they are comfortable. She dislikes wearing dresses.',q:'What does Mrs Green like wearing?',o:['dresses','hoodies and trainers','coats and boots'],a:1},
 {text:'Mrs Green is our Science teacher. She has got grey hair and brown eyes. She arrives at school at eight o’clock. She likes wearing hoodies and trainers because they are comfortable. She dislikes wearing dresses.',q:'Which question can we answer?',o:['What time does she get up?','What is her favourite season?','What time does she arrive at school?'],a:2},
 {q:'A: “What’s the new teacher like?”  B: “___”',o:['He’s calm and kind.','He’s tall and thin.','He likes tea.'],a:0},
 {q:'The film starts at three o’clock. It’s a quarter to three. How many minutes have we got?',o:['5','15','45'],a:1},
 {q:'When my dad was ten, he ___ a big box of comics.',o:['was','could','had'],a:2},
 {q:'Which sentence is correct?',o:['My shoes were red.','My shoes was red.','My shoes is red.'],a:0},
 {q:'“It fits like a glove” means …',o:['it is very cold.','it is the perfect size.','it is an old glove.'],a:1},
 {q:'“It’s raining cats and dogs” means …',o:['the dog is ill.','the cats are outside.','there is a lot of rain.'],a:2},
 {q:'A: “___ sport do you like the most?”  B: “Tennis.”',o:['Which','Where','What time'],a:0},
 {q:'It ___ winter. I had gloves, but my hands ___ cold!',o:['were / was','was / were','was / had'],a:1}]}],
write:[
{name:'Rising Hero',q:[
 {pic:'gloves',q:'Write the word.',a:['gloves']},
 {pic:'highlighter',q:'Write the word.',a:['a highlighter','highlighter']},
 {clock:[1,30],q:'Write the time in words.',a:['half past one','it’s half past one','it is half past one']},
 {clock:[5,15],q:'Write the time in words.',a:['a quarter past five','quarter past five','it’s a quarter past five','it’s quarter past five','it is a quarter past five']},
 {q:'Complete: The weather ______ hot and sunny last summer. (was / were)',a:['was','the weather was hot and sunny last summer']},
 {q:'Write about you: What is your favourite lesson?',free:'My favourite lesson is Art.'}]},
{name:'Super Hero',q:[
 {q:'Put in order: carefully / please / listen',a:['listen carefully, please','please listen carefully','please, listen carefully']},
 {q:'Put in order: do / like / you / which / sport',a:['which sport do you like','which sport do you like?']},
 {q:'Write the question. — “______?”  — “It’s half past ten.”',a:['what time is it','what is the time','what’s the time','what’s the time now','what is the time now','what time is it now']},
 {q:'Your friend’s dog is ill. What do you say?',a:['i’m sorry to hear that','sorry to hear that','oh no, i’m sorry to hear that','oh no! i’m sorry to hear that','i am sorry to hear that','oh, i’m sorry to hear that','i’m so sorry to hear that']},
 {q:'Complete: When I was four, I ______ ride a bike. (not / can)',a:['couldn’t','could not','when i was four, i couldn’t ride a bike','when i was four, i could not ride a bike']},
 {q:'Write about you: What do you like wearing in winter?',free:'I like wearing a warm coat, a scarf and boots in winter.'}]},
{name:'Language Hero',q:[
 {q:'Write the past form: I am ten years old. → In this photo, I ______ ten years old.',a:['was','in this photo, i was ten years old']},
 {q:'Write the past form: They have got big coats. → Last winter, they ______ big coats.',a:['had','last winter, they had big coats']},
 {q:'Write the question. — “______?”  — “She’s kind and funny.”',a:['what is she like','what’s she like']},
 {q:'Write the question. — “______?”  — “She’s got long wavy hair.”',a:['what does she look like']},
 {q:'Look at Noah. Write two sentences: What does he look like?',img:'noah-1',free:'Noah is tall and thin. He’s got short black hair and brown eyes.'},
 {q:'Write three sentences about an old photo of you. Use was, had and could.',free:'I was five in this photo. I had a red hat and blue boots. I could swim, but I couldn’t read.'}]}],
sheets:[['LH5-Revision1-Test1.pdf','Rising Hero','Pictures, times and easy words'],['LH5-Revision1-Test2.pdf','Super Hero','Questions, conversations and reading'],['LH5-Revision1-Test3.pdf','Language Hero','Longer texts and your own sentences']]
};
