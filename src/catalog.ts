export type Picture={id:string;label:string;icon:string;category:string;uri?:string};
export type Category={id:string;name:string;icon:string;color:string;phrases:string[];items:Picture[]};
const entries: [string,string,string,string,string,string[]][]=[
 ['food','Food','🍎','#FAECD9','🍎 Apple|🍌 Banana|🍚 Rice|🥣 Soup|🥪 Sandwich|🍞 Bread|🥗 Salad|🥚 Egg|🥔 Potato|🍛 Curry|🍇 Grapes|🍪 Biscuit',['I am hungry.','I want to eat.','I would like rice.','No more food, please.']],
 ['drinks','Drinks','🥤','#E2F0FB','💧 Water|🥛 Milk|🧃 Juice|☕ Tea|🥤 Water bottle|🍵 Warm drink|🧊 Ice|🍋 Lemon water',['I am thirsty.','I want water.','I want a warm drink.']],
 ['needs','Basic needs','🚻','#E2F2E9','🚻 Toilet|🧼 Wash hands|🛏️ Rest|🛁 Bath|🧻 Tissue|🪑 Chair|🧥 Warm clothes|🧊 Cool down|🔇 Quiet|👐 Help',['I need the toilet.','I need a break.','Please help me.','I need some space.']],
 ['feelings','Emotions','😊','#FAECD9','😊 Happy|😢 Sad|😠 Angry|😟 Worried|😴 Tired|😨 Scared|😖 Overwhelmed|😌 Calm|😕 Confused|🤩 Excited',['I feel happy.','I am worried.','I feel overwhelmed.','I need quiet.']],
 ['health','Health','🩹','#F9E2E5','🩹 Pain|🤕 Head hurts|🦷 Tooth hurts|🤒 Fever|🤢 Feel sick|💊 Medicine|🩺 Doctor|🧑‍⚕️ Nurse|🦵 Leg hurts|🫁 Breathing trouble',['I am in pain.','I feel sick.','I need help now.','I want to see a doctor.']],
 ['people','People','👨‍👩‍👧','#EEE7F8','🙋 I|👩 Mother|👨 Father|👵 Grandmother|👴 Grandfather|🧑 Friend|🧑‍🏫 Teacher|🧑‍⚕️ Caregiver|👫 Family|👤 You',['I want to see my family.','I want to call someone.','Please come with me.']],
 ['places','Places','🏠','#E2F2E9','🏠 Home|🏫 School|🏥 Hospital|🏪 Shop|🌳 Park|🚻 Bathroom|🍽️ Kitchen|🛏️ Bedroom|🚌 Bus stop|🏢 Work',['I want to go home.','I want to go outside.','Where are we going?']],
 ['travel','Travel','🚗','#E2F0FB','🚗 Car|🚌 Bus|🚆 Train|🚕 Taxi|🚲 Bicycle|🚶 Walk|🛑 Stop|➡️ Go|📍 Location|🎫 Ticket',['I want to go home.','Please stop here.','I need help finding the way.']],
 ['routine','Daily routines','🪥','#E2F2E9','⏰ Wake up|🪥 Brush teeth|🛁 Shower|👕 Get dressed|🍳 Breakfast|🎒 Pack bag|🍽️ Lunch|💊 Take medicine|🛏️ Sleep|📖 Read',['I am ready.','What is next?','I finished.','I need more time.']],
 ['clothes','Clothing','👕','#FAECD9','👕 Shirt|👖 Trousers|👗 Dress|🧦 Socks|👟 Shoes|🧥 Jacket|🧢 Hat|🧤 Gloves|🎒 Bag',['I want to change clothes.','I need my shoes.','I feel cold.']],
 ['favorites','Favourite things','🧸','#EEE7F8','🧸 Teddy|🪀 Toy|🚂 Toy train|🎵 Music|📚 Book|🐕 Dog|🐈 Cat|🧩 Puzzle|⚽ Ball|📱 Phone',['I want my favourite toy.','I want to listen to music.','I want my book.']],
 ['activities','Activities','🎨','#FAECD9','🎨 Draw|🎵 Listen to music|📖 Read|🎮 Play|🏊 Swim|⚽ Football|🚶 Walk|📺 Watch TV|🧩 Puzzle|🌿 Garden',['I want to play.','I want to draw.','I want to go for a walk.']],
 ['time','Time','🕒','#E2F0FB','☀️ Morning|🌤️ Afternoon|🌙 Night|📅 Today|🗓️ Tomorrow|⏰ Now|⏳ Later|🔁 Again|✅ Finished',['I need more time.','When will it happen?','Can we do it later?']],
 ['social','Social phrases','👋','#EEE7F8','👋 Hello|🙏 Please|🤝 Thank you|👋 Goodbye|✅ Yes|❎ No|🤔 Not sure|🤗 Hug|🙅 No thanks|💬 Talk',['Hello.','Thank you.','Please wait.','No, thank you.','I am not sure.']],
 ['questions','Questions','❓','#E2F0FB','❓ What|📍 Where|⏰ When|👤 Who|🤔 Why|🔁 Repeat|💬 Explain|👀 Show me|👍 Understand',['What does that mean?','Can you repeat that?','Can you show me?','Who is coming?']],
 ['help','Help','🆘','#F9E2E5','🆘 Help now|☎️ Call|🛑 Stop|👂 Listen|🔇 Quiet|👥 Trusted person|🚪 Leave|🩹 Hurt|🚻 Toilet|💧 Water',['I need help now.','Please call my trusted person.','Please stop.','I need to leave.']]
];
export const categories:Category[]=entries.map(([id,name,icon,color,items,phrases])=>({id,name,icon,color,phrases,items:items.split('|').map((item,i)=>{const a=item.indexOf(' ');return {id:id+'-'+i,category:id,icon:item.slice(0,a),label:item.slice(a+1)}})}));
export const pictures=categories.flatMap(c=>c.items);
export const genericIcon=(text:string)=>{const normalized=text.toLowerCase();return [...pictures].sort((a,b)=>b.label.length-a.label.length).find(p=>normalized.includes(p.label.toLowerCase())&&p.label.length>2)?.icon??'💬'};
export const quickNeeds=['I need help now.','I want water.','I need the toilet.','I need a break.','I am in pain.','Please stop.','I want to go home.','I feel overwhelmed.'];
export const questions=[
 {key:'name',q:'What should we call you?',hint:'Your preferred name'},
 {key:'people',q:'Who are your favourite people?',hint:'Names or relationships'},
 {key:'interests',q:'What do you enjoy?',hint:'Toys, hobbies, food or music'},
 {key:'communication',q:'How do you like to communicate?',hint:'Pictures, words, voice or more'},
 {key:'sensory',q:'What makes you comfortable?',hint:'Quiet, lighting, breaks…'},
 {key:'phrases',q:'What phrases do you use often?',hint:'For example, I want water'},
 {key:'routine',q:'What does your day usually look like?',hint:'School, work, meals, rest…'}
];
export const routes=['Welcome','Setup method','Guided questions','Type details','Voice setup','Everyday life','Review profile','Accessibility','Caregiver dashboard','Home','Express','Picture categories','Picture choices','Voice assistant','Clarify meaning','Confirm message','Quick needs & help','Use words','Saved phrases','My pictures','Understand','Listen to instructions','Simplify information','Visual steps','Understanding check','Scan a notice','Explain scanned text','Conversation summary','Assisted conversation','Guide Me','Daily routine','Remember','My reminders','Saved explanations','Add reminder','Trusted contacts','Privacy & access'] as const;
