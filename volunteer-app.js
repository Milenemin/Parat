const jobs=[
{id:1,title:'Retirement Excursion to SMK',date:'05/05',time:'13:00-16:00',location:'Odense',skills:['First aid'],desc:'As a volunteer with the Red Cross, you will support community initiatives, assist individuals in need, and help respond to local emergencies. Tasks may include organizing supplies, offering basic aid, and working with a team to make a positive impact. This role builds teamwork, empathy, and valuable real-world experience.',img:'assets/elderly.png',spots:3,points:15,extraNotes:['Meet at 8:00 am exact','Register yourself at desk','Lunch is provided','Bring own water','Rain jacket']},
{id:2,title:'Homeless Kitchen Aid',date:'12/05',time:'13:00-16:00',location:'Amager',skills:['Food Handling','Teamwork'],desc:'Prepare and serve warm meals to those in need at the City Mission. Tasks include food prep, serving, and cleanup. A rewarding evening making a direct impact.',img:'assets/kitchen.png',spots:5,points:12,extraNotes:['Wear closed-toe shoes','Hairnet provided','Arrive 15 min early']},
{id:3,title:'Music Concert Copenhagen',date:'18/05',time:'13:00-16:00',location:'Copenhagen',skills:['First aid'],desc:'As a volunteer with the Red Cross, you will support community initiatives, assist individuals in need, and help respond to local emergencies. Tasks may include organizing supplies, offering basic aid, and working with a team to make a positive impact. This role builds teamwork, empathy, and valuable real-world experience.',img:'assets/concert.png',spots:1,points:20,extraNotes:['Meet at 8:00 am exact','Register yourself at desk','Lunch is provided','Bring own water','Rain jacket']}
];

const chatData={
'1_main':{name:'Retirement Excursion to SMK',online:8,messages:[
{sender:'Ivan',avatar:'https://i.pravatar.cc/100?img=12',time:'29/4/2024 19:00',text:'Hey Guys, thanks for coming today',color:'#E4002B'},
{sender:'June',avatar:'https://i.pravatar.cc/100?img=47',time:'29/4/2024 19:08',text:'thanks for coming today!!',color:'#2196F3'},
{type:'date',text:'29/4/2024'},
{sender:'Ivan',avatar:'https://i.pravatar.cc/100?img=12',time:'29/4/2024 19:08',text:'Make sure to let me know when u are coming again next sunday.',color:'#E4002B'},
{sender:'Mac',avatar:'https://i.pravatar.cc/100?img=33',time:'29/4/2024 19:08',text:'Sure!',color:'#10B981'},
{sender:'Ivan',avatar:'https://i.pravatar.cc/100?img=12',time:'29/4/2024 19:15',text:'@Sarah can you bring the first aid kit on Sunday?',color:'#E4002B'},
{sender:'June',avatar:'https://i.pravatar.cc/100?img=47',time:'29/4/2024 19:20',text:'@Sarah also don\'t forget to check in at the front desk!',color:'#2196F3'}
]},
'1_entrance':{name:'Retirement Excursion - Entrance Site',online:3,messages:[
{sender:'Mac',avatar:'https://i.pravatar.cc/100?img=33',time:'29/4/2024 18:30',text:'Where do we meet for the entrance duty?',color:'#10B981'},
{sender:'Ivan',avatar:'https://i.pravatar.cc/100?img=12',time:'29/4/2024 18:32',text:'By the main museum gate',color:'#E4002B'}
]},
'1_logistics':{name:'Retirement Excursion - Logistics',online:2,messages:[
{sender:'System',avatar:'assets/cross.png',time:'29/4/2024 10:00',text:'Please ensure the bus is booked.',color:'#757575'}
]},
'2_main':{name:'Homeless Kitchen Aid',online:5,messages:[
{sender:'Sarah',avatar:'https://i.pravatar.cc/100?img=5',time:'01/05/2024 10:00',text:'Who is bringing extra gloves?',color:'#E4002B'},
{sender:'Mac',avatar:'https://i.pravatar.cc/100?img=33',time:'01/05/2024 10:05',text:'I can bring some!',color:'#10B981'},
{sender:'Mac',avatar:'https://i.pravatar.cc/100?img=33',time:'01/05/2024 10:12',text:'@Sarah I left the gloves at the front. Pick them up when you arrive!',color:'#10B981'}
]},
'2_entrance':{name:'Homeless Kitchen Aid - Entrance Site',online:2,messages:[
{sender:'Sarah',avatar:'https://i.pravatar.cc/100?img=5',time:'01/05/2024 09:30',text:'I will be checking people in',color:'#E4002B'}
]},
'2_logistics':{name:'Homeless Kitchen Aid - Logistics',online:4,messages:[
{sender:'Mac',avatar:'https://i.pravatar.cc/100?img=33',time:'01/05/2024 08:00',text:'Food boxes have arrived',color:'#10B981'}
]},
'3_main':{name:'Music Concert Copenhagen',online:12,messages:[
{sender:'Ivan',avatar:'https://i.pravatar.cc/100?img=12',time:'02/05/2024 14:00',text:'Excited for the concert setup!',color:'#E4002B'},
{sender:'June',avatar:'https://i.pravatar.cc/100?img=47',time:'02/05/2024 14:05',text:'Same here, see you all there!',color:'#2196F3'},
{sender:'Ivan',avatar:'https://i.pravatar.cc/100?img=12',time:'02/05/2024 14:10',text:'@Sarah you\'re assigned to entrance gate B',color:'#E4002B'}
]},
'3_entrance':{name:'Music Concert - Entrance Site',online:6,messages:[
{sender:'Ivan',avatar:'https://i.pravatar.cc/100?img=12',time:'02/05/2024 13:00',text:'Gate B volunteers please report',color:'#E4002B'}
]},
'3_logistics':{name:'Music Concert - Logistics',online:3,messages:[
{sender:'June',avatar:'https://i.pravatar.cc/100?img=47',time:'02/05/2024 13:30',text:'Wristbands are at the ticket office',color:'#2196F3'}
]}
};

const pastEvents=[
{id:101,title:'Beach Cleanup Drive',date:'20/04',time:'09:00-13:00',location:'Amager Strand',skills:['Teamwork'],desc:'Community beach cleanup event to remove litter and protect marine life.',img:'assets/concert.png',spots:0,points:10,extraNotes:['Bring sunscreen','Gloves provided','Meet at parking lot'],reviewed:false},
{id:102,title:'Dog Shelter Walk Day',date:'15/04',time:'10:00-14:00',location:'Happy Paws, Copenhagen',skills:['Animal Handling'],desc:'Take shelter dogs on walks around the neighborhood. Helps socialize the animals.',img:'assets/dog_walking.png',spots:0,points:12,extraNotes:['Wear comfortable shoes','Dogs assigned on arrival'],reviewed:true}
];

let state={points:55,applied:new Set(),surveyDone:false,currentJob:null,currentChat:null,subChat:'main',surveyTarget:null,
settings:{name:'Sarah Jensen',age:'24',phone:'+45 98 76 54',email:'sarah@volunteer.dk',gender:'Female',
country:'Denmark',city:'Copenhagen',radius:39,password:'****'}};
let screenHistory=[];
let previousScreen='home';

function renderJobs(filter){
const el=document.getElementById('job-list');
const q=(document.getElementById('search-input')?.value||'').toLowerCase();
const filtered=jobs.filter(j=>!q||j.title.toLowerCase().includes(q)||j.location.toLowerCase().includes(q));
el.innerHTML=filtered.map(j=>{
const spotsColor=j.spots<=2?'text-rc-red':'text-rc-red';
return '<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-1">'
+'<h3 class="font-bold text-gray-900 text-center mb-2">'+j.title+'</h3>'
+'<div class="relative rounded-xl overflow-hidden mb-3">'
+'<img src="'+j.img+'" alt="'+j.title+'" class="w-full h-40 object-cover">'
+'<span class="absolute top-2 left-2 bg-white/90 text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">'+j.date+'</span>'
+'</div>'
+'<div class="flex items-center justify-between mb-1">'
+'<div class="flex items-center gap-1.5 text-gray-600 text-xs"><svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg><span>'+j.time+'</span></div>'
+'<span class="text-xs font-bold '+spotsColor+'">'+j.spots+' Spots Left</span>'
+'</div>'
+'<div class="flex items-center gap-1.5 text-gray-600 text-xs mb-3"><svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/></svg><span>'+j.location+'</span></div>'
+'<div class="flex justify-center"><button onclick="showJob('+j.id+')" class="border border-rc-red text-rc-red text-xs font-semibold px-8 py-2 rounded-full hover:bg-red-50 transition">Read More</button></div>'
+'</div>';
}).join('');
}

function filterJobs(){renderJobs();}
function toggleFilter(btn){btn.classList.toggle('bg-rc-red');btn.classList.toggle('text-white');btn.classList.toggle('border-rc-red');btn.classList.toggle('text-gray-600');}

function showJob(id){
var j=jobs.find(x=>x.id===id);
state.currentJob=j;
var applied=state.applied.has(id);
var notesHtml=j.extraNotes.map(n=>'<p class="text-sm text-gray-600">'+n+'</p>').join('');
var skillsHtml=j.skills.map(s=>'<li class="text-sm text-gray-600">'+s+'</li>').join('');

var html='<div class="p-4 pt-2">'
+'<div class="flex justify-center mb-2"><img src="assets/cross.png" alt="Red Cross" class="w-10 h-10"></div>'
+'<div class="flex items-center mb-3">'
+'<button onclick="showScreen(\'home\')" class="text-gray-600 shrink-0"><svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg></button>'
+'<h1 class="text-base font-extrabold text-gray-900 text-center flex-1 uppercase leading-tight">'+j.title+'</h1>';
if(applied){html+='<span class="shrink-0 bg-amber-400 text-gray-900 text-[10px] font-bold px-3 py-1 rounded-full uppercase">Soon</span>';}
html+='</div>'
+'<div class="rounded-xl overflow-hidden mb-3"><img src="'+j.img+'" alt="'+j.title+'" class="w-full h-44 object-cover"></div>'
+'<div class="flex items-center justify-end gap-1.5 mb-4"><span class="text-rc-red text-xs font-semibold">Share with a friend!</span><svg class="w-4 h-4 text-rc-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"/></svg></div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-3">'
+'<div class="flex items-center justify-between mb-2"><h3 class="font-bold text-gray-900 text-sm">Useful skills</h3><span class="font-bold text-gray-900 text-sm">'+j.points+' pts</span></div>'
+'<ul class="list-disc list-inside">'+skillsHtml+'</ul></div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-3">'
+'<h3 class="font-bold text-gray-900 text-sm mb-2">Extra notes</h3>'
+notesHtml+'</div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">'
+'<h3 class="font-bold text-gray-900 text-sm mb-2">Description:</h3>'
+'<p class="text-sm text-gray-600 leading-relaxed">'+j.desc+'</p></div>';

if(applied){
html+='<button onclick="unapplyJob('+j.id+')" class="w-full border-2 border-gray-800 text-gray-800 font-bold py-3 rounded-xl mb-3 text-sm">Unregister Job</button>';
html+='<button onclick="openChatForJob('+j.id+')" class="w-full bg-rc-red text-white font-bold py-3 rounded-xl text-sm shadow-md">Open Chat</button>';
} else {
html+='<button onclick="applyJob('+j.id+')" class="w-full bg-rc-red text-white font-bold py-3 rounded-xl text-sm shadow-md">Apply Now</button>';
}
html+='</div>';
document.getElementById('job-detail').innerHTML=html;
showScreen('job');
}

function applyJob(id){
state.applied.add(id);
showApplyPopup(function(){showJob(id);renderUpcoming();});
}

function unapplyJob(id){
state.applied.delete(id);
showJob(id);
renderUpcoming();
}

function showApplyPopup(cb){
var popup=document.getElementById('apply-popup');
popup.classList.remove('hidden');
popup.querySelector('.popup-card').classList.add('pop-in');
setTimeout(function(){popup.classList.add('hidden');if(cb)cb();},1800);
}

function openChatForJob(id){
state.currentChat=id;
renderChatConversation(id);
showScreen('chat');
}

function renderChannelList(){
var el=document.getElementById('channel-list');
var appliedIds=Array.from(state.applied);
if(appliedIds.length===0){
el.innerHTML='<p class="text-sm text-gray-400 py-4 text-center">Apply to events to join chats</p>';
return;
}
el.innerHTML=appliedIds.map(id=>{
var ch=chatData[id+'_main'];
if(!ch)return '';
var unread=Math.floor(Math.random()*5);
return '<button onclick="openChatForJob('+id+')" class="flex items-center gap-3 py-3 px-2 w-full text-left rounded-xl hover:bg-white/60 transition">'
+'<span class="text-gray-400 font-bold text-lg">#</span>'
+'<span class="flex-1 text-sm font-semibold text-gray-800">'+ch.name+'</span>'
+(unread>0?'<span class="w-5 h-5 bg-rc-red rounded-full text-white text-[10px] font-bold flex items-center justify-center">'+unread+'</span>':'')
+'</button>';
}).join('');
}

function changeSubChat(val){
state.subChat=val;
var dd=document.getElementById('sub-chat-dropdown');
var chevron=document.getElementById('chat-chevron');
if(dd)dd.classList.add('hidden');
if(chevron)chevron.classList.remove('rotate-180');
if(state.currentChat) renderChatConversation(state.currentChat);
}

function renderChatConversation(id){
var chatKey=id+'_'+state.subChat;
var ch=chatData[chatKey];
if(!ch)return;
var subTitle=state.subChat==='main'?'Main Site':(state.subChat==='entrance'?'Entrance Site':'Logistics Team');
document.getElementById('chat-channel-name').textContent='# '+subTitle;

var btns = {
  'main': document.getElementById('dd-main-site'),
  'entrance': document.getElementById('dd-entrance-site'),
  'logistics': document.getElementById('dd-logistics')
};

for (var k in btns) {
  if(btns[k]) {
    var dot = btns[k].querySelector('.w-2.h-2');
    if(dot) {
        dot.className = k === state.subChat ? 'w-2 h-2 rounded-full bg-rc-red' : 'w-2 h-2 rounded-full bg-gray-300';
    }
  }
}

document.getElementById('chat-online').textContent=ch.online;
var el=document.getElementById('chat-messages');
el.innerHTML=ch.messages.map(m=>{
if(m.type==='date')return '<div class="flex items-center gap-3 py-2"><div class="flex-1 h-px bg-gray-200"></div><span class="text-xs text-rc-red font-medium">'+m.text+'</span><div class="flex-1 h-px bg-gray-200"></div></div>';
var mentionClass=m.text.includes('@Sarah')?' bg-amber-50 border border-amber-200 rounded-xl p-2 -mx-2':'';
var textHtml=m.text.replace(/@Sarah/g,'<span class="bg-amber-300 text-amber-900 px-1 rounded font-bold">@Sarah</span>');
return '<div class="flex items-start gap-3'+mentionClass+'">'
+'<img src="'+m.avatar+'" class="w-9 h-9 rounded-full object-cover shrink-0">'
+'<div class="flex-1 min-w-0">'
+'<div class="flex items-baseline gap-2"><span class="font-bold text-sm" style="color:'+m.color+'">'+m.sender+'</span><span class="text-[10px] text-gray-400">'+m.time+'</span></div>'
+'<p class="text-sm text-gray-700 mt-0.5">'+textHtml+'</p>'
+'</div></div>';
}).join('');
el.scrollTop=el.scrollHeight;
}

function sendMessage(){
var input=document.getElementById('chat-input');
var text=input.value.trim();
if(!text||!state.currentChat)return;
var chatKey=state.currentChat+'_'+state.subChat;
var ch=chatData[chatKey];
if(!ch){
ch={name:'Chat',online:1,messages:[]};
chatData[chatKey]=ch;
}
ch.messages.push({sender:state.settings.name.split(' ')[0],avatar:'https://i.pravatar.cc/100?img=5',time:new Date().toLocaleString('en-GB',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}).replace(',',''),text:text,color:'#9C27B0'});
input.value='';
renderChatConversation(state.currentChat);
}

function renderUpcoming(){
var el=document.getElementById('upcoming-list');
var html='';
// Upcoming applied events
if(state.applied.size>0){
html+='<p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Upcoming</p>';
html+=Array.from(state.applied).map(id=>{
var j=jobs.find(x=>x.id===id);
return '<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3 mb-2 cursor-pointer" onclick="showJob('+j.id+')">'
+'<img src="'+j.img+'" class="w-14 h-14 rounded-xl object-cover">'
+'<div class="flex-1 min-w-0"><h3 class="text-sm font-bold text-gray-900 truncate">'+j.title+'</h3>'
+'<p class="text-gray-400 mt-0.5 text-[11px]">'+j.date+' · '+j.time+'</p></div>'
+'<span class="bg-green-50 text-green-600 text-[10px] font-bold px-2 py-1 rounded-full shrink-0">Confirmed</span></div>';
}).join('');
}
// Past events
html+='<p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 mt-4">Completed</p>';
html+=pastEvents.map(j=>{
return '<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-2">'
+'<div class="flex items-center gap-3 cursor-pointer" onclick="showArchived('+j.id+')">'
+'<img src="'+j.img+'" class="w-14 h-14 rounded-xl object-cover">'
+'<div class="flex-1 min-w-0"><h3 class="text-sm font-bold text-gray-900 truncate">'+j.title+'</h3>'
+'<p class="text-gray-400 mt-0.5 text-[11px]">'+j.date+' · '+j.time+'</p></div>'
+'<span class="bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-1 rounded-full shrink-0">Done</span></div>'
+(!j.reviewed?'<button onclick="event.stopPropagation();openSurvey('+j.id+')" class="mt-3 w-full border border-amber-400 bg-amber-50 text-amber-800 text-xs font-bold py-2 rounded-xl">⭐ Leave a Review (+5 pts)</button>':'<p class="text-[10px] text-green-600 font-medium mt-2 text-center">✓ Reviewed</p>')
+'</div>';
}).join('');
if(state.applied.size===0&&pastEvents.length===0){html='<div class="text-center py-12"><p class="text-gray-400 text-sm">No events yet.</p></div>';}
el.innerHTML=html;
}

function renderRewards(){
var el=document.getElementById('rewards-list');
var items=[
{emoji:'🌱',name:'Plant a Tree',cost:10},
{emoji:'❤️',name:'Donate a Meal',cost:15},
{emoji:'🍦',name:'Ice Cream',cost:20},
{emoji:'☕',name:'Coffee Card',cost:30},
{emoji:'📓',name:'Notebook',cost:40},
{emoji:'💧',name:'Water Bottle',cost:50},
{emoji:'🧴',name:'Sunscreen Kit',cost:60},
{emoji:'🧢',name:'Cap',cost:75},
{emoji:'🧤',name:'Gloves',cost:80},
{emoji:'%',name:'20% OFF',cost:100},
{emoji:'🍕',name:'Pizza Voucher',cost:120},
{emoji:'👕',name:'Red Cross Tee',cost:150},
{emoji:'🎒',name:'Tote Bag',cost:200},
{emoji:'🎬',name:'Movie Ticket',cost:250},
{emoji:'📖',name:'Book Voucher',cost:300},
{emoji:'🚌',name:'Bus Pass',cost:400},
{emoji:'🩹',name:'First Aid Kit',cost:500},
{emoji:'🎫',name:'Museum Pass',cost:600},
{emoji:'🎁',name:'Mystery Box',cost:750},
{emoji:'🏕️',name:'Weekend Trip',cost:1000}
];
el.innerHTML=items.map(r=>'<div class="flex flex-col items-center bg-blue-50/50 p-2 rounded-xl border border-blue-100 cursor-pointer hover:border-blue-300 transition" onclick="claimReward(\''+r.name+'\','+r.cost+')">'
+'<div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-500 mb-1 font-bold">'+r.emoji+'</div>'
+'<p class="text-[10px] font-bold text-center mb-1">'+r.name+'</p>'
+'<span class="bg-blue-200 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full">'+r.cost+'pts</span></div>').join('');
}

function showScreen(name){
if(name!=='job'&&name!=='chat'&&name!=='chat-list'&&name!=='survey'&&name!=='settings'&&name!=='settings-personal'&&name!=='settings-location')previousScreen=name;
document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
document.getElementById('screen-'+name).classList.add('active');
document.querySelectorAll('.nav-btn').forEach(n=>{n.classList.remove('text-gray-900');n.classList.add('text-gray-400');});
var sub=['job','chat','chat-list','survey','settings','settings-personal','settings-location'];
var navTarget=sub.indexOf(name)>=0?(name.startsWith('settings')?'profile':'home'):name;
var navEl=document.querySelector('[data-nav="'+navTarget+'"]');
if(navEl){navEl.classList.remove('text-gray-400');navEl.classList.add('text-gray-900');}
var nav=document.getElementById('bottom-nav');
nav.style.display=(name==='chat')?'none':'';
if(name==='upcoming')renderUpcoming();
if(name==='points')renderRewards();
if(name==='chat-list')renderChannelList();
if(name==='profile')renderProfile();
if(name==='settings')renderSettings();
if(name==='settings-personal')renderSettingsPersonal();
if(name==='settings-location')renderSettingsLocation();
var main=document.querySelector('main');
if(main)main.scrollTop=0;
}

function claimReward(name,cost){
if(state.points>=cost){
state.points-=cost;
var popup=document.getElementById('apply-popup');
popup.querySelector('h3').textContent='Reward Claimed!';
popup.querySelector('p').textContent='You redeemed '+name+' for '+cost+' pts. Remaining: '+state.points+' pts';
popup.classList.remove('hidden');
setTimeout(function(){popup.classList.add('hidden');},2000);
renderRewards();
}else{
var popup=document.getElementById('apply-popup');
popup.querySelector('h3').textContent='Not Enough Points';
popup.querySelector('p').textContent='You need '+cost+' pts but have '+state.points+' pts.';
popup.classList.remove('hidden');
setTimeout(function(){popup.classList.add('hidden');},2000);
}
}

function completeSurvey(positive){
openSurvey(101);
}

var channel=new BroadcastChannel('red_cross_link');
channel.onmessage=function(e){
var data=e.data||{};
if(data.type==='NEW_JOB'&&data.payload){data.payload.id=jobs.length+1;jobs.push(data.payload);renderJobs();}
};

function showArchived(id){
var j=pastEvents.find(x=>x.id===id);
if(!j)return;
var notesHtml=j.extraNotes.map(n=>'<p class="text-sm text-gray-600">'+n+'</p>').join('');
var skillsHtml=j.skills.map(s=>'<li class="text-sm text-gray-600">'+s+'</li>').join('');
var html='<div class="p-4 pt-2">'
+'<div class="flex justify-center mb-2"><img src="assets/cross.png" alt="Red Cross" class="w-10 h-10"></div>'
+'<div class="flex items-center mb-3">'
+'<button onclick="showScreen(\'upcoming\')" class="text-gray-600 shrink-0"><svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg></button>'
+'<h1 class="text-base font-extrabold text-gray-900 text-center flex-1 uppercase leading-tight">'+j.title+'</h1>'
+'<span class="shrink-0 bg-gray-300 text-gray-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase">Archived</span>'
+'</div>'
+'<div class="rounded-xl overflow-hidden mb-3"><img src="'+j.img+'" alt="'+j.title+'" class="w-full h-44 object-cover"></div>'
+'<div class="flex items-center justify-end gap-1.5 mb-4"><span class="text-rc-red text-xs font-semibold">Share with a friend!</span><svg class="w-4 h-4 text-rc-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"/></svg></div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-3">'
+'<div class="flex items-center justify-between mb-2"><h3 class="font-bold text-gray-900 text-sm">Useful skills</h3><span class="font-bold text-gray-900 text-sm">'+j.points+' pts</span></div>'
+'<ul class="list-disc list-inside">'+skillsHtml+'</ul></div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-3">'
+'<h3 class="font-bold text-gray-900 text-sm mb-2">Extra notes</h3>'+notesHtml+'</div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">'
+'<h3 class="font-bold text-gray-900 text-sm mb-2">Description:</h3>'
+'<p class="text-sm text-gray-600 leading-relaxed">'+j.desc+'</p></div>'
+'<button onclick="openChatForJob('+j.id+')" class="w-full bg-amber-400 text-gray-900 font-bold py-3 rounded-xl text-sm">Open Chat</button>'
+'</div>';
document.getElementById('job-detail').innerHTML=html;
showScreen('job');
}

function openSurvey(id){
state.surveyTarget=id;
var j=pastEvents.find(x=>x.id===id);
if(!j)return;
var el=document.getElementById('survey-content');
el.innerHTML='<div class="p-4 pt-2">'
+'<div class="flex justify-center mb-2"><img src="assets/cross.png" alt="Red Cross" class="w-10 h-10"></div>'
+'<div class="flex items-center mb-4">'
+'<button onclick="showScreen(\'upcoming\')" class="text-gray-600 shrink-0"><svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg></button>'
+'<h1 class="text-base font-extrabold text-gray-900 text-center flex-1 uppercase">Leave a Review</h1></div>'
+'<h2 class="font-bold text-gray-900 text-sm text-center mb-3">'+j.title.toUpperCase()+'</h2>'
+'<div class="rounded-xl overflow-hidden mb-5"><img src="'+j.img+'" class="w-full h-36 object-cover"></div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-3 text-center">'
+'<p class="font-bold text-gray-900 text-sm mb-2">How was your overall experience?</p>'
+'<div class="flex justify-between mb-1"><span class="text-xs text-gray-400">Bad</span><span class="text-xs text-gray-400">Good</span></div>'
+'<div class="flex justify-center gap-2" id="stars1">'+renderStars('stars1')+'</div></div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-3 text-center">'
+'<p class="font-bold text-gray-900 text-sm mb-2">How were the personnel?</p>'
+'<div class="flex justify-between mb-1"><span class="text-xs text-gray-400">Bad</span><span class="text-xs text-gray-400">Good</span></div>'
+'<div class="flex justify-center gap-2" id="stars2">'+renderStars('stars2')+'</div></div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-3 text-center">'
+'<p class="font-bold text-gray-900 text-sm mb-2">Were you called for first aid?</p>'
+'<div class="flex justify-center gap-4 mt-2">'
+'<label class="flex flex-col items-center gap-1 cursor-pointer"><input type="radio" name="firstaid" value="no" class="w-5 h-5 accent-rc-red"><span class="text-xs font-medium">No</span></label>'
+'<label class="flex flex-col items-center gap-1 cursor-pointer"><input type="radio" name="firstaid" value="yes" class="w-5 h-5 accent-rc-red"><span class="text-xs font-medium">Yes</span></label>'
+'</div></div>'
+'<div class="mb-3"><p class="font-bold text-gray-900 text-sm mb-2 text-center">Any additional comments</p>'
+'<textarea class="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm outline-none h-20 resize-none" placeholder="Write here..."></textarea></div>'
+'<p class="text-center text-sm font-bold text-gray-600 mb-2">+5 points</p>'
+'<button onclick="submitSurvey()" class="w-full bg-amber-400 text-gray-900 font-bold py-3 rounded-xl text-sm">Send</button>'
+'</div>';
showScreen('survey');
}

function renderStars(group){
var html='';
for(var i=1;i<=4;i++){
html+='<button onclick="setStars(\''+group+'\','+i+')" class="star-btn text-3xl text-amber-400 transition hover:scale-110" data-group="'+group+'" data-val="'+i+'">★</button>';
}
return html;
}

function setStars(group,val){
document.querySelectorAll('[data-group="'+group+'"]').forEach(function(b,i){
b.style.opacity=i<val?'1':'0.3';
});
}

function submitSurvey(){
var ev=pastEvents.find(x=>x.id===state.surveyTarget);
if(ev)ev.reviewed=true;
state.points+=5;
state.surveyDone=true;
var banner=document.getElementById('survey-banner');
if(banner)banner.style.display='none';
showApplyPopup(function(){showScreen('upcoming');});
document.querySelector('#apply-popup .popup-card h3').textContent='Review Submitted!';
document.querySelector('#apply-popup .popup-card p').textContent='+5 points earned!';
}

function renderProfile(){
var s=state.settings;
var el=document.getElementById('profile-content');
var appliedHtml=Array.from(state.applied).map(id=>{
var j=jobs.find(x=>x.id===id);
if(!j)return '';
return '<div class="flex items-center gap-3 mb-3">'
+'<div class="relative"><img src="'+j.img+'" class="w-14 h-14 rounded-xl object-cover">'
+'<span class="absolute -top-1 -right-1 bg-amber-400 text-[8px] font-bold px-1.5 py-0.5 rounded-full text-gray-900">Soon</span></div>'
+'<div class="flex-1 min-w-0"><h4 class="text-sm font-bold text-gray-900 truncate">'+j.title+'</h4>'
+'<p class="text-[11px] text-gray-400">'+j.date+'</p><p class="text-[11px] text-gray-400">'+j.time+'</p>'
+'<p class="text-[11px] text-gray-400">'+j.skills.join(', ')+'</p></div>'
+'<button onclick="showJob('+j.id+')" class="text-rc-red text-xs font-bold border border-rc-red px-3 py-1 rounded-full">Read More</button></div>';
}).join('');

el.innerHTML='<div class="flex items-start justify-between pt-2 mb-2">'
+'<span onclick="showScreen(\'points\')" class="cursor-pointer hover:bg-gray-50 transition text-sm font-bold text-teal-700 bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100">'+state.points+' pts</span>'
+'<img src="assets/cross.png" alt="Red Cross" class="w-14 h-14"></div>'
+'<div class="flex flex-col items-center mb-6">'
+'<div class="w-20 h-20 rounded-full bg-rc-red flex items-center justify-center text-white text-3xl font-bold shadow-md mb-2 border-4 border-white">'+s.name.charAt(0)+'</div>'
+'<h2 class="text-lg font-bold text-gray-900">'+s.name+'</h2>'
+'<p class="text-xs text-gray-500">Volunteer Account</p></div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">'
+'<div class="grid grid-cols-2 gap-3 text-sm">'
+'<div><p class="text-xs text-gray-500 font-bold mb-1">Name</p><p class="font-medium">'+s.name.split(' ')[0]+'</p></div>'
+'<div><p class="text-xs text-gray-500 font-bold mb-1">Phone</p><p class="font-medium">'+s.phone+'</p></div>'
+'<div class="col-span-2"><p class="text-xs text-gray-500 font-bold mb-1">Email</p><p class="font-medium">'+s.email+'</p></div>'
+'</div></div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-3">'
+'<h3 class="font-bold text-gray-900 text-sm mb-1">Skills</h3>'
+'<p class="text-sm text-gray-600">First Aid</p><p class="text-sm text-gray-600">Pet care</p><p class="text-sm text-gray-600">Cooking</p></div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-3 cursor-pointer hover:bg-gray-50 transition" onclick="showScreen(\'upcoming\')">'
+'<div class="flex items-center justify-between mb-1"><h3 class="font-bold text-gray-900 text-sm">Previous Jobs / Events Attended</h3><svg class="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg></div>'
+pastEvents.map(e=>'<p class="text-sm text-gray-600">'+e.title+'</p>').join('')+'</div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-3 cursor-pointer hover:bg-gray-50 transition" onclick="showScreen(\'points\')">'
+'<div class="flex justify-between items-center"><h3 class="font-bold text-gray-900 text-sm">Accumulated Points</h3><span class="font-bold text-teal-700 text-sm">'+state.points+' pts</span></div></div>'
+'<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">'
+'<h3 class="font-bold text-gray-900 text-sm mb-3">My Upcoming Events</h3>'
+(appliedHtml||'<p class="text-sm text-gray-400">No upcoming events</p>')+'</div>'
+'<button onclick="showScreen(\'settings\')" class="w-full bg-teal-700 text-white font-bold py-3 rounded-xl mb-3 text-sm flex items-center justify-center gap-2 shadow-sm">⚙️ Settings</button>'
+'<button onclick="window.location.href=\'index.html\'" class="w-full bg-gray-200 text-gray-700 font-bold py-3 rounded-xl shadow-sm">Log out</button>';
}


function renderSettings(){
document.getElementById('settings-content').innerHTML='<div class="p-4 pt-2">'
+'<div class="flex justify-center mb-2"><img src="assets/cross.png" alt="Red Cross" class="w-10 h-10"></div>'
+'<div class="flex items-center mb-6"><button onclick="showScreen(\'profile\')" class="text-gray-600 shrink-0"><svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg></button><h1 class="text-base font-extrabold text-gray-900 text-center flex-1 uppercase">Settings</h1></div>'
+'<div class="bg-amber-50 rounded-2xl p-4 border border-amber-100 mb-6 space-y-1">'
+'<button onclick="showScreen(\'settings-personal\')" class="flex items-center gap-3 w-full py-3 border-b border-amber-100 text-left"><svg class="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0"/></svg><span class="text-sm font-medium text-gray-800">Personal information</span></button>'
+'<button onclick="showScreen(\'settings-location\')" class="flex items-center gap-3 w-full py-3 border-b border-amber-100 text-left"><svg class="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/></svg><span class="text-sm font-medium text-gray-800">Location</span></button>'
+'<button class="flex items-center gap-3 w-full py-3 border-b border-amber-100 text-left"><svg class="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg><span class="text-sm font-medium text-gray-800">Terms of service</span></button>'
+'</div>'
+'<button onclick="window.location.href=\'index.html\'" class="w-full bg-rc-red text-white font-bold py-3 rounded-xl text-sm">Log out</button></div>';
}

function renderSettingsPersonal(){
var s=state.settings;
document.getElementById('settings-personal-content').innerHTML='<div class="p-4 pt-2">'
+'<div class="flex justify-center mb-2"><img src="assets/cross.png" alt="Red Cross" class="w-10 h-10"></div>'
+'<div class="flex items-center mb-6">'
+'<button onclick="showScreen(\'settings\')" class="text-gray-600 shrink-0"><svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg></button>'
+'<h1 class="text-base font-extrabold text-gray-900 text-center flex-1 uppercase">Settings</h1></div>'
+'<div class="space-y-4">'
+'<div><label class="block text-sm font-bold text-gray-700 mb-1">Name</label><input type="text" value="'+s.name.split(' ')[0]+'" class="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none"></div>'
+'<div><label class="block text-sm font-bold text-gray-700 mb-1">Family name</label><input type="text" value="'+s.name.split(' ')[1]+'" class="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none"></div>'
+'<div><label class="block text-sm font-bold text-gray-700 mb-1">Email</label><input type="email" value="'+s.email+'" class="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none"></div>'
+'<div><label class="block text-sm font-bold text-gray-700 mb-1">Password</label><input type="password" value="'+s.password+'" class="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none"></div>'
+'<div><label class="block text-sm font-bold text-gray-700 mb-1">Phone number</label><input type="tel" value="'+s.phone+'" class="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none"></div>'
+'</div>'
+'<button onclick="alert(\'Are you sure?\')" class="w-full border-2 border-rc-red text-rc-red font-bold py-3 rounded-xl text-sm mt-8">Delete account</button></div>';
}

function renderSettingsLocation(){
var s=state.settings;
document.getElementById('settings-location-content').innerHTML='<div class="p-4 pt-2">'
+'<div class="flex justify-center mb-2"><img src="assets/cross.png" alt="Red Cross" class="w-10 h-10"></div>'
+'<div class="flex items-center mb-6">'
+'<button onclick="showScreen(\'settings\')" class="text-gray-600 shrink-0"><svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg></button>'
+'<h1 class="text-base font-extrabold text-gray-900 text-center flex-1 uppercase">Settings</h1></div>'
+'<div class="space-y-4">'
+'<div><label class="block text-sm font-bold text-gray-700 mb-1">Country</label><input type="text" value="'+s.country+'" class="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none"></div>'
+'<div><label class="block text-sm font-bold text-gray-700 mb-1">City location</label><input type="text" value="'+s.city+'" class="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none"></div>'
+'<div><label class="block text-sm font-bold text-gray-700 mb-1">Radius</label>'
+'<input type="range" min="5" max="100" value="'+s.radius+'" class="w-full accent-rc-red" oninput="document.getElementById(\'radius-val\').textContent=this.value+\' km radius\'">'
+'<p class="text-sm text-gray-600 mt-1 text-center" id="radius-val">'+s.radius+' km radius</p></div>'
+'<div class="bg-gray-100 rounded-xl h-48 flex items-center justify-center text-gray-400 text-sm mt-2 overflow-hidden">'
+'<img src="https://maps.googleapis.com/maps/api/staticmap?center=Copenhagen&zoom=10&size=400x200&maptype=roadmap" onerror="this.parentElement.innerHTML=\'🗺️ Map Preview\'" class="w-full h-full object-cover rounded-xl">'
+'</div></div></div>';
}

renderJobs();renderUpcoming();
