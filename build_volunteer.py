import pathlib, textwrap

html = r'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0,maximum-scale=1.0,user-scalable=no">
<title>Red Cross Volunteer</title>
<script src="https://cdn.tailwindcss.com"><\/script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<script>
tailwind.config={theme:{extend:{fontFamily:{inter:['Inter','sans-serif']},colors:{rc:{red:'#E4002B',dark:'#C8102E',light:'#FFF0F0',bg:'#F7F8FA',card:'#FFFFFF',accent:'#FF6B6B',gold:'#F59E0B',green:'#10B981'}}}}}
<\/script>
<style>
*{margin:0;padding:0;box-sizing:border-box;font-family:'Inter',sans-serif;-webkit-tap-highlight-color:transparent}
body{background:#F7F8FA;overflow-x:hidden}
.screen{display:none;flex-direction:column;min-height:100vh;padding-bottom:80px}
.screen.active{display:flex}
.phone-frame{width:390px;height:844px;margin:20px auto;overflow-y:auto;overflow-x:hidden;position:relative;border-radius:40px;border:6px solid #1a1a1a;box-shadow:0 20px 60px rgba(0,0,0,.3);background:#F7F8FA}
.bottom-nav{position:sticky;bottom:0;left:0;right:0;height:72px;background:white;border-top:1px solid #f0f0f0;display:flex;justify-content:space-around;align-items:center;padding-bottom:8px;z-index:50;margin-top:auto}
.nav-item{display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;padding:8px 12px;transition:.2s}
.nav-item.active svg,.nav-item.active span{color:#  E4002B}
.nav-item span{font-size:10px;color:#9ca3af;font-weight:500}
.nav-item svg{width:22px;height:22px;color:#9ca3af}
.job-card{background:white;border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.06);cursor:pointer;transition:transform .2s,box-shadow .2s}
.job-card:active{transform:scale(.98)}
.badge{display:inline-flex;align-items:center;padding:4px 10px;border-radius:20px;font-size:11px;font-weight:600}
.btn-apply{background:linear-gradient(135deg,#E4002B,#FF4757);color:white;border:none;padding:14px 0;border-radius:14px;font-size:15px;font-weight:700;width:100%;cursor:pointer;transition:transform .15s,box-shadow .15s;box-shadow:0 4px 15px rgba(228,0,43,.3)}
.btn-apply:active{transform:scale(.97)}
.btn-apply.applied{background:linear-gradient(135deg,#10B981,#059669);box-shadow:0 4px 15px rgba(16,185,129,.3)}
.points-card{background:linear-gradient(135deg,#E4002B 0%,#FF6B6B 100%);border-radius:20px;padding:24px;color:white;position:relative;overflow:hidden}
.points-card::after{content:'';position:absolute;top:-30px;right:-30px;width:120px;height:120px;background:rgba(255,255,255,.1);border-radius:50%}
.reward-card{background:white;border-radius:14px;padding:16px;display:flex;align-items:center;gap:14px;box-shadow:0 2px 8px rgba(0,0,0,.05)}
.survey-card{background:linear-gradient(135deg,#FEF3C7,#FDE68A);border-radius:16px;padding:18px;border:1px solid rgba(245,158,11,.2)}
.fade-in{animation:fadeIn .3s ease}
@keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
</style>
</head>
<body>
<div class="phone-frame" id="app">

<!-- HOME SCREEN -->
<div class="screen active" id="screen-home">
<div class="px-5 pt-12 pb-4">
<div class="flex items-center justify-between mb-1">
<div><p class="text-xs text-gray-400 font-medium">Welcome back</p><h1 class="text-xl font-bold text-gray-900">Sarah Jensen</h1></div>
<div class="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">SJ</div>
</div></div>

<!-- Survey Banner -->
<div class="px-5 mb-4" id="survey-banner">
<div class="survey-card fade-in">
<div class="flex items-center gap-2 mb-2">
<svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
<span class="text-sm font-bold text-amber-800">Post-Event Survey</span>
<span class="badge bg-amber-500 text-white ml-auto" style="font-size:10px">+5 pts</span>
</div>
<p class="text-xs text-amber-700 mb-3">How was your experience at <strong>Beach Cleanup Drive</strong>?</p>
<div class="flex gap-2">
<button onclick="completeSurvey(true)" class="flex-1 py-2 rounded-lg bg-white border border-amber-300 text-amber-800 text-xs font-semibold">&#128077; Great!</button>
<button onclick="completeSurvey(false)" class="flex-1 py-2 rounded-lg bg-white border border-amber-300 text-amber-800 text-xs font-semibold">&#128078; Not great</button>
</div></div></div>

<div class="px-5 mb-3 flex items-center justify-between">
<h2 class="text-base font-bold text-gray-900">Available Jobs</h2>
<span class="text-xs text-gray-400 font-medium">4 open</span>
</div>
<div class="px-5 space-y-3 pb-4" id="job-list"></div>
</div>

<!-- JOB INFO SCREEN -->
<div class="screen" id="screen-job">
<div id="job-detail" class="fade-in"></div>
</div>

<!-- UPCOMING SCREEN -->
<div class="screen" id="screen-upcoming">
<div class="px-5 pt-12 pb-4">
<h1 class="text-xl font-bold text-gray-900 mb-4">Upcoming Events</h1>
<div id="upcoming-list" class="space-y-3"></div>
</div></div>

<!-- POINTS SCREEN -->
<div class="screen" id="screen-points">
<div class="px-5 pt-12 pb-4 fade-in">
<h1 class="text-xl font-bold text-gray-900 mb-4">Points Store</h1>
<div class="points-card mb-5">
<p class="text-sm opacity-80 font-medium">Your Balance</p>
<p class="text-4xl font-extrabold mt-1" id="points-display">120</p>
<p class="text-xs opacity-60 mt-1">Keep volunteering to earn more!</p>
</div>
<h3 class="text-sm font-bold text-gray-700 mb-3">Redeem Rewards</h3>
<div class="space-y-3" id="rewards-list"></div>
</div></div>

<!-- PROFILE SCREEN -->
<div class="screen" id="screen-profile">
<div class="px-5 pt-12 pb-4 fade-in">
<div class="flex flex-col items-center mb-6">
<div class="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-3">SJ</div>
<h1 class="text-lg font-bold text-gray-900">Sarah Jensen</h1>
<p class="text-xs text-gray-400">Volunteer since Jan 2025</p>
</div>
<div class="space-y-3">
<div class="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between"><span class="text-sm text-gray-700 font-medium">Events Completed</span><span class="text-sm font-bold text-red-600">8</span></div>
<div class="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between"><span class="text-sm text-gray-700 font-medium">Hours Volunteered</span><span class="text-sm font-bold text-red-600">42</span></div>
<div class="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between"><span class="text-sm text-gray-700 font-medium">Skills</span><span class="text-xs font-medium text-gray-500">First Aid, Driving</span></div>
<div class="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between"><span class="text-sm text-gray-700 font-medium">Notifications</span><span class="text-xs text-green-600 font-semibold">On</span></div>
</div></div></div>

<!-- BOTTOM NAV -->
<nav class="bottom-nav">
<div class="nav-item active" onclick="showScreen('home')" data-nav="home">
<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1"/></svg>
<span>Home</span></div>
<div class="nav-item" onclick="showScreen('upcoming')" data-nav="upcoming">
<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
<span>Upcoming</span></div>
<div class="nav-item" onclick="showScreen('points')" data-nav="points">
<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
<span>Points</span></div>
<div class="nav-item" onclick="showScreen('profile')" data-nav="profile">
<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
<span>Profile</span></div>
</nav>
</div>

<script>
const jobs=[
{id:1,title:'Retirement Home Excursion',date:'May 15, 2026',time:'09:00 - 14:00',location:'Sunrise Care Center, Copenhagen',skills:['Elderly Care','Patience','First Aid'],desc:'Join us for a heartwarming day trip with residents of Sunrise Care Center. Help facilitate outdoor activities, assist with mobility, and provide companionship during a scenic park visit.',img:'assets/elderly.png',spots:3,category:'Care',points:15},
{id:2,title:'Homeless Kitchen Service',date:'May 18, 2026',time:'16:00 - 21:00',location:'City Mission Hall, Vesterbro',skills:['Food Handling','Teamwork'],desc:'Prepare and serve warm meals to those in need at the City Mission. Tasks include food prep, serving, and cleanup. A rewarding evening making a direct impact.',img:'assets/kitchen.png',spots:5,category:'Community',points:12},
{id:3,title:'Dog Shelter Walk Day',date:'May 22, 2026',time:'10:00 - 13:00',location:'Happy Paws Shelter, Amager',skills:['Animal Handling','Physical Fitness'],desc:'Take shelter dogs on walks around the neighborhood. Helps socialize the animals and gives them exercise. Perfect for animal lovers!',img:'assets/dog_walking.png',spots:4,category:'Animals',points:10},
{id:4,title:'Community Concert Setup',date:'May 28, 2026',time:'12:00 - 20:00',location:'Faelledparken, Osterbro',skills:['Heavy Lifting','Teamwork','Logistics'],desc:'Help set up staging, seating, and equipment for the annual community charity concert. A fun, physical day ending with a free concert!',img:'assets/concert.png',spots:6,category:'Events',points:18}
];

const rewards=[
{id:1,name:'Red Cross T-Shirt',cost:50,emoji:'&#128085;'},
{id:2,name:'Coffee Voucher',cost:30,emoji:'&#9749;'},
{id:3,name:'Cinema Ticket',cost:75,emoji:'&#127916;'},
{id:4,name:'Tote Bag',cost:40,emoji:'&#128092;'},
{id:5,name:'Thank You Certificate',cost:20,emoji:'&#128220;'}
];

let state={points:120,applied:new Set(),surveyDone:false};

function renderJobs(){
const el=document.getElementById('job-list');
el.innerHTML=jobs.map(function(j){
return '<div class="job-card" onclick="showJob('+j.id+')">'
+'<div class="relative"><img src="'+j.img+'" alt="'+j.title+'" class="w-full h-36 object-cover">'
+'<span class="badge bg-white/90 text-gray-700 absolute top-3 left-3 backdrop-blur-sm" style="font-size:10px">'+j.category+'</span>'
+'<span class="badge bg-red-600/90 text-white absolute top-3 right-3" style="font-size:10px">+'+j.points+' pts</span></div>'
+'<div class="p-4"><h3 class="font-bold text-sm text-gray-900 mb-1">'+j.title+'</h3>'
+'<div class="flex items-center gap-3 text-gray-400" style="font-size:11px">'
+'<span class="flex items-center gap-1"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'+j.date+'</span>'
+'<span class="flex items-center gap-1"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'+j.spots+' spots</span>'
+'</div></div></div>';
}).join('');
}

function showJob(id){
var j=jobs.find(function(x){return x.id===id});
var applied=state.applied.has(id);
var skillsHtml=j.skills.map(function(s){return '<span class="badge bg-gray-100 text-gray-600 text-xs">'+s+'</span>'}).join('');
document.getElementById('job-detail').innerHTML=
'<div class="relative">'
+'<img src="'+j.img+'" alt="'+j.title+'" class="w-full h-52 object-cover">'
+'<button onclick="showScreen(\'home\')" class="absolute top-10 left-4 w-9 h-9 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-md">'
+'<svg class="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg></button>'
+'<div class="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#F7F8FA] to-transparent"></div></div>'
+'<div class="px-5 -mt-2 relative z-10">'
+'<div class="flex items-start justify-between mb-2"><h1 class="text-lg font-extrabold text-gray-900 leading-tight flex-1 pr-3">'+j.title+'</h1>'
+'<span class="badge bg-red-50 text-red-600 shrink-0">+'+j.points+' pts</span></div>'
+'<div class="space-y-2.5 mb-5">'
+'<div class="flex items-center gap-3 text-sm text-gray-600"><svg class="w-4 h-4 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg><span>'+j.date+'</span></div>'
+'<div class="flex items-center gap-3 text-sm text-gray-600"><svg class="w-4 h-4 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg><span>'+j.time+'</span></div>'
+'<div class="flex items-center gap-3 text-sm text-gray-600"><svg class="w-4 h-4 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg><span>'+j.location+'</span></div>'
+'<div class="flex items-center gap-3 text-sm text-gray-600"><svg class="w-4 h-4 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg><span>'+j.spots+' spots remaining</span></div></div>'
+'<div class="mb-4"><h3 class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Skills Needed</h3>'
+'<div class="flex flex-wrap gap-2">'+skillsHtml+'</div></div>'
+'<div class="mb-6"><h3 class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Description</h3>'
+'<p class="text-sm text-gray-600 leading-relaxed">'+j.desc+'</p></div>'
+'<button class="btn-apply '+(applied?'applied':'')+'" onclick="applyJob('+j.id+')" '+(applied?'disabled':'')+'>'+(applied?'&#10003; Applied':'Apply Now')+'</button>'
+'<p class="text-center text-gray-400 mt-2 mb-4" style="font-size:10px">'+(applied?'You have applied for this event':'By applying you commit to attending')+'</p></div>';
showScreen('job');
}

function applyJob(id){state.applied.add(id);showJob(id);renderUpcoming();}

function renderUpcoming(){
var el=document.getElementById('upcoming-list');
if(state.applied.size===0){el.innerHTML='<div class="text-center py-12"><p class="text-gray-400 text-sm">No upcoming events yet.</p><p class="text-gray-300 text-xs mt-1">Apply for jobs on the Home screen!</p></div>';return;}
var arr=Array.from(state.applied);
el.innerHTML=arr.map(function(id){var j=jobs.find(function(x){return x.id===id});
return '<div class="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">'
+'<img src="'+j.img+'" class="w-14 h-14 rounded-xl object-cover" alt="'+j.title+'">'
+'<div class="flex-1 min-w-0"><h3 class="text-sm font-bold text-gray-900 truncate">'+j.title+'</h3>'
+'<p class="text-gray-400 mt-0.5" style="font-size:11px">'+j.date+' · '+j.time+'</p></div>'
+'<span class="badge bg-green-50 text-green-600 shrink-0" style="font-size:10px">Confirmed</span></div>';}).join('');
}

function renderRewards(){
var el=document.getElementById('rewards-list');
el.innerHTML=rewards.map(function(r){
var canAfford=state.points>=r.cost;
return '<div class="reward-card"><span class="text-2xl">'+r.emoji+'</span>'
+'<div class="flex-1"><h4 class="text-sm font-bold text-gray-900">'+r.name+'</h4><p class="text-gray-400" style="font-size:11px">'+r.cost+' points</p></div>'
+'<button onclick="redeemReward('+r.id+')" class="text-xs font-bold px-3 py-1.5 rounded-lg '+(canAfford?'text-red-600 bg-red-50':'text-gray-300 bg-gray-50')+'" '+(canAfford?'':'disabled')+'>'+(canAfford?'Redeem':'Locked')+'</button></div>';}).join('');
}

function redeemReward(id){var r=rewards.find(function(x){return x.id===id});if(state.points>=r.cost){state.points-=r.cost;document.getElementById('points-display').textContent=state.points;renderRewards();}}

function completeSurvey(positive){
state.surveyDone=true;state.points+=5;
document.getElementById('survey-banner').innerHTML='<div class="bg-green-50 rounded-xl p-4 text-center border border-green-200 fade-in"><p class="text-sm font-semibold text-green-700">Thanks for the feedback! +5 points earned &#127881;</p></div>';
document.getElementById('points-display').textContent=state.points;
setTimeout(function(){document.getElementById('survey-banner').style.display='none';},3000);
}

function showScreen(name){
document.querySelectorAll('.screen').forEach(function(s){s.classList.remove('active')});
document.getElementById('screen-'+name).classList.add('active');
document.querySelectorAll('.nav-item').forEach(function(n){n.classList.remove('active')});
var navTarget=name==='job'?'home':name;
var navEl=document.querySelector('[data-nav="'+navTarget+'"]');
if(navEl)navEl.classList.add('active');
if(name==='upcoming')renderUpcoming();
if(name==='points'){document.getElementById('points-display').textContent=state.points;renderRewards();}
document.querySelector('.phone-frame').scrollTop=0;
}

// BroadcastChannel listener
var channel=new BroadcastChannel('red_cross_link');
channel.onmessage=function(e){
var data=e.data||{};
if(data.type==='NEW_JOB'&&data.payload){data.payload.id=jobs.length+1;jobs.push(data.payload);renderJobs();}
if(data.type==='UPDATE_POINTS'&&data.payload){state.points+=data.payload.amount;document.getElementById('points-display').textContent=state.points;}
if(data.type==='NOTIFICATION'&&data.payload){console.log('Notification:',data.payload.message);}
};

renderJobs();renderUpcoming();renderRewards();
<\/script>
</body>
</html>'''

pathlib.Path('volunteer.html').write_text(html, encoding='utf-8')
print('Done - wrote volunteer.html')
