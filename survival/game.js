'use strict';
(() => {
const CFG = {
  // 폭은 420에서 시작해 옆으로 긴 화면에서만 16:9(1138)까지 넓어진다
  width:420, maxWidth:1138, minHeight:640, maxHeight:940, density:2, maxStep:.05,
  hp:100, speed:150, radius:12, invincible:.6, stick:42,
  interval:.8, range:105, arc:160, damage:10, variance:2, crit:.1, multiplier:2, swing:.25,
  motion:{scale:.426,windup:.1,recover:.16,hold:1,vertical:.77,keep:.35,turn:26,lift:20,idle:.34,side:.2},
  slime:{size:13,noDebuff:false}, slimeHp:10, growth:5, minute:60, slimeSpeed:42, spread:10, touch:5,
  rates:[[0,2.8],[60,3],[180,5.4],[300,9]], end:300, initial:6, limit:150, stress:300,
  raid:{at:240,rate:2,limit:280,wave:{every:12,count:24},loadout:{spin:3,fire:2,wave:2,bolt:2,boots:1}},
  king:{at:300,hp:3000,growth:0,size:54,noDebuff:true,touch:12,ult:300,
    speed:34,idle:1.3,squash:.45,air:[1.1,1,.95],gap:.35,slam:1,radius:105,damage:30,
    split:1.1,children:10,scale:[1,.9,.8],entry:150,flee:1.5,fleeSpeed:530,
    rate:1,limit:25,wolves:4,win:1.4,heavy:.15,lift:180,zoom:.78,sole:130,bob:.035,
    dust:16,shards:42,dustSpeed:200,dustSpread:60,shardSpeed:360,shardSpread:130,
    toss:100,loadout:{spin:3,fire:3,wave:3,bolt:3,boots:2}},
  // 2스테이지 보스. 모든 공격은 붉은 표시(wait)가 먼저 나온다.
  // charge 돌진: past 기사를 지나쳐 가는 거리, again 두 번째 돌진의 표시 시간, stuck 칼이 박혀 멈추는 시간
  // sweep 휘두르기: near 이 안에 있으면 고름 / call 부르기: count 병사 수, ring 기사 둘레의 거리 / limit 모두 합친 적의 수
  captain:{at:300,hp:6600,growth:0,size:36,noDebuff:true,touch:10,ult:300,knight:true,
    speed:52,enter:1.6,idle:.4,entry:170,flee:1.5,fleeSpeed:530,scale:[1],
    charge:{wait:1,again:.75,speed:560,past:110,min:300,max:520,damage:25,stuck:1},
    sweep:{wait:.95,near:165,radius:155,damage:25,show:.35,rest:.8},
    call:{wait:1.5,count:6,ring:150},
    rate:1,limit:24,wolves:3,win:3.6,apart:104,heavy:.15,zoom:.9,
    loadout:{spin:3,fire:3,wave:3,bolt:3,boots:2}},
  retry:.5,
  recycle:1.3, margin:24, spacing:28, knock:.15, white:.08,
  wolf:{size:13,noDebuff:false,hp:22,growth:7,speed:62,touch:8,range:170,wait:.6,dash:330,duration:.55,rest:.9,min:.1,max:.2,limit:16,test:.18},
  archer:{size:13,noDebuff:false,hp:16,growth:4,speed:40,near:170,far:230,aim:.7,interval:2.6,arrow:190,damage:6,life:3,cap:40,radius:5,min:.06,max:.12,limit:12,test:.12},
  itemPool:300, gemValue:2, potionChance:.02, potionGap:20, potionLimit:2, heal:25, magnetChance:.004, guarantee:150,
  lock:.4, grace:.7, fullHeal:30, cards:3, slots:5, maxRank:3, skip:30,
  pair:['fire','ice'], oneOfPair:true, burnNumbers:12,
  golem:{size:30,noDebuff:true,at:180,hp:700,growth:0,speed:44,touch:10,range:140,wait:.9,radius:85,damage:16,rest:1.1,interval:3.2,gem:15,open:28,rocks:18},
  notice:1.5, evolution:.9, gather:.4,
  whirl:{name:{fire:'불꽃 회오리',ice:'눈보라 회오리'},count:8,range:121,sway:11,size:44,radius:23,
    period:1.3,cycle:1.6,damage:18,gap:.35,effect:{push:8}},
  // width는 세운 폰(짧은 쪽 420)의 검기 반폭. 넓은 화면에서는 화면 짧은 쪽에 맞춰 커진다
  // cap 쓰고 나서 다시 쓸 때까지의 시간(초). 게임 시간으로만 차고, 멈춤과 카드 고르기 때는 흐르지 않는다
  ult:{cap:40,charge:.25,flight:.5,after:.5,trail:.22,angles:16,weight:30,width:110,damage:150,
    // 2단계 십자 검기: 엇갈린 두 줄, 더 센 피해
    cross:{name:'십자 검기',damage:260,boss:480,notice:2.6},
    // 3단계 태양의 검: 기사 둘레를 한 바퀴 벤다. reach 세운 폰(짧은 쪽 420)에서 칼끝까지의 거리, turn 한 바퀴 도는 초, tail 뒤따르는 빛의 길이(라디안)
    sun:{name:'태양의 검',damage:400,boss:720,reach:330,turn:.66,tail:2.6,fade:.3,grains:72,grain:.5}},
  // 스테이지마다 다른 것은 여기 한 줄에 모은다. tough 1분 뒤 적 체력 배수, sting 맞을 때 피해 배수, ult 필살기를 들고 시작, cross 3분 상자에서 십자 검기, sun 십자 검기를 들고 시작해 상자에서 태양의 검, king 보스 설정, boss 보스 이름
  // jars 부서지는 항아리: cell 칸 하나의 크기, chance 칸에 있을 확률, reach 깨지는 거리, gems 크리스탈 수, potion 물약 확률, regrow 다시 놓이는 시간, clear 시작 자리 둘레에 비우는 거리
  stages:{
    forest:{name:'숲',tough:1,sting:1,ult:false,cross:false,king:'king',boss:'슬라임 킹',jars:null},
    castle:{name:'폐허가 된 성',tough:1.8,sting:1.2,ult:true,cross:true,king:'captain',boss:'해골 기사단장',
      jars:{cell:330,chance:.5,reach:60,gems:3,potion:.08,regrow:60,clear:120,shards:9,time:.5}},
    // sinks 모래 늪: rx·ry 느려지는 자리의 반지름, knight·foe 기사와 적이 느려지는 정도 / decos 보기만 하는 바위와 기둥
    desert:{name:'해 질 녘 사막',tough:2,sting:1.2,ult:true,cross:true,sun:true,king:'pharaoh',boss:'파라오',
      jars:{cell:330,chance:.5,reach:60,gems:3,potion:.08,regrow:60,clear:120,shards:9,time:.5},
      sinks:{cell:560,chance:.42,rx:76,ry:38,knight:.6,foe:.6,clear:230},
      decos:{cell:300,chance:.55,clear:110,kinds:[['o_rock',.28],['o_flat',.48],['o_pillar',.62],['o_fallen',.75],['o_lion',.82],['o_bush',1]]}}
  },
  // 배경음(music.js): 필살기·진화 때와 고르기·멈춤 때의 크기, 한 화면에 곡을 만드는 시간(1/1000초: 기다릴 때, 하는 중)
  music:{burst:.35,rest:.4,idle:8,busy:3},
  // 반짝 카드: pick 몇 번째 레벨업에 꼭 한 장 나오는지. 나머지는 스킬마다 붙는 덤이다.
  shiny:{
    pick:4,skills:['spin','wave','fire','bolt','fly','gale','ice','boots','ring'],
    text:{spin:'진주빛 표창 두 개가 반대로 돌아요',wave:'끝까지 간 검기가 되돌아와요',fire:'적이 쓰러지면 불이 옆으로 옮아요',
      bolt:'끝에서 전기가 사방으로 한 번 더 터져요',fly:'튕길 때 빛 칼날 세 개가 흩어져요',gale:'사라질 때 모인 적이 한꺼번에 펑!',ice:'적이 쓰러지면 얼음꽃이 터져요',boots:'바람길이 적을 옆으로 밀어내요',ring:'빛 방패가 한 번 막아 줘요'},
    // count 덤 검의 수, out 본래 검보다 바깥으로 나간 거리, period 한 바퀴 도는 초, radius 검의 반지름, ratio 본래 검 피해에 곱하는 몫, gap 같은 적을 다시 때리기까지
    spin:{count:2,out:46,period:2.4,size:58,radius:30,ratio:.7,gap:.45},
    // speed 되돌아올 때 빠르기 배수, life 되돌아오는 가장 긴 시간, limit 한 번에 떠 있는 검기 수
    wave:{speed:1.25,life:2,limit:24},
    // count 한 마리에서 옮겨붙는 수, range 옮겨붙는 거리, time 불씨가 날아가는 초, limit 한 번에 날아가는 불씨 수
    fire:{count:2,range:95,time:.32,limit:24},
    // wait 마지막 적이 맞고 나서 터지기까지, radius 터지는 둘레, ratio 처음 피해에 곱하는 몫, show 터지는 빛이 보이는 초, limit 한 번에 터지는 수
    bolt:{wait:.136,radius:78,ratio:.6,show:.5,limit:9},
    // count 한 번 튕길 때 칼날 수, spread 벌어지는 각도(라디안), speed 빠르기, life 날아가는 초, touch 칼날의 반지름, ratio 본래 검 피해에 곱하는 몫, limit 한 번에 떠 있는 칼날 수
    fly:{count:3,spread:.6,speed:430,life:.55,touch:10,ratio:.4,limit:30},
    // radius 얼음꽃이 느리게 하는 둘레, life 꽃이 보이는 초, limit 한 번에 피는 꽃 수
    ice:{radius:78,life:.55,limit:12},
    // every 이만큼 달릴 때마다 바람 하나, life 남아 있는 초, radius 바람의 반지름, push 미는 거리, gap 같은 적을 다시 밀기까지, limit 한 번에 남는 바람 수
    boots:{every:26,life:1.6,radius:17,push:24,gap:.5,limit:20},
    // again 방패가 다시 뜰 때까지, grace 막은 뒤 다치지 않는 시간, show 깨지는 빛이 보이는 초
    ring:{again:20,grace:.8,show:.4}
  },
  // 멀리 뜨는 보물상자: at 뜨는 때(첫째는 크리스탈과 물약, 둘째는 반짝이 꼭 있는 카드 고르기), stay 남아 있는 시간, fade 사라지기 전 옅어지는 시간,
  // far 기사와의 거리, open 열리는 거리, safe 연 뒤 다치지 않는 시간, gems 크리스탈 개수, share 레벨업에 필요한 크리스탈의 몫
  treasure:{at:[70,135],stay:35,fade:3,far:700,open:32,safe:1,gems:12,share:1},
  // 폭탄: 한 판에 꼭 한 번. at 이 사이의 한 때가 지나고 처음 쓰러진 적 자리에 떨어진다, near 기사와 가장 가까운 거리, open 밟히는 거리,
  // ward 보스가 튕겨 내는 빛이 보이는 초(보스는 피해를 입지 않는다), show 터지는 그림이 보이는 초, smoke 연기 수(평소, 느린 기기)
  bomb:{at:[120,210],near:150,open:28,ward:.75,show:.95,smoke:[16,7]},
  // 타격감: 보이고 들리는 것만 바꾼다. 피해, 넉백, 쿨타임, 게임이 쓰는 무작위는 건드리지 않는다.
  feel:{
    on:{pitch:true,spark:true,shake:true,stop:true},   // 처음 상태
    pitch:{hit:.1,kill:.14},                            // 소리 높낮이를 위아래로 바꾸는 폭
    spark:{
      limit:{normal:56,raid:30,low:12},                 // 한 화면에 나오는 불꽃과 고리 수: 평소, 습격, 느린 기기
      strong:{star:[.3,.95,.2],motes:4,speed:120,life:.26},          // 치명타와 필살기. star: 처음 크기, 끝 크기, 초
      kill:{ring:[.16,.44,.24],motes:3,busy:1,speed:80,life:.3},     // 처치. busy: 습격과 느린 기기의 조각 수
      golem:{ring:[.4,2.1,.42],motes:12,speed:190,life:.5},
      boss:{ring:[.5,3,.55],motes:18,speed:230,life:.7}
    },
    shake:{normal:[4.5,.2],hurt:[4,.18],golem:[5,.28],boss:[6,.4],bomb:[10,.6]},  // [처음 픽셀, 잦아드는 초]
    stop:{ult:.07,golem:.08,boss:.1,bomb:.09}                    // 멈추는 초: 필살기가 보스에게 맞을 때, 골렘 처치, 보스 마무리
  },
  audio:{
    volume:2.2,rate:24000,limit:12,fade:.012,attack:.009,combo:.48,steps:7,pitch:1.045,
    seed:731,noiseMix:.28,echoStart:.32,echoVolume:.78,echoAttack:.05,ceiling:.84,curveSize:2049,
    // 길이(초), 최소 간격, 크기, 우선순위, 시작·끝 주파수, 바람 비율, 두 번째 울림 배율
    cues:{
      slash:[.16,.12,.066,1,530,156,.88],fire:[.19,.12,.078,1,380,110,.78],
      ice:[.18,.12,.067,1,1150,460,.69],hit:[.064,.075,.043,0,255,100,.42],
      kill:[.095,.085,.057,0,580,262,.09],wave:[.23,.15,.064,1,330,780,.58],
      bolt:[.16,.17,.071,1,970,144,.67],gem:[.13,.064,.046,0,785,850,.01],
      potion:[.22,.18,.11,2,370,740,.04,1.25],magnet:[.29,.2,.11,2,190,880,.18],
      hurt:[.23,.2,.14,4,247,92,.22],dodge:[.15,.2,.095,2,620,1100,.44],
      pick:[.32,.12,.13,2,720,720,0,1.5],evolve:[.56,.35,.16,3,392,580,.06,1.5],
      charge:[.25,.18,.14,4,122,720,.25],burst:[.44,.25,.19,4,328,68,.54],
      golem:[.39,.5,.14,4,262,224,.13,1.25],raid:[.42,.5,.14,4,330,390,.1,1.33],
      king:[.48,.5,.16,4,196,258,.12,1.5],slam:[.28,.12,.17,3,163,56,.23],
      chest:[.33,.2,.13,2,523,586,.05,1.5],win:[.68,.4,.18,5,523,698,.02,1.5],
      lose:[.58,.4,.16,5,440,294,.01,.75],
      fly:[.15,.28,.055,1,360,980,.5],bounce:[.06,.45,.022,0,1250,1700,.12],
      jar:[.2,.1,.09,1,760,170,.62],
      bomb:[.9,.5,.24,5,128,34,.5],drop:[.3,.3,.12,2,880,420,.05,.75],
      gale:[.6,.4,.075,1,210,430,.92],galePop:[.34,.2,.13,2,300,84,.6]
    }
  },
  skills:{
    slash:{effect:{push:13}},
    // 회전 표창: 단계마다 개수, 도는 거리, 크기, 피해가 함께 커진다. size 보이는 크기, radius 맞는 반지름, whirl 1초에 스스로 도는 바퀴 수
    spin:{name:'회전 표창',count:[2,4,6],range:[62,86,110],size:[34,39,44],damage:[7,10,14],period:2,whirl:2.6,gap:.45,radius:[18,20,23],effect:{push:[10,15,20],limit:130}},
    fire:{hurry:.75,name:'화염 베기',range:[116,130,145],damage:[11,12,13],effect:{burn:[2,3,4],life:[2,2.5,3],tick:.5}},
    ice:{hurry:.75,name:'빙결 베기',range:[116,130,145],damage:[10,12,13],effect:{speed:[.70,.58,.46],life:[1.2,1.6,2]}},
    wave:{hurry:.5,name:'검기',count:[1,3,5],spread:14,interval:1.5,aim:320,speed:360,range:400,damage:[7,8,9],radius:[22,27,32],effect:{}},
    // 번개 검: count 줄기 수, first 첫 적까지 거리, range 옆 적으로 옮겨 가는 거리, share 옮겨 갈 때마다 남는 피해의 몫(길이가 한 줄기에 맞는 수), step 한 번 옮겨 가는 초, life 남은 빛이 보이는 초
    bolt:{hurry:.6,name:'번개 검',count:[1,2,3],interval:[1.8,1.6,1.4],damage:[14,16,18],first:200,range:105,share:[1,.9,.8,.7,.6],step:.085,life:.42,effect:{stun:[.35,.5,.65],guard:1.5}},
    // 날아다니는 검: 무작위로 나가 화면 끝에서 튕긴다. life 튕겨 다니는 시간, interval 쉬는 시간, boost 더 자주 고를 때마다 피해가 커지는 몫,
    // touch 검의 반지름, edge 화면 끝에서 안쪽 여백, turn 튕길 때 방향이 흔들리는 폭, apart 이보다 붙으면(12도) 다시 뽑는 기준, slant 가로·세로로만 다니지 않게 하는 가장 작은 기울기
    fly:{hurry:.5,name:'날아다니는 검',count:[2,4,6],interval:4,life:10,damage:[13,15,18],boost:1.15,speed:700,touch:14,edge:10,turn:.35,slant:.35,apart:.978,
      wait:[[30,-22],[34,0],[20,-40],[27,21],[4,-50],[-13,-54]],effect:{}},
    // 회오리: near 기사에게서 이보다 가까이는 생기지 않고, 그 안으로는 적을 끌지도 않는다. born 생길 자리를 알려 주는 초, life 도는 초, tick 피해를 주는 간격(끌 적도 이때 다시 고른다),
    // show 기둥이 칸과 단추에 가리지 않고 보여야 하는 몫, orbit 도는 동안 한 바퀴 그리는 원의 반지름(자리가 좁으면 뒤의 것), ease 원을 돌기 시작하고 멈출 때 천천히 움직이는 몫, lean 가는 쪽으로 기우는 각(라디안), hold 한 회오리가 끄는 가장 많은 수, pull 끄는 빠르기(처음 값, 멀수록 더하는 몫), turn 함께 도는 빠르기,
    // pack 끌려온 적끼리 떨어지는 거리, loose 풀려난 뒤 원래 간격으로 돌아오는 초, pop 반짝 덤: 사라질 때 피해 배수와 튕기는 거리
    gale:{name:'돌개바람',count:[1,1,2],range:[75,90,90],damage:[6,8,10],interval:[6,5.5,5],near:120,born:.35,life:2.4,tick:.4,fade:.3,orbit:[45,36,27,18],ease:.14,lean:.13,hold:30,show:.62,
      pull:[70,1.6],turn:2.2,pack:15,loose:.6,pop:[3,20,.6],effect:{}},
    boots:{name:'신속의 장화',speed:[12,24,36],dodge:.25,grace:.4,support:true,effect:{}},
    // 1초에 돌아오는 체력(최대 체력의 %)
    ring:{name:'생명의 반지',rate:[.5,1,1.5],support:true,effect:{}}
  },
  magnet:60, pickup:15, pull:125, accel:950, bounce:.28, toss:20, gems:200, need:5, extra:17,
  shake:.12, border:.24, softBorder:.4, shine:.32, numbers:40, simpleNumbers:12, combine:.15, pop:.64,
  bits:6, simpleBits:2, debris:420, burst:.38, slow:45, slowTime:1, fast:55, fastTime:3,
  tip:7, shakePixels:3, simpleDebris:140
};
// 별 둘 판: 이긴 스테이지에서만 고른다. 보스 체력은 그대로, 골드는 more배
CFG.hard={more:1.5,forest:{tough:1.8,sting:1.3},castle:{tough:2.4,sting:1.4},desert:{tough:2.3,sting:1.25}};
// 3스테이지 적. 적지 않은 것은 숲의 숫자 그대로다.
// 미라: wrap 붕대 던지기. near·range 던지는 거리, wait 팔을 뒤로 뻗는 초, every 한 마리가 다시 던질 때까지, gap 미라 모두 합쳐 다음 붕대까지(처음, 끝), slow·time 기사가 느려지는 정도와 초, rise 모래에서 일어나는 초
// 전갈: 꼬리를 들고(wait) 붉은 길로 찌른다. 코브라: dive 쏜 뒤 모래로 숨어 자리를 옮긴다. rest 쏘고 쉬는 초, down·up 숨고 나오는 초, speed 모래 속 빠르기, near·far 새 자리의 거리, turn 새 자리의 방향 폭, most 가장 오래 숨는 초
CFG.desert={...CFG,slimeHp:13,growth:6,slimeSpeed:36,touch:6,
  wrap:{near:75,range:185,wait:.75,every:9,gap:[4,1.8],speed:230,life:.95,damage:4,slow:.55,time:1.3,rise:.8},
  wolf:{...CFG.wolf,hp:24,growth:8,speed:66,touch:9,range:135,wait:.65,dash:340,duration:.42,rest:1},
  archer:{...CFG.archer,hp:20,growth:5,speed:40,aim:.75,interval:2.2,arrow:185,damage:8,life:3,
    dive:{rest:.9,down:.35,up:.5,speed:190,near:135,far:195,turn:1.1,most:2.5}},
  golem:{...CFG.golem,hp:850,speed:46,touch:11,range:150,wait:.95,radius:95,damage:18,interval:3}
};
// 3스테이지 보스. 모든 공격은 붉은 표시(wait)가 먼저 나온다.
// beam 지팡이 빛줄기: length·width 길이와 폭, show 빛이 보이는 초, fan 체력이 반이 되면 세 갈래로 벌어지는 각도(라디안)
// call 미라 부르기: count 마리 수, ring 기사 둘레의 거리 / quake 가까이 있으면 지팡이로 땅을 친다: near 이 안에 있으면 고름
CFG.pharaoh={...CFG.captain,sand:true,hp:8000,speed:44,
  beam:{wait:1.1,length:760,width:46,damage:27,show:.45,fan:.5,rest:1.1},
  quake:{wait:.95,near:120,radius:128,damage:25,show:.3,rest:.9},
  call:{wait:1.5,count:6,ring:150}};
// 골드 강화. slot 여섯째 스킬 칸 값, per 이만큼 잡을 때마다 1골드, boss 보스를 이긴 덤, first 맨 첫 판의 가장 적은 골드, price 단계마다 값, step 한 단계에 커지는 크기
CFG.gold={
  slot:1500,  per:10,boss:{king:60,captain:100,pharaoh:150},first:30,cap:4999999,price:[30,60,120,200,300],
  goods:[
    {id:'body',name:'튼튼한 몸',step:4},{id:'walk',name:'빠른 걸음',step:2},
    {id:'hand',name:'넓은 손',step:6},{id:'potion',name:'든든한 물약',step:2}
  ]
};
// 아이템 칸. price 값, heal 차오르는 체력의 몫(최대 체력에서), gap 물약을 다시 쓸 수 있을 때까지, rise 쓰러져서 일어나기까지(fly 돌이 날아오는 때, crack 깨지는 때), safe 일어난 뒤 다치지 않는 초
CFG.items={
  potion:{kind:1,name:'회복 물약',price:100,heal:.5,gap:1},
  stone:{kind:2,name:'부활석',price:200,heal:.5,rise:1.5,fly:.4,crack:.9,safe:3}
};
const version=(document.currentScript?.src.match(/\?v=\d+/)||[''])[0];
let stageId='forest',stage=CFG.stages.forest,jarSeed=0;
const C=CFG, TAU=Math.PI*2, half=C.arc*Math.PI/360, cone=Math.cos(half),sinHalf=Math.sin(half);
const $=id=>document.getElementById(id), field=$('field'), main=field.parentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('flash').checked=$('shake').checked=!reduced;
const p={x:0,y:0}, keys=Object.create(null);
let W=C.width,H,game,camera,stickX,stickY,stickScale,time,hp,kills,xp,need,count,ng,nb,nn,paused,over,stress,lowFx,
    cooldown,immune,hit,shine,spawnDebt,angle,swing,facing,stride,moving,serial,
    finger=null,ox,oy,dx=0,dy=0,fps=0,slow=0,fast=0,last=0;
const pool=(n,make)=>Array.from({length:n},make);
const capacity=C.stress+2,R=C.raid,U=C.ult,V=C.whirl;
// 지금 스테이지의 적 숫자
let foe=C,G=C.golem;
let K=C.king;
let king,raid,nextWave,finish,retryAt;
let evolved,evolvedAt,picks,busyTime,breath,golemSpawned,giant,noticeTime,rumble,owned,charge,ultRank=1;
const chest={x:0,y:0,active:false};
const beam={wind:0,t:0,fade:0,width:U.width,big:false,hits:new Int32Array(capacity)};
const mobs=pool(capacity,(_,slot)=>({slot,x:0,y:0,hp:0,speed:0,id:0,max:0,kx:0,ky:0,k:0,lit:0,phase:0,type:"slime",state:"walk",timer:0,reload:0,ax:0,ay:0,spin:0,outer:0,passed:false,chill:false,gust:0,stun:0,guard:0,burn:0,tick:0,burnHit:0,slow:0,rate:1,push:0,zapped:0,gale:0,loose:0}));
const gems=pool(C.gems+2,()=>({x:0,y:0,v:0,age:0,vx:0,vy:0,speed:0}));
const bits=pool(C.debris,()=>({x:0,y:0,vx:0,vy:0,t:0}));
const nums=pool(C.numbers,()=>({x:0,y:0,id:0,v:0,t:0,crit:false}));
const embers=pool(C.burnNumbers,()=>({x:0,y:0,v:0,t:0}));
let ne,effectsOn=true;
const F=C.feel,feel={...F.on,stop:F.on.stop&&!reduced};
// 효과만 쓰는 무작위. 게임의 Math.random 순서를 건드리지 않는다.
let fxSeed=20261230,nfx=0,stillUntil=0;
function wobble(n){fxSeed=(Math.imul(fxSeed,1664525)+1013904223)>>>0;return (fxSeed/2147483648-1)*n}
const fxs=pool(F.spark.limit.normal+4,()=>({name:'',x:0,y:0,vx:0,vy:0,t:0,life:1,from:0,to:0,spin:0}));
const tremor={t:0,life:1,size:0};
const stats={slime:0,wolf:0,archer:0};
const head=new Int32Array(4096),next=new Int32Array(capacity);
const S=C.skills,ids=Object.keys(S).filter(id=>id!=='slash');
// slots: 얻은 차례대로 채우는 스킬 칸. 칸 수는 위 CFG의 slots 숫자 하나로 정한다.
const skills={},slots=[],damage={},offer=[],totals={wolf:0,archer:0,slime:0};
const point=()=>({x:0,y:0,t:0,rank:0,angle:0});
const arrows=pool(C.archer.cap,()=>({...point(),vx:0,vy:0}));
const rushed={fire:0,ice:0,wave:0,bolt:0,fly:0};
function power(id){return skills[id]-1-rushed[id]}
function interval(id,r=skills[id]-1,n=rushed[id]){
  const a=S[id],base=id==='bolt'?a.interval[r]:a.interval??C.interval;
  return n?base*a.hurry**n:base;
}
let bladeSkill='slash',swingFrame='slash';
const waves=pool(C.shiny.wave.limit,()=>({...point(),back:0,hits:new Int32Array(capacity)}));
const boltCap=Math.max(...S.bolt.count)*S.bolt.share.length*2,bolts=pool(boltCap,()=>({...point(),endX:0,endY:0,hop:0,long:0,seed:0,done:false}));
// 번개 줄기: 지금 자리에서 to 로 가는 중이고, t 가 다 되면 닿는다. shot 은 몇 번째 쏜 것인지(같은 적을 두 번 맞히지 않는다).
const strands=pool(Math.max(...S.bolt.count)*3,()=>({x:0,y:0,t:0,rank:0,hop:0,shot:0,to:null,id:0,link:null}));
let nstrand=0,nsurge=0,zapShot=0;
const flyers=pool(Math.max(...S.fly.count),()=>({...point(),stage:'home',vx:0,vy:0,burst:false,fromX:0,fromY:0,sparkX:0,sparkY:0,spark:0,ids:new Int32Array(capacity),last:new Float64Array(capacity)}));
const orbit=pool(Math.max(...S.spin.count,V.count),point);
// 반짝: 고른 스킬은 shiny에, 지금 빛나는 카드는 glow에 적는다. 게임의 무작위 순서를 건드리지 않게 따로 뽑는다.
// 회오리 자리. t 가 음수면 쉬는 중, k 는 지금까지 준 피해 횟수, pop 은 터지는 빛의 남은 초
const gales=pool(S.gale.count[C.maxRank-1],()=>({x:0,y:0,dx:0,dy:0,cx:0,cy:0,r:0,from:0,way:1,t:-1,rank:0,k:0,pop:0}));
function calmGale(){for(const q of gales){q.t=-1;q.pop=0}}
const Y=C.shiny,shiny={},glow=[],outer=pool(Y.spin.count,point);
const hops=pool(Y.fire.limit,()=>({x0:0,y0:0,x:0,y:0,t:0,slot:0,id:0,life:0,hit:0}));
const surges=pool(Y.bolt.limit,()=>({x:0,y:0,t:0,rank:0,done:false,turn:0})),blades=pool(Y.fly.limit,()=>({x:0,y:0,vx:0,vy:0,t:0,angle:0,hit:0}));
const blooms=pool(Y.ice.limit,()=>({x:0,y:0,t:0})),gusts=pool(Y.boots.limit,()=>({x:0,y:0,t:0,angle:0}));
// 폭탄이 떨어질 때는 따로 둔 무작위로 정한다. 떨어지기 전에는 판의 흐름이 조금도 달라지지 않는다.
const B=C.bomb,bomb={x:0,y:0,at:0,active:false,used:false},blast={t:B.show,x:0,y:0,turn:0,boss:null};
let bombSeed=Date.now()%2147483599+1;
function planBomb(){
  for(let i=0;i<4;i++)bombSeed=bombSeed*48271%2147483647;
  bomb.at=B.at[0]+(B.at[1]-B.at[0])*bombSeed/2147483647;bomb.active=bomb.used=false;blast.t=B.show;blast.boss=null;
}
function dropBomb(m){
  // 바로 곁에서 쓰러졌으면 같은 쪽으로 밀어 놓아 모르고 밟지 않게 한다.
  const x=m.x-p.x,y=m.y-p.y,d=Math.hypot(x,y),f=d?Math.max(1,B.near/d):0;
  bomb.x=p.x+(f?x*f:B.near);bomb.y=p.y+y*f;bomb.active=bomb.used=true;
  sound.play('drop');announce('폭탄이 떨어졌어요! 밟으면 터져요');
}
function explode(){
  bomb.active=false;blast.t=0;blast.boss=null;blast.x=bomb.x;blast.y=bomb.y;blast.turn=wobble(Math.PI);
  sound.play('bomb');quake('bomb');hold('bomb');na=0;
  let n=0;
  for(let i=count-1;i>=0;i--){
    const m=mobs[i];
    if(m.hp<=0||m.state==='flee'||Math.abs(m.x-p.x)>W/2+m.size||Math.abs(m.y-p.y)>H/2+m.size)continue;
    if(m===king){blast.boss=m;continue}
    m.hp=0;n++;fell(m,'bomb');
  }
  clean();quake('bomb');
  if(blast.boss&&feel.spark){
    const q=blast.boss,y=q.y-q.size*.35,a=Math.atan2(blast.y-y,blast.x-q.x),d=q.size*1.45;
    for(let i=0;i<9;i++){const b=a+(i-4)*.24;addFx('fxStar',q.x+Math.cos(b)*d,y+Math.sin(b)*d,[.9,.2,.45],Math.cos(b)*170,Math.sin(b)*170)}
  }
  if($('flash').checked&&feel.spark)for(let i=0;i<14;i++){
    const a=TAU*i/14+wobble(.2),v=260+wobble(90);addFx('fxAmber',blast.x,blast.y,[1.5,.2,.55],Math.cos(a)*v,Math.sin(a)*v,!lowFx);
  }
  announce(blast.boss?'펑! 보스에게는 통하지 않아요':n?'펑! 적 '+n+'마리를 물리쳤어요!':'펑!');
}
const T=C.treasure,treasure={x:0,y:0,t:0,kind:0,active:false,open:0};
let nblade=0,nbloom=0,ngust=0,ran=0,shield=0,broke=0,treasures=0,lucky=false,testPage=0,testBox=0;
function calmShiny(){nhop=nstrand=nsurge=nblade=nbloom=ngust=0;treasure.active=false;treasure.open=0}
let gift=false,nhop=0,outerAngle=0,glowSeed=Date.now()%2147483646+1;
function pickOne(list){glowSeed=glowSeed*16807%2147483647;return list[Math.floor(glowSeed/2147483647*list.length)]}
const item=()=>({x:0,y:0,speed:0,type:''}), items=pool(C.itemPool,item);
let introduced,level,pending,choosing,won,unlock,na,nw,nl,ni,potions,lastPotion,magnetDropped,
    waveCD,boltCD,galeCD,heading,orbitAngle;
// 파형과 부드러운 출력 제한 곡선은 처음 한 번만 만든다. 게임 난수와 독립이다.
const sound=(()=>{
  const a=C.audio,pcm={},buffers={},played={},lastAt={},rates={},live=new Set();
  let away=false;
  window.addEventListener('blur',()=>{away=true;quiet()});
  window.addEventListener('focus',()=>{away=false});
  let seed=a.seed,ctx,output,peak=0,dropped=0,on=true,chain=0;
  const curve=Float32Array.from({length:a.curveSize},(_,i)=>a.ceiling*Math.tanh((2*i/(a.curveSize-1)-1)/a.ceiling));
  for(const [name,[length,,,,lo,hi,noise,echo]] of Object.entries(a.cues)){
    const data=pcm[name]=new Float32Array(Math.ceil(length*a.rate));
    let air=0,phase=0;
    for(let i=0;i<data.length;i++){
      const t=i/a.rate,u=i/(data.length-1);
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      air+=a.noiseMix*(seed/2147483648-1-air);
      phase+=TAU*(lo+(hi-lo)*u)/a.rate;
      const env=Math.min(1,t/a.attack)*(1-u)**2;
      data[i]=env*((1-noise)*Math.sin(phase)+noise*air*2);
      if(echo&&u>a.echoStart){
        const v=(u-a.echoStart)/(1-a.echoStart);
        data[i]+=a.echoVolume*Math.sin(TAU*hi*echo*v*length*(1-a.echoStart))*Math.min(1,v/a.echoAttack)*(1-v)**2;
      }
    }
  }
  function unlockAudio(e){
    if(!e.isTrusted||!on||document.hidden||ctx?.state==='running')return;
    try{
      if(!ctx||ctx.state==='closed'){
        const Audio=window.AudioContext||window.webkitAudioContext;
        if(!Audio)return;
        ctx=new Audio();
        output=ctx.createWaveShaper();output.curve=curve;output.connect(ctx.destination);
        for(const [name,data] of Object.entries(pcm)){
          const b=buffers[name]=ctx.createBuffer(1,data.length,a.rate);
          b.getChannelData(0).set(data);
        }
        ctx.onstatechange=()=>{if(ctx.state!=='running')quiet()};
      }
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
    }catch{output=null}
  }
  function end(v,fade){
    live.delete(v);
    const now=ctx.currentTime;
    if(fade){
      v.gain.gain.setValueAtTime(v.gain.gain.value,now);
      v.gain.gain.linearRampToValueAtTime(0,now+a.fade);
      v.src.stop(now+a.fade);
    }else v.src.stop();
  }
  function quiet(){
    for(const v of live)end(v,ctx.state==='running');
    for(const key in lastAt)delete lastAt[key];
    chain=0;
  }
  function play(name){
    if(!on||!output||ctx.state!=='running'||away||paused||choosing||document.hidden||
      (over&&name!=='win'&&name!=='lose'))return;
    const [,gap,volume,priority]=a.cues[name],now=ctx.currentTime,elapsed=now-(lastAt[name]??-Infinity);
    if(elapsed<gap){dropped++;return}
    if(live.size>=a.limit){
      let victim;
      for(const v of live)if(v.priority<(victim?.priority??priority))victim=v;
      dropped++;
      if(!victim)return;
      end(victim,false);
    }
    const src=ctx.createBufferSource(),gain=ctx.createGain(),v={src,gain,priority};
    src.buffer=buffers[name];gain.gain.setValueAtTime(volume*a.volume,now);
    if(name==='gem'){
      chain=elapsed<a.combo?Math.min(a.steps,chain+1):0;
      src.playbackRate.value=a.pitch**chain;
    }else if(feel.pitch&&F.pitch[name])src.playbackRate.value=rates[name]=1+wobble(F.pitch[name]);
    else if(F.pitch[name])rates[name]=1;
    src.connect(gain);gain.connect(output);
    src.onended=()=>{live.delete(v);src.disconnect();gain.disconnect()};
    src.start();live.add(v);peak=Math.max(peak,live.size);
    lastAt[name]=now;played[name]=(played[name]||0)+1;
  }
  function toggle(e){
    on=!on;$('sound').checked=on;$('speaker').setAttribute('aria-pressed',String(on));
    if(on)unlockAudio(e);else quiet();
    $('speaker').blur();
  }
  $('sound').onchange=$('speaker').onclick=toggle;
  for(const event of ['pointerdown','pointerup','touchend','keydown'])window.addEventListener(event,unlockAudio,true);
  return {play,quiet,get live(){return on&&output&&!away&&!document.hidden&&ctx.state==='running'?ctx:null},info:()=>({on,state:ctx?.state??'idle',voices:live.size,peak,played:{...played},rates:{...rates},dropped})};
})();
// 배경음은 music.js가 만들고 연주한다. 여기서는 지금 장면과 크기만 알려 준다.
const music=(()=>{
  let player,on=true,broken=false;
  const players={};
  const safe=work=>{
    if(broken||!window.StageMusic)return;
    try{player=players[stageId]||=window.StageMusic.player(stageId);work(player)}catch(error){broken=true;console.warn(error)}
  };
  $('music').onchange=()=>{on=$('music').checked;if(!on)safe(m=>m.hold(.2))};
  const hold=()=>safe(m=>m.hold());
  window.addEventListener('blur',hold);window.addEventListener('pagehide',hold);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hold()});
  return {
    update:()=>safe(m=>{
      const scene=king?'king':raid?'raid':'calm',resting=paused||choosing||over;
      m.prepare(resting?C.music.idle:C.music.busy,scene);
      if(waiting)return;
      if(over||finish)return m.stop();
      const audio=sound.live;
      if(!on||!audio)return m.hold();
      m.update(audio,scene,resting?C.music.rest:busyTime>0||beam.wind>0||beam.t>0?C.music.burst:1);
    }),
    reset:()=>safe(m=>m.stop(.2)),
    info:()=>({on,broken,...player?.info()})
  };
})();
function remove(a,i,end){const tmp=a[i];a[i]=a[end];a[end]=tmp}
function jitter(n){return (Math.random()*2-1)*n}
function fxCap(){return F.spark.limit[lowFx?'low':raid?'raid':'normal']}
function addFx(name,x,y,[from,to,life],vx=0,vy=0,big=false){
  if(nfx>=(big?fxs.length:fxCap())){if(!big)return;nfx--}
  const q=fxs[nfx++];
  q.name=name;q.x=x;q.y=y;q.from=from;q.to=to;q.life=life;q.vx=vx;q.vy=vy;q.t=0;q.spin=wobble(.5);
}
function burstFx(kind,x,y){
  if(!feel.spark||!$('flash').checked)return;
  const a=F.spark[kind],big=kind==='golem'||kind==='boss',strong=kind==='strong';
  if(a.star)addFx('fxStar',x,y,a.star);
  if(a.ring)addFx(big?'fxGold':'fxRing',x,y,a.ring,0,0,big);
  const n=a.busy&&(lowFx||raid)?a.busy:a.motes,turn=wobble(Math.PI);
  for(let i=0;i<n;i++){
    const b=turn+TAU*i/n+wobble(.3),v=a.speed*(1+wobble(.25));
    addFx(strong||big?'fxAmber':'fxPale',x,y,[big?.8:.5,.1,a.life],Math.cos(b)*v,Math.sin(b)*v,big&&!lowFx);
  }
}
// 맞은 자리 표시. 보이기만 하고 판의 흐름은 건드리지 않는다.
const markLife={slash:.26,bolt:.5,sun:.4},marks=pool(48,()=>({m:null,id:0,x:0,y:0,t:0,kind:''}));let nmark=0;
function mark(m,kind){
  if(!skillArt||!markLife[kind])return;
  if(nmark===marks.length)remove(marks,0,--nmark);
  const q=marks[nmark++];q.m=m;q.id=m.id;q.x=m.x;q.y=m.y;q.t=0;q.kind=kind;
}
function moveMarks(dt){
  for(let i=nmark-1;i>=0;i--){
    const q=marks[i];if(q.m.id===q.id&&q.m.hp>0){q.x=q.m.x;q.y=q.m.y}
    if((q.t+=dt)>=markLife[q.kind])remove(marks,i,--nmark);
  }
}
function moveFx(dt){
  moveMarks(dt);
  tremor.t=Math.max(0,tremor.t-dt);blast.t=Math.min(B.show,blast.t+dt);
  for(let i=nfx-1;i>=0;i--)if((fxs[i].t+=dt)>=fxs[i].life)remove(fxs,i,--nfx);
}
function quake(kind){
  const [size,life]=F.shake[kind];
  if(size<tremor.size*tremor.t/tremor.life)return;
  tremor.size=size;tremor.t=tremor.life=life;
}
// 드문 순간에만 게임 시간을 통째로 세운다. 끝나는 시각으로 정해 두어 무엇과 겹쳐도 저절로 풀린다.
// 설정의 화면 흔들림을 끄면 멈추기도 하지 않는다.
function hold(kind){if(feel.stop&&$('shake').checked)stillUntil=Math.max(stillUntil,performance.now()+F.stop[kind]*1000)}
function shakeOnce(){rumble=C.shake;quake('normal')}
function clamp(n,a,b){return Math.min(b,Math.max(a,n))}
function clock(){return Math.floor(time/60)+':'+String(Math.floor(time)%60).padStart(2,'0')}
function release(){
  for(const key in keys) keys[key]=false;
  finger=null;dx=dy=0;
}
let openUntil=0;
function reset(){
  grow();packBag();paid=false;bagged=0;planBomb();
  sound.quiet();music.reset();
  openUntil=finish=nextWave=retryAt=0;king=null;raid=false;ncalls=0;setRank(1);
  totals.king=stats.king=0;
  $('go').disabled=false;$('kingBar').hidden=true;$('summary').hidden=true;
  $('result').replaceChildren();
  evolved='';evolvedAt=giant=null;golemSpawned=owned=chest.active=false;
  for(const m of mobs)if(m.type==='king'){delete m.stage;delete m.jumps}
  stats.golem=totals.golem=damage.whirl=damage.ult=picks=busyTime=breath=noticeTime=rumble=charge=nfx=tremor.t=stillUntil=0;
  beam.wind=beam.t=beam.fade=beam.a=beam.front=0;beam.hits.fill(0);beam.sun=false;ngrain=0;
  $('tests').hidden=true;$('menu').setAttribute('aria-expanded','false');
  introduced=false;level=1;pending=nmark=na=ne=nw=nl=ni=potions=waveCD=boltCD=galeCD=heading=orbitAngle=0;
  lastPotion=-Infinity;magnetDropped=won=choosing=false;offer.length=0;
  totals.slime=totals.wolf=totals.archer=0;
  calmGale();damage.slash=damage.burn=0;
  stats.slime=stats.wolf=stats.archer=0;
  for(const id in rushed)rushed[id]=0;
  bladeSkill=swingFrame='slash';
  volley.stage='home';volley.t=volley.n=0;flyers.forEach(q=>{q.stage='home';q.x=q.y=q.angle=q.spark=0;q.ids.fill(0)});
  for(const id of ids)skills[id]=damage[id]=0;
  for(const id in shiny)delete shiny[id];
  glow.length=outerAngle=ran=shield=broke=treasures=testPage=testBox=0;gift=lucky=false;calmShiny();
  slots.length=0;
  badges();$('choice').hidden=true;
  release();
  time=kills=xp=count=ng=nb=nn=cooldown=immune=hit=shine=spawnDebt=swing=stride=serial=0;
  angle=p.x=p.y=slow=fast=0; hp=C.hp; need=C.need; facing=1;
  walkDistance=cutUntil=going=0;cutFace=body=1;look=1;bladeRot=C.motion.idle;gripX=20;gripY=-20;cutSet='c';knightTime=0;
  over=paused=stress=lowFx=moving=false;
  $('test').setAttribute('aria-pressed','false');
  $('veil').hidden=true; $('pause').disabled=$('test').disabled=false;
  while(count<C.initial)spawn("slime");
  if(stage.ult){owned=true;charge=U.cap;setRank(stage.sun?2:1)}
  broken.clear();nshard=0;if(stage.jars)jarSeed=Math.floor(Math.random()*2**31);
  wrapAt=boundUntil=sinks.length=0;sinkTold=false;
  buttons(false);resetMeter(); hud();
}
function nextStage(){return won?{forest:'castle',castle:'desert'}[stageId]||'':''}
function stop(dead=false,victory=false){
  if(choosing||over||(paused&&!dead))return;
  release(); won=victory;over=dead; paused=!dead;
  sound.quiet();if(dead)sound.play(won?'win':'lose');
  $('title').textContent=(dead&&starRank===2?'★★ ':'')+(won?stage.boss+(K.sand?'를 이겼어요!':K.knight?'을 이겼어요!':'을 물리쳤어요!'):dead?'조금만 더!':'잠시 멈춤');
  $('options').hidden=dead;
  const result=$('result');
  result.textContent=dead?'버틴 시간 '+clock()+' · 처치 '+kills+' · Lv '+level:'';
  $('summary').hidden=!dead;
  if(dead){
    retryAt=performance.now()+C.retry*1000;
    $('go').disabled=$('more').disabled=$('toShop').disabled=true;
    if(won&&stageId==='forest')openCastle();
    if(nextStage())loadStage(nextStage()).catch(()=>{})
    const seconds=won?Math.floor(time-K.at):Math.ceil(Math.max(0,K.at-time));
    const duration=Math.floor(seconds/C.minute)+'분 '+String(seconds%C.minute).padStart(2,'0')+'초';
    const percent=king?Math.ceil(100*king.hp/K.hp):0;
    put('outcome',won?K.knight?'싸운 시간 '+duration+(K.sand?' · 다음 이야기는 준비 중이에요!':''):stage.boss+'과 싸운 시간 '+duration:king?stage.boss+' 체력 '+percent+'% 남음':stage.boss+'까지 '+duration);
    $('remainingHp').hidden=!king||won;
    $('remainingHp').firstElementChild.style.transform='scaleX('+percent/100+')';
    busyTime=beam.wind=beam.t=beam.fade=noticeTime=rumble=stillUntil=0;
    result.appendChild(resultList);
    for(const [key,row] of Object.entries(resultRows)){
      const id=key.endsWith('Whirl')?'spin':key;
      row.hidden=!skills[id]||id==='spin'&&key!==(evolved?evolved+'Whirl':'spin');
      if(!row.hidden)row.lastChild.nodeValue=skillName(id)+(shiny[id]?' ✦':'');
    }
  }
  if(dead)earn();
  $('gain').hidden=$('toShop').hidden=!dead;
  const next=nextStage();
  $('go').textContent=next?'다음: '+C.stages[next].name:dead?'바로 다시'+(starRank===2?' ★★':''):'계속하기';
  $('more').hidden=!dead||!castleOpen;$('more').textContent=next?(stageId==='forest'?'숲':'성')+' 한 판 더'+(starRank===2?' ★★':''):'스테이지 고르기';
  buttons(true);
  $('veil').hidden=false; $('go').focus({preventScroll:true}); hud();
}
// 골드와 강화. 저장은 이 이름 하나이고, 시험 화면(#test)을 한 번이라도 연 창은 시험용 이름을 따로 쓴다.
// 늘 기기에 적힌 것을 다시 읽고 고쳐 써서, 창을 두 개 열어도 골드와 산 것이 사라지지 않는다.
const M=C.gold,plain={hp:C.hp,speed:C.speed,heal:C.heal,slots:C.slots},held={};
let pullPlus=0,paid=true,bagged=0,tried=false,shopping=false,saveNote='',lastBuy=0;
function testing(){return tried||=document.documentElement.classList.contains('test')}
testing();window.addEventListener('hashchange',()=>{testing();refresh()});
function goldKey(){return 'a4u.survival.gold'+(testing()?'.test':'')}
function whole(n,max){return Number.isInteger(n)&&n>=0&&n<=max}
function freshSave(){return {v:1,gold:0,up:M.goods.map(()=>0),slot:0,clear:0,desert:0,runs:0,items:[0,0]}}
function goodSave(d){
  return !!d&&d.v===1&&whole(d.gold,M.cap)&&Array.isArray(d.up)&&d.up.length===M.goods.length&&d.up.every(n=>whole(n,M.price.length))&&
    whole(d.slot,1)&&whole(d.clear,3)&&whole(d.runs,Number.MAX_SAFE_INTEGER);
}
// 사막을 이긴 표시(desert)는 따로 적는다. 전 기록에는 이 줄이 없어서 0으로 시작한다. 사막은 성을 이긴 기록(clear의 2)이 있으면 열린다.
// 아이템 칸: 0 빈칸, 1 회복 물약, 2 부활석. 전 기록에는 이 줄이 없어서 빈칸으로 시작한다.
function goodItems(a){return Array.isArray(a)&&a.length===2&&a.every(n=>whole(n,2))}
function readSave(){
  const key=goldKey();let raw=null;
  // 저장이 막힌 창에서는 창을 닫을 때까지만 기억한다.
  if(held[key])return copySave(held[key]);
  try{raw=localStorage.getItem(key)}catch{keepHere(key,freshSave());return freshSave()}
  if(raw===null)return freshSave();
  try{const d=JSON.parse(raw);if(goodSave(d)){if(!goodItems(d.items))d.items=[0,0];if(!whole(d.desert,1))d.desert=0;return d}}catch{}
  // 깨진 기록은 지우지 않고 다른 이름으로 남겨 둔 뒤 새로 시작한다.
  saveNote='기록이 깨져 있어 새로 시작했어요. 깨진 기록은 따로 남겨 두었어요.';
  try{
    for(let i=1;;i++){
      const name=key+'.broken'+i,old=localStorage.getItem(name);
      if(old===raw)break;
      if(old===null){localStorage.setItem(name,raw);break}
    }
  }catch{keepHere(key,freshSave())}
  return freshSave();
}
function copySave(d){return JSON.parse(JSON.stringify(d))}
function keepHere(key,d){held[key]=copySave(d);saveNote='이 창에서는 저장되지 않아요. 창을 닫으면 사라져요.'}
function writeSave(d){
  const key=goldKey(),text=JSON.stringify(d);
  if(held[key]){held[key]=copySave(d);return}
  try{localStorage.setItem(key,text);if(localStorage.getItem(key)!==text)throw Error('저장 안 됨')}catch{keepHere(key,d)}
}
function change(work){
  const d=readSave();
  if(work(d)===false)return null;
  d.gold=Math.min(M.cap,d.gold);writeSave(d);return d;
}
// 산 만큼 기사를 키운다. 아무것도 안 샀으면 모두 원래 숫자 그대로다.
function grow(){
  const d=readSave();C.slots=plain.slots+d.slot;
  const [body,walk,far,potion]=d.up.map((n,i)=>n*M.goods[i].step);
  C.hp=plain.hp+body;C.speed=plain.speed*(100+walk)/100;C.heal=plain.heal+potion;pullPlus=far;
}
// 이번 판에 들고 나온 칸. 물약이 앞, 부활석이 뒤(필살기 곁)이고, 판 도중에는 자리를 바꾸지 않는다.
const I=C.items,bag=[0,0],drink={t:9,n:0,x:0,y:0},stoneAt={x:0,y:0};
let revived=false,rising=0,safeTime=0,sip=0;
function inOrder(a){const order=[1,0,2];return a.slice().sort((a,b)=>order[a]-order[b])}
function packBag(){
  const list=inOrder(readSave().items);
  bag[0]=list[0];bag[1]=list[1];revived=false;rising=safeTime=sip=0;drink.t=9;drawBag(true);
}
// 쓰는 순간 기기에 적는다. 다른 창에서 이미 썼으면 false
function takeItem(kind){return !!change(d=>{const i=d.items.indexOf(kind);if(i<0)return false;d.items[i]=0})}
function slotSpot(i,to){
  const a=bagSlots[i]?.getBoundingClientRect(),f=field.getBoundingClientRect();
  to.x=a?(a.left+a.width/2-f.left)*W/f.width-W/2:0;to.y=a?(a.top+a.height/2-f.top)*H/f.height-H/2:0;
}
function usePotion(i){
  if(blocked()||sip>0||bag[i]!==1)return false;
  if(hp>C.hp-.5){announce('체력이 가득해요');return false}
  if(!takeItem(1)){bag[i]=0;drawBag();announce('다른 창에서 이미 썼어요');return false}
  slotSpot(i,drink);drink.t=0;drink.n=Math.round(C.hp*I.potion.heal);bag[i]=0;sip=I.potion.gap;
  hp=Math.min(C.hp,hp+drink.n);sound.play('potion');drawBag();hud();return true;
}
// 쓰러지는 순간 부활석이 있으면 저절로 쓴다. 한 판에 한 번.
function fallen(){
  const i=bag.indexOf(2);
  if(revived||i<0||!takeItem(2))return false;
  revived=true;slotSpot(i,stoneAt);bag[i]=0;rising=I.stone.rise;hit=0;sound.play('hurt');
  bagSlots[i]?.classList.add('lit');return true;
}
function rise(dt){
  const a=I.stone,before=rising;rising=Math.max(0,rising-dt);if(rising<1e-9)rising=0;
  const at=t=>before>a.rise-t&&rising<=a.rise-t;
  if(at(a.fly)){sound.play('dodge');drawBag()}
  if(at(a.crack)){hp=Math.round(C.hp*a.heal);sound.play('evolve');announce('부활석이 빛나요! 다시 일어나요')}
  if(!rising){safeTime=a.safe;immune=Math.max(immune,a.safe)}
}
// 결과 창이 뜰 때 한 판에 한 번만 받는다.
function earn(){
  if(paid)return;
  paid=true;
  const hunt=Math.floor(bagged/M.per),bonus=won?M.boss[stage.king]:0;
  let got=Math.floor((hunt+bonus)*(starRank===2?C.hard.more:1)),gift=false;
  const d=change(d=>{
    if(!d.runs&&got<M.first){got=M.first;gift=true}
    d.runs++;d.gold+=got;if(won){if(stageId==='desert')d.desert=1;else d.clear|=stageId==='forest'?1:2}
  });
  put('gainSum','+'+got.toLocaleString()+' 골드');
  put('gainWhy',gift?'첫 판 선물이에요!':'처치 '+bagged+'마리 → '+hunt+(bonus?' · 보스 → '+bonus:'')+(starRank===2?' · ★★ '+C.hard.more+'배':''));
  shopButtons(d);
}
function shopButtons(d=readSave()){
  const can=d.up.some(n=>n<M.price.length&&d.gold>=M.price[n])||!d.slot&&d.gold>=M.slot;
  put('gainAll','모은 골드 '+d.gold.toLocaleString());put('purse',d.gold.toLocaleString());put('startGold',d.gold.toLocaleString());
  $('canBuy').hidden=!can;$('toGold').classList.toggle('can',can);
}
const goodRows=[];
let slotRow;
function drawShop(){
  const d=readSave();shopButtons(d);
  put('shopTitle',testing()?'강화 (시험)':'강화');drawWares(d);
  const now=[n=>'체력 '+(plain.hp+n),n=>'걷기 +'+n+'%',n=>'크리스탈 끌기 '+(C.magnet+n),n=>'물약 회복 '+(plain.heal+n)];
  M.goods.forEach((a,i)=>{
    const row=goodRows[i],n=d.up[i],full=n===M.price.length,next=(n+1)*a.step;
    row.seen=n;row.el.classList.toggle('full',full);
    row.text.textContent=now[i](n*a.step)+(full?'':' → '+[plain.hp+next,'+'+next+'%',C.magnet+next,plain.heal+next][i]);
    row.dots.forEach((dot,j)=>dot.classList.toggle('on',j<n));
    row.buy.hidden=full;row.done.hidden=!full;
    if(!full){
      row.price.textContent=M.price[n];row.buy.classList.toggle('far',d.gold<M.price[n]);
      row.buy.setAttribute('aria-label',a.name+' '+M.price[n]+'골드');
    }
  });
  slotRow.el.classList.toggle('full',!!d.slot);slotRow.done.hidden=!d.slot;
  if(d.slot||d.gold<M.slot)asking=false;
  slotRow.buy.hidden=asking||!!d.slot;slotRow.ask.hidden=!asking;slotRow.buy.classList.toggle('far',d.gold<M.slot);
  slotRow.text.textContent=d.slot?'스킬 '+(plain.slots+1)+'칸':asking?M.slot.toLocaleString()+'골드로 살까요?':'스킬 '+plain.slots+'칸 → '+(plain.slots+1)+'칸';
  $('shopNote').hidden=!saveNote;put('shopNote',saveNote);
}
function buy(i){
  const now=performance.now(),row=goodRows[i];
  // 두 번 톡톡 눌러도 한 단계만 산다.
  if(!shopping||now-lastBuy<350)return false;
  const d=change(d=>{
    const n=d.up[i];
    if(n!==row.seen||n>=M.price.length||d.gold<M.price[n])return false;
    d.gold-=M.price[n];d.up[i]++;
  });
  if(!d){
    const left=readSave(),n=left.up[i];
    refresh();if(n<M.price.length&&left.gold<M.price[n])tell((M.price[n]-left.gold).toLocaleString()+'골드 더 모으면 살 수 있어요');
    return false;
  }
  lastBuy=now;tell('');sound.play('pick');refresh();row.el.animate([{filter:'brightness(1.8)'},{filter:'none'}],350);return true;
}
function buySlot(){
  const now=performance.now();
  if(!shopping||!asking||now-lastBuy<350)return false;
  asking=false;
  const d=change(d=>{if(d.slot||d.gold<M.slot)return false;d.gold-=M.slot;d.slot=1});
  refresh();if(!d)return false;
  lastBuy=now;tell('이제 스킬을 여섯 개까지 들 수 있어요!');sound.play('evolve');slotRow.el.animate([{filter:'brightness(1.8)'},{filter:'none'}],500);return true;
}
const wareRows=[],mineSlots=[];
let itemTab=false;
function itemArt(kind){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.scale(2,2);g.lineJoin=g.lineCap='round';(kind===1?potionPic:stonePic)(g);return c}
function showTab(item){if(!shopping||vault)return;itemTab=item;asking=false;tell('');drawShop();drawVault()}
function drawWares(d){
  const full=!d.items.includes(0),mine=d.items.includes(0)?d.items.slice().sort((a,b)=>!a-!b||a-b):inOrder(d.items);
  $('tabUp').classList.toggle('on',!itemTab);$('tabItem').classList.toggle('on',itemTab);
  $('tabUp').setAttribute('aria-pressed',String(!itemTab));$('tabItem').setAttribute('aria-pressed',String(itemTab));
  put('mineNote',full?'다 찼어요. 쓰면 비어요':'안 쓴 것은 다음 판까지 남아요');
  mineSlots.forEach((el,i)=>{const k=mine[i];el.className=k?'':'none';if(el.kind!==k){el.kind=k;el.replaceChildren(...k?[itemArt(k)]:[])}});
  for(const row of wareRows){
    row.price.textContent=full?'칸이 꽉':row.a.price;row.coin.hidden=full;
    row.buy.classList.toggle('stuck',full);row.buy.classList.toggle('far',!full&&d.gold<row.a.price);
    row.buy.setAttribute('aria-label',row.a.name+(full?' 칸이 꽉 찼어요':' '+row.a.price+'골드'));
  }
}
function buyItem(id){
  const now=performance.now(),a=I[id];
  // 두 번 톡톡 눌러도 하나만 산다.
  if(!shopping||!itemTab||now-lastBuy<350)return false;
  const d=change(d=>{const i=d.items.indexOf(0);if(i<0||d.gold<a.price)return false;d.gold-=a.price;d.items[i]=a.kind});
  if(!d){
    const left=readSave();refresh();
    tell(left.items.includes(0)?(a.price-left.gold).toLocaleString()+'골드 더 모으면 살 수 있어요':'칸이 꽉 찼어요. 하나를 쓰면 살 수 있어요');return false;
  }
  lastBuy=now;tell(a.name+'을 칸에 넣었어요!');sound.play('pick');refresh();
  mineSlots.findLast(el=>el.kind===a.kind)?.animate([{filter:'brightness(1.9)'},{filter:'none'}],400);return true;
}
function prepareWares(){
  const make=(tag,name,text='')=>{const e=document.createElement(tag);e.className=name;e.textContent=text;return e};
  for(let i=0;i<2;i++)mineSlots.push($('mine').appendChild(make('i','none')));
  for(const [id,text] of [['potion','위험할 때 눌러요 · 체력 절반 회복'],['stone','쓰러지면 저절로 일어나요 · '+I.stone.safe+'초 무적 · 한 판에 한 번']]){
    const a=I[id],el=make('div','good'),info=make('div','info'),buyer=make('button','buy'),coin=make('span','coin'),price=make('span','');
    info.append(make('strong','',a.name),make('small','',text));buyer.append(coin,price);buyer.onclick=()=>{buyer.blur();buyItem(id)};
    el.append(itemArt(a.kind),info,buyer);$('things').append(el);wareRows.push({a,buy:buyer,coin,price});
  }
  $('tabUp').onclick=()=>{showTab(false);$('tabUp').blur()};$('tabItem').onclick=()=>{showTab(true);$('tabItem').blur()};
}
function askSlot(){
  const now=performance.now(),d=readSave();
  if(!shopping||d.slot||now-lastBuy<350)return;
  lastBuy=now;asking=d.gold>=M.slot;tell(asking?'':(M.slot-d.gold).toLocaleString()+'골드 더 모으면 살 수 있어요');drawShop();
}
// 백업 코드. 골드, 단계, 칸, 이긴 판, 성이 열렸는지를 한 숫자로 묶은 여덟 글자, 아이템 칸 네 글자, 확인 글자 네 개다. 아이템 네 글자에는 810,000가지가 들어간다: 칸마다 16가지씩 256가지를 쓰고, 그 위 3,164배는 다음 스테이지(열림, 이김)와 나중을 위해 0으로 비워 둔다. 아이템이 없던 때의 열두 글자 코드도 읽는다. 헷갈리는 0 O 1 I L U는 쓰지 않는다.
const letters='23456789ABCDEFGHJKMNPQRSTVWXYZ',codeName='FSV';
function checkWord(text){
  let n=2166136261;for(const c of codeName+text)n=Math.imul(n^c.charCodeAt(0),16777619)>>>0;
  n=(n^n>>>15)>>>0;let word='';for(let i=0;i<4;i++){word+=letters[n%30];n=Math.floor(n/30)}return word;
}
function packed(d){return [[testing()?1:0,2],[castleOpen?1:0,2],[d.clear,4],[d.slot,2],...d.up.map(n=>[n,M.price.length+1]),[d.gold,M.cap+1]]}
function makeCode(d=readSave()){
  let n=0;for(const [v,size] of packed(d))n=n*size+v;
  const word=(n,size)=>{let s='';for(let i=0;i<size;i++){s=letters[n%30]+s;n=Math.floor(n/30)}return s};
  let text=word(n,8)+word(d.items[0]*16+d.items[1]+256*d.desert,4);
  text+=checkWord(text);return codeName+'-'+text.match(/.{4}/g).join('-');
}
function readCode(raw){
  const text=String(raw).toUpperCase().replace(/[^0-9A-Z]/g,'');
  if(!text)return {why:'코드를 붙여 넣어 주세요.'};
  if(text.startsWith('FCP'))return {why:'이건 체스의 백업 코드예요. 서바이벌 코드는 '+codeName+'로 시작해요.'};
  if(!text.startsWith(codeName))return {why:'서바이벌 코드는 '+codeName+'로 시작해요. 다시 확인해 주세요.'};
  const body=text.slice(codeName.length);
  if(body.length!==12&&body.length!==16)return {why:'코드 길이가 맞지 않아요. 처음부터 끝까지 복사했는지 봐 주세요.'};
  if([...body].some(c=>!letters.includes(c))||checkWord(body.slice(0,-4))!==body.slice(-4))return {why:'코드에 틀린 글자가 있어요. 다시 복사해 주세요.'};
  let n=0;for(const c of body.slice(0,8))n=n*30+letters.indexOf(c);
  let k=0;for(const c of body.slice(8,-4))k=k*30+letters.indexOf(c);
  const sizes=packed(freshSave()).map(a=>a[1]),v=[];
  for(const size of sizes.reverse()){v.unshift(n%size);n=Math.floor(n/size)}
  const [test,castle,clear,slot,...up]=v,gold=up.pop(),d={v:1,gold,up,slot,clear,desert:Math.floor(k/256)%2,runs:1,items:[Math.floor(k/16)%16,k%16]};
  if(k>511||d.items.some(n=>n>2))return {why:'더 새로운 게임에서 만든 코드예요. 게임을 새로 열고 다시 해 보세요.'};
  if(n||!goodSave(d))return {why:'코드를 읽을 수 없어요. 지금 기록은 그대로예요.'};
  if(test&&!testing())return {why:'시험 화면에서 만든 코드라서 여기에는 쓸 수 없어요.'};
  return {d,castle:!!castle};
}
let vault=false,asking=false,found=null,seenNow='';
function vaultSay(text){$('vaultSay').hidden=!text;put('vaultSay',text)}
function drawVault(){
  $('board').classList.toggle('vault',vault);$('board').classList.toggle('item',itemTab&&!vault);$('vault').hidden=!vault;
  put('shopClose',vault?'돌아가기':'닫기');if(!vault)return;
  put('shopTitle',found?'기록 바꾸기':'기록 백업');
  $('vaultCode').value=makeCode();$('keep').hidden=!!found;$('compare').hidden=!found;
  if(!found)return;
  const now=readSave();seenNow=JSON.stringify(now);
  const rows=[['골드',now.gold.toLocaleString(),found.d.gold.toLocaleString()],
    ...M.goods.map((a,i)=>[a.name,now.up[i]+'단계',found.d.up[i]+'단계']),
    ['스킬 칸',plain.slots+now.slot+'칸',plain.slots+found.d.slot+'칸'],
    ['아이템 칸',itemNames(now.items),itemNames(found.d.items)],
    ['폐허가 된 성',castleOpen?'열림':'잠김',found.castle||castleOpen?'열림':'잠김']];
  if((now.clear|found.d.clear)&2)rows.push([C.stages.desert.name,now.clear&2?'열림':'잠김','열림']);
  $('sides').replaceChildren(...[['','지금 기록','코드의 기록'],...rows].flatMap((row,i)=>row.map((text,j)=>{
    const e=document.createElement(i&&j?'span':'b');e.textContent=text;if(i&&row[1]!==row[2]&&j===2)e.className='differ';return e;
  })));
}
function itemNames(a){return a.filter(Boolean).sort().map(k=>k===1?'물약':'부활석').join(' · ')||'비어 있음'}
function openVault(){if(!shopping)return;vault=true;found=null;$('codeIn').value='';vaultSay('');tell('');drawVault()}
function lookCode(){
  const got=readCode($('codeIn').value);
  if(got.why){vaultSay(got.why);return false}
  found=got;$('codeIn').blur();vaultSay('바꾸면 지금 기록은 사라져요.');drawVault();return true;
}
function applyCode(){
  if(!vault||!found)return false;
  const now=readSave();
  if(JSON.stringify(now)!==seenNow){vaultSay('다른 창에서 기록이 바뀌었어요. 다시 보고 골라 주세요.');drawVault();return false}
  const key=goldKey(),d={...found.d,clear:found.d.clear|now.clear,desert:found.d.desert|now.desert,runs:Math.max(1,now.runs)};
  if(held[key])held[key]=copySave(d);
  else{
    let old=null;
    try{
      old=localStorage.getItem(key);const text=JSON.stringify(d);
      localStorage.setItem(key,text);if(localStorage.getItem(key)!==text)throw Error('저장 안 됨');
    }catch{
      try{if(old===null)localStorage.removeItem(key);else if(localStorage.getItem(key)!==old)localStorage.setItem(key,old)}catch{}
      found=null;drawVault();vaultSay('저장하지 못했어요. 지금 기록은 그대로예요.');return false;
    }
  }
  // 성은 한번 열리면 다시 잠기지 않는다.
  if(found.castle&&!castleOpen){if(testing())castleOpen=true;else openCastle()}
  found=null;$('codeIn').value='';refresh();vaultSay('기록을 바꿨어요!'+(waiting?'':' 다음 판부터 달라져요.'));return true;
}
async function copyCode(){
  const box=$('vaultCode');let ok=false;
  try{await navigator.clipboard.writeText(box.value);ok=true}catch{
    try{box.focus();box.select();box.setSelectionRange(0,99);ok=document.execCommand('copy')}catch{}
  }
  vaultSay(ok?'복사했어요. 메모나 카톡 "나에게"에 붙여 두세요.':'복사가 안 돼요. 코드를 길게 눌러 복사해 주세요.');
}
$('toVault').onclick=openVault;$('copyCode').onclick=copyCode;$('lookCode').onclick=lookCode;$('applyCode').onclick=applyCode;
$('dropCode').onclick=()=>{found=null;vaultSay('');drawVault()};
$('codeIn').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();lookCode()}};
function tell(text){$('shopSay').hidden=!text;put('shopSay',text)}
// 시작 화면에 서 있는 기사에게는 바로 입히고, 끝난 판에는 다음 판부터 입힌다.
function refresh(){
  if(!goodRows.length)return;
  if(waiting){grow();packBag();hp=C.hp;badges();hud();startButtons()}
  if(shopping){drawShop();drawVault()}else shopButtons();
}
function openShop(){
  if(shopping||moveTo||!(waiting||over&&performance.now()>=retryAt))return false;
  shopping=true;vault=asking=itemTab=false;found=null;tell('');drawVault();drawShop();$('shop').hidden=false;$('shopClose').focus({preventScroll:true});return true;
}
function closeShop(){
  if(!shopping)return;
  if(vault){
    if(found){found=null;vaultSay('')}else vault=false;
    drawShop();drawVault();return;
  }
  shopping=false;$('shop').hidden=true;$(waiting?'play':'go').focus({preventScroll:true});
}
function testGold(n){
  if(!testing())return false;
  const d=change(d=>{if(n)d.gold+=n;else Object.assign(d,freshSave())});
  if(shopping){tell(n?'골드 +'+n:'처음으로 돌렸어요');refresh()}
  else{shopButtons(d);announce(n?'골드 +'+n+' · 모두 '+d.gold.toLocaleString():'강화를 처음으로 · 다음 판부터')}
  return true;
}
function prepareShop(){
  const draw=f=>{const c=document.createElement('canvas');c.width=c.height=88;f(c.getContext('2d'));return c};
  const heart=draw(g=>{
    g.scale(4,4);g.lineWidth=2;g.strokeStyle='#451d2a';g.fillStyle='#ff5256';
    const p=new Path2D('M2 5h3V3h4v2h4V3h4v2h3v7l-9 8-9-8Z');g.stroke(p);g.fill(p);g.fillStyle='#fff5ce';g.fill(new Path2D('M5 6h4v2H7v2H5z'));
  });
  const potion=draw(g=>{const f=ART.frames.i_potion,z=Math.min(76/f.w,76/f.h);g.drawImage(images[0],f.x,f.y,f.w,f.h,44-f.w*z/2,44-f.h*z/2,f.w*z,f.h*z)});
  const pics=[heart,draw(g=>g.drawImage(icons.boots,0,0,88,88)),draw(g=>g.drawImage(handPic(),0,0,88,88)),potion];
  M.goods.forEach((a,i)=>{
    const make=(tag,name,text='')=>{const e=document.createElement(tag);e.className=name;e.textContent=text;return e};
    const el=make('div','good'),info=make('div','info'),text=make('small',''),dots=make('b','dots'),buyer=make('button','buy'),price=make('span','');
    const list=M.price.map(()=>dots.appendChild(document.createElement('i'))),done=make('span','done','완성');
    buyer.append(make('span','coin'),price);buyer.onclick=()=>{buyer.blur();buy(i)};
    info.append(make('strong','',a.name),text,dots);el.append(pics[i],info,buyer,done);$('goods').append(el);
    goodRows.push({el,text,dots:list,buy:buyer,price,done,seen:-1});
  });
  const make=(tag,name,text='')=>{const e=document.createElement(tag);e.className=name;e.textContent=text;return e};
  const pic=draw(g=>{
    for(let i=0;i<6;i++){
      const x=7+i%3*26,y=18+Math.floor(i/3)*28;g.beginPath();g.roundRect(x,y,22,22,5);
      g.fillStyle=i===5?'#ffd45c':'#2f4560';g.fill();g.lineWidth=2;g.strokeStyle=i===5?'#fff1b8':'#9db4cf';g.stroke();
    }
    g.fillStyle='#5a3a10';g.fillRect(68,55,4,14);g.fillRect(63,60,14,4);
  });
  const el=make('div','good big'),info=make('div','info'),text=make('small',''),buyer=make('button','buy'),ask=make('div','ask'),yes=make('button','buy','살래요'),no=make('button','','아니요'),done=make('span','done','완성');
  buyer.append(make('span','coin'),make('span','',M.slot.toLocaleString()));buyer.setAttribute('aria-label','여섯째 스킬 칸 '+M.slot+'골드');
  buyer.onclick=askSlot;yes.onclick=buySlot;no.onclick=()=>{asking=false;drawShop()};ask.append(yes,no);ask.hidden=true;
  info.append(make('strong','','여섯째 스킬 칸'),text);el.append(pic,info,buyer,ask,done);$('goods').append(el);
  slotRow={el,text,buy:buyer,ask,done};prepareWares();
  shopButtons();
}
$('toShop').onclick=$('toGold').onclick=openShop;$('shopClose').onclick=closeShop;
for(const id of ['goldTest','goldTest2'])$(id).onclick=()=>{testGold(500);$(id).blur()};
for(const id of ['goldReset','goldReset2'])$(id).onclick=()=>{testGold(0);$(id).blur()};
window.addEventListener('storage',e=>{if(e.key===null||e.key===goldKey())refresh()});
window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
// 시작 화면: 첫 판의 적과 자리는 이미 놓여 있고, 누를 때까지 시간만 멈춰 둔다.
let waiting=false;
function begin(){
  if(!waiting||!artReady||moveTo||shopping)return false;
  waiting=paused=false;release();setStars(starsFor('forest'));if(starRank===2)announce('★★ '+stage.name+' · 적이 더 튼튼해요!');
  $('start').hidden=true;field.classList.remove('waiting');$('play').blur();
  buttons(false);resetMeter();hud();return true;
}
$('play').onclick=begin;
// 기기에 남기는 것은 "성이 열렸다" 하나뿐이다. 저장이 막힌 창에서는 창을 닫을 때까지만 기억한다.
const castleKey='a4u.survival.castle';
let castleOpen=false,moveTo='';
try{castleOpen=localStorage.getItem(castleKey)==='1'}catch{}
function openCastle(){
  castleOpen=true;
  try{localStorage.setItem(castleKey,'1')}catch{}
  startButtons();
}
// 별 하나가 늘 기본이다. 첫 화면으로 돌아올 때마다 별 하나로 되돌린다.
let starRank=1,hard=false;
function beaten(id){const d=readSave();return id==='desert'?!!d.desert:!!(d.clear&(id==='forest'?1:2))||id==='forest'&&castleOpen}
function desertOpen(){return castleOpen&&beaten('castle')}
function starsFor(id){return hard&&beaten(id)?2:1}
function setStars(n){
  starRank=n;stage=n===2?{...C.stages[stageId],...C.hard[stageId]}:C.stages[stageId];field.classList.toggle('hard',n===2);
}
function pickStars(n){if(!waiting||moveTo||shopping)return;hard=n===2;startButtons()}
$('star1').onclick=()=>{pickStars(1);$('star1').blur()};$('star2').onclick=()=>{pickStars(2);$('star2').blur()};
function startButtons(){
  const open=beaten('forest')||beaten('castle')||beaten('desert');
  if(!open)hard=false;
  $('stars').hidden=!open;$('star1').setAttribute('aria-pressed',String(!hard));$('star2').setAttribute('aria-pressed',String(hard));
  for(const [button,id] of [['play','forest'],['playCastle','castle'],['playDesert','desert']])$(button).classList.toggle('hard',starsFor(id)===2);
  $('playCastle').hidden=!castleOpen;$('playDesert').hidden=!desertOpen();
  const mark=id=>starsFor(id)===2?' ★★':hard?' ★':'';
  put('play',(castleOpen||hard?C.stages.forest.name:'시작')+mark('forest'));put('playCastle',C.stages.castle.name+mark('castle'));put('playDesert',C.stages.desert.name+mark('desert'));
  put('goal',hard?'적이 더 튼튼하고 아파요 · 골드 '+C.hard.more+'배':castleOpen?'어디로 갈까요?':'5분을 버티고 슬라임 킹을 물리쳐요!');
}
// 성과 사막의 그림 파일은 그곳에 갈 때만 읽는다. 못 읽으면 다음에 다시 읽어 본다.
const ready={};
function loadStage(id){
  return ready[id]||=(async()=>{
    const key=id.toUpperCase()+'_ART';
    if(!window[key])await new Promise((resolve,reject)=>{
      const el=document.createElement('script'),fail=()=>{el.remove();reject(Error(id+' 그림을 받지 못했어요'))};
      const timer=setTimeout(fail,20000);
      el.onload=()=>{clearTimeout(timer);resolve()};el.onerror=()=>{clearTimeout(timer);fail()};
      el.src=id+'.js'+version;document.head.appendChild(el);
    });
    const list=[new Image(),new Image()];
    list[0].src=window[key].sheet;list[1].src=window[key].ground;
    await Promise.all(list.map(image=>image.decode()));
    if(id==='desert')list.push(await unpack(window.DESERT_SUN.page));
    (id==='desert'?buildDesert:buildCastle)(...list);
  })().catch(error=>{ready[id]=null;throw error});
}
function enter(id,n=1){
  if(id!==stageId){
    music.reset();stageId=id;stage=C.stages[id];K=C[stage.king];foe=C[id]||C;G=foe.golem;dress();
  }
  setStars(n);reset();if(n===2)announce('★★ '+stage.name+' · 적이 더 튼튼해요!');
  if(waiting){waiting=false;$('start').hidden=true;field.classList.remove('waiting')}
  resetMeter();loadStorm();
}
async function travel(id,button,n=1){
  if(moveTo||!artReady)return false;
  if(id==='forest'){enter(id);return true}
  const label=button.textContent;
  moveTo=id;retryAt=Infinity;button.disabled=true;button.textContent=(id==='desert'?'사막':'성')+'으로 가는 중…';
  let ok=true;
  try{
    await loadStage(id);
    // 누른 표시가 화면에 먼저 보이게 한 번 쉰다.
    await new Promise(resolve=>setTimeout(resolve,30));
  }catch(error){ok=false;console.warn(error)}
  moveTo='';button.disabled=false;button.textContent=label;button.blur();
  if(ok)enter(id,n);
  else{
    retryAt=performance.now();
    put(waiting?'goal':over?'outcome':'notice',(id==='desert'?'사막':'성')+'을 받지 못했어요. 인터넷을 확인하고 다시 눌러 보세요.');
    if(!waiting&&!over)noticeTime=C.notice*2;
  }
  return ok;
}
// 스테이지를 고르는 첫 화면으로 돌아간다.
function home(){
  hard=false;
  enter('forest');waiting=paused=true;
  field.classList.add('waiting');buttons(true);startButtons();$('start').hidden=false;
}
$('starTest').onclick=()=>{change(d=>{d.clear=3;d.desert=1});castleOpen=true;startButtons();announce('별 둘 판을 열었어요 · 첫 화면에서 골라요');$('starTest').blur()};
$('playDesert').onclick=()=>{if(waiting&&!shopping)travel('desert',$('playDesert'),starsFor('desert'))};
$('playCastle').onclick=()=>{if(waiting&&!shopping)travel('castle',$('playCastle'),starsFor('castle'))};
$('more').onclick=()=>{
  if(!over||moveTo||shopping||performance.now()<retryAt)return;
  $('more').blur();if(nextStage())reset();else home();
};
function drawStart(){
  $('start').style.backgroundImage='linear-gradient(#0a1a2066,#0a1a2099 55%,#071122e6),url('+ART.ground+')';
  const g=$('startArt').getContext('2d'),F=ART.frames;
  g.imageSmoothingQuality='high';g.translate(0,84);
  const put=(name,x,y,z,flip)=>{
    const f=F[name];g.save();g.translate(x,y);g.scale(flip?-z:z,z);
    g.drawImage(images[0],f.x,f.y,f.w,f.h,(f.ox||0)-(name[0]==='k'?100:f.w/2),(f.oy||0)-(name[0]==='k'?185:146),f.w,f.h);g.restore();
  };
  const slime=(name,x,y,z,flip)=>{oval(g,'#07151c80',x,y,62*z,15*z);put(name,x,y,z,flip)};
  slime('s_idle',150,262,.95);slime('s_blink',618,268,.95,true);
  oval(g,'#07151c80',380,398,120,24);
  // 기사와 검: 게임 안의 서 있는 자세와 같은 자리에 쥔다.
  const z=2,k=F.k_idle1,b=F.k_sword,x=380+(k.fist[0]-100)*z,y=398+(k.fist[1]-185)*z;
  put('k_idle1',380,398,z);
  g.save();g.translate(x,y);g.rotate(C.motion.idle);g.scale(z,z);g.drawImage(images[0],b.x,b.y,b.w,b.h,-b.w/2,-b.h*.76,b.w,b.h);g.restore();
  g.save();g.beginPath();g.arc(x,y,12*z,0,TAU);g.clip();put('k_idle1',380,398,z);g.restore();
  slime('s_idle',96,412,1.35);slime('s_idle',664,414,1.35,true);
}
function resume(){
  if(waiting||moveTo||shopping)return;
  if(over){
    if(performance.now()<retryAt)return;
    if(nextStage())travel(nextStage(),$('go'));else reset();
  }
  else if(paused){
    paused=false; $('veil').hidden=true;
    buttons(false);resetMeter();
  }
}
$('go').onclick=resume;
$('pause').onclick=()=>stop();
$('test').onclick=()=>{
  if(blocked())return;
  if(king)return;
  stress=!stress;
  if(stress){raid=false;noticeTime=0}
  $('test').setAttribute('aria-pressed',String(stress));
  $('up').disabled=stress;
  if(stress) replenish();
  hud(); $('test').blur();
};
window.addEventListener('blur',()=>stop());
document.addEventListener('visibilitychange',()=>{if(document.hidden){sound.quiet();stop()}});
window.addEventListener('pagehide',()=>{sound.quiet();stop()});
const controls=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight'];
window.addEventListener('keydown',e=>{
  if(shopping){if(e.code==='Escape')closeShop();return}
  if(waiting){
    if(/^(Enter|NumpadEnter|Space)$/.test(e.code)&&(e.target===$('play')||!e.target.closest?.('button'))){
      e.preventDefault();if(!e.repeat)begin();
    }
    return;
  }
  if(e.code==='Space'&&!over){
    e.preventDefault();if(!e.repeat)ult();return;
  }
  if(choosing){
    if(!e.repeat&&performance.now()>=unlock&&/^(Digit|Numpad)[123]$/.test(e.code))choose(Number(e.code.slice(-1))-1);
    return;
  }
  if(over&&e.target!==$('more')&&e.target!==$('toShop')&&(e.code==='Enter'||e.code==='Space')){
    e.preventDefault(); if(!e.repeat)resume(); return;
  }
  if(e.code==='KeyQ'||e.code==='KeyE'){
    if(!paused&&!over&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();if(!e.repeat)usePotion(e.code==='KeyQ'?0:1)}return;
  }
  if(!paused&&!over&&controls.includes(e.code)){e.preventDefault();keys[e.code]=true}
});
window.addEventListener('keyup',e=>{if(controls.includes(e.code))keys[e.code]=false});
field.onpointerdown=e=>{
  if(choosing||paused||over||finger!==null||!e.isPrimary||e.button!==0||e.target.closest('button'))return;
  e.preventDefault(); finger=e.pointerId; ox=e.clientX;oy=e.clientY;
  const r=field.getBoundingClientRect();
  stickScale=W/r.width;stickX=(ox-r.left)*stickScale;stickY=(oy-r.top)*H/r.height;
  field.setPointerCapture(finger);
};
field.onpointermove=e=>{
  if(e.pointerId!==finger)return;
  dx=(e.clientX-ox)*stickScale;dy=(e.clientY-oy)*stickScale;
};
field.onpointerup=field.onpointercancel=field.onlostpointercapture=e=>{
  if(e.pointerId===finger){finger=null;dx=dy=0}
};
field.oncontextmenu=e=>{if(!e.target.closest('input'))e.preventDefault()};
function walk(dt){
  let x=Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft));
  let y=Number(!!(keys.KeyS||keys.ArrowDown))-Number(!!(keys.KeyW||keys.ArrowUp));
  if(finger!==null){x=dx/C.stick;y=dy/C.stick}
  const speed=C.speed*(1+(S.boots.speed[skills.boots-1]||0)/100)*(stage.sinks?drag():1)*dt/Math.max(1,Math.sqrt(x*x+y*y));
  moving=!!(x||y);
  p.x+=x*speed;p.y+=y*speed;
  walkDistance+=Math.hypot(x,y)*speed;
  // 옆으로 가는 동안 몸이 볼 쪽. 거의 똑바로 위나 아래로 갈 때는 0이다.
  going=Math.abs(x)>C.motion.side*Math.hypot(x,y)?Math.sign(x):0;
  if(x)facing=Math.sign(x);
  if(moving){
    stride+=dt*14;heading=Math.atan2(y,x);
  }
}
function inside(m){return Math.abs(m.x-p.x)<=W/2&&Math.abs(m.y-p.y)<=H/2}
function spawn(type){
  const m=mobs[count++],a=Math.random()*TAU;
  const x=Math.cos(a),y=Math.sin(a);
  const d=Math.min((W/2+C.margin)/Math.abs(x),(H/2+C.margin)/Math.abs(y));
  m.x=p.x+x*d;m.y=p.y+y*d;
  const spec=type==='slime'?null:type==='king'?K:foe[type];
  m.size=(spec||C.slime).size;
  m.hp=(spec?spec.hp:foe.slimeHp)+(spec?spec.growth:foe.growth)*Math.floor(time/C.minute);
  if(stage.tough!==1&&time>=C.minute&&type!=='king')m.hp=Math.round(m.hp*stage.tough);
  m.max=m.hp;m.fake=stress;
  m.speed=spec?spec.speed:foe.slimeSpeed+jitter(C.spread);
  m.phase=Math.random()*TAU;m.type=type;totals[type]++;
  clearEffects(m);
  m.shotUntil=m.heavyUntil=0;m.stepping=false;
  m.id=++serial;m.lit=m.spin=m.outer=m.gust=m.timer=m.reload=m.ax=m.ay=0;
  m.state='walk';m.zapped=0;
}
function replenish(){
  const wolves=Math.round(C.stress*C.wolf.test),archers=Math.round(C.stress*C.archer.test);
  while(count<C.stress)spawn(totals.wolf<wolves?'wolf':totals.archer<archers?'archer':'slime');
}
function mix(){
  const t=clamp((time-C.minute)/(C.end-C.minute),0,1),r=Math.random();
  const w=C.wolf,a=C.archer,limit=w.min+(w.max-w.min)*t;
  if(time>=C.minute){
    if(r<limit)return totals.wolf<w.limit?'wolf':'slime';
    if(r<limit+a.min+(a.max-a.min)*t&&totals.archer<a.limit)return 'archer';
  }
  return 'slime';
}
function populate(dt){
  if(!introduced&&time>=C.minute){
    introduced=true;
    if(!stress&&count<=C.limit-2){spawn('wolf');spawn('archer')}
  }
  if(stress)return;
  if(time>=G.at-1e-8&&!king)golem();
  encounters();
  if(king){
    spawnDebt+=dt*K.rate;
    while(spawnDebt>=1-1e-9){
      spawnDebt--;
      if(regulars()<K.limit&&count<C.stress+1)spawn(totals.wolf<K.wolves&&Math.random()<C.wolf.max?'wolf':'slime');
    }
    return;
  }
  const table=C.rates;
  let i=1;
  while(i<table.length-1&&time>table[i][0])i++;
  const a=table[i-1],b=table[i];
  const amount=(a[1]+(b[1]-a[1])*(time-a[0])/(b[0]-a[0]))*dt;
  spawnDebt+=raid?amount*R.rate:amount;
  while(spawnDebt>=1){
    spawnDebt--;
    if(count<(raid?Math.min(C.stress,R.limit):C.limit)-(time<C.minute?2:0))spawn(mix());
  }
}
function regulars(){return totals.slime+totals.wolf+totals.archer}
function encounters(){
  if(stress||king)return;
  if(time>=K.at-1e-8){
    introduced=true;raid=false;spawnDebt=na=0;
    for(let i=0;i<count;i++){
      const m=mobs[i];if(m===giant)continue;
      totals[m.type]--;clearEffects(m);m.state='flee';m.timer=K.flee;
      const a=Math.atan2(m.y-p.y,m.x-p.x);
      m.ax=Math.cos(a)*K.fleeSpeed;m.ay=Math.sin(a)*K.fleeSpeed;
    }
    spawn('king');$('skip').disabled=true;king=mobs[count-1];
    king.x=p.x;king.y=p.y-H/2-K.size;
    king.stage=0;king.jumps=0;sound.play('king');
    if(K.knight){
      king.state='enter';king.timer=K.enter;king.ax=p.x;king.ay=p.y-K.entry;
      announce(K.sand?'파라오가 나타났어요!':'해골 기사단장이 나타났어요!');
    }else{leap(king,true);announce('거대 슬라임 킹이 나타났어요!')}
    return;
  }
  if(time<R.at-1e-8)return;
  if(!raid){
    raid=true;nextWave=R.at;sound.play('raid');
    announce('대규모 습격! 버텨 내요!');
  }
  if(time>=nextWave-1e-8){
    nextWave+=R.wave.every*(1+Math.floor((time-nextWave+1e-8)/R.wave.every));
    const vertical=Math.random()<.5,side=Math.random()<.5?-1:1;
    const n=Math.min(R.wave.count,R.limit-count,C.stress-count);
    for(let i=0;i<n;i++){
      spawn('slime');
      const m=mobs[count-1],u=(i+.5)/n-.5;
      m.x=p.x+(vertical?side*(W/2+C.margin):W*u);
      m.y=p.y+(vertical?H*u:side*(H/2+C.margin));
    }
  }
}
function leap(m,entry=false){
  m.state='leap';m.timer=K.air[m.stage];m.jumps++;
  m.ax=p.x;m.ay=p.y-(entry?K.entry:0);
}
function scatter(m,final){
  const n=final?K.shards:K.dust;
  nb=Math.min(nb,bits.length-n);
  for(let i=0;i<n;i++){
    const b=bits[nb++],a=TAU*i/n,v=final?K.shardSpeed+jitter(K.shardSpread):K.dustSpeed+jitter(K.dustSpread);
    b.x=m.x;b.y=m.y+(final?0:m.size);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v-K.toss;
    b.t=0;b.kind=i%3?'jelly':final?'i_bigGem':'dust';
  }
  shakeOnce();
}
function splitKing(m){
  m.stage++;m.size=K.size*K.scale[m.stage];m.state='split';m.timer=K.split;m.jumps=0;
  place(m,'potion');potions++;
  // 갈라질 자리를 먼저 비운다. 물러나는 적은 보상을 주지 않는다.
  let excess=regulars()+K.children-K.limit;
  for(let i=0;i<count&&excess>0;i++){
    const o=mobs[i];if(o===m||o===giant||o.state==='flee')continue;
    o.hp=0;excess--;
  }
  clean();
  for(let i=0;i<K.children&&count<C.stress+1;i++){
    spawn('slime');
    const o=mobs[count-1],a=TAU*i/K.children,x=Math.cos(a),y=Math.sin(a);
    o.x=m.x+x*(m.size+o.size);o.y=m.y+y*(m.size+o.size);
    o.k=C.knock;o.kx=x*K.size;o.ky=y*K.size;
  }
}
// 해골 기사단장: 걷다가 돌진, 휘두르기, 부르기 가운데 하나를 고른다. 표시가 나온 뒤에는 방향을 바꾸지 않는다.
const calls=pool(C.captain.call.count,()=>({x:0,y:0}));
let ncalls=0;
function face(m){
  const x=p.x-m.x,y=p.y-m.y,d=Math.hypot(x,y);
  m.ax=d?x/d:1;m.ay=d?y/d:0;return d;
}
function lineUp(m,wait){
  const A=K.charge,d=face(m);
  m.state='lineup';m.timer=m.wait=wait;m.reach=clamp(d+A.past,A.min,A.max);sound.play('charge');
}
function moveCaptain(m,dt){
  m.timer-=dt;
  const angry=m.hp*2<=K.hp;
  if(angry&&!m.stage){
    m.stage=1;place(m,'potion');potions++;sound.play('golem');announce('기사단장이 돌진을 두 번 해요!');
  }
  if(m.state==='enter'){
    const f=Math.min(1,dt/Math.max(dt,m.timer+dt));
    m.x+=(m.ax-m.x)*f;m.y+=(m.ay-m.y)*f;
  }else if(m.state==='walk'){
    const d=Math.hypot(p.x-m.x,p.y-m.y),f=d>m.size+C.radius+16?Math.min(1,K.speed*dt/d):0;
    m.x+=(p.x-m.x)*f;m.y+=(p.y-m.y)*f;
  }else if(m.state==='dash'){
    const f=K.charge.speed*Math.min(dt,Math.max(0,m.timer+dt));
    m.x+=m.ax*f;m.y+=m.ay*f;
  }
  if(m.timer>1e-9)return;
  const next=(state,wait)=>{m.state=state;m.timer=m.wait=wait};
  if(m.state==='enter'||m.state==='rest')next('walk',K.idle);
  else if(m.state==='walk'){
    // 차례(jumps): 돌진, 휘두르기, 부르기. 멀면 휘두르기 대신, 적이 많으면 부르기 대신 다른 것을 한다.
    const d=face(m),turnNow=m.jumps++%3,call=turnNow===2&&regulars()+K.call.count<=K.limit;
    m.twice=angry;
    if(call){
      next('call',K.call.wait);ncalls=K.call.count;sound.play('raid');
      const turn=Math.random()*TAU;
      for(let i=0;i<ncalls;i++){
        const a=turn+TAU*i/ncalls;calls[i].x=p.x+Math.cos(a)*K.call.ring;calls[i].y=p.y+Math.sin(a)*K.call.ring;
      }
    }else if(turnNow&&d<=K.sweep.near)next('windup',K.sweep.wait);
    else lineUp(m,K.charge.wait);
  }else if(m.state==='lineup'){next('dash',m.reach/K.charge.speed);sound.play('wave')}
  else if(m.state==='dash'){
    if(m.twice){m.twice=false;lineUp(m,K.charge.again)}
    else{next('stuck',K.charge.stuck);sound.play('slam');shakeOnce()}
  }else if(m.state==='windup'){
    const x=p.x-m.x,y=p.y-m.y;
    sound.play('burst');next('slash',K.sweep.show);
    if(x*x+y*y<=K.sweep.radius**2&&x*m.ax+y*m.ay>=0)hurt(K.sweep.damage,true);
  }else if(m.state==='slash')next('rest',K.sweep.rest);
  else if(m.state==='stuck')next('walk',K.idle);
  else if(m.state==='call'){
    for(let i=0;i<ncalls&&regulars()<K.limit&&count<C.stress+1;i++){
      spawn('slime');const o=mobs[count-1];o.x=calls[i].x;o.y=calls[i].y;
    }
    ncalls=0;sound.play('kill');next('walk',K.idle);
  }
}
// 파라오: 걷다가 빛줄기, 땅 치기, 미라 부르기 가운데 하나를 고른다. 표시가 나온 뒤에는 방향을 바꾸지 않는다.
function movePharaoh(m,dt){
  m.timer-=dt;
  if(m.hp*2<=K.hp&&!m.stage){
    m.stage=1;place(m,'potion');potions++;sound.play('golem');announce('파라오의 빛이 세 갈래가 돼요!');
  }
  if(m.state==='enter'){
    const f=Math.min(1,dt/Math.max(dt,m.timer+dt));
    m.x+=(m.ax-m.x)*f;m.y+=(m.ay-m.y)*f;
  }else if(m.state==='walk'){
    const d=Math.hypot(p.x-m.x,p.y-m.y),f=d>m.size+C.radius+16?Math.min(1,K.speed*dt/d):0;
    m.x+=(p.x-m.x)*f;m.y+=(p.y-m.y)*f;
  }
  if(m.timer>1e-9)return;
  const next=(state,wait)=>{m.state=state;m.timer=m.wait=wait};
  if(m.state==='enter'||m.state==='rest')next('walk',K.idle);
  else if(m.state==='walk'){
    // 차례(jumps): 빛줄기, 땅 치기, 부르기. 멀면 땅 치기 대신, 적이 많으면 부르기 대신 빛줄기를 쏜다.
    const d=face(m),turnNow=m.jumps++%3;
    if(turnNow===2&&regulars()+K.call.count<=K.limit){
      next('call',K.call.wait);ncalls=K.call.count;sound.play('raid');
      const turn=Math.random()*TAU;
      for(let i=0;i<ncalls;i++){
        const a=turn+TAU*i/ncalls;calls[i].x=p.x+Math.cos(a)*K.call.ring;calls[i].y=p.y+Math.sin(a)*K.call.ring;
      }
    }else if(turnNow&&d<=K.quake.near){next('quake',K.quake.wait);sound.play('charge')}
    else{
      const a=Math.atan2(m.ay,m.ax);m.rays=m.stage?[a-K.beam.fan,a,a+K.beam.fan]:[a];
      next('charge',K.beam.wait);sound.play('charge');
    }
  }else if(m.state==='charge'){
    const B=K.beam,x=p.x-m.x,y=p.y-m.y;
    next('beam',B.show);sound.play('burst');shakeOnce();
    if(m.rays.some(a=>{const c=Math.cos(a),s=Math.sin(a),f=x*c+y*s;return f>-C.radius&&f<B.length&&Math.abs(y*c-x*s)<=B.width/2+C.radius*.5}))hurt(B.damage,true);
  }else if(m.state==='beam')next('rest',K.beam.rest);
  else if(m.state==='quake'){
    next('thud',K.quake.show);sound.play('slam');shakeOnce();
    if((p.x-m.x)**2+(p.y-m.y)**2<=K.quake.radius**2)hurt(K.quake.damage,true);
  }else if(m.state==='thud')next('rest',K.quake.rest);
  else if(m.state==='call'){
    for(let i=0;i<ncalls&&regulars()<K.limit&&count<C.stress+1;i++){
      spawn('slime');const o=mobs[count-1];o.x=calls[i].x;o.y=calls[i].y;o.state='rise';o.timer=foe.wrap.rise;
    }
    ncalls=0;sound.play('kill');next('walk',K.idle);
  }
}
function moveKing(m,dt){
  if(K.sand){movePharaoh(m,dt);return}
  if(K.knight){moveCaptain(m,dt);return}
  m.timer-=dt;
  if(m.state==='leap'){
    const f=dt/(m.timer+dt);
    m.x+=(m.ax-m.x)*Math.min(1,f);m.y+=(m.ay-m.y)*Math.min(1,f);
    if(m.timer>1e-9)return;
    m.x=m.ax;m.y=m.ay;scatter(m,false);sound.play('slam');
    if((p.x-m.x)**2+(p.y-m.y)**2<=K.radius**2)hurt(K.damage,true);
    m.state='slam';m.timer=m.jumps<=m.stage?K.gap:K.slam;
    return;
  }
  if(m.state==='idle'){
    const d=Math.hypot(p.x-m.x,p.y-m.y),f=Math.min(1,K.speed*dt/(d||1));
    m.x+=(p.x-m.x)*f;m.y+=(p.y-m.y)*f;
  }
  if(m.timer>1e-9)return;
  if(m.state==='idle'){m.state='squash';m.timer=K.squash}
  else if(m.state==='squash'||m.state==='slam'&&m.jumps<=m.stage)leap(m);
  else{m.state='idle';m.timer=K.idle;m.jumps=0}
}
function hurt(n,attack=false){
  if(finish||rising||over||paused||choosing||busyTime||stress||immune>1e-9||!(n>0))return;
  if(attack&&moving&&skills.boots===C.maxRank&&Math.random()<S.boots.dodge){
    sound.play('dodge');immune=S.boots.grace;message('dodge');return;
  }
  // 빛 방패는 한 번을 통째로 막고, 얼마 뒤 다시 뜬다.
  if(shiny.ring&&skills.ring&&shield<=0){
    shield=Y.ring.again;broke=Y.ring.show;immune=Y.ring.grace;sound.play('dodge');message('blocked');return;
  }
  if(stage.sting!==1)n=Math.round(n*stage.sting);
  hp=Math.max(0,hp-n);immune=C.invincible;hit=C.softBorder;quake('hurt');if(hp)sound.play('hurt');
}
function moveEnemy(m,x,y,d,dt){
  const w=foe.wolf,a=foe.archer;
  if(m.stun>0){
    displace(m,dt);return;
  }
  const rate=m.slow>0?m.rate:1;
  let speed=m.speed*rate;
  if(sinks.length&&sunk(m.x,m.y))speed*=stage.sinks.foe;
  if(m.state!=='dash')m.timer-=dt*(m.state==='ready'||m.state==='aim'?rate:1);
  m.reload-=dt;
  if(m.type==='golem'){
    if(m.state==='slam'){
      if(m.timer>1e-9)return;
      sound.play('slam');
      if((p.x-m.ax)**2+(p.y-m.ay)**2<=G.radius**2)hurt(G.damage,true);
      m.state='rest';m.timer=G.rest;return;
    }
    if(m.state==='rest'&&m.timer>1e-9)return;
    m.state='walk';
    if(d<=G.range&&m.reload<=1e-9){
      m.state='slam';m.ax=p.x;m.ay=p.y;m.timer=G.wait;m.reload=G.interval;return;
    }
  }else if(m.type==='slime'&&foe.wrap){
    const q=foe.wrap;
    if(m.state==='rise'){if(m.timer>1e-9)return;m.state='walk'}
    else if(m.state==='aim'){
      speed=0;
      if(m.timer<=1e-9){shoot(m,q,'wrap');m.state='walk';m.reload=q.every}
    }else if(m.reload<=1e-9&&wrapAt<=time&&d>q.near&&d<q.range&&!m.k){
      m.state='aim';m.timer=q.wait;m.ax=x/d;m.ay=y/d;speed=0;
      wrapAt=time+q.gap[0]+(q.gap[1]-q.gap[0])*Math.min(1,time/C.end);
    }
  }else if(m.type==='archer'&&foe.archer.dive){moveCobra(m,x,y,d,dt,rate);return}
  else if(m.type==='wolf'){
    if(m.state==='ready'){
      if(m.timer>1e-9)return;
      m.state='dash';m.timer=w.duration;
    }
    if(m.state==='dash'){
      const step=Math.min(dt,m.timer)*w.dash;
      m.timer-=dt;
      m.x+=m.ax*step;m.y+=m.ay*step;
      if(m.timer<=dt*1e-8){m.state='rest';m.timer=w.rest}
      return;
    }
    if(m.state==='rest'&&m.timer>1e-9)speed=0;
    else if(d<=w.range&&!m.k){
      m.state='ready';m.timer=w.wait;m.ax=d?x/d:1;m.ay=d?y/d:0;return;
    }else m.state='walk';
  }else if(m.type==='archer'){
    if(!inside(m))m.state='walk';
    else if(m.state==='aim'){
      if(m.timer<=1e-9){
        if(na<a.cap){
          const q=arrows[na++];q.kind='';q.x=m.x;q.y=m.y;q.vx=m.ax*a.arrow;q.vy=m.ay*a.arrow;q.t=a.life;m.shotUntil=time+.2;
        }
        m.state='walk';m.reload=a.interval-a.aim;
      }else speed=0;
    }else if(m.reload<=1e-9){
      m.ax=d?x/d:1;m.ay=d?y/d:0;m.state='aim';m.timer=a.aim;speed=0;
    }
    speed*=d<a.near?-1:d>a.far?1:0;
    m.stepping=!!speed&&!m.k;
    if(!d&&speed){x=1;d=1}
  }
  if(m.k>0)displace(m,dt);
  else if(d){
    const f=Math.min(1,dt*speed/d);m.x+=x*f;m.y+=y*f;
  }
}
// 사막의 날아오는 것: 붕대(wrap)와 독 방울(venom)
let wrapAt=0,boundUntil=0;
function shoot(m,a,kind){
  if(na>=foe.archer.cap)return;
  const q=arrows[na++],v=a.arrow||a.speed;q.kind=kind;q.x=m.x+m.ax*14;q.y=m.y+m.ay*14;q.vx=m.ax*v;q.vy=m.ay*v;q.t=a.life;m.shotUntil=time+.28;
}
function shotHit(q){
  if(!q.kind){hurt(C.archer.damage,true);return}
  const before=hp;hurt(q.kind==='wrap'?foe.wrap.damage:foe.archer.damage,true);
  if(q.kind==='wrap'&&hp<before)boundUntil=time+foe.wrap.time;
}
// 코브라: 걷지 않는다. 모래 속으로 숨어 새 자리로 가고(볼록한 모래가 보인다), 나와서 독을 쏜다.
function moveCobra(m,x,y,d,dt,rate){
  const a=foe.archer,q=a.dive;
  const go=()=>{
    const b=Math.atan2(-y,-x)+jitter(q.turn),r=q.near+Math.random()*(q.far-q.near);
    m.state='under';m.timer=q.most;m.ax=p.x+Math.cos(b)*r;m.ay=p.y+Math.sin(b)*r;
  };
  if(m.k>0)displace(m,dt);
  if(m.state==='under'){
    const u=m.ax-m.x,v=m.ay-m.y,l=Math.hypot(u,v),f=Math.min(1,q.speed*rate*dt/(l||1));
    m.x+=u*f;m.y+=v*f;
    if(l<6||m.timer<=1e-9){m.state='rise';m.timer=q.up}
    return;
  }
  if(m.state==='walk'){
    if(!inside(m)||d>a.far*1.35)go();
    else if(m.reload<=1e-9){m.ax=d?x/d:1;m.ay=d?y/d:0;m.state='aim';m.timer=a.aim}
    return;
  }
  if(m.timer>1e-9)return;
  if(m.state==='aim'){shoot(m,a,'venom');m.reload=a.interval-a.aim;m.state='rest';m.timer=q.rest}
  else if(m.state==='rest'){m.state='sink';m.timer=q.down}
  else if(m.state==='sink')go();
  else m.state='walk';
}
// 모래 늪과 바위·기둥도 땅의 칸마다 정해진 자리에 있다.
const sinks=[];
function spot(gx,gy,seed,cell,chance){
  let a=Math.imul(gx,374761393)^Math.imul(gy,668265263)^seed;
  const rand=()=>{a=Math.imul(a^a>>>15,1274126177)+1013904223|0;return ((a^a>>>14)>>>0)/2**32};
  rand();if(rand()>chance)return null;
  return {x:(gx+.15+.7*rand())*cell,y:(gy+.15+.7*rand())*cell,pick:rand()};
}
function findSpots(list,q,seed,w,h){
  list.length=0;const n=q.cell;
  for(let gy=Math.floor((p.y-h)/n);gy<=Math.floor((p.y+h)/n);gy++)for(let gx=Math.floor((p.x-w)/n);gx<=Math.floor((p.x+w)/n);gx++){
    const o=spot(gx,gy,seed,n,q.chance);
    if(o&&Math.abs(o.x-p.x)<=w&&Math.abs(o.y-p.y)<=h&&o.x*o.x+o.y*o.y>=q.clear**2)list.push(o);
  }
}
function sunk(x,y){
  const q=stage.sinks;
  for(const o of sinks)if(((x-o.x)/q.rx)**2+((y+12-o.y)/q.ry)**2<1)return true;
  return false;
}
// 기사가 느려지는 몫: 붕대와 모래 늪은 겹치지 않고 더 느린 쪽만
function drag(){
  let f=1;
  if(time<boundUntil)f=foe.wrap.slow;
  if(sinks.length&&sunk(p.x,p.y)){f=Math.min(f,stage.sinks.knight);if(!sinkTold){sinkTold=true;announce('모래 늪이에요! 발이 느려져요')}}
  return f;
}
let sinkTold=false;
function displace(m,dt){
  if(m.k>0){
    const f=Math.min(m.k,dt)/C.knock;
    m.x+=m.kx*f;m.y+=m.ky*f;m.k=Math.max(0,m.k-dt);
    if(m.k<1e-9)m.k=0;
  }
}
function chase(dt){
  head.fill(-1);
  const far=(W*W+H*H)*C.recycle*C.recycle;
  for(let i=0;i<count;i++){
    const m=mobs[i];
    let x=p.x-m.x,y=p.y-m.y,d=x*x+y*y;
    if(m.state==='flee'){
      m.x+=m.ax*dt;m.y+=m.ay*dt;
      if((m.timer-=dt)<=1e-9)m.hp=0;
      continue;
    }
    if(m===king)moveKing(m,dt);
    else if(d>far&&m!==giant){
      const f=Math.min((W/2+C.margin)/Math.abs(x),(H/2+C.margin)/Math.abs(y));
      m.x=p.x+x*f;m.y=p.y+y*f;m.k=m.gale=0;m.state='walk';
    }else if(m.gale)blown(m,dt);
    else moveEnemy(m,x,y,Math.sqrt(d),dt);
    m.lit-=dt;m.spin-=dt;
    if(m.stun>0){
      m.stun=Math.max(0,m.stun-dt);
      if(m.stun<1e-9){m.stun=0;m.guard=S.bolt.effect.guard}
    }else if(m.guard>0)m.guard=Math.max(0,m.guard-dt);
    // 64칸마다 순환하는 격자. 먼저 들어온 이웃만 한 번씩 민다.
    const gx=Math.floor(m.x/C.spacing),gy=Math.floor(m.y/C.spacing);
    if(m!==king&&m!==giant&&m.state!=='dash')for(let b=gy-1;b<=gy+1;b++)for(let a=gx-1;a<=gx+1;a++){
      for(let j=head[(a&63)+((b&63)<<6)];j>=0;j=next[j]){
        const o=mobs[j];if(o===king||o===giant||o.state==='dash')continue;
        x=m.x-o.x;y=m.y-o.y;d=x*x+y*y;
        const room=m.loose>time&&o.loose>time?packRoom(m,o):C.spacing;
        if(d>=room*room)continue;
        if(!d){x=1;d=1}
        const f=(room/Math.sqrt(d)-1)*.5;
        if(!m.stun&&m.state!=='ready'){m.x+=x*f;m.y+=y*f}
        if(!o.stun&&o.state!=='ready'){o.x-=x*f;o.y-=y*f}
      }
    }
    const cell=(Math.floor(m.x/C.spacing)&63)+((Math.floor(m.y/C.spacing)&63)<<6);
    next[i]=head[cell];head[cell]=i;
  }
  // 큰 몸은 격자 한 칸보다 넓어 별도로 한 번만 검사한다.
  if(giant)pushAway(giant);
  if(king&&king.state!=='leap')pushAway(king);
  keepOut();
}
function pushAway(big){
  for(let i=0;i<count;i++){
    const m=mobs[i];if(m===king||m===giant||m.state==='flee'||m.state==='dash')continue;
    const x=m.x-big.x,y=m.y-big.y,r=m.size+big.size,d=x*x+y*y;
    if(d<r*r){
      const f=d?r/Math.sqrt(d):1;
      m.x=big.x+(d?x*f:r);m.y=big.y+y*f;
    }
  }
}
function toss(x,y,v,big){
  const g=gems[ng++],a=Math.random()*TAU;
  g.x=x;g.y=y;g.big=big;g.v=v;g.age=g.speed=0;
  g.vx=Math.cos(a)*C.toss;g.vy=Math.sin(a)*C.toss;
  if(ng>C.gems&&!g.big){
    // 새 조각과 가장 가까운 기존 조각에 값을 모은다.
    let best=Infinity,near=0;
    for(let i=0;i<ng-1;i++){
      if(gems[i].big)continue;
      const u=g.x-gems[i].x,w=g.y-gems[i].y,d=u*u+w*w;
      if(d<best){best=d;near=i}
    }
    gems[near].v+=g.v;ng--;
  }
  return g;
}
function drop(m){
  const g=toss(m.x,m.y,m===giant?G.gem:m.type==='slime'?1:C.gemValue,m===giant);
  const pieces=g.big?G.rocks:lowFx?C.simpleBits:C.bits;
  if(g.big)nb=Math.min(nb,bits.length-pieces);
  for(let i=0;i<pieces&&nb<bits.length;i++){
    const b=bits[nb++],r=i*TAU/pieces+jitter(.35);
    b.kind=null;b.rock=g.big;
    if(b.rock){b.x=m.x;b.y=m.y;b.t=0;b.vx=Math.cos(r)*220;b.vy=Math.sin(r)*220-90;continue}
    b.x=m.x;b.y=m.y;b.t=0;b.vx=Math.cos(r)*85;b.vy=Math.sin(r)*85-50;
  }
}
function number(m,v,crit){
  let n;
  for(let i=0;i<nn;i++)if(nums[i].id===m.id&&nums[i].t<=C.combine){n=nums[i];break}
  if(!n){
    if(nn>=(lowFx?C.simpleNumbers:C.numbers))return;
    n=nums[nn++];n.id=m.id;n.msg=null;n.v=0;n.crit=false;
  }
  n.x=m.x;n.y=m.y;n.t=0;n.v+=v;n.crit||=crit;
}
function hittable(m){return m.hp>0&&m.state!=='flee'&&m.state!=='leap'&&m.state!=='under'}
function attack(){
  const id=bladeSkill,r=skills[id]-1;
  const range=id==='slash'?C.range:S[id].range[power(id)],base=id==='slash'?C.damage:S[id].damage[r];
  let best=Infinity,target=null;
  for(let i=0;i<count;i++){
    const m=mobs[i],x=m.x-p.x,y=m.y-p.y,d=x*x+y*y;
    if(hittable(m)&&d<=(range+m.size)**2&&d<=best){best=d;target=m}
  }
  if(!target)return;
  angle=Math.atan2(target.y-p.y,target.x-p.x);
  const ax=Math.cos(angle),ay=Math.sin(angle);
  swingFrame=id==='slash'?id:frameKeys[id][power(id)];
  swing=C.swing;cooldown=interval(id);facing=ax<0?-1:1;
  aimKnight(angle);cutUntil=time+C.motion.hold;sound.play(id);
  for(let i=count-1;i>=0;i--){
    const m=mobs[i],x=m.x-p.x,y=m.y-p.y,d=Math.sqrt(x*x+y*y);
    // 검의 부채꼴 가장자리에 몸 일부만 걸쳐도 맞는다.
    const forward=x*ax+y*ay,side=Math.abs(y*ax-x*ay);
    if(d>range+m.size||d>m.size&&side*cone-forward*sinHalf>m.size)continue;
    strike(m,base,id,d?x/d:ax,d?y/d:ay);
  }
}
function clearEffects(m){
  m.k=m.kx=m.ky=m.push=m.stun=m.guard=m.burn=m.tick=m.burnHit=m.slow=m.gale=m.loose=m.gripFar=0;m.rate=1;m.passed=m.chill=false;
}
// 불타던 적이 쓰러지면 가까운 적에게 불씨가 날아간다. 옮겨붙은 불(passed)은 다시 옮지 않는다.
function passFire(m){
  if(nhop>=hops.length)return;
  const near=[];
  for(let i=0;i<count;i++){
    const o=mobs[i],d=(o.x-m.x)**2+(o.y-m.y)**2;
    if(o===m||o.burn>0||C[o.type].noDebuff||o===king||!hittable(o)||d>Y.fire.range**2)continue;
    if(hops.some((h,j)=>j<nhop&&h.slot===o.slot&&h.id===o.id))continue;
    near.push([d,o]);
  }
  near.sort((a,b)=>a[0]-b[0]);
  for(const [,o] of near.slice(0,Y.fire.count)){
    if(nhop>=hops.length)return;
    const h=hops[nhop++],e=S.fire.effect,r=skills.fire-1;
    h.x0=h.x=m.x;h.y0=h.y=m.y;h.t=0;h.slot=o.slot;h.id=o.id;h.life=e.life[r];h.hit=e.burn[r];
  }
}
function scatterBlades(from){
  const a=Y.fly;
  for(let i=0;i<a.count&&nblade<blades.length;i++){
    const q=blades[nblade++];q.angle=from.angle+(i-(a.count-1)/2)*a.spread;q.x=from.x;q.y=from.y;
    q.vx=Math.cos(q.angle)*a.speed;q.vy=Math.sin(q.angle)*a.speed;q.t=a.life;q.hit=S.fly.damage[from.rank]*S.fly.boost**rushed.fly*a.ratio;
  }
}
// 얼음꽃에 느려진 적(chill)이 쓰러져도 꽃은 이어서 피지 않는다.
function bloom(m){
  if(nbloom>=blooms.length)return;
  const q=blooms[nbloom++],e=S.ice.effect,r=skills.ice-1;q.x=m.x;q.y=m.y;q.t=0;
  if(r<0)return;
  for(let i=0;i<count;i++){
    const o=mobs[i];
    if(o===m||o.slow>0||C[o.type].noDebuff||o===king||!hittable(o)||(o.x-m.x)**2+(o.y-m.y)**2>(Y.ice.radius+o.size)**2)continue;
    o.slow=e.life[r];o.rate=e.speed[r];o.chill=true;
  }
}
function moveShiny(dt){
  shield=Math.max(0,shield-dt);broke=Math.max(0,broke-dt);
  for(let i=nbloom-1;i>=0;i--)if((blooms[i].t+=dt)>=Y.ice.life)remove(blooms,i,--nbloom);
  for(let i=nsurge-1;i>=0;i--){
    const q=surges[i];q.t+=dt;
    if(!q.done&&q.t>=Y.bolt.wait-1e-9){
      // 덤은 둘레의 적을 한 번 더 치고, 멈추게 하지는 않는다.
      q.done=true;sound.play('bolt');
      for(let j=0;j<count;j++){
        const m=mobs[j];
        if(hittable(m)&&(m.x-q.x)**2+(m.y-q.y)**2<=(Y.bolt.radius+m.size)**2)strike(m,S.bolt.damage[q.rank]*Y.bolt.ratio,'bolt',0,0,-1);
      }
    }
    if(q.t>=Y.bolt.wait+Y.bolt.show)remove(surges,i,--nsurge);
  }
  for(let i=nblade-1;i>=0;i--){
    const q=blades[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.t-=dt;
    for(let j=0;j<count&&q.t>0;j++){
      const m=mobs[j];
      if(hittable(m)&&(m.x-q.x)**2+(m.y-q.y)**2<=(Y.fly.touch+m.size)**2){strike(m,q.hit,'fly');q.t=0}
    }
    if(q.t<=0)remove(blades,i,--nblade);
  }
  for(let i=ngust-1;i>=0;i--)if((gusts[i].t-=dt)<=0)remove(gusts,i,--ngust);
  if(shiny.boots&&skills.boots&&moving){
    ran+=C.speed*(1+S.boots.speed[skills.boots-1]/100)*dt;
    if(ran>=Y.boots.every&&ngust<gusts.length){ran=0;const q=gusts[ngust++];q.x=p.x;q.y=p.y+10;q.t=Y.boots.life;q.angle=heading}
  }
  if(!ngust||!effectsOn)return;
  for(let i=0;i<count;i++){
    const m=mobs[i];
    if(m.gust>time||m===king||C[m.type].noDebuff||!hittable(m)||m.state==='ready'||m.state==='dash')continue;
    for(let j=0;j<ngust;j++){
      const q=gusts[j],x=m.x-q.x,y=m.y-q.y;
      if(x*x+y*y>(Y.boots.radius+m.size)**2)continue;
      const c=Math.cos(q.angle),s=Math.sin(q.angle),side=y*c-x*s>=0?1:-1,push=Y.boots.push;
      m.gust=time+Y.boots.gap;
      if(!m.k||push>m.push){m.k=C.knock;m.push=push;m.kx=-s*side*push;m.ky=c*side*push}
      break;
    }
  }
}
// 멀리 뜨는 보물상자. 네 방향 가운데 적이 가장 적은 쪽에 놓고, 게임의 무작위는 쓰지 않는다.
function placeTreasure(kind){
  let best=Infinity;
  for(const [x,y] of [[1,0],[0,1],[-1,0],[0,-1]]){
    let n=0;
    for(let i=0;i<count;i++){const a=mobs[i].x-p.x,b=mobs[i].y-p.y;if(a*x+b*y>Math.abs(a*y-b*x))n++}
    if(n<best){best=n;treasure.x=p.x+x*T.far;treasure.y=p.y+y*T.far}
  }
  treasure.kind=kind;treasure.t=T.stay;treasure.active=true;treasure.open=0;
  announce('푸른 보물상자! 화살표를 따라가요');
}
function moveTreasure(dt){
  treasure.open=Math.max(0,treasure.open-dt);
  if(king||raid||stress){treasure.active=false;return}
  if(treasures<T.at.length&&time>=T.at[treasures]){
    if(time<T.at[treasures]+T.stay)placeTreasure(treasures);
    treasures++;
  }
  if(!treasure.active)return;
  if((treasure.t-=dt)<=0){treasure.active=false;return}
  if((p.x-treasure.x)**2+(p.y-treasure.y)**2>T.open**2)return;
  treasure.active=false;treasure.open=.4;immune=Math.max(immune,T.safe);sound.play('chest');
  if(treasure.kind){lucky=true;return}
  // 크리스탈 값을 나누어 담아 모두 더하면 레벨업 한 번만큼이 된다.
  let left=Math.round(need*T.share);
  for(let i=T.gems;i>0&&left>0;i--){const v=Math.ceil(left/i);toss(treasure.x,treasure.y,v,false);left-=v}
  place(treasure,'potion');potions++;
}
function moveHops(dt){
  if(!nhop)return;
  for(let i=nhop-1;i>=0;i--){
    const h=hops[i];let o=null;
    for(let j=0;j<count;j++)if(mobs[j].slot===h.slot){if(mobs[j].id===h.id&&hittable(mobs[j]))o=mobs[j];break}
    h.t+=dt;
    if(o&&h.t<Y.fire.time){
      const u=h.t/Y.fire.time;h.x=h.x0+(o.x-h.x0)*u;h.y=h.y0+(o.y-h.y0)*u-26*Math.sin(Math.PI*u);continue;
    }
    if(o&&!o.burn){o.burn=h.life;o.burnHit=h.hit;o.tick=S.fire.effect.tick;o.passed=true}
    remove(hops,i,--nhop);
  }
}
// 적 하나가 쓰러졌을 때: 세고, 크리스탈과 상자를 떨어뜨린다.
function fell(m,id,crit=false){
  if(id!=='bomb'&&shiny.fire&&effectsOn&&(id==='fire'||id==='whirl'&&evolved==='fire'||m.burn>0&&!m.passed))passFire(m);
  if(id!=='bomb'&&shiny.ice&&effectsOn&&(id==='ice'||id==='whirl'&&evolved==='ice'||m.slow>0&&!m.chill))bloom(m);
  sound.play('kill');kills++;if(!stress&&!m.fake)bagged++;stats[m.type]++;clearEffects(m);drop(m);
  if(m===giant){
    burstFx('golem',m.x,m.y);quake('golem');hold('golem');
    chest.active=true;chest.x=m.x;chest.y=m.y;giant=null}
  else{
    if(crit||id==='ult')burstFx('strong',m.x,m.y-4);
    burstFx('kill',m.x,m.y-4);loot(m);
  }
  if(!bomb.used&&!bomb.active&&time>=bomb.at&&!king&&!stress&&id!=='bomb'&&m.type!=='golem')dropBomb(m);
}
function strike(m,base,id,x=0,y=0,r=skills[id]-1){
  if(m.hp<=0||m.state==='flee'||m.state==='leap'&&id!=='ult')return;
  if(m===king&&id==='ult')base=ultRank>2?U.sun.boss:ultRank>1?U.cross.boss:K.ult;
  const dot=id==='burn';
  const fixed=dot||id==='ult',crit=!fixed&&Math.random()<C.crit;
  const v=fixed?base:Math.max(1,Math.round(base*(1+jitter(C.variance/C.damage))))*(crit?C.multiplier:1);
  damage[id]+=v;m.hp-=v;mark(m,id==='ult'&&beam.sun?'sun':id);
  if(dot){
    if(ne<embers.length){
      const n=embers[ne++];n.x=m.x;n.y=m.y;n.t=0;n.v=v;
    }
  }else if(id!=='gale')number(m,v,crit);
  if(m.hp<=0){
    if(m===king){m.hp=0;return}
    fell(m,id,crit);return;
  }
  if(dot)return;
  sound.play('hit');m.lit=C.white;
  if(crit||id==='ult'){
    // 큰 적은 기사 쪽 몸 가장자리에서 튄다.
    const a=p.x-m.x,b=p.y-m.y,d=Math.hypot(a,b)||1,s=m.size>20?m.size*.6:0;
    burstFx('strong',m.x+a/d*s,m.y-4+b/d*s);
    if(m===king&&id==='ult')hold('ult');
  }
  if(m===king&&(crit||id==='ult'))m.heavyUntil=time+K.heavy;
  if(m===giant&&(crit||id==='ult'))m.heavyUntil=time+.15;
  if(C[m.type].noDebuff||id==='ult')return;
  const whirl=id==='whirl';
  if(whirl){id=evolved;r=C.maxRank-1}
  const e=S[id].effect;
  let push=whirl?effectsOn&&V.effect.push:id===bladeSkill?S.slash.effect.push:effectsOn&&e.push?.[r];
  if(push&&m.state!=='ready'&&m.state!=='dash'){
    if(id==='spin'||whirl){
      x=m.x-p.x;y=m.y-p.y;
      const d=Math.sqrt(x*x+y*y);
      if(!whirl&&(d>e.limit||!d))return;
      x=d?x/d:1;y=d?y/d:0;
    }
    if(!m.k||push>m.push){
      m.k=C.knock;m.push=push;m.kx=x*push;m.ky=y*push;
    }
  }
  if(!effectsOn)return;
  if(e.stun?.[r]&&!m.stun&&m.guard<=1e-9){
    m.state='walk';m.timer=m.reload=m.ax=m.ay=0;m.stun=e.stun[r];
  }else if(e.burn){
    if(!m.burn)m.tick=e.tick;
    m.passed=false;
    m.burn=e.life[r];m.burnHit=e.burn[r];
  }else if(e.speed){
    m.slow=e.life[r];m.rate=e.speed[r];m.chill=false;
  }
}
function clean(){
  for(let i=count-1;i>=0;i--)if(mobs[i]!==king&&mobs[i].hp<=0){
    if(mobs[i].state!=='flee')totals[mobs[i].type]--;remove(mobs,i,--count);
  }
}
function message(msg){
  if(msg==='fullText')for(let i=0;i<nn;i++){
    const n=nums[i];
    if(n.msg===msg){n.x=p.x;n.y=p.y-22;n.t=0;return}
  }
  const cap=lowFx?C.simpleNumbers:C.numbers;
  const n=nums[nn<cap?nn++:cap-1];n.msg=msg;n.id=-1;n.x=p.x;n.y=p.y-22;n.t=0;
}
function heal(n){if(hp>=C.hp&&n===C.fullHeal)return;hp=Math.min(C.hp,hp+n);message(n===C.heal?'potionText':'fullText')}
function loot(m){
  if(potions<C.potionLimit&&time-lastPotion>=C.potionGap&&Math.random()<C.potionChance){
    place(m,'potion');potions++;lastPotion=time;
  }
  if((!magnetDropped&&time>=C.guarantee)||Math.random()<C.magnetChance){
    place(m,'magnet');magnetDropped=true;
  }
}
function place(m,type){
  // 드물게 초기 용량을 넘으면 상태 칸을 늘려 다음 판에도 쓴다.
  if(ni===items.length)items.push(item());
  const q=items[ni++];q.type=type;q.x=m.x;q.y=m.y;q.speed=0;
}
function attract(){
  for(let i=0;i<ng;i++){const g=gems[i];g.age=C.bounce;g.speed=Math.max(g.speed,C.pull)}
}
// 항아리는 땅의 칸마다 정해진 자리에 있다. 적이 아니라서 노려지지도 길을 막지도 않고, 다가가면 깨진다.
const broken=new Map(),shards=pool(8,()=>({x:0,y:0,t:0,flip:1}));
let nshard=0;
function eachJar(w,h,work){
  const J=stage.jars,n=J.cell;
  for(let gy=Math.floor((p.y-h)/n);gy<=Math.floor((p.y+h)/n);gy++)for(let gx=Math.floor((p.x-w)/n);gx<=Math.floor((p.x+w)/n);gx++){
    let a=Math.imul(gx,374761393)^Math.imul(gy,668265263)^jarSeed;
    const rand=()=>{a=Math.imul(a^a>>>15,1274126177)+1013904223|0;return ((a^a>>>14)>>>0)/2**32};
    rand();if(rand()>J.chance)continue;
    const x=(gx+.15+.7*rand())*n,y=(gy+.15+.7*rand())*n,key=gx+','+gy;
    if(Math.abs(x-p.x)>w||Math.abs(y-p.y)>h||x*x+y*y<J.clear**2)continue;
    const at=broken.get(key);
    if(at!==undefined){
      // 다시 놓이는 것은 화면 밖에서만
      if(time-at<J.regrow||Math.abs(x-p.x)<W/2+40&&Math.abs(y-p.y)<H/2+60)continue;
      broken.delete(key);
    }
    work(x,y,key);
  }
}
function breakJars(dt){
  const J=stage.jars;
  for(let i=nshard-1;i>=0;i--)if((shards[i].t+=dt)>=J.time)remove(shards,i,--nshard);
  eachJar(W/2+200,H/2+200,(x,y,key)=>{
    const u=x-p.x,v=y-p.y;
    if(u*u+v*v>J.reach**2)return;
    broken.set(key,time);sound.play('jar');
    if(swing<=0){
      // 칼로 치는 모습만 보인다. 다음 공격 시간과 피해에는 영향이 없다.
      angle=Math.atan2(v,u);swing=C.swing;swingFrame=bladeSkill==='slash'?'slash':frameKeys[bladeSkill][power(bladeSkill)];
      facing=u<0?-1:1;aimKnight(angle);cutUntil=time+C.motion.hold;
    }
    if(nshard<shards.length){const q=shards[nshard++];q.x=x;q.y=y;q.t=0;q.flip=u<0?-1:1}
    for(let i=0;i<J.gems;i++)toss(x,y,1+Math.floor(time/C.minute),false);
    if(potions<C.potionLimit&&Math.random()<J.potion){place({x,y:y+8},'potion');potions++}
  });
}
function collect(dt){
  if(bomb.active&&(p.x-bomb.x)**2+(p.y-bomb.y)**2<=B.open**2)explode();
  if(chest.active&&(p.x-chest.x)**2+(p.y-chest.y)**2<=G.open**2){
    chest.active=false;openUntil=time+.4;sound.play('chest');giveUlt();
  }
  const range=C.magnet+pullPlus;
  for(let i=ni+ng-1;i>=0;i--){
    const stone=i<ng,g=stone?gems[i]:items[i-ng],x=p.x-g.x,y=p.y-g.y,d=Math.sqrt(x*x+y*y);
    if(stone&&g.age<C.bounce){
      const f=Math.min(dt,C.bounce-g.age)/C.bounce;
      g.x+=g.vx*f;g.y+=g.vy*f;g.age+=dt;
    }else if(g.speed||d<=range){
      g.speed=(g.speed||C.pull)+C.accel*dt;
      if(d<=Math.max(C.pickup,g.speed*dt)){
        if(stone){sound.play('gem');if(!stress)xp+=g.v;remove(gems,i,--ng)}
        else{
          sound.play(g.type);if(g.type==='magnet')attract();else{potions--;heal(C.heal)}
          remove(items,i-ng,--ni);
        }
      }else{g.x+=x*g.speed*dt/d;g.y+=y*g.speed*dt/d}
    }
  }
}
function castWave(rank){
  sound.play('wave');
  const a=S.wave,lines=a.count[power('wave')];
  let best=a.aim*a.aim,dir=facing<0?Math.PI:0;
  for(let i=0;i<count;i++){
    const m=mobs[i],x=m.x-p.x,y=m.y-p.y,d=x*x+y*y;
    if(hittable(m)&&d<=best){best=d;dir=Math.atan2(y,x)}
  }
  for(let i=0;i<lines;i++){
    if(nw>=waves.length){const old=waves.findIndex(q=>q.back);if(old<0)break;remove(waves,old,--nw)}
    const q=waves[nw++];q.back=0;q.rank=rank;q.x=p.x;q.y=p.y;q.t=a.range;q.hits.fill(0);
    q.angle=dir+(i-(lines-1)/2)*a.spread*Math.PI/180;
  }
}
// 화면 위의 칸과 단추가 놓인 자리. 기사를 0 으로 본 게임 거리로 바꾼다.
function coverRects(){
  const f=field.getBoundingClientRect(),z=W/f.width,list=[];
  for(const e of field.querySelectorAll('#meters,#count,#pause,#badges>*,#kingBar,#ultimate,#bag>*,#speaker,#menu')){
    const r=e.getBoundingClientRect();
    if(r.width)list.push([(r.left-f.left)*z-W/2,(r.top-f.top)*z-H/2,(r.right-f.left)*z-W/2,(r.bottom-f.top)*z-H/2]);
  }
  return list;
}
// 기사에게서 x, y 떨어진 기둥이 얼마나 보이는지(0~1). 위로 갈수록 넓어지는 만큼 위쪽을 더 크게 친다.
function galeSeen(x,y,far,covers){
  const size=.9+far/300;let seen=0,all=0;
  for(let i=0;i<8;i++){
    const u=(i+.5)/8,w=(9+31*u**1.25)*size,v=y+6-u*104*size;all+=w*5;
    for(let k=-2;k<=2;k++){
      const a=x+k*w*.45;
      if(Math.abs(a)<=W/2&&Math.abs(v)<=H/2&&!covers.some(r=>a>=r[0]&&a<=r[2]&&v>=r[1]&&v<=r[3]))seen+=w;
    }
  }
  return seen/all;
}
// 나온 뒤 age 초에 있을 자리. 천천히 떠나 한 바퀴를 돌고 처음 자리에 천천히 선다.
function galeAt(q,age){
  const e=S.gale.ease,u=clamp(age/S.gale.life,0,1),go=(u<e?u*u/2/e:u>1-e?1-e-(1-u)**2/2/e:u-e/2)/(1-e),b=q.from+q.way*go*TAU;
  return [q.cx+Math.cos(b)*q.r,q.cy+Math.sin(b)*q.r];
}
// 기사에게서 x, y 떨어진 곳에서 시작하는 원을 고른다. 되도록 크게, 되도록 기사 반대쪽으로.
// 원 전체가 near 밖에 있고, 칸과 단추에 가리지 않고, 먼저 세운 회오리 other 와 내내 떨어져 있어야 한다.
function galeOrbit(q,x,y,other,far,clear,covers){
  const a=S.gale,out=Math.atan2(y,x),near=a.near-1e-6;
  for(const r of a.orbit)for(const turn of [0,.7,-.7,1.3,-1.3,2,-2,2.6,-2.6,Math.PI]){
    const b=out+turn,cx=x+Math.cos(b)*r,cy=y+Math.sin(b)*r;
    if(Math.abs(Math.hypot(cx,cy)-r)<near)continue;
    // 원을 도는 기둥이 쓸고 지나가는 네모에 걸리는 칸과 단추만 본다
    const size=.9+far/300,x0=cx-r-40*size,x1=cx+r+40*size,y0=cy-r-104*size,y1=cy+r+6,rects=covers.filter(k=>k[0]<x1&&k[2]>x0&&k[1]<y1&&k[3]>y0);
    if(!rects.length&&(x0<-W/2||x1>W/2||y0<-H/2||y1>H/2))rects.push([0,0,0,0]);
    let ok=true;for(let i=1;i<40&&ok;i++)ok=clear(cx-Math.cos(b+i*TAU/40)*r,cy-Math.sin(b+i*TAU/40)*r,rects);
    if(!ok)continue;
    q.r=r;q.from=b+Math.PI;q.cx=p.x+cx;q.cy=p.y+cy;
    // 둘일 때는 서로 반대로 도는 쪽을 먼저 본다
    for(const way of other?[-other.way,other.way]:[x<0?-1:1]){
      q.way=way;
      if(other)for(let i=0;i<=24&&ok;i++){const u=galeAt(q,i*a.life/24),v=galeAt(other,i*a.life/24);ok=Math.hypot(u[0]-v[0],u[1]-v[1])>=far*1.5-1e-6}
      if(ok){[q.x,q.y]=galeAt(q,0);return true}
      ok=true;
    }
  }
  return false;
}
// 적이 가장 많이 모인 곳을 고른다. 기사 곁의 적이면 그쪽으로 near 만큼 나간 자리로 민다.
// 칸이나 단추에 가리면 화면 가운데 높이 쪽으로 조금씩 옮겨 보고, 그래도 가리면 그 자리는 쓰지 않는다.
function castGale(rank){
  const a=S.gale,far=a.range[rank],stride=Math.max(1,Math.ceil(count/50)),used=[];
  let covers;
  const clear=(x,y,list=covers||=coverRects())=>!list.length||galeSeen(x,y,far,list)>=a.show;
  for(const q of gales){
    if(used.length>=a.count[rank])break;
    if(q.t>=0)continue;
    const spots=[];
    for(let i=0;i<count;i+=stride){
      const m=mobs[i];if(!hittable(m)||!inside(m))continue;
      let x=m.x-p.x,y=m.y-p.y;const d=Math.hypot(x,y);
      if(!d){x=a.near;y=0}else if(d<a.near){x*=a.near/d;y*=a.near/d}
      if(Math.abs(x)>W/2-24||Math.abs(y)>H/2-40)continue;
      const from=y;while(!clear(x,y)){y-=(Math.sign(from)||1)*12;if(Math.abs(from-y)>far*.9||x*x+y*y<a.near**2){y=NaN;break}}
      if(isNaN(y)||used.some(o=>(o.x-p.x-x)**2+(o.y-p.y-y)**2<(far*1.5)**2))continue;
      let n=0;
      for(let j=0;j<count;j++){const o=mobs[j];if((o.x-p.x-x)**2+(o.y-p.y-y)**2<=far*far&&hittable(o))n++}
      if(n)spots.push([n,x,y]);
    }
    // 적이 많은 자리부터, 원을 그릴 곳이 있는 첫 자리에 세운다
    spots.sort((u,v)=>v[0]-u[0]);
    if(!spots.some(([,x,y])=>galeOrbit(q,x,y,used[0],far,clear,covers)))break;
    q.dx=q.dy=q.t=q.k=q.pop=0;q.rank=rank;used.push(q);
  }
  if(used.length)sound.play('gale');
  return used.length;
}
// 가까운 적부터 hold 마리까지 붙잡는다. 보스와 강한 몬스터는 끌려오지 않는다.
function holdFoes(q,id){
  const a=S.gale,far=a.range[q.rank],near=[];
  for(let i=0;i<count;i++){
    const m=mobs[i];
    if(m.gale===id)m.gale=0;
    if(m.gale||m===king||C[m.type].noDebuff||!hittable(m))continue;
    const d=(m.x-q.x)**2+(m.y-q.y)**2;if(d<=far*far)near.push([d,m]);
  }
  if(near.length>a.hold)near.sort((u,v)=>u[0]-v[0]).length=a.hold;
  for(const [,m] of near){
    m.gale=id;m.stepping=false;
    if(m.state!=='walk'){m.state='walk';m.timer=0}
  }
}
// 붙잡힌 적은 가운데로 감겨 든다. 기사 둘레(near) 안에서는 기사에게 가까워지는 쪽으로 옮기지 않는다.
function blown(m,dt){
  const a=S.gale,q=gales[m.gale-1];
  if(!(q.t>=a.born&&q.t<a.born+a.life)){m.gale=0;return}
  displace(m,dt);m.loose=time+a.loose;
  // 회오리가 움직인 만큼 함께 실려 가며 감긴다
  const x=q.x-m.x-q.dx,y=q.y-m.y-q.dy,d=Math.hypot(x,y),held=d<6;
  const go=held?0:Math.min(1,(a.pull[0]/d+a.pull[1])*dt),turn=held?0:a.turn*dt,u=m.x+q.dx+x*go-y*turn,v=m.y+q.dy+y*go+x*turn;
  const now=(m.x-p.x)**2+(m.y-p.y)**2,then=(u-p.x)**2+(v-p.y)**2;
  m.gripFar=Math.sqrt(now);
  if(then<now&&then<a.near*a.near)return;
  m.x=u;m.y=v;m.gripFar=Math.sqrt(then);
}
// 붙잡힌 적이 서로 밀치다 기사 둘레(near) 안으로 밀려 들어오면 제 거리로 되돌린다.
function keepOut(){
  if(!gales.some(q=>q.t>=0))return;
  for(let i=0;i<count;i++){
    const m=mobs[i];if(!m.gale)continue;
    const x=m.x-p.x,y=m.y-p.y,d=Math.hypot(x,y),r=Math.min(m.gripFar,S.gale.near);
    if(d&&d<r){m.x=p.x+x*r/d;m.y=p.y+y*r/d}
  }
}
function packRoom(m,o){return C.spacing-(C.spacing-S.gale.pack)*Math.min(1,(Math.min(m.loose,o.loose)-time)/S.gale.loose)}
function blow(q,hit,far,pop){
  for(let i=0;i<count;i++){
    const m=mobs[i],x=m.x-q.x,y=m.y-q.y;
    if(!hittable(m)||x*x+y*y>(far+m.size)**2)continue;
    strike(m,hit,'gale',0,0,-1);
    if(!pop||m.hp<=0||m===king||C[m.type].noDebuff||x*(p.x-m.x)+y*(p.y-m.y)>0)continue;
    const d=Math.hypot(x,y)||1;m.k=C.knock;m.push=S.gale.pop[1];m.kx=x/d*m.push;m.ky=y/d*m.push;
  }
}
function moveGales(dt){
  const a=S.gale;
  if(skills.gale&&(galeCD-=dt)<=1e-9)galeCD=castGale(skills.gale-1)?a.interval[skills.gale-1]:.2;
  gales.forEach((q,i)=>{
    if(q.pop>0)q.pop=Math.max(0,q.pop-dt);
    if(q.t<0)return;
    const old=q.t;q.t+=dt;
    q.dx=q.dy=0;
    if(q.t>=a.born&&old<a.born+a.life){const [x,y]=galeAt(q,q.t-a.born);q.dx=x-q.x;q.dy=y-q.y;q.x=x;q.y=y}
    if(old<a.born&&q.t>=a.born&&effectsOn)holdFoes(q,i+1);
    const all=Math.round(a.life/a.tick);
    while(q.k<all&&q.t>=a.born+a.tick*(q.k+1)-1e-9){
      q.k++;blow(q,a.damage[q.rank],a.range[q.rank],false);
      // 피해 숫자는 적마다가 아니라 회오리마다 하나
      number({id:-10-i,x:q.x+(q.k%2?-18:18),y:q.y-48},a.damage[q.rank],false);
      if(q.k<all){if(effectsOn)holdFoes(q,i+1)}
      else if(shiny.gale){
        q.pop=a.pop[2];sound.play('galePop');quake('normal');
        blow(q,a.damage[q.rank]*a.pop[0],a.range[q.rank]+8,effectsOn);
        number({id:-20-i,x:q.x,y:q.y-34},a.damage[q.rank]*a.pop[0],true);
      }
    }
    if(q.t>=a.born+a.life+a.fade)q.t=-1;
  });
}
// 줄기 하나를 m 쪽으로 뻗는다. 첫 가닥(hop 0)은 그리는 순간의 검 끝에서 시작한다.
function aimZap(s,m){
  m.zapped=s.shot;s.to=m;s.id=m.id;s.t+=S.bolt.step;
  if(nl===bolts.length)remove(bolts,0,--nl);
  const q=s.link=bolts[nl++];
  q.x=s.x;q.y=s.y;q.endX=m.x;q.endY=m.y;q.hop=s.hop;q.t=0;q.done=false;q.long=S.bolt.life*(s.hop?1:1.5);q.seed=(s.shot*7+nl*3+s.hop)%64;
}
// 줄기가 있는 자리에서 가장 가까운, 아직 이번 번개를 맞지 않은 적
function zapTarget(s){
  let best=Infinity,to=null;
  for(let i=0;i<count;i++){
    const m=mobs[i],d=(s.x-m.x)**2+(s.y-m.y)**2;
    if(d<best&&m.zapped!==s.shot&&d<=(S.bolt.range+m.size)**2&&hittable(m)){best=d;to=m}
  }
  return to;
}
// 가까운 적부터 줄기를 하나씩 보낸다. 되도록 첫 적과 같은 쪽에서, 서로 벌어지게 고른다. 닿는 적이 없으면 쏘지 않는다.
function castZap(r){
  const a=S.bolt,lines=a.count[power('bolt')],aims=[],apart=(x,y)=>{const d=Math.abs(x-y)%TAU;return Math.min(d,TAU-d)};
  zapShot++;
  for(let i=0;i<lines&&nstrand<strands.length;i++){
    let best=Infinity,to=null;
    for(let j=0;j<count;j++){
      const m=mobs[j],x=m.x-p.x,y=m.y-p.y,d=x*x+y*y;
      if(m.zapped===zapShot||d>(a.first+m.size)**2||!hittable(m)||!inside(m))continue;
      const b=Math.atan2(y,x),back=aims.length&&apart(b,aims[0])>1.75,close=aims.some(v=>apart(b,v)<.65);
      const score=d+(back?2e6:close?1e6:0);
      if(score<best){best=score;to=m}
    }
    if(!to)break;
    aims.push(Math.atan2(to.y-p.y,to.x-p.x));
    const s=strands[nstrand++];s.x=p.x;s.y=p.y;s.t=0;s.rank=r;s.hop=0;s.shot=zapShot;aimZap(s,to);
  }
  if(aims.length)sound.play('bolt');
  return aims.length>0;
}
function moveZaps(dt){
  const a=S.bolt;
  for(let i=nl-1;i>=0;i--)if((bolts[i].t+=dt)>=a.step+bolts[i].long)remove(bolts,i,--nl);
  for(let i=nstrand-1;i>=0;i--){
    const s=strands[i],m=s.to,q=s.link,there=m.id===s.id&&hittable(m);
    if(there){q.endX=m.x;q.endY=m.y}
    if((s.t-=dt)>1e-9)continue;
    s.x=q.endX;s.y=q.endY;q.done=true;
    // 가는 사이에 쓰러진 적은 세지 않고 그 자리에서 이어 간다.
    if(there){strike(m,a.damage[s.rank]*a.share[s.hop],'bolt',0,0,s.rank);s.hop++}
    const to=s.hop<a.share.length?zapTarget(s):null;
    if(to){aimZap(s,to);continue}
    if(shiny.bolt&&s.hop&&nsurge<surges.length){const e=surges[nsurge++];e.x=s.x;e.y=s.y;e.t=0;e.rank=s.rank;e.done=false;e.turn=wobble(Math.PI)}
    s.to=s.link=null;remove(strands,i,--nstrand);
  }
}
// 곧게 날다가 보이는 화면 끝에서 튕긴다. 기사가 움직이거나 화면을 돌려도 늘 화면 안에 있다.
// 가진 검은 한 묶음: 함께 나가고(out), 함께 돌아오고(back), 모두 모이면 함께 쉰다(home).
const volley={stage:'home',t:0,n:0};
function flyTurn(q,a){
  // 가로나 세로에 너무 가까운 방향은 비스듬하게 돌린다.
  const k=S.fly.slant,x=Math.cos(a),y=Math.sin(a),c=Math.max(k,Math.abs(x)),d=Math.max(k,Math.abs(y)),n=Math.hypot(c,d);
  q.vx=(x<0?-c:c)/n;q.vy=(y<0?-d:d)/n;q.angle=Math.atan2(q.vy,q.vx);q.fromX=q.x;q.fromY=q.y;
}
function recall(n){
  volley.stage='back';
  for(let i=0;i<n;i++){const q=flyers[i];if(q.stage==='out'){q.stage='back';q.fromX=q.x;q.fromY=q.y}}
}
// 방향은 검마다 따로 무작위. 이미 뽑은 검과 거의 겹칠 때만 다시 뽑는다.
function launch(n){
  const low=Math.atan(S.fly.slant)+.02;
  volley.stage='out';volley.t=S.fly.life;volley.quick=false;
  for(let i=0;i<n;i++){
    const q=flyers[i];let angle;
    for(let k=0;k<20;k++){
      const u=Math.random()*4;
      angle=Math.floor(u)*TAU/4+low+u%1*(TAU/4-low*2);
      if(!flyers.some((o,j)=>j<i&&Math.cos(o.angle-angle)>S.fly.apart))break;
    }
    q.stage='out';q.rank=skills.fly-1;q.ids.fill(0);q.x=p.x;q.y=p.y-14;flyTurn(q,angle);
  }
  const q=flyers[0];q.sparkX=q.x;q.sparkY=q.y;q.spark=.3;q.burst=true;
  sound.play('fly');
}
function fly(dt){
  const a=S.fly,n=a.count[power('fly')],speed=a.speed;
  // 자루 수가 바뀌면 모두 불러들였다가 쉬지 않고 새 자루까지 함께 내보낸다.
  if(volley.n!==n){
    for(let i=volley.n;i<n;i++){const q=flyers[i];q.stage='home';q.x=p.x;q.y=p.y;q.spark=0}
    volley.n=n;volley.t=0;volley.quick=true;
    if(volley.stage==='out')recall(n);
  }
  volley.t-=dt;
  if(volley.stage==='out'&&volley.t<=1e-9)recall(n);
  if(volley.stage==='back'&&flyers.every((q,i)=>i>=n||q.stage==='home')){
    volley.stage='home';volley.t=volley.quick?0:interval('fly');
  }
  if(volley.stage==='home'&&volley.t<=1e-9)launch(n);
  for(let i=0;i<n;i++){
    const q=flyers[i];q.spark-=dt;
    if(q.stage==='home'){
      const [x,y]=a.wait[i],f=Math.min(1,dt*10);
      q.x+=(p.x-look*x-q.x)*f;q.y+=(p.y+y-q.y)*f;continue;
    }
    if(q.stage==='back'){
      const x=p.x-q.x,y=p.y-14-q.y,d=Math.hypot(x,y),step=dt*a.speed*1.3;
      q.angle=Math.atan2(y,x);
      if(d<=step+12){q.stage='home';continue}
      q.x+=x/d*step;q.y+=y/d*step;continue;
    }
    q.x+=q.vx*speed*dt;q.y+=q.vy*speed*dt;
    const w=W/2-a.edge,h=H/2-a.edge,x=q.x-p.x,y=q.y-p.y,sx=Math.abs(x)>w,sy=Math.abs(y)>h;
    if(sx||sy){
      if(sx){q.x=p.x+Math.sign(x)*w;q.vx=-Math.sign(x)*Math.abs(q.vx)}
      if(sy){q.y=p.y+Math.sign(y)*h;q.vy=-Math.sign(y)*Math.abs(q.vy)}
      const ox=Math.sign(q.vx),oy=Math.sign(q.vy);
      flyTurn(q,Math.atan2(q.vy,q.vx)+(Math.random()-.5)*a.turn);
      // 흔들린 뒤에도 화면 안쪽을 향한다.
      if(sx)q.vx=ox*Math.abs(q.vx);
      if(sy)q.vy=oy*Math.abs(q.vy);
      q.angle=Math.atan2(q.vy,q.vx);
      q.sparkX=q.x;q.sparkY=q.y;q.spark=.22;q.burst=false;sound.play('bounce');
      if(shiny.fly)scatterBlades(q);
    }
  }
}
function updateEffects(m,dt){
  if(m.slow>0)m.slow=m.slow<=dt+1e-9?0:m.slow-dt;
  if(m.burn>0){
    m.burn-=dt;m.tick-=dt;
    // 마지막 피해 시각과 종료 시각이 같아도 한 번 준다.
    if(m.tick<=1e-9&&m.tick<=m.burn+1e-9){
      m.tick+=S.fire.effect.tick;strike(m,m.burnHit,'burn');
    }
    if(m.burn<1e-9)m.burn=0;
  }
}
function magic(dt){
  const s=skills.spin-1,w=skills.wave-1,b=skills.bolt-1;
  const a=evolved?V:S.spin,v=S.wave;
  if(evolved)breath+=dt;
  const blades=evolved?V.count:a.count[s],reach=orbitRadius(),hitSize=evolved?V.radius:a.radius[s],might=evolved?V.damage:a.damage[s];
  moveZaps(dt);
  if(s>=0){
    orbitAngle+=TAU*dt/a.period;
    for(let j=0;j<blades;j++){
      const q=orbit[j];q.angle=orbitAngle+TAU*j/blades;
      q.x=p.x+Math.cos(q.angle)*reach;q.y=p.y+Math.sin(q.angle)*reach;
    }
  }
  const extra=s>=0&&shiny.spin?Y.spin.count:0;
  if(extra){
    outerAngle-=TAU*dt/Y.spin.period;
    for(let j=0;j<extra;j++){
      const q=outer[j];q.angle=outerAngle+TAU*j/extra;
      q.x=p.x+Math.cos(q.angle)*(reach+Y.spin.out);q.y=p.y+Math.sin(q.angle)*(reach+Y.spin.out);
    }
  }
  const flying=skills.fly?S.fly.count[power('fly')]:0;
  if(flying)fly(dt);
  if(w>=0&&(waveCD-=dt)<=1e-9){castWave(w);waveCD=interval('wave')}
  for(let j=0;j<nw;j++){
    const q=waves[j];
    if(q.back){
      // 되돌아오는 검기는 지금 기사가 있는 쪽으로 온다.
      const x=p.x-q.x,y=p.y-q.y,far=Math.hypot(x,y),go=Math.min(far,dt*v.speed*Y.wave.speed);
      q.angle=Math.atan2(y,x);q.x+=Math.cos(q.angle)*go;q.y+=Math.sin(q.angle)*go;
      if(far-go<14||(q.back-=dt)<=1e-9)q.t=0;
      continue;
    }
    const d=Math.min(q.t,dt*v.speed);
    q.x+=Math.cos(q.angle)*d;q.y+=Math.sin(q.angle)*d;q.t-=d;
  }
  // slot은 배열 순서가 바뀌어도 유지된다. 재등장한 적은 id로 구분한다.
  for(let i=0;i<count;i++){
    const m=mobs[i];
    if(!hittable(m))continue;
    if(s>=0&&m.spin<=1e-9)for(let j=0;j<blades;j++){
      const q=orbit[j];
      if((m.x-q.x)**2+(m.y-q.y)**2<=(hitSize+m.size)**2){
        strike(m,might,evolved?'whirl':'spin');
        m.spin=a.gap;break;
      }
    }
    if(extra&&m.outer<=time)for(let j=0;j<extra;j++){
      const q=outer[j];
      if((m.x-q.x)**2+(m.y-q.y)**2<=(Y.spin.radius+m.size)**2){
        strike(m,might*Y.spin.ratio,evolved?'whirl':'spin');
        m.outer=time+Y.spin.gap;break;
      }
    }
    for(let j=0;j<nw;j++){
      const q=waves[j];
      if(q.hits[m.slot]!==m.id&&(m.x-q.x)**2+(m.y-q.y)**2<=(v.radius[q.rank]+m.size)**2){
        strike(m,v.damage[q.rank],'wave');q.hits[m.slot]=m.id;
      }
    }
    for(let j=0;j<flying;j++){
      const q=flyers[j];
      if(q.stage==='home'||(m.x-q.x)**2+(m.y-q.y)**2>(S.fly.touch+m.size)**2)continue;
      // 겹쳐 있는 동안은 한 번만. 떨어졌다가 다시 지나가면 또 맞는다.
      const again=q.ids[m.slot]===m.id&&time-q.last[m.slot]<.12;
      q.ids[m.slot]=m.id;q.last[m.slot]=time;
      if(!again)strike(m,S.fly.damage[q.rank]*S.fly.boost**rushed.fly,'fly');
    }
  }
  for(let j=nw-1;j>=0;j--)if(waves[j].t<=0){
    const q=waves[j];
    if(shiny.wave&&!q.back){q.back=Y.wave.life;q.t=1;q.hits.fill(0)}
    else remove(waves,j,--nw);
  }
  if(b>=0&&(boltCD-=dt)<=1e-9)boltCD=castZap(b)?interval('bolt'):0;
  moveGales(dt);
}
function orbitRadius(){
  if(!evolved)return S.spin.range[Math.max(skills.spin-1,0)];
  return V.range-V.sway*Math.cos(TAU*breath/V.cycle);
}
function announce(text){put('notice',text);noticeTime=C.notice;$('notice').classList.remove('big')}
// 필살기 단계: 단추의 글과 그림도 함께 바꾼다.
function setRank(n){
  if(ultRank===n)return;
  ultRank=n;$('ultName').textContent=n>2?U.sun.name:n>1?U.cross.name:'필살기';
  $('ultimate').classList.toggle('cross',n===2);$('ultimate').classList.toggle('sun',n>2);drawBadge();
}
function blocked(){return !!finish||rising>0||paused||over||choosing||busyTime>0||beam.wind>0}
function golem(){
  if(blocked()||stress||golemSpawned||king||count>=C.stress)return false;
  spawn('golem');giant=mobs[count-1];golemSpawned=true;sound.play('golem');
  announce('강한 몬스터가 나타났어요!');return true;
}
// 이 스테이지의 상자에서 얻는 단계
function topRank(){return stage.sun?3:stage.cross?2:1}
function giveUlt(){
  if(blocked())return false;
  if(ultRank<topRank()){
    setRank(topRank());sound.play('evolve');
    announce('필살기 '+ultRank+'단계! '+(ultRank>2?U.sun:U.cross).name);noticeTime=U.cross.notice;$('notice').classList.add('big');
  }else if(!owned)announce('필살기를 얻었어요!');
  owned=true;charge=U.cap;hud();return true;
}
function ult(){
  if(blocked()||!owned||charge<U.cap||beam.t>0)return false;
  charge=U.charge;sound.play('charge');
  const q=beam;
  q.fade=0;q.wind=U.charge;q.x=p.x;q.y=p.y;q.hits.fill(0);
  // 폭은 쓰기 시작할 때 정하고, 도중에 화면을 돌려도 끝까지 그대로 쓴다.
  q.width=U.width*Math.min(W,H)/C.width;
  q.moon=bladeSkill+'Moon';q.wake=bladeSkill+'Wake';q.big=q.width>U.width*1.25;
  let best=-1;q.cross=ultRank===2;q.sun=ultRank>2;
  if(q.sun){
    q.a=q.swept=0;q.c=q.length=q.other=1;q.s=0;q.reach=U.sun.reach*Math.min(W,H)/C.width;
    immune=Math.max(immune,U.sun.turn+U.after);hud();return true;
  }
  for(let i=0;i<U.angles;i++){
    if(q.cross&&i>=U.angles/2)break;
    const a=Math.PI*i/U.angles,c=Math.cos(a),s=Math.sin(a);
    // 화면 네 모서리를 진행 방향으로 투영한 끝 지점까지 가른다.
    const length=(W*Math.abs(c)+H*Math.abs(s))/2,other=(W*Math.abs(s)+H*Math.abs(c))/2;
    let score=0;
    for(let j=0;j<count;j++){
      const m=mobs[j],x=m.x-p.x,y=m.y-p.y;
      if(m.state==='flee')continue;
      if(Math.abs(x*s-y*c)<=q.width+m.size&&Math.abs(x*c+y*s)<=length+m.size
        ||q.cross&&Math.abs(x*c+y*s)<=q.width+m.size&&Math.abs(x*s-y*c)<=other+m.size)
        score+=m===king||m===giant?U.weight:1;
    }
    if(score>best){best=score;q.a=a;q.c=c;q.s=s;q.length=length;q.other=other}
  }
  immune=Math.max(immune,U.flight+U.after);hud();return true;
}
// 태양의 검: 위쪽에서 시작해 시계 방향으로 한 바퀴. 기사를 따라다니고, 칼이 지나간 자리의 적은 한 번만 맞는다.
function sunSweep(q,dt){
  q.t=Math.max(0,q.t-dt);if(q.t<1e-9)q.t=0;
  const u=1-q.t/U.sun.turn;q.swept=TAU*u*u*(3-2*u);q.x=p.x;q.y=p.y;
  for(let i=0;i<count;i++){
    const m=mobs[i],x=m.x-p.x,y=m.y-p.y,d=Math.hypot(x,y);
    if(m.hp<=0||q.hits[m.slot]===m.id||d>q.reach+m.size)continue;
    if((Math.atan2(y,x)+Math.PI/2+TAU)%TAU>q.swept+m.size/Math.max(d,20))continue;
    q.hits[m.slot]=m.id;strike(m,U.sun.damage,'ult');
    if(m.hp<=0&&m!==king&&effectsOn)sandOut(m);
  }
  if(!q.t){q.fade=U.sun.fade;immune=Math.max(immune,U.after)}
}
// 금빛 모래 알갱이
const grains=pool(U.sun.grains,()=>({x:0,y:0,vx:0,vy:0,t:0}));let ngrain=0;
function sandOut(m){
  for(let i=lowFx?1:3;i--&&ngrain<grains.length;){
    const q=grains[ngrain++],a=Math.random()*TAU,v=30+Math.random()*50;
    q.x=m.x+Math.cos(a)*7;q.y=m.y-6-Math.random()*22;q.vx=Math.cos(a)*v;q.vy=Math.sin(a)*v*.5-30;q.t=0;
  }
}
function moveGrains(dt){
  for(let i=ngrain-1;i>=0;i--){const q=grains[i];q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=130*dt;if(q.t>=U.sun.grain)remove(grains,i,--ngrain)}
}
function sweep(dt){
  const q=beam;
  if(q.t<=0){q.fade=Math.max(0,q.fade-dt);return}
  if(q.sun){sunSweep(q,dt);return}
  const from=q.front,reach=q.other/q.length;
  q.t=Math.max(0,q.t-dt);if(q.t<1e-9)q.t=0;
  q.front=q.length*(1-2*q.t/U.flight);
  for(let i=0;i<count;i++){
    const m=mobs[i],x=m.x-q.x,y=m.y-q.y,d=x*q.c+y*q.s;
    if(m.hp<=0||q.hits[m.slot]===m.id)continue;
    const e=y*q.c-x*q.s;
    // 십자는 직각으로 엇갈린 줄도 함께 본다. 한 적은 한 번만 맞는다.
    if((d<from-m.size||d>q.front+m.size||Math.abs(e)>q.width+m.size)
      &&!(q.cross&&e>=from*reach-m.size&&e<=q.front*reach+m.size&&Math.abs(d)<=q.width+m.size))continue;
    q.hits[m.slot]=m.id;strike(m,q.cross?U.cross.damage:U.damage,'ult');
  }
  if(!q.t){q.fade=U.trail;immune=Math.max(immune,U.after)}
}
function advanceClock(dt){
  time+=dt;
  if(Math.abs(time-K.at)<1e-8)time=K.at;
  if(Math.abs(time-C.minute)<1e-8)time=C.minute;
}
function step(dt){
  if(paused||over||choosing||!Number.isFinite(dt)||dt<=0)return;
  dt=Math.min(dt,C.maxStep);
  rumble=Math.max(0,rumble-dt);moveFx(dt);moveGrains(dt);
  if(finish){
    finish=Math.max(0,finish-dt);
    for(let i=nb-1;i>=0;i--)if((bits[i].t+=dt)>=K.win)remove(bits,i,--nb);
    if(finish<=1e-9)stop(true,true);
    return;
  }
  if(rising){rise(dt);return}
  if(busyTime){
    const before=busyTime;
    busyTime-=dt;
    if(before>C.evolution-C.gather&&busyTime<=C.evolution-C.gather)shakeOnce();
    if(busyTime<=1e-9){
      busyTime=0;immune=Math.max(immune,C.grace);
      if(pending){deal();finishChoice()}
    }
    return;
  }
  if(beam.wind){
    beam.wind-=dt;
    if(beam.wind<=1e-9){
      sound.play('burst');beam.wind=0;beam.t=beam.sun?U.sun.turn:U.flight;beam.front=-beam.length;shakeOnce();
    }
    return;
  }
  noticeTime=Math.max(0,noticeTime-dt);
  if(skills.ring)hp=Math.min(C.hp,hp+C.hp*S.ring.rate[skills.ring-1]/100*dt);
  if(owned)charge=Math.min(U.cap,charge+dt);
  advanceClock(dt);cooldown-=dt;immune-=dt;safeTime=Math.max(0,safeTime-dt);sip=Math.max(0,sip-dt);drink.t+=dt;hit-=dt;shine-=dt;swing-=dt;
  if(hit<1e-9)hit=0;
  for(let i=nb-1;i>=0;i--)if((bits[i].t+=dt)>=C.burst)remove(bits,i,--nb);
  for(let i=nn-1;i>=0;i--)if((nums[i].t+=dt)>=C.pop)remove(nums,i,--nn);
  for(let i=ne-1;i>=0;i--)if((embers[i].t+=dt)>=C.pop)remove(embers,i,--ne);
  if(stage.sinks)findSpots(sinks,stage.sinks,jarSeed^0x51f15e,W/2+120,H/2+120);
  walk(dt);if(stage.jars)breakJars(dt);collect(dt);moveTreasure(dt);populate(dt);chase(dt);
  for(let i=0;i<count;i++)updateEffects(mobs[i],dt);
  moveHops(dt);moveShiny(dt);
  if(cooldown<=1e-9)attack();
  sweep(dt);magic(dt);clean();
  if(king){
    const m=king;
    if(m.state!=='split'&&m.stage<K.scale.length-1&&m.hp*K.scale.length<=K.hp*(K.scale.length-1-m.stage))splitKing(m);
    if(!m.hp){
      if(m.state==='split')return;
      kills++;bagged++;stats.king++;finish=K.win;noticeTime=nmark=na=nw=nl=nb=nn=ne=broke=0;calmShiny();calmGale();
      giant=null;chest.active=false;beam.t=beam.fade=swing=0;ncalls=0;
      for(const type in totals)totals[type]=0;
      count=0;m.state='defeat';burstFx('boss',m.x,m.y);hold('boss');
      if(K.knight){
        // 인사가 잘 보이게 기사 옆으로 비켜 선다.
        const x=m.x-p.x;
        m.ay=m.x;m.ax=Math.abs(x)<K.apart&&Math.abs(m.y-p.y)<K.apart?p.x+(x<0?-1:1)*K.apart:m.x;
      }else scatter(m,true);
      quake('boss');
      return;
    }
  }
  if(stress)replenish();
  else if(immune<=1e-9)for(let i=0;i<count;i++){
    const m=mobs[i],x=m.x-p.x,y=m.y-p.y;
    if(hittable(m)&&m.type!=='archer'&&x*x+y*y<=(C.radius+m.size)**2){
      hurt(m===king?m.state==='dash'?K.charge.damage:K.touch:foe[m.type].touch||foe.touch,true);break;
    }
  }
  for(let i=na-1;i>=0;i--){
    const q=arrows[i];q.x+=q.vx*dt;q.y+=q.vy*dt;
    const contact=(q.x-p.x)**2+(q.y-p.y)**2<=(C.radius+C.archer.radius)**2;
    if(contact)shotHit(q);
    if(contact||(q.t-=dt)<=1e-9)remove(arrows,i,--na);
  }
  if(!hp){if(!fallen())stop(true)}
  else if(readyEvolution())openEvolution();
  else if(!stress)checkLevel();
}

function sprite(w,h,draw){
  const c=document.createElement('canvas'); c.width=w*2;c.height=h*2;
  const g=c.getContext('2d');g.scale(2,2);draw(g);return c;
}
function oval(g,col,x,y,w,h){
  g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);g.fill();
}
function rect(g,col,x,y,w,h){g.fillStyle=col;g.fillRect(x,y,w,h)}
function poly(g,col,...pts){
  g.beginPath();g.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
  g.closePath();g.fillStyle=col;g.fill();
}
const tileSize=384;
const ink='#132338';

const art={};
function line(g,color,width,...pts){
  g.strokeStyle=color;g.lineWidth=width;g.lineJoin='round';g.beginPath();g.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
  g.stroke();
}

art.path=sprite(180,26,g=>{
  rect(g,'#ec153485',0,0,180,26);
  for(const y of [0,24]){rect(g,'#ff1939',0,y,180,2);rect(g,'#fff5ab',0,y+.5,180,1)}
  for(let i=20;i<180;i+=36)line(g,'#ffd5ab',3,i-6,6,i,13,i-6,20);
});
art.aim=sprite(64,3,g=>{rect(g,'#ff1035',0,0,64,3);rect(g,'#fff6bd',0,1,64,1)});
art.alert=sprite(18,26,g=>{
  oval(g,'#631835',9,13,9,13);oval(g,'#f23b34',9,12,8,11);
  rect(g,'#fffcbb',7,4,4,11);rect(g,'white',7,17,4,4);
});
art.wind=sprite(56,18,g=>{
  poly(g,'#b3fff4',0,5,45,2,55,5,36,5);poly(g,'#fff',9,14,38,9,52,11);
});
art.star=sprite(22,20,g=>{
  poly(g,'#357add',10,0,13,6,20,7,15,12,16,20,10,16,4,20,5,12,0,7,7,6);
  poly(g,'#ffdc22',10,2,13,8,18,8,13,12,15,17,10,14,5,17,7,12,2,8,7,8);
  rect(g,'white',8,8,4,5);rect(g,'white',6,9,8,2);rect(g,'#fff794',18,2,3,3);
});
art.spark=sprite(16,20,g=>{
  poly(g,'#ff5317',1,13,3,5,6,9,10,0,15,12,12,18,6,19);
  poly(g,'#ffef74',5,14,9,7,12,15,8,18);
});
const burnKeys=S.fire.effect.burn.map(v=>{
  const name='burn'+v;
  art[name]=sprite(20,24,g=>{
    g.font='900 14px system-ui';g.textAlign='center';g.lineWidth=3;
    g.strokeStyle='#502718';g.strokeText(v,10,18);g.fillStyle='#ff9c39';g.fillText(v,10,18);
  });
  return name;
});
const frameKeys={};
const sky=['#175cf0','#44dfff','#caffff'],flame=['#f3320a','#ff9205','#fff352'],frost=['#214bea','#18caff','#afffff'];
// 검기: 앞날이 희고 양 끝이 뾰족한 초승달. 앞 끝과 두 뿔이 판정 원에 닿고 안쪽은 비어 있다.
function moonArt(colors,rank){
  const [dark,mid,light]=colors,r=S.wave.radius[rank];
  return sprite(r*2,r*2,g=>{
    g.beginPath();g.arc(r,r,r,0,TAU);g.clip();
    let seed=53+rank;
    const rand=()=>(seed=seed*16807%2147483647)/2147483647;
    for(let y=0;y<r*2;y+=.5){
      const t=(y+.25)/r-1,f=Math.sqrt(Math.max(0,1-t*t)),x=Math.round((r+(r-.5)*f)*2)/2,w=Math.max(.6,r*(.42+.05*rank)*f**1.7);
      // 뒤로 흩날리는 빛줄기는 드문드문, 뒤로 갈수록 옅게
      if(rand()<.34+.08*rank){
        const tail=r*(.25+.6*rand())*f;
        for(let k=0;k<tail;k+=1){g.globalAlpha=.75*(1-k/tail);rect(g,k<tail*.3?light:mid,x-Math.round(w*2)/2-k,y,1,.5)}
        g.globalAlpha=1;
      }
      for(let j=0;j<w;j+=.5){
        const v=j/w;
        rect(g,v<.06?mid:v<.12?light:v<.36?'white':v<.56?light:v<.82?mid:dark,x-j-.5,y,.5,.5);
      }
    }
    for(let i=0;i<8+rank*5;i++)rect(g,i%2?'white':light,r*(.35+.75*rand()),r*(.4+1.2*rand()),1,1);
  });
}
// 필살기 초승달: 앞 끝이 오른쪽 가장자리, 위아래 끝이 실제 폭이다.
// half는 반폭. 큰 화면용은 늘이지 않고 같은 도트 크기로 크게 그린다.
function beamArt(colors,ice,half){
  const [dark,mid,light]=colors,z=half/110;
  return sprite(Math.ceil(96*z),half*2,g=>{
    let seed=31;
    const rand=()=>(seed=seed*16807%2147483647)/2147483647;
    for(let y=0;y<half*2;y++){
      const t=(y+.5)/half-1,f=Math.sqrt(1-t*t),x=Math.round((8+87*f)*z),w=Math.max(2,30*z*f**1.5);
      // 뒤로 날리는 불길과 얼음 가시
      const tail=(ice?(y%14<8?(8-y%14)*4:0)*f:(8+rand()*34)*f)*z;
      for(let k=0;k<tail;k+=2)rect(g,k<tail*.4?mid:dark,x-w-k,y,2,k<tail*.6?2:1);
      for(let j=0;j<w;j++){
        const v=j/w;
        rect(g,v<.08?dark:v<.18?mid:v<.27?light:v<.62?'white':v<.76?light:v<.9?mid:dark,x-j,y,1,1);
      }
    }
    for(let i=0;i<70*z*z;i++){
      const y=(14+rand()*192)*z,f=Math.sqrt(1-(y/half-1)**2),n=rand()<.7?1:2;
      rect(g,[light,'white',mid][i%3],Math.round((8+87*f)*z*(.2+.55*rand())),Math.round(y),n,n);
    }
  });
}
function swordArt(colors,rank,element){
  return sprite(40,64,g=>{
    const f=ART.frames.k_sword;
    // 도는 반대쪽으로 처지는 잔상
    for(let y=3;y<44;y++){
      const n=(element?9:5)+rank*2+4*Math.sin(y*(element==='ice'?1.3:.45)),e=Math.min(1,y/12);
      g.globalAlpha=.55;rect(g,colors[0],15-n*e,y,n*e+4,1);
      g.globalAlpha=.8;rect(g,colors[1],15-n*e*.5,y,n*e*.5+4,1);
    }
    g.globalAlpha=1;
    // 어두운 바닥과 갈라 주는 밝은 테두리
    const w=30,h=62,x=6,y=1,edge=document.createElement('canvas');edge.width=w*2;edge.height=h*2;
    const q=edge.getContext('2d');q.drawImage(images[0],f.x+58,f.y+6,84,180,0,0,w*2,h*2);
    q.globalCompositeOperation='source-in';rect(q,colors[element||rank?2:1],0,0,w*2,h*2);
    for(const [a,b] of [[-1.5,0],[1.5,0],[0,-1],[0,1]])g.drawImage(edge,x+a,y+b,w,h);
    g.drawImage(images[0],f.x+58,f.y+6,84,180,x,y,w,h);
    if(element){
      // 검날에만 속성 색을 입힌다.
      g.globalAlpha=.4;poly(g,colors[1],21,3,26,10,25,38,17,38,16,10);g.globalAlpha=1;
      for(let i=0;i<9;i++)rect(g,i%2?'white':colors[2],8+i*17%26,2+i*11%40,2,2);
    }
  });
}
// 날아다니는 검: 도는 검(하늘빛)과 달리 분홍빛 테두리, 가는 날, 곧은 빛 꼬리.
const rose=['#a3127f','#ff62cf','#ffd9f6'];
function flySword(){
  return sprite(40,72,g=>{
    const [dark,mid,light]=rose;
    poly(g,dark,20,0,27,12,25,48,15,48,13,12);
    poly(g,mid,20,2,25,12,23.5,48,16.5,48,15,12);
    poly(g,light,20,4,22.5,13,21.5,48,17,48,17,13);
    poly(g,'white',20,5,20.5,13,20,46,18.5,46,18.5,13);
    poly(g,'#5a2a08',6,45,34,45,31,53,9,53);poly(g,'#ffcf57',8,47,32,47,30,51,10,51);
    rect(g,'#5a2a08',16.5,52,7,14);rect(g,'#c47bff',18,53,4,11);
    oval(g,'#5a2a08',20,67,5,4.5);oval(g,'#ffcf57',20,67,3.2,2.8);
  });
}
function prepareMagic(){
  art.flySword=flySword();
  art.flySpark=sprite(44,44,g=>{
    g.translate(22,22);
    for(let i=0;i<8;i++){
      const n=i%2?12:20;
      poly(g,rose[1],3,-3.5,n,0,3,3.5);poly(g,'#fff3c4',2,-1.5,n-4,0,2,1.5);g.rotate(TAU/8);
    }
    oval(g,'white',0,0,4,4);
  });
  art.flyTail=sprite(100,20,g=>{
    for(let y=0;y<20;y++){
      const t=1-Math.abs(y-9.5)/10,long=100*t**.6;
      for(let k=0;k<long;k+=2){g.globalAlpha=(1-k/long)**.7;rect(g,k<long*.3&&t>.6?rose[2]:k<long*.7&&t>.3?rose[1]:rose[0],98-k,y,2,1)}
    }
    g.globalAlpha=1;
  });
  for(const id of ['fire','ice','wave','bolt']){
    frameKeys[id]=pool(C.maxRank,(_,r)=>id+r);
    art[id]=pool(C.maxRank,(_,r)=>{
      if(id==='ice'||id==='fire')return crescent(id,r,0);
      if(id==='wave')return moonArt(sky,r);
      return sprite(126,36,g=>{
        const trunk=[0,18,24,10,21,20,60,12,52,25,95,14,89,23,126,18];
        for(const [col,w] of [['#258dfc',8+r],['#ffdc25',5+r],['white',2+r*.5]]){
          line(g,col,w,...trunk);
          line(g,col,w*.48,38,17,45,7,55,8,64,2);
          line(g,col,w*.48,73,20,86,31,96,28,102,35);
        }
        for(let i=0;i<12;i++)rect(g,i%2?'white':'#ffe24f',i*11,i*17%32,2,2);
      });
    });
  }
}
for(const id of ['dodge','blocked','fullText','potionText'])art[id]=sayArt(id,id==='dodge'?'피했다!':id==='blocked'?'막았다!':'+'+(id==='fullText'?C.fullHeal:C.heal));
function sayArt(id,text){return sprite(98,32,g=>{
  const w=id==='dodge'||id==='blocked'?94:62;
  g.beginPath();g.roundRect(49-w/2,1,w,30,13);g.fillStyle='#081425b8';g.fill();
  g.strokeStyle='#ffeacaab';g.lineWidth=1;g.stroke();
  g.textAlign='center';g.font='900 19px system-ui';g.strokeStyle=ink;g.lineWidth=4;
  g.strokeText(text,49,23);g.fillStyle=id==='dodge'?'#fff798':'#84ff97';g.fillText(text,49,23);
})}

// 바닥은 반복 전용으로 분리한다. 큰 속성 베기는 원래 크기, 나머지는 2배로 담는다.
const digits=[],advance=[];
art.guide=sprite(36,32,g=>{
  poly(g,'#542f23',1,1,35,16,1,31,8,16);
  poly(g,'#ffbb29',6,6,30,16,6,26,12,16);
  poly(g,'#fff8ac',6,6,30,16,12,16);
});
art.bar=sprite(8,8,g=>rect(g,ink,0,0,8,8));
art.health=sprite(8,8,g=>rect(g,'#ffbc45',0,0,8,8));
art.warning=sprite(128,128,g=>{
  oval(g,'#ce002b69',64,64,62,62);g.strokeStyle='#ff304b';g.lineWidth=4;g.stroke();
  g.strokeStyle='#fff8bb';g.lineWidth=1.6;g.stroke();
});
art.fill=sprite(80,80,g=>oval(g,'#ff213f99',40,40,40,40));
art.glint=sprite(100,100,g=>{
  const l=g.createRadialGradient(50,50,0,50,50,50);
  l.addColorStop(0,'white');l.addColorStop(1,'#ffffff00');rect(g,l,0,0,100,100);
});
const bigMoon={half:Math.ceil(U.width*C.minHeight/C.width),kinds:['slash','fire','ice']},bigMoons=[];
function prepareWhirls(){
  for(const kind of bigMoon.kinds){
    const colors=kind==='fire'?flame:kind==='ice'?frost:['#ac52ff','#ffae39','#fff385'];
    const [dark,mid,light]=colors;
    art[kind+'Moon']=beamArt(colors,kind==='ice',U.width);
    bigMoons.push(beamArt(colors,kind==='ice',bigMoon.half));
    art[kind+'Wake']=sprite(128,110,g=>{
      let seed=77;
      const rand=()=>(seed=seed*16807%2147483647)/2147483647;
      for(let y=0;y<110;y+=2){
        const t=Math.abs(y/55-1),end=126-Math.round(34*t*t),long=(.45+.55*rand())*(1-t*.45)*end;
        for(let k=0;k<long;k+=2){
          g.globalAlpha=(1-k/long)**1.4;
          rect(g,k<long*.16?light:k<long*.5?mid:dark,end-k,y,2,2);
        }
      }
      g.globalAlpha=1;
      for(let i=0;i<36;i++)rect(g,i%2?'white':light,rand()*96,8+rand()*92,2,1);
    });
    if(kind==='slash')continue;
    art[kind+'Vortex']=sprite(128,128,g=>{
      // 표창 안쪽을 도는 가는 빛줄기 다섯
      g.translate(64,64);g.lineCap='round';
      for(let i=0;i<5;i++){
        g.rotate(TAU/5);
        for(const [col,w,alpha] of [[dark,4.8,.4],[mid,2.2,.7],[light,.8,1]]){
          g.globalAlpha=alpha;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(9,0);g.quadraticCurveTo(48,3,43.5,39.5);g.stroke();
        }
      }
    });
    art[kind+'Ring']=sprite(144,144,g=>{
      for(let i=0;i<420;i++){
        const a=i*TAU/420,x=Math.round(72+65*Math.cos(a)),y=Math.round(72+65*Math.sin(a));
        rect(g,dark,x-3,y-3,6,6);rect(g,light,x-1,y-1,3,3);rect(g,'white',x,y,1,1);
        if(i%7===0)rect(g,mid,x+4,y-5,3,3);
      }
    });
  }
}
// 그림에만 사용하는 고정 수열. 타격 판정의 부채꼴 안에서만 그린다.
// 반짝 덤의 그림: 모두 진주빛으로 맞춘다.
// 큰 그림 묶음이 꽉 차서 반짝 그림은 작은 장(glow)에 따로 담는다.
const pearl=['#7a3cff','#c79bff','#ffe9ff'],glowArt={};
// 번개 가닥 그림. 짧은 것 넷과 긴 것 셋을 그려 두고 늘이고 돌려서 쓴다.
const zapSky=['#1b5cff','#57d0ff','#f2fdff'],zapPink=['#a63cff','#ffb8f2','#fffbe2'];
function zigzag(g,x0,y0,x1,y1,rand,cols,wide,bend=15){
  const d=Math.hypot(x1-x0,y1-y0),n=Math.max(4,Math.round(d/11)),nx=(y0-y1)/d,ny=(x1-x0)/d,P=[[x0,y0]];
  for(let i=1;i<=n;i++){const u=i/n,w=i===n?0:(rand()-.5)*bend*(i%2?1:-1)*(.6+rand()*.6);P.push([x0+(x1-x0)*u+nx*w,y0+(y1-y0)*u+ny*w])}
  g.lineCap=g.lineJoin='round';
  for(const [w,c,k] of [[4.6,cols[0],.4],[2.3,cols[1],.85],[1,cols[2],1]]){g.globalAlpha=k;g.strokeStyle=c;g.lineWidth=w*wide;g.beginPath();for(const q of P)g.lineTo(...q);g.stroke()}
  g.globalAlpha=1;return P;
}
function zapArt(){
  let seed=4177;const rand=()=>(seed=seed*16807%2147483647)/2147483647;
  const strip=(name,w)=>glowArt[name]=sprite(w,36,g=>{
    const P=zigzag(g,3,18,w-3,18,rand,zapSky,1.25);
    for(let i=2;i<P.length-1;i+=3){
      const s=rand()<.5?-1:1,[x,y]=P[i],l=7+rand()*6;g.globalAlpha=.75;g.strokeStyle=zapSky[1];g.lineWidth=1.1;
      g.beginPath();g.moveTo(x,y);g.lineTo(x+l*.6,y+s*l*.35);g.lineTo(x+l,y+s*l*.85);g.stroke();
    }
    g.globalAlpha=1;
  });
  for(let i=0;i<4;i++)strip('zapShort'+i,76);
  for(let i=0;i<3;i++)strip('zapLong'+i,170);
  glowArt.zapHit=sprite(52,52,g=>{
    const l=g.createRadialGradient(26,26,1,26,26,25);l.addColorStop(0,'#f2fdffd8');l.addColorStop(.3,'#57d0ff90');l.addColorStop(1,'#57d0ff00');oval(g,l,26,26,25,25);
    for(let i=0;i<5;i++){const a=i*TAU/5+rand()*.7,d=17+rand()*7;zigzag(g,26,26,26+Math.cos(a)*d,26+Math.sin(a)*d,rand,zapSky,.6,9)}
  });
  glowArt.zapHead=sprite(26,26,g=>{const l=g.createRadialGradient(13,13,1,13,13,13);l.addColorStop(0,'#fff');l.addColorStop(.35,'#dff8ffd0');l.addColorStop(1,'#57d0ff00');oval(g,l,13,13,13,13)});
  glowArt.zapBurst=sprite(128,128,g=>{
    const l=g.createRadialGradient(64,64,2,64,64,62);l.addColorStop(0,'#fff6ffb0');l.addColorStop(.35,'#ffb8f258');l.addColorStop(1,'#a63cff00');oval(g,l,64,64,62,62);
    for(let i=0;i<8;i++){const a=i*TAU/8+(rand()-.5)*.3;zigzag(g,64,64,64+Math.cos(a)*60,64+Math.sin(a)*60,rand,zapPink,1,15)}
    g.strokeStyle='#fffbe2c0';g.lineWidth=1.6;g.beginPath();g.arc(64,64,61,0,TAU);g.stroke();
  });
}
// 회복 물약: 바닥의 붉고 둥근 병과 다르게 초록 하트 병에 흰 십자
function potionPic(g){
  const heart=(k)=>{g.save();g.translate(32,38);g.scale(k,k);g.beginPath();g.moveTo(0,22);g.bezierCurveTo(-30,4,-26,-19,-11,-19);g.bezierCurveTo(-4,-19,0,-15,0,-12);g.bezierCurveTo(0,-15,4,-19,11,-19);g.bezierCurveTo(26,-19,30,4,0,22);g.closePath();g.restore()};
  g.fillStyle='#10231f';g.beginPath();g.roundRect(23,1,18,22,4);g.fill();heart(1.12);g.fill();
  const c=g.createLinearGradient(25,0,39,0);c.addColorStop(0,'#fff0b0');c.addColorStop(.5,'#f0b434');c.addColorStop(1,'#9c6412');g.fillStyle=c;g.beginPath();g.roundRect(25,3,14,8,2.5);g.fill();
  g.fillStyle='#bff5e0';g.fillRect(27,11,10,10);g.fillStyle='#ffffffb0';g.fillRect(28.5,11,2.5,9);
  const l=g.createRadialGradient(24,28,2,32,38,28);l.addColorStop(0,'#c9ffdc');l.addColorStop(.35,'#3fe08a');l.addColorStop(1,'#067a4b');heart(1);g.fillStyle=l;g.fill();
  g.save();heart(1);g.clip();g.fillStyle='#ffffff38';g.beginPath();g.ellipse(32,24,26,7,0,0,TAU);g.fill();g.restore();
  g.fillStyle='#0c5c3c';g.beginPath();g.roundRect(27.3,28.3,9.4,21.4,2.5);g.roundRect(21.3,34.3,21.4,9.4,2.5);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(28.7,29.7,6.6,18.6,1.5);g.roundRect(22.7,35.7,18.6,6.6,1.5);g.fill();
  g.strokeStyle='#ffffffd8';g.lineWidth=2.6;g.beginPath();g.arc(20,30,7,3.3,4.6);g.stroke()
}
// 부활석: 흰 날개가 달린 호박빛 보석
function stonePic(g){
  for(const s of [-1,1]){g.save();g.translate(32,32);g.scale(s,1);
    for(const [grow,col] of [[1.8,'#3a2608'],[0,'#fffaf0']])for(const [a,l,w] of [[-.85,27,6],[-.45,26,5.6],[-.02,22,5]]){g.save();g.translate(7,4);g.rotate(a);g.fillStyle=grow?col:(l>26.5?'#ffffff':l>24?'#fff3d6':'#f6dca6');g.beginPath();g.ellipse(l/2,0,l/2+grow,w+grow,0,0,TAU);g.fill();g.restore()}
    g.restore()}
  const P=(k)=>{g.beginPath();for(const [x,y] of [[0,-25],[13,-11],[13,8],[0,25],[-13,8],[-13,-11]])g.lineTo(32+x*k,34+y*k);g.closePath()};
  P(1.17);g.fillStyle='#3a2608';g.fill();P(1.06);g.fillStyle='#f0b434';g.fill();P(.88);const l=g.createLinearGradient(20,12,44,56);l.addColorStop(0,'#fff6c8');l.addColorStop(.45,'#ffa62e');l.addColorStop(1,'#c43d10');g.fillStyle=l;g.fill();
  const F=(col,...p)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(32+p[i],34+p[i+1]);g.closePath();g.fill()};
  F('#fffbe0c0',0,-21,-11,-9.5,0,-5);F('#ffd98a90',0,-21,11,-9.5,0,-5);F('#ffffff50',-11,-9.5,0,-5,0,21,-11,7);F('#7a1c0640',11,-9.5,0,-5,0,21,11,7);
  g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const r=i%2?1.6:6,a=i*Math.PI/4;g.lineTo(27+Math.cos(a)*r,24+Math.sin(a)*r)}g.fill()
}
function itemSprites(){
  const soft=(name,w,h,stops)=>glowArt[name]=sprite(w,h,g=>{g.translate(w/2,h/2);g.scale(w/2,h/2);const l=g.createRadialGradient(0,0,0,0,0,1);stops.forEach(([at,c])=>l.addColorStop(at,c));g.fillStyle=l;g.beginPath();g.arc(0,0,1,0,TAU);g.fill()});
  const text=(name,words,size,w,col)=>glowArt[name]=sprite(w,size*1.5,g=>{g.font='900 '+size+'px system-ui';g.textAlign='center';g.lineJoin='round';g.lineWidth=size*.3;g.strokeStyle='#10182b';g.strokeText(words,w/2,size*1.1);g.fillStyle=col;g.fillText(words,w/2,size*1.1)});
  glowArt.itemPotion=sprite(64,64,g=>{g.lineJoin=g.lineCap='round';potionPic(g)});glowArt.itemStone=sprite(64,64,g=>{g.lineJoin=g.lineCap='round';stonePic(g)});
  soft('healGlow',80,110,[[0,'#4dffa0e0'],[.5,'#2fd07f70'],[1,'#2fd07f00']]);soft('stoneGlow',88,88,[[0,'#ffe9a0f0'],[.4,'#ffd45c90'],[1,'#ffd45c00']]);
  soft('safeBubble',100,100,[[0,'#ffe48a00'],[.46,'#ffe48a00'],[.74,'#ffe48a3c'],[.97,'#fff3bfd0'],[1,'#fffbe2e0']]);
  glowArt.lightPillar=sprite(70,120,g=>{const l=g.createLinearGradient(0,0,70,0);for(const [at,c] of [[0,'#ffcf5a00'],[.3,'#ffcf5a90'],[.5,'#fffbe4'],[.7,'#ffcf5a90'],[1,'#ffcf5a00']])l.addColorStop(at,c);g.fillStyle=l;g.fillRect(0,0,70,120)});
  glowArt.goldWings=sprite(170,100,g=>{for(const s of [-1,1]){g.save();g.translate(85,78);g.scale(s,1);for(const [a,l,w] of [[-1.05,74,13],[-.68,72,12],[-.3,62,11],[.08,46,9]]){g.save();g.translate(8,0);g.rotate(a);const c=g.createLinearGradient(0,0,l,0);c.addColorStop(0,'#ffd873');c.addColorStop(1,'#fffdf2');g.fillStyle=c;g.beginPath();g.ellipse(l/2,0,l/2,w/2,0,0,TAU);g.fill();g.restore()}g.restore()}});
  for(let i=1;i<=I.stone.safe;i++)text('safe'+i,String(i),25,34,'#ffe680');
  for(let i=0;i<=M.price.length;i++){const n=Math.round((plain.hp+i*M.goods[0].step)*I.potion.heal);text('gain'+n,'+'+n,26,78,'#8dffb6')}
}
function buildGlow(textures){
  const sheet=document.createElement('canvas'),spots=[],list=Object.entries(glowArt).sort((a,b)=>b[1].height-a[1].height);
  // 자리를 먼저 잡고, 필요한 높이만큼만 장을 만든다.
  let x=2,y=2,tall=0;
  for(const [name,c] of list){
    if(x+c.width+2>2048){x=2;y+=tall+4;tall=0}
    spots.push([name,0,x,y,c.width,c.height]);x+=c.width+4;tall=Math.max(tall,c.height);
  }
  sheet.width=2048;sheet.height=Math.max(512,Math.ceil((y+tall+2)/64)*64);
  if(sheet.height>2048)throw Error('반짝 그림 공간 부족');
  const g=sheet.getContext('2d');list.forEach(([,c],i)=>g.drawImage(c,spots[i][2],spots[i][3]));
  const atlas=textures.addCanvas('glow',sheet);for(const f of spots)atlas.add(...f);
  return spots;
}
// 표창의 빛깔: 꼬리 셋(어두운, 가운데, 밝은), 날의 몸 셋, 날 끝
const starLook={
  sky:[['#1c6fe0','#59c8ff','#e2f8ff'],['#0d1424','#2b3650','#4d5f86'],'#dfe9f8'],
  fire:[['#d63a08','#ff9a2b','#fff1b8'],['#3a0d05','#8a2b0e','#d9601c'],'#fff1b8'],
  ice:[['#2458e0','#79e2ff','#f4feff'],['#0d3a72','#3d93d4','#a5ecff'],'#f4feff'],
  pearl:[['#b468ff','#ffc4ee','#fff6d8'],['#4a2a78','#a487dc','#e6d6ff'],'#fff6d8']
};
const fade=(col,a)=>'rgba('+[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)).join()+','+a+')';
// 휘어진 날 넷과 금빛 고리, 날 끝의 바람 자국. 64칸 그림에서 표창 자체는 58칸이다.
function starArt(kind,windy=true){
  const [tail,body,edge]=starLook[kind];
  return sprite(64,64,g=>{
    const blade=()=>{g.beginPath();g.moveTo(-4.4,-2.5);g.quadraticCurveTo(-2.4,-8,-8.6,-13);g.quadraticCurveTo(-3.6,-15.5,-5.5,-30.5);g.quadraticCurveTo(7.6,-22,6,-8.6);g.quadraticCurveTo(2.4,-8.6,2.6,-3.4);g.closePath()};
    const rim=()=>{g.beginPath();g.moveTo(-5.5,-30.5);g.quadraticCurveTo(7.6,-22,6,-8.6)};
    g.lineJoin='round';g.translate(32,32);
    g.save();g.shadowColor=tail[1];g.shadowBlur=8;
    for(let i=0;i<4;i++){g.rotate(TAU/4);blade();g.fillStyle=g.strokeStyle=body[0];g.lineWidth=2.6;g.fill();g.stroke()}
    g.restore();
    for(let i=0;i<4;i++){
      g.rotate(TAU/4);
      const f=g.createLinearGradient(-8,-14,8,-14);f.addColorStop(0,body[2]);f.addColorStop(.55,body[1]);f.addColorStop(1,body[0]);
      blade();g.fillStyle=f;g.fill();
      rim();g.lineTo(3.6,-9);g.quadraticCurveTo(4,-19.5,-5.5,-30.5);g.fillStyle=edge;g.fill();
      rim();g.lineWidth=1;g.strokeStyle='#fff';g.stroke();
      g.beginPath();g.moveTo(-7.6,-13);g.quadraticCurveTo(-3,-16,-4.6,-27);g.lineWidth=.8;g.strokeStyle=body[2];g.stroke();
    }
    for(const [n,col] of [[6.6,'#3b2104'],[5.6,'#f0b434'],[4.2,'#fff0b0'],[3.4,'#3b2104'],[2.5,tail[1]],[1.3,'#fff']])oval(g,col,0,0,n,n);
    if(!windy)return;
    g.rotate(-.42);g.globalCompositeOperation='lighter';
    const wind=g.createConicGradient(0,0,0);
    for(let i=0;i<4;i++){wind.addColorStop(i/4,fade(tail[1],0));wind.addColorStop(i/4+.2,fade(tail[2],.75));wind.addColorStop(i/4+.21,fade(tail[1],0))}
    g.strokeStyle=wind;
    for(const [n,w] of [[30.6,1.6],[24.8,1]]){g.lineWidth=w;g.beginPath();g.arc(0,0,n,0,TAU);g.stroke()}
  });
}
// 도는 길을 따라 옅어지는 빛 꼬리. 미리 한 장만 그려 두고 게임에서는 돌려 쓴다.
// origin은 도는 가운데(기사)의 자리, head는 표창이 있는 각도
const ribbons={};
function ribbonArt(name,kind,radius,length,wide,dir){
  const cols=starLook[kind][0],half=length/2,pad=2+wide/2;
  const w=Math.ceil(2*(radius+pad)*Math.sin(half)+6),top=radius+pad,h=Math.ceil(top-(radius-pad)*Math.cos(half));
  const head=-TAU/4+dir*half;
  glowArt[name]=sprite(w,h,g=>{
    g.translate(w/2,top);g.globalCompositeOperation='lighter';
    const at=(u,far)=>{const b=head-dir*length*u;return [Math.cos(b)*far,Math.sin(b)*far]};
    for(const [col,size,alpha] of [[cols[0],1,.55],[cols[1],.6,.55],['#ffffff',.2,.85]]){
      const f=g.createConicGradient(-TAU/4-half,0,0),e=length/TAU;
      for(let i=0;i<=8;i++){const u=i/8,k=dir>0?u:1-u;f.addColorStop(u*e,fade(col,alpha*k*k))}
      f.addColorStop(e+.001,fade(col,0));g.fillStyle=f;g.beginPath();
      for(const side of [1,-1])for(let i=0;i<=40;i++){
        const u=side>0?i/40:1-i/40;g.lineTo(...at(u,radius+wide*size*.5*Math.sqrt(1-u)*side));
      }
      g.closePath();g.fill();
    }
    if(kind==='pearl')for(let i=0;i<7;i++){
      const u=.12+i*.115,n=1.6*(1-u*.6);g.globalAlpha=.9*(1-u);oval(g,cols[2],...at(u,radius+Math.sin(i*5.1)*8),n,n);
    }
  });
  ribbons[name]={radius,head,x:.5,y:top/h};
}
const galeTall=104,galeLayers=11,galeSize=1.2,galeWide=u=>(9+31*u**1.25)*galeSize,galeSpins={};
function galeArc(g,w,len,k,u){
  g.lineCap='round';g.strokeStyle='#4f7a68';g.lineWidth=(9.4-2*u)*galeSize;g.beginPath();g.arc(0,0,w,-len/2,len/2);g.stroke();
  g.strokeStyle=['#ffffff','#e6f7e4','#c8e8cf'][k];g.lineWidth=(6-1.2*u)*galeSize;g.beginPath();g.arc(0,0,w,.05-len/2,len/2-.05);g.stroke();
}
// 카드와 칸에 쓰는 가만히 있는 회오리
function galePic(g,x,y,z,t){
  for(const front of [false,true])for(let i=0;i<galeLayers;i+=2){
    const u=i/(galeLayers-1),w=galeWide(u);
    g.save();g.translate(x+Math.sin(t*3.1+u*3.4)*5*u*z,y-u*galeTall*galeSize*z*.8);g.scale(z*1.15,z*.45);
    g.fillStyle=front?'#f4fff030':'#9fc3ae60';g.beginPath();g.arc(0,0,w,front?0:Math.PI,front?Math.PI:TAU);g.fill();
    for(let k=0;k<3;k++){
      const a=t*9+i*1.1+k*TAU/3;if(Math.sin(a)>0!==front)continue;
      g.save();g.rotate(a);g.lineCap='round';
      for(const [col,wide] of [['#2f5f4c',13],[front?'#ffffff':'#b9dcc4',8]]){g.strokeStyle=col;g.lineWidth=wide;g.beginPath();g.arc(0,0,w,-.8,.8);g.stroke()}
      g.restore();
    }
    g.restore();
  }
}
function prepareGale(){
  for(let i=0;i<galeLayers;i++)for(let k=0;k<3;k++){
    const u=i/(galeLayers-1),w=galeWide(u),len=1.15+.3*Math.sin(i+k),pad=7;
    const x=w*Math.cos(len/2)-pad,wide=Math.ceil(w+pad-x),tall=Math.ceil(2*(w*Math.sin(len/2)+pad)),name='gale'+i+'_'+k;
    glowArt[name]=sprite(wide,tall,g=>{g.translate(-x,tall/2);galeArc(g,w,len,k,u)});
    galeSpins[name]={ox:-x/wide,mid:len/2};
  }
  for(const [name,col,from] of [['galeBack','#9fc3ae',Math.PI],['galeFront','#f4fff0',0]])glowArt[name]=sprite(80,40,g=>{g.fillStyle=col;g.beginPath();g.arc(40,from?40:0,40,from,from+Math.PI);g.fill()});
  glowArt.galeFloor=sprite(64,64,g=>{const l=g.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,'#e9ffe2');l.addColorStop(1,'#e9ffe200');oval(g,l,32,32,32,32)});
  // 바닥에서 안쪽으로 감겨 드는 바람 줄: 안으로 들어갈수록 짧은 그림 열두 장
  for(let n=0;n<12;n++)glowArt['galeLine'+n]=sprite(92,92,g=>{
    const u=n/12,r=90;g.translate(46,46);g.scale(.5,.5);g.lineCap='round';g.strokeStyle='#eefbe6';g.lineWidth=2.4-u*1.1;g.beginPath();
    for(let k=0;k<=8;k++){const v=Math.min(1,u+k*.028),d=r*(1-v)**.85+9,c=v*3.4-u*3.4;g.lineTo(Math.cos(c)*d,Math.sin(c)*d)}g.stroke();
  });
  for(const [name,col] of [['leaf0','#e8c34a'],['leaf1','#a8d64c'],['leaf2','#ffe28a']])glowArt[name]=sprite(13,8,g=>{oval(g,'#20400f',6.5,4,5.6,3.2);oval(g,col,6.5,4,4.4,2.2)});
  glowArt.galePop=sprite(210,154,g=>{
    g.save();g.translate(105,77);g.scale(1,.72);const l=g.createRadialGradient(0,0,0,0,0,100);l.addColorStop(0,'#fff6c8cc');l.addColorStop(1,'#fff6c800');oval(g,l,0,0,100,100);
    for(const [d,col,w] of [[98,'#ffffff',5],[77,'#ffe28a',4]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(0,0,d,0,TAU);g.stroke()}g.restore();
  });
}
function prepareShiny(){
  prepareGale();
  for(let i=1;i<=M.price.length;i++){const n=plain.heal+i*M.goods[3].step;glowArt['heal'+n]=sayArt('potionText','+'+n)}
  for(let r=0;r<C.maxRank;r++)glowArt['back'+r]=moonArt(pearl,r);
  for(const kind in starLook)glowArt[kind+'Star']=starArt(kind);
  S.spin.count.forEach((n,r)=>ribbonArt('skyTail'+r,'sky',S.spin.range[r],Math.min(1.15,TAU/n*.9),S.spin.size[r]*.42,1));
  for(const kind of C.pair)ribbonArt(kind+'Tail',kind,V.range,TAU/V.count*.9,V.size*.42,1);
  ribbonArt('pearlTail','pearl',S.spin.range[2]+Y.spin.out,1.7,26,-1);
  zapArt();itemSprites();
  glowArt.pearlBlade=sprite(30,12,g=>{poly(g,pearl[0],0,6,18,0,30,6,18,12);poly(g,pearl[1],4,6,18,2,28,6,18,10);poly(g,'white',10,6,19,4,27,6,19,8)});
  glowArt.bloom=sprite(96,96,g=>{
    g.translate(48,48);
    for(let i=0;i<6;i++){
      poly(g,'#3fa9ff',0,-47,10,-26,0,-3,-10,-26);poly(g,'#b5efff',0,-43,7,-26,0,-7,-7,-26);
      line(g,'white',2,0,-8,0,-38);line(g,'white',1.5,-6,-31,0,-24,6,-31);g.rotate(TAU/6);
    }
    oval(g,'#f3e6ff',0,0,8,8);oval(g,'white',0,0,4,4);
  });
  glowArt.gust=sprite(44,34,g=>{
    g.lineCap='round';
    for(const [y,a,n] of [[6,.9,30],[17,1,40],[28,.9,30]]){
      g.globalAlpha=a;g.lineWidth=5;g.strokeStyle='#49c9b8';g.beginPath();g.moveTo(3,y);g.quadraticCurveTo(n*.6,y-5,n,y);g.stroke();
      g.lineWidth=2.4;g.strokeStyle='#efffff';g.stroke();
    }
  });
  glowArt.bubble=sprite(80,80,g=>{
    const l=g.createRadialGradient(40,40,20,40,40,38);
    l.addColorStop(0,'#7dffc000');l.addColorStop(.75,'#7dffc048');l.addColorStop(1,'#8dffc4d8');oval(g,l,40,40,38,38);
    g.lineWidth=2;g.strokeStyle='#e4fff0';g.beginPath();g.arc(40,40,37,0,TAU);g.stroke();
    g.lineWidth=4;g.lineCap='round';g.strokeStyle='#ffffffd0';g.beginPath();g.arc(40,40,31,3.6,4.5);g.stroke();
  });
  glowArt.bomb=sprite(44,50,g=>{
    oval(g,'#120d1c',21,31,18,18);
    const f=g.createRadialGradient(15,24,2,21,31,17);f.addColorStop(0,'#8b93b8');f.addColorStop(.35,'#454c70');f.addColorStop(1,'#1b1d33');oval(g,f,21,31,16,16);
    g.save();g.beginPath();g.arc(21,31,16,0,TAU);g.clip();g.lineWidth=6;g.strokeStyle='#ff5a35';g.beginPath();g.ellipse(21,26,19,11,0,.35,Math.PI-.35);g.stroke();
    g.lineWidth=1.6;g.strokeStyle='#ffc26b';g.beginPath();g.ellipse(21,23.5,19,11,0,.35,Math.PI-.35);g.stroke();g.restore();
    oval(g,'#ffffffd8',14,23,4,2.6);
    g.save();g.translate(27,15);g.rotate(.5);rect(g,'#120d1c',-7,-5,14,9);rect(g,'#f0b434',-5.5,-3.5,11,6);rect(g,'#fff0b0',-5.5,-3.5,11,2);g.restore();
    g.lineCap='round';for(const [w,col] of [[5,'#120d1c'],[2.6,'#e9d3a0']]){g.lineWidth=w;g.strokeStyle=col;g.beginPath();g.moveTo(29,11);g.quadraticCurveTo(32,3,39,7);g.stroke()}
  });
  glowArt.fuse=sprite(26,26,g=>{
    g.translate(13,13);for(const [n,col] of [[12.5,'#ff8a1c'],[8.5,'#ffe066'],[4.5,'#fff']]){g.fillStyle=col;g.beginPath();for(let i=0;i<16;i++){const a=TAU*i/16,l=i%2?n*.42:n;g.lineTo(Math.cos(a)*l,Math.sin(a)*l)}g.closePath();g.fill()}
  });
  glowArt.heat=sprite(96,96,g=>{const l=g.createRadialGradient(48,48,2,48,48,47);l.addColorStop(0,'#fffbe0');l.addColorStop(.25,'#ffe27acc');l.addColorStop(.6,'#ff8a2c66');l.addColorStop(1,'#ff5a1c00');oval(g,l,48,48,47,47)});
  glowArt.boomRing=sprite(150,150,g=>{
    const l=g.createRadialGradient(75,75,44,75,75,74);l.addColorStop(0,'#ff9a2c00');l.addColorStop(.62,'#ff9a2c70');l.addColorStop(.84,'#ffe9a0');l.addColorStop(.92,'#fff');l.addColorStop(1,'#ffcf6a00');oval(g,l,75,75,74,74);
  });
  glowArt.smoke=sprite(64,64,g=>{
    for(const [x,y,n,col] of [[23,38,19,'#b79f8c'],[42,38,18,'#b79f8c'],[32,24,19,'#ead9c4'],[18,26,13,'#f3e6d4'],[45,25,13,'#ead9c4'],[28,20,11,'#fffaf0']]){
      const l=g.createRadialGradient(x-n*.2,y-n*.25,n*.15,x,y,n);l.addColorStop(0,col);l.addColorStop(.55,col+'c8');l.addColorStop(1,col+'00');oval(g,l,x,y,n,n);
    }
  });
  // 보스가 폭발을 튕겨 내는 빛 방패: 오른쪽이 폭발이 온 쪽이다.
  glowArt.ward=sprite(150,150,g=>{
    const l=g.createRadialGradient(75,75,40,75,75,73);l.addColorStop(0,'#6fd8ff00');l.addColorStop(.7,'#6fd8ff50');l.addColorStop(.93,'#c8f4ffd0');l.addColorStop(1,'#ffffff00');
    g.beginPath();g.moveTo(75,75);g.arc(75,75,74,-1.15,1.15);g.closePath();g.fillStyle=l;g.fill();
    g.lineCap='round';for(const [w,col] of [[6,'#2c8fe8'],[3,'#bff1ff'],[1.2,'#fff']]){g.lineWidth=w;g.strokeStyle=col;g.beginPath();g.arc(75,75,68,-1.1,1.1);g.stroke()}
    g.lineWidth=1.4;g.strokeStyle='#dff8ffb0';for(let i=-2;i<=2;i++)for(const n of [50,61]){const a=i*.4+(n===50?.2:0);if(Math.abs(a)>1)continue;g.beginPath();for(let j=0;j<=6;j++){const b=TAU*j/6;g.lineTo(75+Math.cos(a)*n+Math.cos(b)*6.5,75+Math.sin(a)*n+Math.sin(b)*6.5)}g.stroke()}
  });
  glowArt.bombGuide=sprite(36,32,g=>{poly(g,'#4a100c',1,1,35,16,1,31,8,16);poly(g,'#ff5a35',6,6,30,16,6,26,12,16);poly(g,'#ffd08a',6,6,30,16,12,16)});
  // 푸른 상자: 골렘 상자의 금빛을 푸른빛으로 돌린다.
  for(const [name,from] of [['blueChest','i_chest'],['blueOpen','i_open']]){
    const f=ART.frames[from],c=glowArt[name]=document.createElement('canvas');c.width=f.w;c.height=f.h;
    const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(images[0],f.x,f.y,f.w,f.h,0,0,f.w,f.h);
    const data=g.getImageData(0,0,f.w,f.h),d=data.data;
    for(let i=0;i<d.length;i+=4)if(d[i+3]){
      const [a,s,v]=hsv(d[i],d[i+1],d[i+2]);
      if(s>.15)[d[i],d[i+1],d[i+2]]=rgb(a>.09&&a<.2?.5:.61,a>.09&&a<.2?s*.7:Math.min(1,s*1.05),Math.min(1,v*1.12));
    }
    g.putImageData(data,0,0);
  }
  glowArt.blueGuide=sprite(36,32,g=>{poly(g,'#123a7a',1,1,35,16,1,31,8,16);poly(g,'#2fa4ff',6,6,30,16,6,26,12,16);poly(g,'#c4f3ff',6,6,30,16,12,16)});
}
function crescent(id,rank,k){
  const c=document.createElement('canvas');c.width=c.height=144;
  const g=c.getContext('2d'),ice=id==='ice',plain=id==='slash';
  const colors=plain?['#58ccff','#92eaff','#bafaff','#eeffff','#fff']:
    ice?['#1354ed','#208fff','#43dfff','#aaffff','#fff']:['#ee2707','#ff6504','#ffb006','#ffed39','#ffffdc'];
  let seed=97+k;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const width=(plain?2:5+rank*1.5)*(k===5?.75:1),mid=68-width;
  g.translate(72,72);g.beginPath();g.moveTo(0,0);g.arc(0,0,70,-half,half);g.closePath();g.clip();
  function dot(a,r,s,color){
    rect(g,color,Math.round(r*Math.cos(a)),Math.round(r*Math.sin(a)),s,s);
  }
  for(let j=0;j<(plain?0:42+rank*10);j++){
    const a=half*(rand()*2-1),h=(4+rand()*12)*Math.cos(a);
    if(ice){
      g.save();g.rotate(a);g.translate(mid,0);
      poly(g,colors[1],4,-4,-width-h,-6,3,4);
      poly(g,colors[3],4,-4,-width-h,-6,0,0);
      g.restore();
    }else{
      const side=j%3?-1:1,r=mid+side*(width-2)*Math.cos(a);
      for(let i=0;i<26;i++){
        const t=i/26;
        dot(a-t*.23,r+side*h*t,Math.ceil((1-t)*3),colors[t>.45?0:1]);
      }
    }
  }
  for(let i=-700;i<=700;i++){
    const a=half*i/700,w=Math.pow(Math.cos(i*Math.PI/1400),.8)*width;
    for(let j=-Math.ceil(w);j<=w;j+=.5){
      const v=Math.abs(j)/Math.max(.01,w);
      dot(a,mid+j,1,colors[v<.24?4:v<.48?3:v<.66?2:v<.87?1:0]);
    }
  }
  for(let j=0;j<(plain?12:60+rank*30);j++){
    const a=(2*rand()-1)*half,r=34+rand()*35;
    if(ice&&j%8===0){
      const x=Math.round(r*Math.cos(a)),y=Math.round(r*Math.sin(a));
      rect(g,'white',x-2,y,5,1);rect(g,'white',x,y-2,1,5);
    }else dot(a,r,rand()<.8?1:2,colors[j%5]);
  }
  return c;
}
const images=[new Image(),new Image()],cuts={};
let poses={};
const walks=pool(8,(_,i)=>'k_walk'+(i+1)),legs=pool(8,(_,i)=>'k_legs'+(i+1));
const runs=pool(4,(_,i)=>'w_run'+(i+1));
function buildAtlas(textures){
  const sheet=document.createElement('canvas'),frames=[];
  sheet.width=2048;sheet.height=4096;
  const ctx=sheet.getContext('2d');
  let bottom=2;
  const rows=[];
  const sprites=[];
  function pack(name,c){sprites.push({name,c})}
  function placeFrame({name,c}){
    let row=rows.find(r=>r.x+c.width+2<=sheet.width);
    if(!row){
      row={x:2,y:bottom};rows.push(row);bottom+=c.height+4;
    }
    const {x,y}=row;
    if(y+c.height>sheet.height)throw Error('그림 묶음 공간 부족');
    ctx.drawImage(c,x,y);frames.push([name,0,x,y,c.width,c.height]);
    row.x+=c.width+4;
  }

  for(const [name,f] of Object.entries(ART.frames)){
    const draw=g=>g.drawImage(images[0],f.x,f.y,f.w,f.h,0,0,f.w/2,f.h/2);
    if(name.startsWith('i_')){
      if(name==='i_potion'||name==='i_magnet'){
        pack(name,sprite(64,64,g=>{
          const l=g.createRadialGradient(32,32,8,32,32,32);
          l.addColorStop(0,'#fff792cb');l.addColorStop(1,'#ffdb5400');rect(g,l,0,0,64,64);
          g.drawImage(images[0],f.x,f.y,128,128,11,11,42,42);
        }));
      }else if(name==='i_arrow')pack(name,sprite(38,20,g=>{
        // 피해야 하는 화살은 붉은 띠와 밝은 테두리로 또렷하게.
        const e=document.createElement('canvas');e.width=68;e.height=32;
        const q=e.getContext('2d'),part=(c,...a)=>g.drawImage(c,...a);
        q.drawImage(images[0],f.x,f.y+37,128,54,0,0,68,32);q.globalCompositeOperation='source-in';
        for(const [col,d] of [['#fff6cf',2],['#e3122b',1]]){
          rect(q,col,0,0,68,32);
          for(let a=0;a<8;a++)part(e,2+d*Math.cos(a*TAU/8),2+d*Math.sin(a*TAU/8),34,16);
        }
        part(images[0],f.x,f.y+37,128,54,2,2,34,16);
      }));
      else pack(name,sprite(f.w/2,f.h/2,draw));
      continue;
    }
    pack(name,sprite(f.w/2,f.h/2,draw));
    if(name.startsWith('b_')){
      pack(name+'Lit',sprite(f.w/4,f.h/4,g=>{
        g.scale(.5,.5);draw(g);g.globalCompositeOperation='source-atop';rect(g,'#ffffff37',0,0,f.w/2,f.h/2);
      }));
      continue;
    }
    if(name.startsWith('g_')){
      poses[name]=[name,name+'Lit'];
      pack(poses[name][1],sprite(128,128,g=>{
        draw(g);g.globalCompositeOperation='source-atop';rect(g,'#ffffff54',0,0,128,128);
      }));
      continue;
    }
    if(name.startsWith('k_')){
      if(f.fist&&!f.belt){
        const key=name+'Grip';
        grips[name]=key;
        pack(key,sprite(12,12,g=>{
          g.beginPath();g.arc(6,6,6,0,TAU);g.clip();
          g.drawImage(images[0],f.x-(f.ox||0)+f.fist[0]-12,f.y-(f.oy||0)+f.fist[1]-12,24,24,0,0,12,12);
        }));
      }
      continue;
    }
    const variants=poses[name]=[name];
    for(const color of ['#64dcffcc','#ff80184d','#ffffffed']){
      if(color==='#ffffffed'&&!name.endsWith('_hurt'))continue;
      const key=name+variants.length;
      variants.push(key);
      pack(key,sprite(f.w/2,f.h/2,g=>{
        draw(g);g.globalCompositeOperation='source-atop';rect(g,color,0,0,f.w,f.h);
      }));
    }
  }
  for(const id of ['slash','fire','ice']){
    const plain=id==='slash',light=id+'Light';
    if(!plain)pack(light,sprite(64,64,g=>{
      const l=g.createRadialGradient(32,32,0,32,32,32);
      l.addColorStop(0,id==='fire'?'#ff982c':'#60ddff');l.addColorStop(1,id==='fire'?'#ff540000':'#209aff00');
      rect(g,l,0,0,64,64);
    }));
    for(let r=0;r<(plain?1:C.maxRank);r++){
      const key=plain?id:frameKeys[id][r],range=plain?C.range:S[id].range[r];
      const names=pool(6,(_,k)=>{
        const name=k?key+'_'+k:key;
        if(k||plain)pack(name,crescent(id,r,k));
        return name;
      });
      cuts[key]={names,range,light:plain?null:light};
    }
  }
  // 젤리 조각: 짙은 테두리, 밝은 가장자리, 흰 빛이 있는 도트 방울.
  pack('jelly',sprite(28,28,g=>{
    for(let y=0;y<28;y++)for(let x=0;x<28;x++){
      const u=(x-13.5)/(y<14?9.5+y*.27:13.3),v=(y-14.5)/13,d=u*u+v*v;
      if(d>1)continue;
      const shine=(x-9)**2/9+(y-9)**2/16<1||(x-8)**2+(y-17)**2<3;
      rect(g,d>.78?'#07301f':shine?'#f4ffe6':d>.55?'#6df59a':y>17?'#0f8f78':'#1fae58',x,y,1.05,1.05);
    }
  }));
  pack('dust',sprite(30,30,g=>oval(g,'#ffe4afa6',15,15,15,15)));
  pack('shade',sprite(30,10,g=>oval(g,'#10293680',15,5,15,5)));
  pack('base',sprite(16,6,g=>oval(g,'#0b423b80',8,3,8,3)));
  pack('foot',sprite(44,14,g=>oval(g,'#112432a8',22,7,22,7)));
  pack('lime',sprite(6,6,g=>rect(g,'#caff62',0,0,6,6)));
  pack('mint',sprite(6,6,g=>rect(g,'#65ffa6',0,0,6,6)));
  // 타격 불꽃: 네 갈래 별, 작은 빛 조각, 얇은 고리
  const gem=(g,c,n,a,b)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const d=i%2?b:a,t=i*TAU/8;g.lineTo(n+Math.cos(t)*d,n+Math.sin(t)*d)}g.closePath();g.fill()};
  pack('fxStar',sprite(56,56,g=>{gem(g,'#ff8a1f',28,27,7);gem(g,'#ffd34a',28,22,5.5);gem(g,'#fffdf0',28,14,4.5)}));
  pack('fxAmber',sprite(18,18,g=>{gem(g,'#ff9d2e',9,8.5,4);gem(g,'#fff6bd',9,5.5,2.5)}));
  pack('fxPale',sprite(18,18,g=>{gem(g,'#8fe9ff',9,8.5,4);gem(g,'#ffffff',9,6,2.8)}));
  for(const [name,wide,core] of [['fxRing','#7fe3ff90','#ffffff'],['fxGold','#ffb43c90','#fff3b8']])pack(name,sprite(72,72,g=>{
    for(const [c,w] of [[wide,8],[core,3]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(36,36,30,0,TAU);g.stroke()}
  }));
  const r=C.stick+2;
  pack('ring',sprite(2*r,2*r,g=>{
    oval(g,'#10203855',r,r,C.stick,C.stick);g.strokeStyle='#fff9';g.lineWidth=2;g.stroke();
  }));
  pack('knob',sprite(34,34,g=>oval(g,'#fff9',17,17,17,17)));
  for(let i=0;i<20;i++){
    digits[i]='digit'+i;
    pack(digits[i],sprite(32,40,g=>{
      g.font=i>=10?'1000 26px system-ui':'900 18px system-ui';
      g.textAlign='center';g.lineJoin='round';g.lineWidth=4;g.strokeStyle=ink;
      g.fillStyle=i>=10?'#ffe257':'#fff';
      advance[i]=g.measureText(i%10).width;
      g.strokeText(i%10,16,30);g.fillText(i%10,16,30);
    }));
  }
  for(const id in art){
    if(frameKeys[id])art[id].forEach((c,r)=>pack(frameKeys[id][r],c));
    else pack(id,art[id]);
  }
  sprites.sort((a,b)=>b.c.height-a.c.height).forEach(placeFrame);
  const atlas=textures.addCanvas('art',sheet);
  for(const f of frames)atlas.add(...f);
  // 넓은 화면의 필살기 초승달은 커서 따로 한 장에 담는다.
  const moonSheet=document.createElement('canvas'),{width,height}=bigMoons[0];
  moonSheet.width=(width+4)*bigMoons.length;moonSheet.height=height;
  bigMoons.forEach((c,i)=>moonSheet.getContext('2d').drawImage(c,i*(width+4),0));
  const beams=textures.addCanvas('beams',moonSheet);
  bigMoon.kinds.forEach((kind,i)=>beams.add(kind+'Moon',0,i*(width+4),0,width,height));
  textures.addImage('forest',images[1]);
  return frames;
}
// 성의 그림 묶음: 병사와 항아리는 castle.js 그림, 늑대·궁수·골렘은 숲 그림의 빛깔을 바꾼 것이다.
const looks={},castle={},desert={};
function hsv(r,g,b){
  const v=Math.max(r,g,b),d=v-Math.min(r,g,b);
  const h=d?v===r?((g-b)/d+6)%6:v===g?(b-r)/d+2:(r-g)/d+4:0;
  return [h/6,v?d/v:0,v/255];
}
function rgb(h,s,v){
  return [5,3,1].map(n=>{const k=(n+h*6)%6;return 255*(v-v*s*Math.max(0,Math.min(k,4-k,1)))});
}
const recolor={
  w(h,s,v){if(h>.08&&h<.2&&s>.45||v<.13)return null;return [.64+.03*(1-v),clamp(.5-.75*clamp(v-.42,0,1),0,1),Math.min(1,v*1.3+.05)]},
  a(h,s,v){return h>.62&&h<.95&&s>.12&&v>.08?[.985,Math.min(.92,s*1.25+.18),Math.min(1,v*1.12)]:null},
  g(h,s,v){
    if(v<.1||h>=.38&&h<.55&&s>.25||h<.145&&s>.45)return null;
    if(h>=.145&&h<.38&&s>.25)return [.985,s*.75,v*.8];
    return s<.35?[.085,.2+.28*(1-v),Math.min(1,v*1.12+.03)]:null;
  }
};
function repaint(name,f){
  const c=document.createElement('canvas');c.width=f.w;c.height=f.h;
  const g=c.getContext('2d',{willReadFrequently:true}),kind=name[0];
  g.drawImage(images[0],f.x,f.y,f.w,f.h,0,0,f.w,f.h);
  const data=g.getImageData(0,0,f.w,f.h),d=data.data;
  // 궁수의 보랏빛 눈은 그대로 둔다: 흰 얼굴 한가운데 둘레
  let ex=0,ey=0,n=0;
  if(kind==='a'){
    for(let y=0;y<75;y++)for(let x=0;x<f.w;x++){const i=(y*f.w+x)*4;if(d[i+3]>200&&d[i]>200&&d[i+1]>200&&d[i+2]>200){ex+=x;ey+=y;n++}}
    ex/=n||1;ey/=n||1;
  }
  for(let y=0;y<f.h;y++)for(let x=0;x<f.w;x++){
    const i=(y*f.w+x)*4;
    if(!d[i+3]||n&&Math.abs(x-ex-2)<17&&Math.abs(y-ey)<10)continue;
    const q=recolor[kind](...hsv(d[i],d[i+1],d[i+2]));
    if(q)[d[i],d[i+1],d[i+2]]=rgb(...q);
  }
  g.putImageData(data,0,0);return c;
}
function buildCastle(sheet,floor){
  if(castle.layer)return;
  const list=[],F=window.CASTLE_ART.frames,found=looks.castle={};
  const add=(name,c)=>list.push({name,c});
  const variants=(name,w,h,draw)=>{
    const keys=found[name]=[name];add(name,sprite(w,h,draw));
    for(const color of name[0]==='g'?['#ffffff54']:['#64dcffcc','#ff80184d','#ffffffed']){
      if(color==='#ffffffed'&&!name.endsWith('_hurt'))continue;
      const key=name+keys.length;keys.push(key);
      add(key,sprite(w,h,g=>{draw(g);g.globalCompositeOperation='source-atop';rect(g,color,0,0,w,h)}));
    }
  };
  for(const [name,f] of Object.entries(F)){
    if(name==='jar')continue;
    if(name.startsWith('c_')){
      // 큰 몸이라 두 배로 또렷하게 담고, 맞은 빛은 절반 크기로 아낀다.
      add(name,sprite(f.w/2,f.h/2,g=>g.drawImage(sheet,f.x,f.y,f.w,f.h,0,0,f.w/2,f.h/2)));
      add(name+'Lit',sprite(f.w/4,f.h/4,g=>{g.drawImage(sheet,f.x,f.y,f.w,f.h,0,0,f.w/4,f.h/4);g.globalCompositeOperation='source-atop';rect(g,'#ffffff66',0,0,f.w/4,f.h/4)}));
      continue;
    }
    variants(name,f.w/2,f.h/2,g=>g.drawImage(sheet,f.x,f.y,f.w,f.h,0,0,f.w/2,f.h/2));
  }
  for(const [name,f] of Object.entries(ART.frames)){
    if(!/^[wag]_/.test(name))continue;
    const c=repaint(name,f),w=f.w/2,h=f.h/2;
    variants(name,w,h,name[0]==='w'?g=>{
      // 유령: 몸은 조금 비치고 둘레에 푸른 빛이 번진다. 돌진 표시는 따로 그려서 흐려지지 않는다.
      g.save();g.shadowColor='#8fc8ff';g.shadowBlur=14;g.globalAlpha=.72;g.drawImage(c,0,0,w,h);g.restore();
    }:g=>g.drawImage(c,0,0,w,h));
  }
  add('shade',sprite(30,10,g=>oval(g,'#0a162890',15,5,15,5)));
  // 휘두르기: 앞쪽 붉은 반원과 채워지는 반원, 지나간 칼빛
  const half=(g,r,fill,line)=>{g.beginPath();g.moveTo(2,70);g.arc(2,70,r,-Math.PI/2,Math.PI/2);g.closePath();g.fillStyle=fill;g.fill();if(line){g.lineWidth=3;g.strokeStyle=line;g.stroke()}};
  add('half',sprite(72,140,g=>half(g,67,'#d0162e52','#ff5a5aee')));
  add('halfFill',sprite(72,140,g=>half(g,68,'#ff2a3a5e')));
  add('trail',sprite(72,140,g=>{
    for(const [w,c] of [[26,'#ffb84a3c'],[16,'#ffd98a80'],[7,'#fffbe8e8']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(2,70,54,-1.5,1.5);g.stroke()}
  }));
  add('beacon',sprite(40,70,g=>{
    const l=g.createLinearGradient(0,0,0,70);l.addColorStop(0,'#ffd97a00');l.addColorStop(1,'#ffe9a8c0');poly(g,l,8,0,32,0,36,64,4,64);oval(g,'#fff3c4d0',20,63,17,6);
  }));
  add('mote',sprite(20,20,g=>{const l=g.createRadialGradient(10,10,1,10,10,10);l.addColorStop(0,'#fffdf0');l.addColorStop(.35,'#ffe08ac0');l.addColorStop(1,'#ffc84a00');rect(g,l,0,0,20,20)}));
  const J=F.jar,jar=g=>g.drawImage(sheet,J.x,J.y,J.w,J.h,0,0,64,64);
  add('jar',sprite(64,64,g=>{oval(g,'#0a162890',32,59,25,5);jar(g)}));
  // 깨진 조각: 항아리 그림을 세모로 나눈다
  const n=C.stages.castle.jars.shards;
  for(let i=0;i<n;i++)add('shard'+i,sprite(32,32,g=>{
    const a=TAU*i/n,b=TAU*(i+1)/n,m=(a+b)/2,cx=16-14*Math.cos(m),cy=16-14*Math.sin(m);
    g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+34*Math.cos(a),cy+34*Math.sin(a));g.lineTo(cx+34*Math.cos(b),cy+34*Math.sin(b));g.closePath();g.clip();
    g.translate(cx-32,cy-34);jar(g);
  }));
  const page=document.createElement('canvas'),frames=[];page.width=2048;
  let x=2,y=2,row=0;
  list.sort((a,b)=>b.c.height-a.c.height);
  for(const q of list){
    if(x+q.c.width+2>2048){x=2;y+=row+4;row=0}
    q.x=x;q.y=y;x+=q.c.width+4;row=Math.max(row,q.c.height);
  }
  page.height=y+row+2;
  const g=page.getContext('2d');
  for(const {name,c,x,y} of list){g.drawImage(c,x,y);frames.push([name,0,x,y,c.width,c.height])}
  const scene=game.scene.scenes[0],atlas=scene.textures.addCanvas('castle',page);
  for(const f of frames)atlas.add(...f);
  scene.textures.addImage('castleGround',floor);
  const kids=scene.children,scale=tileSize/floor.width,under=slimes.addMember?slimes:slimes[0].shadow;
  const img=name=>{const q=scene.add.image(0,0,'castle',name).setScale(.5).setVisible(false);kids.moveBelow(q,under);return q};
  castle.jars=pool(24,()=>img('jar'));
  const low=(q,below)=>{q.setVisible(false);kids.moveBelow(q,below);return q};
  castle.paths=pool(2,()=>low(scene.add.image(0,0,'art','path').setOrigin(0,.5),kingRing));
  castle.half=['half','halfFill'].map(name=>low(scene.add.image(0,0,'castle',name).setOrigin(2/72,.5),kingRing));
  castle.trail=low(scene.add.image(0,0,'castle','trail').setOrigin(2/72,.5),hero);
  castle.spots=pool(calls.length,()=>low(scene.add.image(0,0,'art','warning'),kingRing));
  castle.beacons=pool(calls.length,()=>low(scene.add.image(0,0,'castle','beacon').setOrigin(.5,.9),kingRing));
  castle.captain=low(scene.add.image(0,0,'castle','c_bow'),hero);
  castle.motes=pool(26,()=>low(scene.add.image(0,0,'castle','mote'),hero));
  castle.wake||=low(scene.add.image(0,0,'art','slashWake').setOrigin(1,.5),moon);
  castle.moon||=low(scene.add.image(0,0,'art','slashMoon').setOrigin(1,.5),wideMoon);
  castle.wideMoon||=low(scene.add.image(0,0,'beams','slashMoon').setOrigin(1,.5),wideMoon);
  castle.shards=pool(shards.length*n,(_,i)=>img('shard'+i%n));
  castle.layer=slimes.addMember?scene.add.spriteGPULayer('castle',2*capacity):pool(capacity,()=>({shadow:img('shade'),body:img('s_walk1')}));
  if(castle.layer.addMember){kids.moveBelow(castle.layer,slimes);castle.layer.visible=false}
  castle.extra=[castle.captain,castle.trail,...castle.half,...castle.paths,...castle.spots,...castle.beacons,...castle.motes];
  castle.ground=scene.add.tileSprite(0,0,Math.ceil((C.maxWidth+4)/scale),Math.ceil((C.maxHeight+4)/scale),'castleGround').setScale(scale).setOrigin(0).setVisible(false);
  kids.sendToBack(castle.ground);
}
// 3스테이지 그림. 칸마다 발바닥 줄(foot)이 정해져 있다.
const sandFoot={r:[142,152,.36],m:[158,166,.4],n:[190,200,.38],x:[242,250,.52],p:[292,304,.45]};
function buildDesert(sheet,floor,sunPage){
  if(desert.layer)return;
  const list=[],F=window.DESERT_ART.frames,found=looks.desert={};
  const add=(name,c)=>list.push({name,c});
  const cut=(g,f,w=f.w/2,h=f.h/2)=>g.drawImage(sheet,f.x,f.y,f.w,f.h,0,0,w,h);
  for(const [name,f] of Object.entries(F)){
    if(name==='jar')continue;
    const w=f.w/2,h=f.h/2,kind=name[0];
    if(kind==='o'){add(name,sprite(w,h,g=>cut(g,f)));continue}
    if(kind==='p'){
      add(name,sprite(w,h,g=>cut(g,f)));if(/kneel|bow|stand|sand/.test(name))continue;
      add(name+'Lit',sprite(w/2,h/2,g=>{cut(g,f,w/2,h/2);g.globalCompositeOperation='source-atop';rect(g,'#ffffff66',0,0,w/2,h/2)}));
      continue;
    }
    const keys=found[name]=[name];add(name,sprite(w,h,g=>cut(g,f)));
    for(const color of kind==='x'?['#ffffff54']:['#64dcffcc','#ff80184d','#ffffffed']){
      if(color==='#ffffffed'&&!name.endsWith('_hurt'))continue;
      const key=name+keys.length;keys.push(key);
      add(key,sprite(w,h,g=>{cut(g,f);g.globalCompositeOperation='source-atop';rect(g,color,0,0,w,h)}));
    }
  }
  add('grain',sprite(8,8,g=>{rect(g,'#8a5418',0,0,8,8);rect(g,'#ffd877',1,1,6,6);rect(g,'#fff6c8',1,1,3,3)}));
  add('shade',sprite(30,10,g=>oval(g,'#2a142a8c',15,5,15,5)));
  // 붉은 표시: 해 질 녘 모래 위에서도 보이게 밝은 줄과 어두운 줄을 겹친다
  add('ray',sprite(64,32,g=>{
    rect(g,'#3a061499',0,0,64,32);rect(g,'#ff2038a8',0,2,64,28);
    for(const y of [0,30])rect(g,'#2a0410',0,y,64,2);for(const y of [2,29])rect(g,'#ffc9a8',0,y,64,1.4);
  }));
  add('rayFill',sprite(64,32,g=>{rect(g,'#ff4a3ac0',0,3,64,26);rect(g,'#ffd0a0a0',0,14,64,4)}));
  add('light',sprite(64,40,g=>{
    const l=g.createLinearGradient(0,0,0,40);
    for(const [a,c] of [[0,'#ffb02000'],[.2,'#ffae2890'],[.36,'#ffe17af0'],[.5,'#fffef0'],[.64,'#ffe17af0'],[.8,'#ffae2890'],[1,'#ffb02000']])l.addColorStop(a,c);
    rect(g,l,0,0,64,40);
  }));
  add('sun',sprite(72,72,g=>{
    const l=g.createRadialGradient(36,36,3,36,36,35);l.addColorStop(0,'#fffef2');l.addColorStop(.3,'#ffe48af0');l.addColorStop(.6,'#ffb43a70');l.addColorStop(1,'#ff9a1a00');rect(g,l,0,0,72,72);
    g.translate(36,36);for(let i=0;i<8;i++){g.rotate(TAU/8);poly(g,'#fff3b8c0',-2,-10,2,-10,0,-32)}
  }));
  add('circle',sprite(128,128,g=>{
    g.beginPath();g.arc(64,64,61,0,TAU);g.fillStyle='#d4142e5c';g.fill();
    g.lineWidth=5;g.strokeStyle='#2a0410d0';g.stroke();g.lineWidth=2.4;g.strokeStyle='#ff6a52';g.stroke();g.lineWidth=1;g.strokeStyle='#ffe0bc';g.stroke();
  }));
  add('disc',sprite(128,128,g=>{g.beginPath();g.arc(64,64,62,0,TAU);g.fillStyle='#ff3a2e5c';g.fill()}));
  add('puff',sprite(128,128,g=>{
    g.lineWidth=11;g.strokeStyle='#f3cf8a80';g.beginPath();g.arc(64,64,54,0,TAU);g.stroke();g.lineWidth=4;g.strokeStyle='#fff1c8e0';g.stroke();
  }));
  add('mound',sprite(44,26,g=>{
    oval(g,'#5a341a80',22,20,21,6);g.beginPath();g.moveTo(3,20);g.quadraticCurveTo(12,3,22,4);g.quadraticCurveTo(33,3,41,20);g.closePath();
    const l=g.createLinearGradient(0,3,0,22);l.addColorStop(0,'#f2c878');l.addColorStop(1,'#a8733a');g.fillStyle=l;g.fill();g.lineWidth=1.2;g.strokeStyle='#4a2a16';g.stroke();
    g.strokeStyle='#6e4422';g.beginPath();g.moveTo(14,9);g.lineTo(19,14);g.lineTo(17,18);g.moveTo(26,7);g.lineTo(27,13);g.lineTo(33,16);g.stroke();
  }));
  add('wrapBall',sprite(46,20,g=>{
    g.lineCap='round';g.lineJoin='round';
    const tail=()=>{g.beginPath();g.moveTo(3,12);g.quadraticCurveTo(10,4,17,10);g.quadraticCurveTo(24,15,31,10)};
    tail();g.lineWidth=7;g.strokeStyle='#2c1a18';g.stroke();tail();g.lineWidth=4.4;g.strokeStyle='#efe3c4';g.stroke();
    oval(g,'#2c1a18',36,10,9,8);oval(g,'#f7efd6',36,10,7.4,6.4);g.lineWidth=1.1;g.strokeStyle='#a58f6a';
    for(const k of [-3,1,5]){g.beginPath();g.moveTo(31+k,5);g.quadraticCurveTo(37+k,10,33+k,15);g.stroke()}
  }));
  add('venom',sprite(34,20,g=>{
    poly(g,'#12351c',2,10,16,2,26,2,33,10,26,18,16,18);poly(g,'#4fd04a',6,10,17,4,25,4,31,10,25,16,17,16);oval(g,'#b9ff7a',24,8,5,3.4);oval(g,'#f4ffd8',26,7,2,1.4);
  }));
  add('bind',sprite(44,24,g=>{
    for(const [y,w,t] of [[5,10,.12],[10,11.5,-.14],[15,12,.1]]){
      g.beginPath();g.ellipse(22,y,w,3.4,t,-.15,Math.PI+.15);g.lineWidth=4.6;g.strokeStyle='#2c1a18';g.stroke();g.lineWidth=2.9;g.strokeStyle='#f4ead0';g.stroke();
    }
  }));
  add('mote',sprite(20,20,g=>{const l=g.createRadialGradient(10,10,1,10,10,10);l.addColorStop(0,'#fffdf0');l.addColorStop(.35,'#ffd27ac0');l.addColorStop(1,'#ffb03a00');rect(g,l,0,0,20,20)}));
  const J=F.jar,jar=g=>g.drawImage(sheet,J.x,J.y,J.w,J.h,0,0,64,64);
  add('jar',sprite(64,64,g=>{oval(g,'#2a142a80',32,58,22,5);jar(g)}));
  const n=C.stages.desert.jars.shards;
  for(let i=0;i<n;i++)add('shard'+i,sprite(32,32,g=>{
    const a=TAU*i/n,b=TAU*(i+1)/n,m=(a+b)/2,cx=16-14*Math.cos(m),cy=16-14*Math.sin(m);
    g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+34*Math.cos(a),cy+34*Math.sin(a));g.lineTo(cx+34*Math.cos(b),cy+34*Math.sin(b));g.closePath();g.clip();
    g.translate(cx-32,cy-34);jar(g);
  }));
  const page=document.createElement('canvas');page.width=2048;
  let x=2,y=2,row=0;
  list.sort((a,b)=>b.c.height-a.c.height);
  for(const q of list){
    if(x+q.c.width+2>2048){x=2;y+=row+4;row=0}
    q.x=x;q.y=y;x+=q.c.width+4;row=Math.max(row,q.c.height);
  }
  page.height=y+row+2;
  if(page.height>4096)throw Error('사막 그림 공간 부족 '+page.height);
  const g=page.getContext('2d');for(const {c,x,y} of list)g.drawImage(c,x,y);
  const scene=game.scene.scenes[0],atlas=scene.textures.addCanvas('desert',page);
  for(const {name,c,x,y} of list)atlas.add(name,0,x,y,c.width,c.height);
  scene.textures.addImage('desertGround',floor);
  desert.high=page.height;
  const kids=scene.children,scale=tileSize/floor.width,under=slimes.addMember?slimes:slimes[0].shadow;
  const img=name=>{const q=scene.add.image(0,0,'desert',name).setScale(.5).setVisible(false);kids.moveBelow(q,under);return q};
  const low=(q,below)=>{q.setVisible(false);kids.moveBelow(q,below);return q};
  const mark=(name,x=.5,y=.5)=>low(scene.add.image(0,0,'desert',name).setOrigin(x,y),kingRing);
  desert.sinks=pool(12,()=>img('o_sink'));
  desert.jars=pool(24,()=>img('jar'));
  desert.shards=pool(shards.length*n,(_,i)=>img('shard'+i%n));
  desert.rays=pool(3,()=>[mark('ray',0),mark('rayFill',0)]);
  desert.circle=mark('circle');desert.disc=mark('disc');
  desert.spots=pool(calls.length,()=>mark('circle'));
  desert.mounds=pool(calls.length,()=>mark('mound',.5,.85));
  desert.puff=mark('puff');
  const over=(name,x=.5,y=.5)=>low(scene.add.image(0,0,'desert',name).setOrigin(x,y),guide);
  desert.lights=pool(3,()=>over('light',0).setBlendMode(Phaser.BlendModes.ADD));
  desert.sun=over('sun').setBlendMode(Phaser.BlendModes.ADD);
  desert.shots=pool(arrows.length,()=>over('venom').setScale(.5));
  const top=name=>{const q=scene.add.image(0,0,'desert',name).setScale(.5).setVisible(false);kids.moveAbove(q,hand);return q};
  desert.bind=top('bind');desert.front=pool(3,()=>top('o_pillar'));
  desert.boss=low(scene.add.image(0,0,'desert','p_stand'),hero);
  desert.motes=pool(30,()=>low(scene.add.image(0,0,'desert','mote'),hero));
  castle.wake||=low(scene.add.image(0,0,'art','slashWake').setOrigin(1,.5),moon);
  castle.moon||=low(scene.add.image(0,0,'art','slashMoon').setOrigin(1,.5),wideMoon);
  castle.wideMoon||=low(scene.add.image(0,0,'beams','slashMoon').setOrigin(1,.5),wideMoon);
  desert.seen=[];
  buildSun(scene,kids,sunPage);
  desert.grains=pool(grains.length,()=>over('grain'));
  desert.extra=[...desert.sinks,...desert.rays.flat(),desert.circle,desert.disc,...desert.spots,...desert.mounds,desert.puff,...desert.lights,desert.sun,...desert.shots,desert.bind,...desert.front,desert.boss,...desert.motes,...desert.sword.all,...desert.grains];
  desert.layer=slimes.addMember?scene.add.spriteGPULayer('desert',2*capacity+80):pool(capacity+40,()=>({shadow:img('shade'),body:img('m_walk1')}));
  if(desert.layer.addMember){kids.moveBelow(desert.layer,slimes);desert.layer.visible=false}
  desert.ground=scene.add.tileSprite(0,0,Math.ceil((C.maxWidth+4)/scale),Math.ceil((C.maxHeight+4)/scale),'desertGround').setScale(scale).setOrigin(0).setVisible(false);
  kids.sendToBack(desert.ground);
}
const decoAt=[];
function drawDeco(m,i){
  // 그림자 칸은 비워 둔 채 아주 작게 둔다
  pairImage(slimes,i,false,'shade',m.x,m.base-1,m.wide/58,.8);
  pairImage(slimes,i,true,m.deco,m.x,m.base+3-m.tall/2,m.flip?-.5:.5,.5);
}
function findDecos(){
  const q=stage.decos,F=window.DESERT_ART.frames,J=stage.jars,out=desert.seen;out.length=0;
  findSpots(decoAt,q,jarSeed^0x2c9277b5,W/2+90,H/2+110);
  for(const o of decoAt){
    if(out.length>=36)break;
    // 늪이나 항아리와 겹치는 자리는 비운다
    if(sinks.some(s=>Math.abs(s.x-o.x)<150&&Math.abs(s.y-o.y)<90))continue;
    let near=false;
    for(let b=-1;b<2&&!near;b++)for(let a=-1;a<2;a++){const j=spot(Math.floor(o.x/J.cell)+a,Math.floor(o.y/J.cell)+b,jarSeed,J.cell,J.chance);if(j&&Math.abs(j.x-o.x)<70&&Math.abs(j.y-o.y)<70){near=true;break}}
    if(near)continue;
    o.deco=q.kinds.find(k=>o.pick<=k[1])[0];const f=F[o.deco];
    o.tall=f.h/2;o.wide=f.w/2;o.base=o.y;o.y-=14;o.flip=Math.floor(o.pick*1e4)%2===1;out.push(o);
  }
}
function drawSands(){
  let n=0;
  for(const o of sinks)if(n<desert.sinks.length)show(desert.sinks[n++],o.x,o.y).setScale(.6);
  hideTail(desert.sinks,n);findDecos();
  // 기사가 키 큰 기둥 뒤로 가면 기둥을 앞에 비치게 덧그린다
  n=0;
  for(const o of desert.seen)if(o.tall>60&&n<desert.front.length&&p.y+20<o.base&&p.y+20>o.base-o.tall&&Math.abs(p.x-o.x)<o.wide*.5)
    paint(desert.front[n++],o.deco,o.x,o.base+3-o.tall/2).setFlipX(o.flip).setAlpha(.72);
  hideTail(desert.front,n);
  for(let i=0;i<desert.shots.length;i++){
    const q=arrows[i],img=desert.shots[i];img.visible=i<na&&!!q.kind;if(!img.visible)continue;
    paint(img,q.kind==='wrap'?'wrapBall':'venom',q.x,q.y).setRotation(Math.atan2(q.vy,q.vx)+(q.kind==='wrap'?Math.sin(time*22+i)*.16:0)).setScale(q.kind==='wrap'?.56:.55);
  }
  desert.bind.visible=time<boundUntil&&!over;
  if(desert.bind.visible)desert.bind.setPosition(p.x,p.y+12).setAlpha(Math.min(1,(boundUntil-time)*4));
  const m=king,on=m&&!finish?m.state:'',done=m&&!over?clamp(1-m.timer/(m.wait||1),0,1):0,B=K.beam;
  desert.rays.forEach(([a,b],i)=>{
    a.visible=b.visible=on==='charge'&&i<m.rays.length;if(!a.visible)return;
    a.setPosition(m.x,m.y).setRotation(m.rays[i]).setDisplaySize(B.length,B.width).setAlpha(.62);
    b.setPosition(m.x,m.y).setRotation(m.rays[i]).setDisplaySize(Math.max(1,B.length*done),B.width).setAlpha(.8);
  });
  desert.lights.forEach((q,i)=>{
    q.visible=on==='beam'&&i<m.rays.length;if(!q.visible)return;
    q.setPosition(m.x+Math.cos(m.rays[i])*30,m.y-14+Math.sin(m.rays[i])*30).setRotation(m.rays[i]).setDisplaySize(B.length,B.width*1.7*(1-done*.75)).setAlpha(($('flash').checked?1:.6)*(1-done**3));
  });
  const sun=desert.sun;sun.visible=on==='charge'||on==='beam';
  if(sun.visible){
    const left=m.ax<0?-1:1;
    if(on==='charge')sun.setPosition(m.x-left*36,m.y-76).setScale(.25+.4*done).setRotation(time*2).setAlpha(.9);
    else sun.setPosition(m.x+left*58,m.y-28).setScale(.75*(1-done*.5)).setRotation(time*5).setAlpha(1-done);
  }
  desert.circle.visible=desert.disc.visible=on==='quake';
  if(on==='quake'){
    const d=2*K.quake.radius;desert.circle.setPosition(m.x,m.y).setDisplaySize(d,d);desert.disc.setPosition(m.x,m.y).setDisplaySize(d*done,d*done);
  }
  desert.puff.visible=on==='thud';
  if(on==='thud'){const d=2*K.quake.radius*(.55+.5*done);desert.puff.setPosition(m.x,m.y).setDisplaySize(d,d).setAlpha(1-done)}
  desert.spots.forEach((q,i)=>{
    const e=desert.mounds[i];q.visible=e.visible=on==='call'&&i<ncalls;if(!q.visible)return;
    q.setPosition(calls[i].x,calls[i].y+12).setDisplaySize(48,30);
    e.setPosition(calls[i].x+(done>.5?Math.sin(time*50+i)*.8:0),calls[i].y+17).setScale(.5*(.5+.6*done),.5*(.2+.95*done));
  });
  // 이긴 뒤: 무릎 꿇고, 인사하고, 금빛 모래가 되어 흩어진다.
  const e=desert.boss,bye=!!finish&&!!m;e.visible=bye;
  const t=bye?K.win-finish:0,fade=clamp((t-2.5)/1,0,1);
  if(bye){
    const name=t<1.1?'p_kneel':t<1.95?'p_bow':t<2.3?'p_stand':'p_sand',[foot,high,z]=sandFoot.p;
    if(e.frame.name!==name)e.setFrame(name);
    m.x=m.ay+(m.ax-m.ay)*clamp(t/.6,0,1);
    e.setPosition(m.x,m.y+30-(foot-high/2)*z).setScale(z).setFlipX(m.x>p.x).setAlpha(1-fade);
  }
  desert.motes.forEach((q,i)=>{
    const u=(t-2-i*.03)/1;q.visible=bye&&u>0&&u<1;if(!q.visible)return;
    q.setPosition(m.x+Math.sin(i*2.4)*(14+i%5*8)+u*u*(40+i%4*16),m.y+28-(i*37%120)-u*46).setScale(.5*(.6+i%3*.35)).setAlpha(Math.min(1,u*5)*(1-u));
  });
}
const scuttle=['r_run1','r_run2','r_run3','r_run4'],plod=['m_walk1','m_walk2','m_walk3','m_walk4'],prowl=['x_walk1','x_pass1','x_walk2','x_pass2'],stroll=['p_walk1','p_pass','p_walk2','p_pass'],sway=['n_idle','n_sway1','n_idle','n_sway2'];
const pharaohPose={enter:'',walk:'',charge:'p_charge',beam:'p_beam',quake:'p_order',thud:'p_slam',rest:'p_rest',call:'p_call'};
function drawSandFoe(m,i,flash){
  const at=(name,x,left,ground,lit)=>{
    const [foot,high,z]=sandFoot[name[0]],f=lit==='half'?2:1;
    pairImage(slimes,i,true,name+(lit==='half'?'Lit':''),x,m.y+ground-(foot-high/2)*z,(left?-z:z)*f,z*f);
  };
  const lit=flash&&m.lit>0;
  if(m===king){
    const calm=m.state==='walk'||m.state==='enter',heavy=time<m.heavyUntil&&(calm||m.state==='rest');
    const pose=heavy?'p_hurt':calm?stroll[Math.floor(time*(m.state==='enter'?6:3))%4]:m.state==='quake'&&m.stage?'p_angry':pharaohPose[m.state]||'p_idle';
    const shake=(m.state==='charge'||m.state==='quake')&&m.timer<.35?Math.sin(time*70)*1.5:0;
    pairImage(slimes,i,false,'shade',m.x,m.y+28,2.5*K.zoom,1.9*K.zoom);
    at(pose,m.x+shake,m.state==='charge'||m.state==='beam'?m.ax<0:m.x>p.x,30,lit?'half':'');return;
  }
  if(m===giant){
    const up=m.state==='slam',left=(up||m.state==='rest'?m.ax:p.x)<m.x;
    const pose=time<m.heavyUntil?'x_hurt':up?'x_lift':m.state==='rest'?(m.timer>G.rest-.5?'x_slam':'x_idle'):prowl[Math.floor(time/.19)%4];
    pairImage(slimes,i,false,'shade',m.x,m.y+27,2.1,1.5);
    at(poses[pose][lit?1:0],m.x+(up?Math.sin(time*63)*1.5:0),left,30);return;
  }
  const look=pose=>poses[pose][lit?3:m.slow?1:m.burn?2:0]||pose;
  pairImage(slimes,i,false,'shade',m.x,m.y+12,m.type==='wolf'?.95:m.state==='under'?.01:.62,.55);
  if(m.type==='wolf'){
    const run=m.state==='ready'||m.state==='dash';
    at(look(m.lit>0?'r_hurt':m.state==='ready'?'r_ready':m.state==='dash'?'r_dash':m.state==='rest'?'r_rest':scuttle[Math.floor(time*12+m.phase)%4]),
      m.x+(m.state==='ready'?Math.sin(time*40+m.phase)*.6:0),run?m.ax<0:m.x>p.x,14);return;
  }
  if(m.type==='archer'){
    const s=m.state,low=s==='rise'||s==='sink',aim=s==='aim',shot=time<m.shotUntil;
    const pose=s==='under'?'n_mound':low?(m.timer>(s==='rise'?.25:.15)===(s==='rise')?'n_mound':'n_dive'):m.lit>0?'n_hurt':aim?'n_aim':shot?'n_shot':sway[Math.floor(time*3.5+m.phase)%4];
    at(s==='under'?pose:poses[pose][lit&&pose==='n_hurt'?3:m.slow?1:m.burn?2:0],m.x,(aim||shot)?m.ax<0:m.x>p.x,17);return;
  }
  const s=m.state,aim=s==='aim',shot=time<m.shotUntil;
  at(look(s==='rise'?'m_rise':m.lit>0?'m_hurt':aim?'m_wind':shot?'m_throw':m.stun?'m_wind':plod[Math.floor(time*4.5+m.phase)%4]),m.x,(aim||shot)?m.ax<0:m.x>p.x,14);
}
// 지금 스테이지의 바닥과 적 그림으로 바꾼다.
let shownStage='forest',view=castle;
function dress(){
  const sets={castle,desert};
  looks.forest||=poses;sets.forest=castle.forest||={layer:slimes,ground};
  const now=sets[stageId],old=sets[shownStage];shownStage=stageId;
  if(old.layer.addMember){old.layer.memberCount=0;old.layer.visible=false;now.layer.visible=true}
  else hidePairs(old.layer,0);
  old.ground.visible=false;now.ground.visible=true;
  for(const q of old.layer.more||[])q.visible=false;
  slimes=now.layer;stormLayers();ground=now.ground;poses=looks[stageId];view=now===desert?desert:castle;
  for(const set of [castle,desert])for(const q of set.extra||[])q.visible=false;
  if(castle.moon)castle.moon.visible=castle.wideMoon.visible=castle.wake.visible=false;
  $('kingName').textContent=(stageId==='forest'?'거대 ':'')+stage.boss;$('kingBar').classList.toggle('half',stageId!=='forest');
  for(const set of [castle,desert])for(const q of [...set.jars||[],...set.shards||[]])q.visible=false;
  for(const q of chips)if(stageId==='desert')q.setTint(0xffcf7a);else q.clearTint();
  field.style.background={castle:'#2e363d',desert:'#8a6039'}[stageId]||'';
}
// 기사단장의 자세. 발바닥은 그림의 y 146(축소 뒤)에 맞춰 두었다.
const captainWalk=['c_walk1','c_pass','c_walk2','c_pass'],soleY=150;
const captainPose={lineup:'c_ready',dash:'c_dash',stuck:'c_stuck',windup:'c_back',slash:'c_slash',rest:'c_rest',call:'c_call'};
function drawCaptain(m,i,flash){
  const calm=m.state==='walk'||m.state==='enter';
  const pose=time<m.heavyUntil&&(calm||m.state==='rest'||m.state==='stuck')?'c_hurt':
    calm?captainWalk[Math.floor(time*(m.state==='enter'?6.5:3))%4]:captainPose[m.state];
  const z=K.zoom,left=calm||m.state==='rest'||m.state==='call'?m.x>p.x:m.ax<0,lit=flash&&m.lit>0,f=lit?2:1;
  const shake=(m.state==='lineup'||m.state==='windup')&&m.timer<.35?Math.sin(time*70)*1.5:0;
  pairImage(slimes,i,false,'shade',m.x,m.y+28,2.6*z,1.9*z);
  pairImage(slimes,i,true,pose+(lit?'Lit':''),m.x+shake,m.y+30-(soleY-80)*z,(left?-z:z)*f/2,z*f/2);
}
function drawBoss(){
  const m=king&&K.knight?king:null,on=m&&!finish?m.state:'',done=m&&!over?1-m.timer/(m.wait||1):0;
  for(const q of castle.paths)q.visible=on==='lineup';
  if(on==='lineup'){
    const a=Math.atan2(m.ay,m.ax),w=2*(m.size+C.radius);
    castle.paths[0].setPosition(m.x,m.y).setRotation(a).setDisplaySize(m.reach+m.size,w).setAlpha(.6);
    castle.paths[1].setPosition(m.x,m.y).setRotation(a).setDisplaySize(Math.max(1,(m.reach+m.size)*done),w).setAlpha(.75);
  }
  castle.half.forEach((q,i)=>{
    q.visible=on==='windup';if(!q.visible)return;
    q.setPosition(m.x,m.y).setRotation(Math.atan2(m.ay,m.ax)).setScale(K.sweep.radius/134*(i?Math.max(.01,done):1));
  });
  castle.trail.visible=on==='slash';
  if(on==='slash')castle.trail.setPosition(m.x,m.y).setRotation(Math.atan2(m.ay,m.ax)).setScale(K.sweep.radius/134).setAlpha(Math.max(0,1-done));
  castle.spots.forEach((q,i)=>{
    const e=castle.beacons[i];q.visible=e.visible=on==='call'&&i<ncalls;if(!q.visible)return;
    q.setPosition(calls[i].x,calls[i].y+10).setDisplaySize(46,30);
    e.setPosition(calls[i].x,calls[i].y+14).setScale(.5,.5*(.25+.75*done)).setAlpha(.35+.6*done);
  });
  // 이긴 뒤: 칼을 내려놓고, 인사하고, 빛이 되어 사라진다.
  const e=castle.captain,bye=!!finish&&!!m;e.visible=bye;
  const t=bye?K.win-finish:0,fade=clamp((t-2.3)/1.1,0,1);
  if(bye){
    const z=K.zoom*.5,name=t<1.1?'c_kneel':t<2?'c_bow':'c_salute';
    if(e.frame.name!==name)e.setFrame(name);
    m.x=m.ay+(m.ax-m.ay)*clamp(t/.6,0,1);
    e.setPosition(m.x,m.y+30-(soleY-80)*K.zoom-fade*10).setScale(z).setFlipX(m.x>p.x).setAlpha(1-fade);
  }
  castle.motes.forEach((q,i)=>{
    const u=(t-1.9-i*.035)/1;q.visible=bye&&u>0&&u<1;if(!q.visible)return;
    q.setPosition(m.x+Math.sin(i*2.4+u*3)*(16+i%5*8),m.y+26-(i*37%110)-u*90).setScale(.5*(.6+i%3*.35)).setAlpha(Math.min(1,u*5)*(1-u));
  });
}
function drawJars(){
  let n=0;
  eachJar(W/2+30,H/2+40,(x,y)=>{if(n<view.jars.length)show(view.jars[n++],x,y-8).setScale(.36)});
  hideTail(view.jars,n);
  const J=stage.jars;
  for(let i=0;i<view.shards.length;i++){
    const img=view.shards[i],k=i%J.shards,q=shards[(i-k)/J.shards];
    img.visible=(i-k)/J.shards<nshard;if(!img.visible)continue;
    const a=TAU*(k+.5)/J.shards,t=q.t;
    img.setPosition(q.x+Math.cos(a)*(8+95*t),q.y-8+Math.sin(a)*(8+70*t)-90*t+330*t*t).setRotation(q.flip*t*(k%2?7:-5)).setScale(.4).setAlpha(Math.min(1,(1-t/J.time)*2));
  }
}
let flySwords,flyTails,flySparks,galeView;
let itemDim,itemInk,itemGlow,itemLit=false,backs,zapStars,zapHeads,surgeImages,tipGlow,bladeImages,bloomImages,gustImages,bubble,blueBox,blueGuide,blueMark,bombHeat,bombImage,bombFuse,bombGuide,bombMark,boomLight,wardImage,boomRings,smokes,tails,hopImages,fxImages,stars,sparks,burnLabels,lootIcons,wind,spins,moons,zaps,lines,alerts,shots;
let kingGuide,kingRing,kingFill,remnant;
let vortex,halo,glint,moon,wideMoon,wake,box,guide,bar,health,warning,fill;
let ground,stones,slimes,arc,chips,foot,hero,blade,labels,ring,knob;
const soldierSteps=['s_walk1','s_walk2','s_walk3','s_walk4'],archSteps=['a_walk1','a_walk2','a_walk3','a_walk4'],giantSteps=['g_walk1','g_idle','g_walk2','g_idle'];
const visibleMobs=[],byY=(a,b)=>a.y-b.y;
function create(){
  game=this.game;camera=this.cameras.main;
  const frames=buildAtlas(this.textures),spots=buildGlow(this.textures);
  const lit=name=>this.add.image(0,0,'glow',name).setScale(.5).setVisible(false);
  const img=name=>this.add.image(0,0,'art',name).setScale(.5).setVisible(false);
  const scale=tileSize/images[1].width;
  ground=this.add.tileSprite(0,0,Math.ceil((C.maxWidth+4)/scale),Math.ceil((C.maxHeight+4)/scale),'forest').setScale(scale).setOrigin(0);
  floorLight=img('fireLight').setBlendMode(Phaser.BlendModes.ADD);
  vortex=img('fireVortex');
  // 같은 그림 묶음의 몸과 그림자를 한 번에 보낸다. Canvas에서는 개별 그림을 재사용한다.
  const batch=game.renderer.gl?.getParameter(game.renderer.gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS)>0 &&
    (game.renderer.gl.drawArraysInstanced||game.renderer.gl.getExtension('ANGLE_instanced_arrays'));
  const pairs=(n,shadow,body)=>batch?this.add.spriteGPULayer('art',2*n):
    pool(n,()=>({shadow:img(shadow),body:img(body)}));
  stones=pairs(C.gems+1,'base','i_gem');
  lootIcons=pool(items.length,()=>img('i_potion'));
  gustImages=pool(gusts.length,()=>lit('gust'));bloomImages=pool(blooms.length,()=>lit('bloom'));
  const galeSide=front=>{
    const box=this.add.container(0,0).setVisible(false),body=pool(galeLayers,()=>lit(front?'galeFront':'galeBack').setOrigin(.5,front?0:1));
    const arcs=pool(galeLayers*3,i=>0).map((_,n)=>{const name='gale'+Math.floor(n/3)+'_'+n%3;return lit(name).setOrigin(galeSpins[name].ox,.5)});
    box.add([...body,...arcs]);return {box,body,arcs};
  };
  galeView=gales.map(()=>{
    const glow=lit('galeFloor'),lines=pool(9,()=>lit('galeLine0')),floor=this.add.container(0,0,[glow,...lines]).setVisible(false);
    return {glow,lines,floor,back:galeSide(false),low:pool(9,()=>lit('leaf1'))};
  });
  slimes=pairs(capacity,'shade','s_idle');
  galeView.forEach(q=>{q.front=galeSide(true);q.high=pool(12,()=>lit('leaf1'));q.ring=lit('galePop')});
  tails=pool(orbit.length+outer.length,()=>lit('skyTail0').setBlendMode(Phaser.BlendModes.ADD));
  spins=pool(orbit.length+outer.length,()=>lit('skyStar'));
  bladeImages=pool(blades.length,()=>lit('pearlBlade'));
  flyTails=pool(flyers.length,()=>img('flyTail').setOrigin(1,.5));
  flySwords=pool(flyers.length,()=>img('flySword'));
  flySparks=pool(flyers.length,()=>img('flySpark'));
  moons=pool(waves.length,()=>img('wave0'));backs=pool(waves.length,()=>lit('back0'));
  wind=img('wind');
  arc=img('slash');
  chips=pool(C.debris,(_,i)=>img(i%2?'lime':'mint').setOrigin(0));
  stars=pool(boltCap,()=>img('star'));
  sparks=pool(capacity,()=>img('spark'));
  hopImages=pool(hops.length*3,()=>img('spark'));
  smokes=pool(B.smoke[0],()=>lit('smoke'));boomLight=lit('heat');wardImage=lit('ward');boomRings=pool(2,()=>lit('boomRing'));
  fxImages=pool(fxs.length,()=>img('fxStar'));
  halo=img('fireVortex');glint=img('glint');
  wake=img('slashWake').setOrigin(1,.5);moon=img('slashMoon').setOrigin(1,.5);
  wideMoon=this.add.image(0,0,'beams','slashMoon').setOrigin(1,.5).setVisible(false);
  bar=img('bar');health=img('health').setOrigin(0,.5);guide=img('guide');
  warning=img('warning');fill=img('fill');
  lines=pool(Math.round(C.stress*(C.archer.test+C.wolf.test)),()=>img('path').setOrigin(0,.5));
  alerts=pool(Math.round(C.stress*C.wolf.test),()=>img('alert'));
  shots=pool(arrows.length,()=>img('i_arrow'));
  itemDim=this.add.graphics();itemGlow={lightPillar:lit('lightPillar'),goldWings:lit('goldWings')};
  foot=img('foot');bladeBack=img('k_sword').setOrigin(.5,.76);lower=img(legs[0]);hero=img('k_idle1');
  blade=img('k_sword').setOrigin(.5,.76);hand=img('k_hc1');
  warm=img('fireLight').setBlendMode(Phaser.BlendModes.ADD);
  // 번개는 검과 몸 위에 그린다.
  const bright=name=>lit(name).setBlendMode(Phaser.BlendModes.ADD);
  zaps=pool(bolts.length,()=>bright('zapShort0').setOrigin(0,.5));zapStars=pool(bolts.length,()=>bright('zapHit'));
  zapHeads=pool(strands.length,()=>bright('zapHead'));surgeImages=pool(surges.length,()=>bright('zapBurst'));tipGlow=bright('zapHit');
  bubble=lit('bubble');bombHeat=lit('heat');bombImage=lit('bomb');bombFuse=lit('fuse');box=img('i_chest');blueBox=lit('blueChest');blueGuide=lit('blueGuide');blueMark=lit('blueChest');bombGuide=lit('bombGuide');bombMark=lit('bomb');
  itemInk=this.add.graphics();
  for(const name of ['healGlow','stoneGlow','safeBubble','itemPotion','itemStone','safe1','gain50'])itemGlow[name]=lit(name);
  burnLabels=pool(embers.length,()=>img(burnKeys[0]));
  labels=pool(C.numbers,()=>pool(6,()=>img(digits[0])));
  kingGuide=img('guide');kingRing=img('warning');kingFill=img('fill');
  remnant=img('b_split');
  ring=img('ring');knob=img('knob');
  resize();new ResizeObserver(resize).observe(main);
  window.addEventListener('resize',resize);
  // 첫 화면에서 모든 칸을 실제로 그린 다음 준비용 그림만 치운다.
  const preview=[...frames.map(([name])=>img(name)),...spots.map(([name])=>lit(name))].map((image,i)=>image.setDisplaySize(3,3).setAlpha(.01)
    .setPosition(p.x+i%24*4,p.y+Math.floor(i/24)*4).setVisible(true));
  this.game.events.once(Phaser.Core.Events.POST_RENDER,()=>{
    for(const image of preview)image.destroy();
    $('ultimate').classList.remove('preparing','ready','pulse');
    for(const id of ['notice','burstTitle']){$(id).textContent='';$(id).classList.remove('preparing')}
    for(const id of ['kingBar','veil'])$(id).classList.remove('preparing');
    $('veil').inert=false;$('options').hidden=false;
    $('ultimate').inert=false;
    artReady=true;resetMeter();$('start').hidden=!waiting;window.loadDone?.();setTimeout(loadStorm,300);
  });
  resetMeter();draw();
  if(stones.addMember)stones.addMember({frame:'i_gem',x:p.x,y:p.y,alpha:.01,scaleX:.02,scaleY:.02});
}
function show(img,x,y){return img.setVisible(true).setPosition(x,y)}
const member={frame:'',x:0,y:0,scaleX:1,scaleY:1};
function pairImage(list,i,body,frame,x,y,sx,sy=sx){
  if(!list.addMember){
    paint(body?list[i].body:list[i].shadow,frame,x,y).setScale(Math.abs(sx),sy).setFlipX(sx<0);
    return;
  }
  member.frame=frame;member.x=x;member.y=y;member.scaleX=sx;member.scaleY=sy;
  list.addMember(member);
}
function hidePairs(list,n){
  if(list.addMember)return;
  for(let i=n;i<list.length&&list[i].body.visible;i++){
    list[i].body.visible=list[i].shadow.visible=false;
  }
}
function hideTail(list,n){
  for(let i=n;i<list.length&&list[i].visible;i++)list[i].visible=false;
}
function paint(img,name,x,y){
  if(img.frame.name!==name)img.setFrame(name);
  return show(img,x,y);
}
// ── 그린 돌개바람 ─────────────────────────────
// 그림(fx.js)은 첫 화면이 뜬 뒤에 따로 읽는다. 아직 못 읽었으면 아래의 코드 그림으로 그린다. 규칙에는 손대지 않는다.
let storm=null,stormAsked=false;
// glass 기둥이 비치는 정도, bits 함께 도는 돌과 나뭇잎, dust 발치의 먼지, sparks 맞은 적의 불꽃
const stormLook={glass:.85,bits:14,dust:7,sparks:14};
const stormCut=(kind,n)=>kind==='flow'?[n%4*302,(n>>2)*302,300,300]:kind==='floor'?[n%4*258,1210+(n>>2)*178,256,176]:[1212+n%8*98,(n>>3)*98,96,96];
// 그림 파일 하나를 읽어 캔버스로 푼다
async function readArt(key,file){
  if(!window[key])await new Promise((resolve,reject)=>{
    const el=document.createElement('script');el.onload=resolve;
    el.onerror=()=>{el.remove();reject(Error('스킬 그림을 받지 못했어요'))};
    el.src=file+version;document.head.appendChild(el);
  });
  const {page:data,frames}=window[key];window[key]=null;
  return {sheet:await unpack(data),frames};
}
async function unpack(data){
  let page;
  // 덩어리로 넘겨 뒤에서 풀게 하면 화면이 덜 멎는다. 안 되는 기기에서는 보통 그림으로 읽는다.
  try{
    const raw=atob(data.slice(data.indexOf(',')+1)),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
    page=await createImageBitmap(new Blob([bytes],{type:'image/webp'}));
  }catch{page=new Image();page.src=data;await page.decode()}
  // 바로 올리면 기기에 따라 위아래가 뒤집히므로 캔버스에 한 번 옮긴다
  const sheet=document.createElement('canvas');sheet.width=page.width;sheet.height=page.height;sheet.getContext('2d').drawImage(page,0,0);page.close?.();
  return sheet;
}
// 첫 화면이 뜬 뒤 차례로 읽는다: 돌개바람(fx.js) → 베기와 번개(fx2.js, 불꽃 그림은 fx.js 것을 쓴다)
async function loadStorm(){
  if(stormAsked||storm&&skillArt)return;
  stormAsked=true;
  try{
    if(!storm)buildStorm((await readArt('FX_ART','fx.js')).sheet);
    const {sheet,frames}=await readArt('FX2_ART','fx2.js');buildSkills(sheet,frames);
  }catch(error){console.warn(error)}
  stormAsked=false;
}
let skillArt=null;
function buildSkills(page,frames){
  const scene=game.scene.scenes[0],kids=scene.children,tex=scene.textures.addImage('fx2',page);
  for(const k in frames)tex.add(k,0,...frames[k]);
  const put=(ref,name,key='fx2')=>{const q=scene.add.image(0,0,key,name).setVisible(false);kids.moveBelow(q,ref);return q};
  const low=galeView[0].floor,top=zaps[0];
  skillArt={
    ground:pool(16,()=>put(low,'zap12')),cut:put(top,'cut0'),
    bolts:pool(bolts.length,()=>put(top,'bolt0').setOrigin(0,.5)),hits:pool(marks.length,()=>put(top,'zap0')),
    glow:put(top,'galeFloor','glow').setTint(0x46b4ff),tip:put(top,'zap1'),
    bursts:pool(surges.length,()=>put(top,'zap0')),sparks:pool(marks.length,()=>put(top,'bit24','fx'))
  };
  hideTail(zaps,0);hideTail(zapHeads,0);hideTail(zapStars,0);hideTail(surgeImages,0);tipGlow.visible=false;
}
function drawSkills(flash,progress){
  const A=skillArt,light=flash?1:.55;
  // 기본 베기: 자랐다가 꼬리부터 사라지는 강철빛 칼자국. 불·얼음 베기는 전 그림 그대로.
  A.cut.visible=swing>0&&swingFrame==='slash';
  if(A.cut.visible){
    arc.visible=false;
    paint(A.cut,'cut'+Math.min(5,Math.floor(progress*6.6)),p.x,p.y).setRotation(angle).setFlipY(cutFace<0).setScale(cuts.slash.range/138).setAlpha(flash?1:.7);
  }
  let nh=0,low=0,ns=0;
  for(let i=0;i<nmark;i++){
    const q=marks[i],u=q.t/markLife[q.kind],big=q.m.size>20?1.5:1;
    if(q.kind==='slash'){paint(A.sparks[ns++],'bit'+(24+Math.floor(u*7)),q.x,q.y-8).setScale(.5*big).setRotation(q.id%7).setAlpha(light);continue}
    if(q.kind==='sun'){if(!lowFx)paint(A.sparks[ns++],'bit'+(24+Math.floor(u*7)),q.x,q.y-10).setScale(.72*big).setRotation(q.id%7).setAlpha(light);continue}
    // 번개: 터짐은 짧게, 몸을 감싼 전기는 조금 더 남는다
    if(q.t<.2&&nh<A.hits.length)paint(A.hits[nh++],'zap'+Math.floor(q.t/.2*7),q.x,q.y-6).setScale(.5*big).setRotation(q.id%6).setAlpha(light);
    if(q.t>.06&&nh<A.hits.length)paint(A.hits[nh++],'zap'+(8+Math.min(3,Math.floor(u*4))),q.x,q.y-6).setScale((q.id%2?-.5:.5)*big,.5*big).setRotation(0).setAlpha(light*(1-u*u));
    if(!lowFx&&low<A.ground.length)paint(A.ground[low++],'zap'+(12+Math.min(3,Math.floor(u*4))),q.x,q.y+12).setScale(.5*big).setAlpha(light*(1-u));
  }
  hideTail(A.hits,nh);hideTail(A.ground,low);hideTail(A.sparks,ns);
  paintZaps(flash);
}
function paintZaps(flash){
  const A=skillArt,a=S.bolt,tick=Math.floor(time*(flash?16:7)),light=flash?1:.6;let near=0,nb=0;
  for(let i=0;i<nl;i++){
    const q=bolts[i],first=!q.hop,x=first?tipX:q.x,y=first?tipY:q.y-6,u=q.done?1:clamp(q.t/a.step,.15,1),old=q.done?clamp((q.t-a.step)/q.long,0,1):0;
    const ex=q.endX-x,ey=q.endY-6-y,d=Math.hypot(ex,ey)*u;
    if(first)near=Math.max(near,1-old);
    paint(A.bolts[i],'bolt'+(q.seed+tick)%8,x,y).setRotation(Math.atan2(ey,ex)).setDisplaySize(Math.max(8,d),clamp(d*.3,24,46)*(first?1.25:1)*(1-q.hop*.06)*(1-.45*old)).setFlipY(!!(q.seed+tick&8)).setAlpha(light*(1-old**2));
  }
  hideTail(A.bolts,nl);
  const ready=skills.bolt&&!over&&!finish?clamp(1-boltCD/.28,0,1):0,glow=rising||over||finish?0:Math.max(near,ready);
  A.glow.visible=A.tip.visible=glow>.02;
  if(glow>.02){
    show(A.glow,tipX,tipY).setDisplaySize(46*glow,46*glow).setAlpha(.7*glow*light);
    paint(A.tip,'zap'+(1+tick%2),tipX,tipY).setScale(.2+.16*glow).setRotation(tick*1.9).setAlpha(glow*light);
  }
  // 반짝 번개 덤: 줄기 끝의 큰 터짐
  for(let i=0;i<nsurge;i++){
    const q=surges[i],v=(q.t-Y.bolt.wait)/Y.bolt.show,d=Y.bolt.radius*2.3;
    if(v>0&&v<1)paint(A.bursts[nb++],'zap'+Math.min(7,Math.floor(v*8)),q.x,q.y-4).setDisplaySize(d,d).setRotation(q.turn).setAlpha(flash?1:.5);
  }
  hideTail(A.bursts,nb);
}
function buildStorm(page){
  const scene=game.scene.scenes[0],kids=scene.children,sheet=scene.textures.addImage('fx',page);
  for(const [kind,n] of [['flow',16],['floor',8],['bit',32]])for(let i=0;i<n;i++)sheet.add(kind+i,0,...stormCut(kind,i));
  const low=galeView[0].floor,top=galeView[0].front.box;
  const put=(ref,name,key='fx')=>{const q=scene.add.image(0,0,key,name).setVisible(false);kids.moveBelow(q,ref);return q};
  const sets=gales.map(()=>({
    dark:put(low,'galeFloor','glow').setTint(0x03161c),light:put(low,'galeFloor','glow').setTint(0x7dffd0),
    wave:put(low,'floor0'),dust:pool(stormLook.dust,()=>put(low,'bit16'))
  }));
  for(const q of sets){q.back=pool(stormLook.bits,()=>put(top,'bit0'));q.body=put(top,'flow0').setOrigin(.5,.905);q.front=pool(stormLook.bits,()=>put(top,'bit0'))}
  const late={sparks:pool(stormLook.sparks,()=>put(top,'bit24')),pops:gales.map(()=>({wave:put(top,'floor0').setTint(0xffefb0),flash:put(top,'bit24'),bits:pool(12,()=>put(top,'bit0')),dust:pool(6,()=>put(top,'bit16'))}))};
  storm={kids,scene,top,sets,...late,all:[...sets.flatMap(q=>[q.dark,q.light,q.wave,...q.dust,...q.back,q.body,...q.front]),...late.sparks,...late.pops.flatMap(q=>[q.wave,q.flash,...q.bits,...q.dust])]};
  for(const v of galeView){v.floor.visible=v.back.box.visible=v.front.box.visible=v.ring.visible=false;for(const q of [...v.low,...v.high])q.visible=false}
  const c=icons.gale.getContext('2d');c.save();c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,44,44);oval(c,'#03161c66',22,39,15,4);c.drawImage(page,...stormCut('flow',4),0,0,44,44);c.restore();
  stormLayers();
}
// 적 묶음을 셋으로 나눈다: 기둥 뒤의 적 → 기둥 → 기둥 앞의 적. 모인 적이 기둥에 가려지지 않는다.
function stormLayers(){
  if(!storm||!slimes.addMember||slimes.more)return;
  slimes.more=[storm.sets[1]?.back[0]||storm.top,storm.sparks[0]].map(ref=>{
    const layer=storm.scene.add.spriteGPULayer(stageId==='forest'?'art':stageId,2*capacity+80);
    layer.visible=false;storm.kids.moveBelow(layer,ref);return layer;
  });
}
const stormsNow=()=>gales.filter(q=>q.t>=S.gale.born&&q.t<S.gale.born+S.gale.life+S.gale.fade).sort(byY);
function drawStorms(flash){
  const a=S.gale,light=flash?1:.45;
  for(const q of storm.all)q.visible=false;
  const bit=(img,row,n,x,y,size,alpha,turn=0)=>{if(alpha>.01)paint(img,'bit'+(row*8+n),x,y).setScale(size/96).setAlpha(alpha).setRotation(turn)};
  const wave=(img,u,x,y,far,alpha)=>{if(u>=0&&u<1)paint(img,'floor'+Math.floor(u*8),x,y).setScale(far*2.05/256).setAlpha(alpha)};
  let used=0;
  stormsNow().forEach((q,k)=>{
    const v=storm.sets[k],far=a.range[q.rank],age=q.t-a.born,left=a.life+a.fade-age,n=gales.indexOf(q),t=time+n*.6;
    const size=(.9+far/300)*.86,grow=1-(1-clamp(age/.3,0,1))**3,fade=clamp(age/.2,0,1)*clamp(left/.3,0,1),x=q.x,y=q.y+6;
    const [ax,ay]=galeAt(q,age-.05),[bx,by]=galeAt(q,age+.05),full=TAU*a.orbit[0]/a.life*.1/(1-a.ease),tilt=-a.lean*(bx-ax)/full,tall=1+.07*(by-ay)/full;
    show(v.dark,x,y-2).setDisplaySize(far*1.9,far*1.24).setAlpha(.62*fade);
    show(v.light,x,y-2).setDisplaySize(far*1.1,far*.6).setAlpha(.34*fade*light);
    // 처음 한 번 크게 퍼지고, 그 뒤로는 낮게 돈다
    if(age<.62)wave(v.wave,age/.62,x,y-6,far,clamp(left/.2,0,1));else wave(v.wave,age/.62%1,x,y-6,far*.78,.5*clamp(left/.2,0,1));
    v.dust.forEach((e,i)=>{
      const u=(age*1.25+i/v.dust.length)%1,b=i*2.4,d=10+u*far*.5;if(lowFx&&i%2||age<u/1.25-.02)return;
      const [sx,sy]=galeAt(q,age-u/1.25);
      bit(e,2,Math.floor(u*7),sx+Math.cos(b+u)*d,sy+4+Math.sin(b+u)*d*.5-u*7,24+u*10,.62*fade);
    });
    paint(v.body,'flow'+(age<.09?0:age<.18?1:left<.13?3:left<.26?2:4+Math.floor(t*24)%12),x,y).setScale(size/2,size/2*tall).setRotation(tilt).setAlpha(clamp(age/.08,0,1)*stormLook.glass);
    for(let i=0;i<stormLook.bits;i++){
      if(lowFx&&i%3)continue;
      const u=(i*.271+t*(.34+i%3*.08))%1,b=t*(8-3.2*u)+i*2.4,r=(13+42*u**1.1)*size*1.06,z=Math.sin(b),near=z>0,leaf=i%2;
      bit((near?v.front:v.back)[i],leaf,i*3%8,x+Math.cos(b)*r+tilt*u*98*size,y-u*98*size*(.3+.7*grow)+z*r*.33,(leaf?17:i%4?11:17)*(near?1:.82),
        clamp(age/.12,0,1)*clamp(left/.28,0,1)*Math.sin(Math.min(1,u*6)*Math.PI/2)*(1-u**4)*(near?1:.75),b*.8+i);
    }
    // 맞은 적에게 작은 불꽃
    const hitAge=age%a.tick/.26;
    if(age>a.tick&&age<a.life&&hitAge<1&&!lowFx)for(let i=0;i<count&&used<storm.sparks.length;i++){
      const m=mobs[i];if(m.gale===n+1&&(m.slot+Math.floor(age/a.tick))%2)bit(storm.sparks[used++],3,Math.floor(hitAge*7),m.x+Math.sin(m.slot*9)*7,m.y-8,38,light,m.slot);
    }
  });
  gales.forEach((q,n)=>{
    // 생길 자리를 먼저 알려 주는 작은 바람
    if(q.t>=0&&q.t<a.born){
      const v=storm.sets[storm.sets.length-1-n],u=clamp(q.t/.25,0,1);
      paint(v.wave,'floor0',q.x,q.y+4).setScale(.35+.25*u).setAlpha(.85*u);
      for(let i=0;i<3;i++)bit(v.dust[i],2,1+Math.floor(q.t*8)%3,q.x+Math.cos(q.t*9+i*2.1)*17*u,q.y+4+Math.sin(q.t*9+i*2.1)*8*u,18,.6*u);
    }
    if(q.pop<=0)return;
    // 반짝이는 돌개바람: 사라지며 펑
    const v=storm.pops[n],u=1-q.pop/a.pop[2],far=a.range[q.rank]+8,wide=1-(1-clamp(u*1.5,0,1))**3;
    paint(v.wave,'floor'+Math.min(6,1+Math.floor(u*6)),q.x,q.y).setScale(far*2.3/256*(.35+.65*wide)).setAlpha(Math.min(1,(1-u)*2)*light);
    bit(v.flash,3,Math.min(6,1+Math.floor(u*6)),q.x,q.y-16,far*1.5,light*Math.min(1,(1-u)*2.5),.4);
    v.bits.forEach((e,i)=>{if(lowFx&&i%2)return;const b=i*TAU/12+.2,d=far*(.2+.9*wide);bit(e,i%2,i*3%8,q.x+Math.cos(b)*d,q.y-6+Math.sin(b)*d*.72-Math.sin(u*Math.PI)*22,i%2?19:16,Math.min(1,(1-u)*2),b+u*7)});
    v.dust.forEach((e,i)=>{const b=i*TAU/6+.6,d=far*.75*wide;bit(e,2,Math.min(6,1+Math.floor(u*6)),q.x+Math.cos(b)*d,q.y+Math.sin(b)*d*.6,40,.7*(1-u))});
  });
}
function drawGales(flash){
  if(storm)return drawStorms(flash);
  gales.forEach((q,n)=>{
    const a=S.gale,v=galeView[n],on=q.t>=0,age=q.t-a.born,fade=on?clamp(age/.25,0,1)*(1-clamp((age-a.life)/a.fade,0,1)):0;
    const live=on&&age>=0&&fade>0,early=on&&age<0,far=a.range[q.rank],t=time+n*.6;
    const start=early?clamp(q.t/.25,0,1):.35+.65*(1-(1-clamp(age/.3,0,1))**3),size=(.9+far/300)/galeSize*start;
    v.floor.visible=live;v.back.box.visible=v.front.box.visible=live||early;
    if(live){
      v.floor.setPosition(q.x,q.y+4).setScale(far/90,far/90*.72);
      v.glow.setVisible(true).setDisplaySize(170,160).setAlpha(.16*fade);
      v.lines.forEach((e,i)=>{
        const u=(t*.75+i/3)%1;e.visible=!lowFx||i%2===0;if(!e.visible)return;
        const n=Math.floor(u*12),name='galeLine'+n,long=v=>90*(1-v)**.85+9;if(e.frame.name!==name)e.setFrame(name);
        e.setScale(long(u)/long(n/12)).setRotation(i*TAU/9+t*1.5+u*3.4).setAlpha(.75*fade*Math.sin(u*Math.PI));
      });
    }
    if(live||early){
      for(const front of [false,true]){
        const side=front?v.front:v.back;side.box.setPosition(q.x,q.y+6).setScale(size,size*.34);
        for(let i=0;i<galeLayers;i++){
          const u=i/(galeLayers-1),x=Math.sin(t*3.1+u*3.4)*5*u*galeSize,y=-u*galeTall*galeSize/.34,skip=early?i!==5:lowFx&&i%2>0,turn=early?t*14:t*(9-3.2*u)+i*1.9;
          side.body[i].visible=!skip&&!early&&!lowFx;
          if(side.body[i].visible)side.body[i].setPosition(x,y).setScale(galeWide(u)/80).setAlpha(fade*(front?.2:.3));
          for(let k=0;k<3;k++){
            const e=side.arcs[i*3+k],mid=turn+k*TAU/3+galeSpins['gale'+i+'_'+k].mid;
            e.visible=!skip&&(Math.sin(mid)>0)===front;
            if(e.visible)e.setPosition(early?0:x,early?0:y).setRotation(mid).setAlpha(early?.8*start:fade*(front?1:.6));
          }
        }
      }
    }
    const pop=q.pop>0?1-q.pop/a.pop[2]:-1;
    v.ring.visible=pop>=0;
    const wide=1-(1-clamp(pop*1.5,0,1))**3;
    if(pop>=0)v.ring.setPosition(q.x,q.y-6).setScale(.5*(far+8)/98*Math.max(.05,wide)).setAlpha((1-pop)*(flash?1:.45));
    v.high.forEach((e,i)=>{
      if(pop>=0){
        const b=i*TAU/12+.2,d=(far+8)*(.35+.75*wide);
        paint(e,i%2?'leaf1':'leaf2',q.x+Math.cos(b)*d,q.y-6+Math.sin(b)*d*.72).setRotation(b+pop*5).setAlpha(1-pop);return;
      }
      e.visible=false;if(v.low[i])v.low[i].visible=false;
      if(!live||i>=9||lowFx&&i%2)return;
      const u=(i*.37+t*.42)%1,b=t*(7-2*u)+i*2.4,z=size*galeSize,w=(14+34*u**1.2)*z;
      paint(Math.sin(b)>0?e:v.low[i],i%3?'leaf1':'leaf0',q.x+Math.cos(b)*w+Math.sin(t*3.1+u*3.4)*5*u*z,q.y+6-u*galeTall*z+Math.sin(b)*w*.34)
        .setRotation(b*1.7+i).setAlpha(fade*(1-u*.5)*Math.min(1,u*8));
    });
    if(pop>=0)hideTail(v.low,0);
  });
}
// 태양의 검: 강철 날의 큰 검, 금빛 불꽃 꼬리, 바닥의 둥근 빛과 빛줄기, 먼지
function buildSun(scene,kids,page){
  const tex=scene.textures.addImage('sunArt',page),F=window.DESERT_SUN.frames;
  for(const k in F)tex.add(k,0,...F[k]);
  scene.textures.addCanvas('sunRays',sprite(256,256,g=>{
    g.translate(128,128);
    for(let i=0;i<14;i++){
      const a=i*TAU/14,w=i%2 ? .05 : .09,far=i%2?96:126,l=g.createRadialGradient(0,0,14,0,0,far);
      l.addColorStop(0,'#fff3b8d0');l.addColorStop(.4,'#ffc94a80');l.addColorStop(1,'#ff9a1e00');
      g.fillStyle=l;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-w)*far,Math.sin(a-w)*far);g.lineTo(Math.cos(a+w)*far,Math.sin(a+w)*far);g.fill();
    }
  }));
  const put=(ref,name,key='sunArt')=>{const q=scene.add.image(0,0,key,name).setVisible(false);kids.moveBelow(q,ref);return q};
  const low=galeView[0].floor,top=zaps[0],dim=scene.add.rectangle(0,0,C.maxWidth+80,C.maxHeight+80,0x180a24).setVisible(false);kids.moveBelow(dim,low);
  const A=desert.sword={page,cut:F.sword,dim,shade:put(low,'galeFloor','glow').setTint(0x1a0c04),warm:put(low,'galeFloor','glow').setTint(0xffb43c),ring:put(low,'sun0'),
    rays:put(low,undefined,'sunRays'),halo:put(low,'galeFloor','glow').setTint(0xffe9a0).setBlendMode(Phaser.BlendModes.ADD),
    tail:put(top,'tail0'),ghosts:pool(2,()=>put(top,'sword').setOrigin(.02,.5)),sword:put(top,'sword').setOrigin(.02,.5),dust:[]};
  A.all=[dim,A.shade,A.warm,A.ring,A.rays,A.halo,A.tail,...A.ghosts,A.sword];A.put=put;
}
function drawSun(flash){
  const q=beam,A=desert.sword,Z=U.sun,light=flash?1:.55,on=q.sun&&(q.wind>0||q.t>0||q.fade>0)&&!over;
  for(const e of A.all)e.visible=false;
  for(let i=0;i<grains.length;i++){
    const e=desert.grains[i],g=grains[i];e.visible=i<ngrain;
    if(i<ngrain)e.setPosition(g.x,g.y).setScale(.45+.2*(i%3)).setAlpha(Math.min(1,2*(1-g.t/Z.grain)));
  }
  if(!on)return;
  // 먼지 그림은 돌개바람 파일(fx.js)에 있다. 아직 못 읽었으면 먼지만 빠진다.
  if(storm&&!A.dust.length){A.dust=pool(18,()=>A.put(zaps[0],'bit16','fx').setTint(0xffe2ac));A.all.push(...A.dust);desert.extra.push(...A.dust)}
  // 칼자루는 기사 바로 밖, 칼끝은 reach 에 닿는다
  const wind=q.wind>0,up=wind?1-(q.wind/U.charge)**3:1,gone=wind||q.t>0?1:q.fade/Z.fade,a=(wind?0:q.t>0?q.swept:TAU)-Math.PI/2;
  const y=p.y-8,hold=30,size=Math.max(.05,(q.reach-hold)/620*(wind?.35+.65*up:1)),far=q.reach*up;
  const blade=(img,b,alpha)=>show(img,p.x+Math.cos(b)*hold,y+Math.sin(b)*hold).setRotation(b).setScale(size,size*1.25).setAlpha(alpha);
  A.dim.setVisible(true).setPosition(p.x,p.y).setAlpha((flash?.34:.2)*(wind?up:gone));
  show(A.shade,p.x,p.y+6).setDisplaySize(far*1.5,far*.9).setAlpha(.4*gone);
  show(A.warm,p.x,p.y+6).setDisplaySize(far*2.2,far*1.5).setAlpha(.4*gone*light);
  show(A.rays,p.x,y).setDisplaySize(far*2,far*2).setRotation(time*.5).setAlpha((wind?up:.7)*gone*light);
  if(wind)show(A.halo,p.x,y+4).setDisplaySize(150*up,150*up).setAlpha(.55*up*light);
  else{
    const age=q.t>0?Z.turn-q.t:Z.turn+Z.fade-q.fade;
    paint(A.ring,'sun'+Math.min(7,Math.floor(age/(Z.turn+Z.fade)*8)),p.x,p.y+4).setDisplaySize(q.reach*2.25,q.reach*2.25).setAlpha(.95*Math.min(1,gone*1.6));
    let k=-1;while(k<3&&q.swept>=[.7,1.35,2,2.6][k+1]*.8)k++;
    if(k>=0)paint(A.tail,'tail'+k,p.x,y).setRotation(a).setScale(q.reach/252).setAlpha((flash?1:.7)*gone);
    if(q.t>0&&q.swept>.5)A.ghosts.forEach((e,i)=>blade(e,a-.13*(i+1),.34-.14*i));
    A.dust.forEach((e,i)=>{
      if(lowFx&&i%2)return;
      const b=TAU*i/A.dust.length+.3,v=(age-Z.turn*(.5-Math.cos(b/2)/2))/.5,d=q.reach*(.72+.34*v),c=b-Math.PI/2;
      if(v>0&&v<1)paint(e,'bit'+(16+Math.floor(v*7)),p.x+Math.cos(c)*d,y+10+Math.sin(c)*d-v*10).setScale(.62+.3*v).setAlpha(.85*(1-v*v));
    });
  }
  blade(A.sword,a,wind?Math.min(1,up*1.6):gone);
}
function drawMagic(flash){
  const s=skills.spin-1,a=evolved?V:S.spin,n=s<0||over||finish&&K.knight?0:evolved?V.count:a.count[s];
  const t=C.evolution-busyTime,burst=busyTime&&t>=C.gather;
  const u=clamp((t-C.gather)/(C.evolution-C.gather),0,1);
  const radius=orbitRadius()*(busyTime?burst?1-(1-u)**3:1-t/C.gather:1);
  const phase=orbitAngle+(busyTime?t*9:0);
  vortex.visible=!!(n&&evolved&&!busyTime&&!lowFx);
  if(vortex.visible)paint(vortex,evolved==='fire'?'fireVortex':'iceVortex',p.x,p.y)
    .setRotation(-phase).setDisplaySize(radius*2,radius*2).setAlpha(.7);
  halo.visible=!!burst;
  if(burst)paint(halo,evolved==='fire'?'fireRing':'iceRing',p.x,p.y)
    .setRotation(phase).setDisplaySize(2*radius,2*radius).setAlpha(1-u*u);
  glint.visible=!!(flash&&(beam.wind||burst&&u<.5));
  if(glint.visible)show(glint,p.x,p.y-(beam.wind?42:0)).setScale(beam.wind ? .56 :2.2)
    .setAlpha(beam.wind?1-beam.wind/U.charge:1-2*u);
  // 표창은 제자리에서 빠르게 돌며 기사 둘레를 돈다. 꼬리를 먼저 모두 깔고 표창을 그 위에 그린다.
  const own=(orbitAngle*S.spin.period+(busyTime?t:0)*TAU)*S.spin.whirl*(evolved?V.period/S.spin.period:1);
  const kind=evolved||'sky',far=radius+Y.spin.out,no=n&&shiny.spin?outer.length:0;
  for(let i=0;i<n+no;i++){
    const lit=i>=n,ang=lit?outerAngle+TAU*(i-n)/no:phase+TAU*i/n,reach=lit?far:radius;
    const name=lit?'pearlTail':evolved?kind+'Tail':'skyTail'+s,q=ribbons[name],size=lit?Y.spin.size:evolved?V.size:a.size[s];
    paint(tails[i],name,p.x,p.y).setOrigin(q.x,q.y).setRotation(ang-q.head).setScale(.5*reach/q.radius).setAlpha(flash?1:.7);
    paint(spins[i],lit?'pearlStar':kind+'Star',p.x+Math.cos(ang)*reach,p.y+Math.sin(ang)*reach)
      .setRotation(lit?-own:own).setScale(size/116,(lit?-1:1)*size/116).setAlpha(flash?1:.85);
  }
  hideTail(tails,n+no);hideTail(spins,n+no);
  const nf=skills.fly&&!over?S.fly.count[power('fly')]:0;
  for(let i=0;i<nf;i++){
    const q=flyers[i],home=q.stage==='home',z=.4+.04*(skills.fly-1);
    paint(flySwords[i],'flySword',q.x,q.y+(home?2*Math.sin(time*4+i*2):0)).setScale(home?z*.8:z)
      .setRotation(home?look*[1.1,1.55,.65,2,.15,-.25][i]:q.angle+Math.PI/2).setAlpha(home ? .8 :flash?1:.85);
    flyTails[i].visible=!home;
    if(!home)paint(flyTails[i],'flyTail',q.x,q.y).setRotation(q.angle)
      .setDisplaySize(Math.max(8,Math.min(lowFx?50:110,Math.hypot(q.x-q.fromX,q.y-q.fromY))),20).setAlpha(.9);
    flySparks[i].visible=q.spark>0;
    if(q.spark>0)paint(flySparks[i],'flySpark',q.sparkX,q.sparkY).setScale(q.burst?4.2-q.spark*11:1.25-q.spark*2.5).setAlpha(Math.min(1,q.spark*8)*(q.burst ? .8 : 1));
  }
  hideTail(flySparks,nf);  hideTail(flySwords,nf);hideTail(flyTails,nf);
  const q=beam;
  moon.visible=q.t>0&&!q.big;wideMoon.visible=q.t>0&&q.big;wake.visible=!lowFx&&!!(q.t||q.fade);
  if(!q.sun&&(wake.visible||q.t>0)){
    const x=q.x+q.c*q.front,y=q.y+q.s*q.front;
    if(wake.visible)paint(wake,q.wake,x,y).setRotation(q.a).setDisplaySize(Math.max(1,q.front+q.length),q.width*2)
      .setAlpha(.58*(q.t?1:q.fade/U.trail));
    if(q.t)paint(q.big?wideMoon:moon,q.moon,x,y).setRotation(q.a).setDisplaySize(94*q.width/U.width,q.width*2).setAlpha(flash ? .82 :.61);
  }
  if(q.sun)moon.visible=wideMoon.visible=wake.visible=false;
  if(desert.sword)drawSun(flash);
  if(castle.moon){
    const on=!!q.cross,x=q.x-q.s*q.front*q.other/q.length,y=q.y+q.c*q.front*q.other/q.length;
    castle.wake.visible=on&&wake.visible;castle.moon.visible=on&&q.t>0&&!q.big;castle.wideMoon.visible=on&&q.t>0&&q.big;
    if(castle.wake.visible)paint(castle.wake,q.wake,x,y).setRotation(q.a+Math.PI/2)
      .setDisplaySize(Math.max(1,(q.front/q.length+1)*q.other),q.width*2).setAlpha(.58*(q.t?1:q.fade/U.trail));
    if(on&&q.t)paint(q.big?castle.wideMoon:castle.moon,q.moon,x,y).setRotation(q.a+Math.PI/2)
      .setDisplaySize(94*q.width/U.width,q.width*2).setAlpha(flash ? .82 :.61);
  }
  for(let i=0;i<nw;i++){
    const q=waves[i],home=!!q.back,moon=home?backs[i]:moons[i];(home?moons:backs)[i].visible=false;
    paint(moon,home?'back'+q.rank:frameKeys.wave[q.rank],q.x,q.y).setRotation(q.angle).setScale(.5).setAlpha(.92);
  }
  for(let i=nw;i<waves.length;i++)moons[i].visible=backs[i].visible=false;
  for(let i=0;i<nblade;i++){const q=blades[i];show(bladeImages[i],q.x,q.y).setScale(1).setRotation(q.angle).setAlpha(Math.min(1,q.t*6))}
  hideTail(bladeImages,nblade);
  for(let i=0;i<nbloom;i++){
    const q=blooms[i],u=q.t/Y.ice.life,d=2*Y.ice.radius*(.35+.65*(1-(1-u)**3));
    show(bloomImages[i],q.x,q.y).setDisplaySize(d,d).setRotation(u*.4).setAlpha((flash?.6:.4)*Math.min(1,2*(1-u)));
  }
  hideTail(bloomImages,nbloom);
  for(let i=0;i<ngust;i++){const q=gusts[i];show(gustImages[i],q.x,q.y).setRotation(q.angle).setAlpha(.55*Math.min(1,q.t/Y.boots.life*1.6))}
  hideTail(gustImages,ngust);
  const guarded=shiny.ring&&skills.ring&&shield<=0&&!over&&!finish;
  bubble.visible=!!(guarded||broke>0);
  if(bubble.visible){
    const u=broke>0?1-broke/Y.ring.show:0;
    show(bubble,p.x,p.y-10).setDisplaySize(74+u*56,74+u*56).setAlpha(broke>0?.9*(1-u):.8);
  }
  wind.visible=moving&&skills.boots>0;
  if(wind.visible){
    const d=20+skills.boots*4+Math.sin(stride)*5;
    wind.setPosition(p.x-Math.cos(heading)*d,p.y+15-Math.sin(heading)*d)
      .setRotation(heading).setScale(.26+.1*skills.boots).setAlpha(.35+.18*skills.boots);
  }
}
function drawBomb(){
  const on=bomb.active&&!finish,far=on&&!inside(bomb);
  bombHeat.visible=bombImage.visible=bombFuse.visible=on;bombGuide.visible=bombMark.visible=far;
  if(on){
    const beat=.5+.5*Math.sin(time*6),y=bomb.y-9+Math.sin(time*4)*2;
    show(bombHeat,bomb.x,bomb.y+6).setDisplaySize(86+14*beat,46+8*beat).setAlpha(.45+.25*beat);
    show(bombImage,bomb.x,y).setScale(.5+.02*beat);
    show(bombFuse,bomb.x+17,y-18).setScale(.38+.16*beat).setRotation(time*5);
  }
  if(far){
    // 상자 화살표와 겹치지 않게 한 칸 안쪽에 놓는다.
    const x=bomb.x-p.x,y=bomb.y-p.y,f=Math.min((W/2-58)/Math.abs(x),(H/2-(y<0?198:125))/Math.abs(y)),a=Math.atan2(y,x),z=1+.12*Math.sin(time*6);
    show(bombGuide,p.x+x*f,p.y+y*f).setRotation(a).setScale(.65*z);
    show(bombMark,p.x+x*f-Math.cos(a)*29,p.y+y*f-Math.sin(a)*29).setScale(.36);
  }
  const t=blast.t,live=t<B.show,flash=$('flash').checked,span=Math.hypot(W,H),n=live?B.smoke[lowFx?1:0]:0;
  boomLight.visible=live&&t<.3;
  if(boomLight.visible){const u=t/.3;show(boomLight,blast.x,blast.y).setDisplaySize(span*(.5+.9*u),span*(.5+.9*u)).setAlpha((flash?.9:.25)*(1-u))}
  boomRings.forEach((e,i)=>{
    const u=(t-i*.11)/.5;e.visible=live&&u>0&&u<1;
    if(e.visible){const d=40+span*1.25*(1-(1-u)**2);show(e,blast.x,blast.y).setDisplaySize(d,d).setAlpha((flash?.9:.45)*(1-u))}
  });
  const q=blast.boss,w=(t-.06)/B.ward;
  wardImage.visible=!!q&&q===king&&live&&w>0&&w<1;
  if(wardImage.visible){
    const y=q.y-q.size*.35,a=Math.atan2(blast.y-y,blast.x-q.x),d=q.size*3.1*(1+.14*Math.max(0,1-w*5));
    show(wardImage,q.x,y).setDisplaySize(d,d).setRotation(a).setAlpha((flash?1:.7)*Math.min(1,(1-w)*2.2));
  }
  for(let i=0;i<n;i++){
    const u=clamp((t-.04)/(B.show-.04),0,1),o=1-(1-u)**3,a=blast.turn+i*2.4,d=span*.34*Math.sqrt((i+.5)/n)*o;
    show(smokes[i],blast.x+Math.cos(a)*d,blast.y+Math.sin(a)*d*.9-26*u).setScale((.5+i%3*.14)*(.6+1.5*o)).setRotation(a+u*.6).setAlpha(.72*(1-u)**1.3);
  }
  hideTail(smokes,n);
}
function danger(){
  bar.visible=health.visible=!!giant&&inside(giant);
  if(bar.visible){
    show(bar,giant.x,giant.y-98).setDisplaySize(76,10);
    show(health,giant.x-36,giant.y-98).setDisplaySize(72*giant.hp/giant.max,6);
  }
  warning.visible=fill.visible=giant?.state==='slam';
  if(warning.visible){
    const d=G.radius*2;
    show(warning,giant.ax,giant.ay).setDisplaySize(d,d);
    const r=d*(1-giant.timer/G.wait);
    show(fill,giant.ax,giant.ay).setDisplaySize(r,r);
  }
  const target=giant||(chest.active?chest:null);
  guide.visible=!!target&&!inside(target);
  if(guide.visible){
    const x=target.x-p.x,y=target.y-p.y;
    const f=Math.min((W/2-25)/Math.abs(x),(H/2-(y<0?165:92))/Math.abs(y));
    show(guide,p.x+x*f,p.y+y*f).setRotation(Math.atan2(y,x));
  }
  const far=treasure.active&&!inside(treasure);
  blueGuide.visible=blueMark.visible=far;
  if(far){
    const x=treasure.x-p.x,y=treasure.y-p.y,f=Math.min((W/2-25)/Math.abs(x),(H/2-(y<0?165:92))/Math.abs(y)),a=Math.atan2(y,x),fade=Math.min(1,treasure.t/T.fade);
    show(blueGuide,p.x+x*f,p.y+y*f).setRotation(a).setScale(.65).setAlpha(fade);
    show(blueMark,p.x+x*f-Math.cos(a)*30,p.y+y*f-Math.sin(a)*30).setScale(.24).setAlpha(fade);
  }
  blueBox.visible=treasure.active||treasure.open>0;
  if(blueBox.visible)paint(blueBox,treasure.active?'blueChest':'blueOpen',treasure.x,treasure.y-5+Math.sin(time*4)*2)
    .setScale(.42).setAlpha(treasure.active?Math.min(1,treasure.t/T.fade):Math.min(1,treasure.open*10));
  drawBomb();
  kingGuide.visible=!!king&&!finish&&!inside(king);
  if(kingGuide.visible){
    const x=king.x-p.x,y=king.y-p.y;
    const f=Math.min((W/2-25)/Math.abs(x),(H/2-(y<0?220:92))/Math.abs(y));
    show(kingGuide,p.x+x*f,p.y+y*f).setRotation(Math.atan2(y,x)).setScale(.65);
  }
  kingRing.visible=kingFill.visible=king?.state==='leap';
  if(kingRing.visible){
    const d=2*K.radius,r=d*(1-king.timer/K.air[king.stage]);
    show(kingRing,king.ax,king.ay).setDisplaySize(d,d);
    show(kingFill,king.ax,king.ay).setDisplaySize(r,r);
  }
  remnant.visible=!!finish&&!K.knight;
  if(remnant.visible)show(remnant,king.x,king.y+king.size-K.sole*K.zoom*K.scale[king.stage])
    .setScale(K.zoom*K.scale[king.stage]).setAlpha((finish/K.win)**3);
  let paths=0,marks=0;const wolfy=foe.wolf,bow=foe.archer;
  for(let i=0;i<count;i++){
    const m=mobs[i],wolf=m.state==='ready';
    if(!wolf&&m.state!=='aim')continue;
    const length=wolf?wolfy.dash*wolfy.duration:m.type==='slime'?foe.wrap.speed*foe.wrap.life:bow.arrow*bow.life;
    paint(lines[paths++],wolf?'path':'aim',m.x,m.y).setRotation(Math.atan2(m.ay,m.ax)).setDisplaySize(length,wolf?26:3);
    if(wolf)show(alerts[marks++],m.x,m.y-36);
  }
  hideTail(lines,paths);hideTail(alerts,marks);
  for(let i=0;i<na;i++){
    const q=arrows[i];if(q.kind){shots[i].visible=false;continue}
    show(shots[i],q.x,q.y).setRotation(Math.atan2(q.vy,q.vx));
  }
  if(stageId==='desert')for(let i=na;i<shots.length;i++)shots[i].visible=false;else hideTail(shots,na);
}
const grips={};
let lower,hand,bladeBack,floorLight,warm,walkDistance,cutFace,going=0,body=1,cutUntil=0,cutSet='c',artReady=false;
let look=1,bladeRot=0,knightTime=0,gripX=0,gripY=0,tipX=0,tipY=0;
// 베기 자세: c 옆, u 머리 위, d 발 아래. 검은 휘두르는 쪽을 따라 한 방향으로 돈다.
const swings={c:['c3','c4','c5','c6'],u:['u1','u2','u3','u4'],d:['d1','d2','d3','d4']};
const windups={c:['c7','c2'],u:['c7','u1'],d:['c7','d1']};
// 가는 쪽의 뒤를 벨 때: 몸은 그대로 두고 팔만 뒤로 넘긴다.
const backSwings={c:['c2','u1','u1','d4'],low:['u1','u1','d4','d4'],u:['u4','u3','u2','u1'],d:['d4','d3','d2','d1']};
const backSet=()=>cutSet==='c'&&Math.sin(angle)>.3?'low':cutSet;
const backWindups={c:['c7','c3'],u:['c7','u4'],d:['c7','d4']};
function aimKnight(a){
  const x=Math.cos(a),y=Math.sin(a),M=C.motion;
  cutSet=Math.abs(y)<M.vertical?'c':y<0?'u':'d';
  // 거의 똑바로 위나 아래를 벨 때는 보던 쪽을 그대로 본다.
  if(Math.abs(x)>M.keep)cutFace=x<0?-1:1;
  else if(cutUntil<=time)cutFace=facing;
}
function nearestAngle(){
  const r=skills[bladeSkill]?S[bladeSkill].range[power(bladeSkill)]:C.range;
  let best=Infinity,target=null;
  for(let i=0;i<count;i++){
    const m=mobs[i],x=m.x-p.x,y=m.y-p.y,d=x*x+y*y;
    if(hittable(m)&&d<=(r+m.size)**2&&d<=best){best=d;target=m}
  }
  return target&&Math.atan2(target.y-p.y,target.x-p.x);
}
// 번개: 첫 가닥은 지금 그린 검 끝을 따라다닌다. 뻗는 동안은 머리가 앞서 가고, 닿은 뒤에는 옅어진다.
function drawZaps(flash){
  const a=S.bolt,line=flash?1:.62,soft=flash?1:.35,tick=Math.floor(time*13);
  let ns=0,nh=0,near=0;
  for(let i=0;i<nl;i++){
    const q=bolts[i],first=!q.hop,x=first?tipX:q.x,y=first?tipY:q.y-4,u=q.done?1:clamp(q.t/a.step,.12,1),old=q.done?clamp((q.t-a.step)/q.long,0,1):0;
    const ex=q.endX-x,ey=q.endY-4-y,d=Math.hypot(ex,ey)*u,b=Math.atan2(ey,ex),k=(q.seed+tick)%12,wide=(first?1.3:1)*(1-q.hop*.07)*(1-.4*old);
    if(first)near=Math.max(near,1-old);
    paint(zaps[i],d>115?'zapLong'+k%3:'zapShort'+k%4,x,y).setRotation(b).setDisplaySize(Math.max(6,d),36*wide).setFlipY(!!(k&4)).setAlpha(line*(1-old)**1.3);
    if(!q.done)show(zapHeads[nh++%zapHeads.length],x+Math.cos(b)*d,y+Math.sin(b)*d).setScale(.5).setAlpha(.9*soft);
    else if(old<.5&&(!lowFx||i%2))show(zapStars[ns++],q.endX,q.endY-4).setScale(.5).setRotation(q.seed+tick*1.7).setAlpha((1-old*2)*(flash?.9:.5));
  }
  hideTail(zaps,nl);hideTail(zapStars,ns);hideTail(zapHeads,Math.min(nh,zapHeads.length));
  // 쏘기 직전에는 검 끝에 전기가 모인다. 닿는 적이 없어 들고 있을 때도 그대로 보인다.
  const ready=skills.bolt&&!over&&!finish?clamp(1-boltCD/.28,0,1):0,glow=rising?0:Math.max(near,ready);
  tipGlow.visible=glow>.02&&!over&&!finish;
  if(tipGlow.visible)show(tipGlow,tipX,tipY).setScale(.28+.27*glow).setRotation(tick*1.9).setAlpha(glow*(flash?.95:.5));
  for(let i=0;i<nsurge;i++){
    const q=surges[i],v=(q.t-Y.bolt.wait)/Y.bolt.show;
    surgeImages[i].visible=v>0&&v<1;
    if(v>0&&v<1){const o=1-(1-Math.min(1,v*2.2))**2,d=Y.bolt.radius*2*(.15+.85*o);show(surgeImages[i],q.x,q.y-4).setDisplaySize(d,d).setRotation(q.turn+(tick%2)*.4).setAlpha((1-v)**1.2*(flash?1:.5))}
  }
  hideTail(surgeImages,nsurge);
}
// 쓰러져 눕고 다시 일어나는 몸짓. 기사 그림 다섯 장을 발끝을 가운데로 함께 돌린다.
const easeOut=u=>1-(1-clamp(u,0,1))**3;
let tilted=false;
function tilt(){
  const a=I.stone,T=a.rise-rising;
  if(!rising){if(tilted){tilted=false;hero.rotation=lower.rotation=hand.rotation=0}return}
  tilted=true;
  const lie=T<a.crack+.25?easeOut(T/.25):1-easeOut((T-a.crack-.25)/.35),up=T>a.crack?Math.sin(clamp((T-a.crack)/(a.rise-a.crack),0,1)*Math.PI)*16:0;
  const s=look<0?-1:1,b=-1.5*lie*s,c=Math.cos(b),n=Math.sin(b),x=p.x,y=p.y+C.motion.lift;
  const turn=(o,rot)=>{const dx=o.x-x,dy=o.y-y;o.setPosition(x+27*lie*s+dx*c-dy*n,y-9*lie-up+dx*n+dy*c);o.rotation=rot+b};
  turn(hero,0);turn(lower,0);turn(hand,0);turn(blade,bladeRot);turn(bladeBack,bladeRot);
}
// 오르는 반짝이. 무작위 대신 번호로 자리를 정해 판의 흐름을 건드리지 않는다.
function motes(t,n,col,wide,life){
  for(let i=0;i<n;i++){
    const a=Math.sin(i*12.9898+4.1)*43758.5453%1,b=Math.sin(i*78.233+1.7)*12543.123%1,u=(t-Math.abs(a)*life*.6)/(.6+Math.abs(b)*.4);
    if(u<=0||u>=1)continue;
    const r=(2+Math.abs(a+b)*1.3)*(1-u*.5),x=p.x+(Math.abs(b)-.5+a*.3)*wide,y=p.y+26-u*85;
    itemInk.fillStyle(col,(1-u)*.95);
    if(i%2){itemInk.fillRect(x-r*1.4,y-r*.45,r*2.8,r*.9);itemInk.fillRect(x-r*.45,y-r*1.4,r*.9,r*2.8)}
    else{itemInk.fillTriangle(x-r*1.4,y,x,y-r*1.6,x+r*1.4,y);itemInk.fillTriangle(x-r*1.4,y,x,y+r*1.6,x+r*1.4,y)}
  }
}
// 물약을 마시는 빛, 부활석이 깨지는 빛, 일어난 뒤 금빛 방울과 줄어드는 고리
function drawItems(flash){
  const a=I.stone,T=rising?a.rise-rising:safeTime>0?a.rise+a.safe-safeTime:-1,t=drink.t,on=!over&&!finish&&(T>=0||t<1.5);
  if(!on&&!itemLit)return;
  itemDim.clear();itemInk.clear();for(const name in itemGlow)itemGlow[name].visible=false;
  itemLit=on;if(!on)return;
  const G=itemGlow,L=flash?1:.45,few=lowFx?.5:1,x=p.x,foot=p.y+16,ring=(v,size,flat,col,thick,alpha)=>{if(v>0&&v<1){const d=(20+size*easeOut(v))*2;itemInk.lineStyle(thick*(1-v)+1,col,alpha*(1-v));itemInk.strokeEllipse(x,foot,d,d*flat,40)}};
  if(t<.3){
    const v=t/.3;show(G.itemPotion,x+drink.x*(1-v),p.y-24+(drink.y+24)*(1-v)-50*Math.sin(Math.PI*v)).setScale(.27).setRotation(-v*1.9);
  }else if(t<1.5){
    const u=t-.3;if(u<1)show(G.healGlow,x,p.y-10).setScale(.5+.1*u).setAlpha(.75*(1-u)*L);
    ring(u/.5,70,.45,0xb6ffd4,4,.95);ring((u-.14)/.5,70,.45,0xb6ffd4,4,.95);motes(u,Math.round(18*few),0xa8ffc8,76,.8);
    show(G.gain50,x,p.y-64-u*20).setFrame('gain'+drink.n).setScale(.5).setAlpha(clamp((1.2-u)*3,0,1));
  }
  if(T<0)return;
  if(T<a.crack)itemDim.fillStyle(0x0a1220,.35*clamp(T*4,0,1)*(1-clamp((T-a.crack+.1)*10,0,1))).fillRect(x-W/2-12,p.y-H/2-12,W+24,H+24);
  const pillar=clamp((T-a.crack)/.15,0,1)*(1-clamp((T-a.rise-.15)/.4,0,1));
  if(pillar>0){const top=p.y-H/2-12;show(G.lightPillar,x,(top+foot)/2).setDisplaySize(68*pillar,foot-top).setAlpha(.85*pillar*L)}
  const wing=clamp((T-a.crack-.15)/.4,0,1)*(1-clamp((T-a.rise-.5)/.5,0,1));
  if(wing>0)show(G.goldWings,x,p.y-38).setScale(.5*(.55+.45*easeOut(wing))).setAlpha(.92*wing*(flash?1:.75));
  ring((T-a.crack)/.6,120,.5,0xffe9a0,5,1);ring((T-a.crack-.15)/.6,120,.5,0xffe9a0,5,1);
  if(T>=a.fly&&T<a.crack){
    const v=clamp((T-a.fly)/.38,0,1),o=easeOut(v),sx=x+stoneAt.x*(1-o)+(v===1?Math.sin(T*90)*2:0),sy=p.y-58+(stoneAt.y+58)*(1-o);
    show(G.stoneGlow,sx,sy).setScale(.5).setAlpha(.9*L);show(G.itemStone,sx,sy).setScale((36+14*v)/128);
  }
  if(T>=a.crack){
    const v=(T-a.crack)/.5;
    if(v<1)for(let i=0;i<9;i++){
      const b=i*TAU/9+.3,d=60*easeOut(v),X=x+Math.cos(b)*d,Y=p.y-58+Math.sin(b)*d+30*v*v,w=b+v*6,at=(r,k)=>[X+Math.cos(w+k)*r,Y+Math.sin(w+k)*r];
      itemInk.fillStyle(i%2?0xffb03a:0xfff0b8,1-v).fillTriangle(...at(5.5,0),...at(5.5,2.2),...at(5.5,4.2));
    }
    motes(T-a.crack,Math.round(22*few),0xfff0b0,110,.7);
  }
  if(!rising){
    const y=p.y-12,blink=safeTime<.8&&Math.floor(time*9)%2?.35:1,n=Math.ceil(safeTime-1e-6);
    show(G.safeBubble,x,y).setScale(.48).setAlpha(blink);
    itemInk.lineStyle(7,0x14202f,.55).strokeCircle(x,y,56);
    itemInk.lineStyle(4.5,0xffd45c,1).beginPath().arc(x,y,56,-TAU/4,-TAU/4+TAU*safeTime/a.safe).strokePath();
    if(n>0)show(G.safe1,x,y-70).setFrame('safe'+n).setScale(.5);
  }
}
function drawKnight(progress){
  const M=C.motion,k=M.scale,dt=clamp(time-knightTime,0,.05);knightTime=time;
  const cut=swing>0,age=C.swing-swing,after=age-C.swing;
  const hurt=hit>C.softBorder-.18,charging=beam.wind>0;
  // 옆으로 걷는 동안 몸은 늘 가는 쪽을 본다. 서 있거나 위아래로만 갈 때는 벤 쪽을 본다.
  const turnBody=()=>{if(moving&&going)body=going;else if(cutUntil>time)body=cutFace;return body!==cutFace};
  let pose='',next=null,back=turnBody();
  if(charging)pose='c3';
  else if(cut)pose=(back?backSwings:swings)[back?backSet():cutSet][age<.045?0:age<.1?1:age<.165?2:3];
  else if(!over&&cooldown<M.windup&&(next=nearestAngle())!==null){
    // 다음 베기 직전에 몸을 먼저 틀고 검을 뒤로 뺀다. 그림만 바뀌고 판정은 그대로다.
    aimKnight(next);cutUntil=Math.max(cutUntil,time+M.windup);back=turnBody();
    pose=(back?backWindups:windups)[cutSet][cooldown>M.windup*.5?0:1];
  }else if(cutUntil>time&&after<M.recover)
    pose=after<.05?(back?backSwings:swings)[back?backSet():cutSet][3]:'c7';
  look+=clamp(body-look,-M.turn*dt,M.turn*dt);
  const f=look<0?-1:1,turn=f*Math.max(.5,Math.abs(look));
  const split=pose&&moving&&!hurt,step=((Math.floor(walkDistance*8/72+1e-9)%8)+8)%8;
  const name=hurt?'k_hurt':pose?(split?'k_t':'k_')+pose:moving?walks[step]:
    Math.floor(time/.6)%2?'k_idle2':'k_idle1';
  const frame=ART.frames[name],x=p.x,y=p.y+M.lift;
  let u=0,v=0;
  lower.visible=!!split;
  if(split){
    const leg=ART.frames[legs[step]];
    paint(lower,legs[step],x+(leg.ox+leg.w/2-100)*k*turn,y+(leg.oy+leg.h/2-185)*k)
      .setScale(k*Math.abs(turn),k).setFlipX(f<0);
    u=leg.belt[0]-frame.belt[0];v=leg.belt[1]-frame.belt[1];
  }
  paint(hero,name,x+((frame.ox||0)+frame.w/2-100+u)*k*turn,y+((frame.oy||0)+frame.h/2-185+v)*k)
    .setScale(k*Math.abs(turn),k).setFlipX(f<0);
  // 자세가 바뀌는 순간 검이 손에서 손으로 튀지 않게 짧게 이어 준다.
  const ease=cut||charging?1:1-Math.exp(-dt*30);
  gripX+=((frame.fist[0]+u-100)*k*turn-gripX)*ease;gripY+=((frame.fist[1]+v-185)*k-gripY)*ease;
  const fx=x+gripX,fy=y+gripY;
  // 베는 동안은 부채꼴을 그대로 따라가고, 나머지는 지금 각도에서 부드럽게 이어 간다.
  if(cut)bladeRot=angle+Math.PI/2+cutFace*(2*(1-(1-progress)**2)-1)*half;
  else{
    const goal=charging?0:next!==null?next+Math.PI/2-cutFace*(half+.35):pose&&after<.05?bladeRot:f*M.idle;
    const delta=Math.atan2(Math.sin(goal-bladeRot),Math.cos(goal-bladeRot));
    bladeRot+=delta*(charging?.35:1-Math.exp(-dt*(next!==null?30:14)));
  }
  // 어깨 뒤로 뺀 검은 몸 뒤에, 나머지는 몸 앞에 그린다.
  const behind=!hurt&&(pose==='c2'||pose==='u1'||pose==='u2'),sword=behind?bladeBack:blade;
  (behind?blade:bladeBack).visible=false;
  show(sword,fx,fy).setScale(k).setRotation(bladeRot);
  tipX=fx+Math.sin(bladeRot)*144*k;tipY=fy-Math.cos(bladeRot)*144*k;
  hand.visible=!behind;
  if(!behind)paint(hand,pose&&!hurt?'k_h'+pose:grips[name],
    fx+(pose&&!hurt?handShift(pose)*k*turn:0),fy+(pose&&!hurt?handRise(pose)*k:0)).setScale(k*Math.abs(turn),k).setFlipX(f<0);
}
const handShift=pose=>{const h=ART.frames['k_h'+pose];return h.ox+h.w/2-h.fist[0]};
const handRise=pose=>{const h=ART.frames['k_h'+pose];return h.oy+h.h/2-h.fist[1]};
function draw(){
  const moved=!$('shake').checked||paused||over||choosing?0:feel.shake?tremor.size*tremor.t/tremor.life:
    rumble>0||hit>C.softBorder-C.shake?C.shakePixels:0;
  const cx=p.x-wobble(moved),cy=p.y-wobble(moved);
  camera.centerOn(cx,cy);
  const left=cx-W/2,top=cy-H/2;
  ground.setPosition(left-2,top-2).setTilePosition(((left-2)%tileSize)/ground.scaleX,((top-2)%tileSize)/ground.scaleY);
  if(stones.addMember)stones.memberCount=slimes.memberCount=0;
  for(let i=0;i<ng;i++){
    const a=gems[i],z=a.big?1.85:a.v>1?1.25:1;
    const lift=a.age<C.bounce?Math.sin(Math.PI*a.age/C.bounce)*18:Math.sin(time*4+i)*2;
    pairImage(stones,i,false,'base',a.x,a.y+7,.5);
    pairImage(stones,i,true,a.big?'i_bigGem':'i_gem',a.x,a.y-2.5*z-lift,(a.big?23:25)*z/128,23*z/128);
  }
  hidePairs(stones,ng);
  box.visible=chest.active||time<openUntil;
  if(box.visible)paint(box,chest.active?'i_chest':'i_open',chest.x,chest.y-5+Math.sin(time*4)*2)
    .setScale(.42).setAlpha(chest.active?1:Math.min(1,(openUntil-time)*10));
  let shown=0;
  for(let i=0;i<ni;i++){
    const q=items[i];
    if(shown<lootIcons.length&&Math.abs(q.x-p.x)<W/2+24&&Math.abs(q.y-p.y)<H/2+24)
      paint(lootIcons[shown++],q.type==='magnet'?'i_magnet':'i_potion',q.x,q.y-5+Math.sin(time*4+i)*3);
  }
  hideTail(lootIcons,shown);
  if(stage.jars)drawJars();
  if(stageId==='castle')drawBoss();else if(stageId==='desert')drawSands();
  // 상태 배열은 그대로 두고 보이는 적의 참조만 정렬한다. 그림은 그리기 순서대로 재사용한다.
  const flash=$('flash').checked;
  let used=0;
  for(let i=0;i<count;i++){
    const m=mobs[i];
    if(m===king||m===giant||Math.abs(p.x-m.x)<=W/2+38&&Math.abs(p.y-m.y)<=H/2+61)visibleMobs[used++]=m;
  }
  if(stageId==='desert')for(const o of desert.seen)visibleMobs[used++]=o;
  visibleMobs.length=used;visibleMobs.sort(byY);
  let ns=0,nburn=0;
  const pile=slimes,piles=storm&&slimes.more||[],walls=piles.length?stormsNow():[];
  piles.forEach((q,k)=>{q.memberCount=0;q.visible=k<walls.length});let past=0;
  for(let i=0;i<used;i++){
    const m=visibleMobs[i];
    while(past<walls.length&&m.y>walls[past].y+5)slimes=piles[past++];
    if(m.deco){drawDeco(m,i);continue}
    const wolf=m.type==='wolf',soldier=m.type==='slime'&&stageId!=='forest',slime=m.type==='slime'&&!soldier;
    const cycle=time*1.28+m.phase/TAU,t=cycle%1;
    const lift=slime&&m.lit<=0&&t>.34&&t<.83?7*Math.sin(Math.PI*(t-.34)/.49):0;
    if(m.stun&&ns<stars.length&&(!lowFx||ns<S.bolt.count[C.maxRank-1]))
      show(stars[ns++],m.x,m.y-(slime?34+lift:wolf?39:47));
    if(m.burn&&(!lowFx||nburn<C.burnNumbers))
      show(sparks[nburn++],m.x+9,m.y-(wolf?10:5)-lift).setRotation(lowFx?0:.18*Math.sin(time*10+m.phase));

    if(stageId==='desert'){drawSandFoe(m,i,flash);continue}
    if(m===king&&K.knight){drawCaptain(m,i,flash);continue}
    if(m===king){
      const air=m.state==='leap',rise=air?K.lift*Math.sin(Math.PI*m.timer/K.air[m.stage]):0;
      const pose=time<m.heavyUntil&&m.state!=='split'?'hurt':m.state;
      const z=K.zoom*K.scale[m.stage],sy=z*(m.state==='idle'?1+K.bob*Math.sin(time*4):1);
      pairImage(slimes,i,false,'shade',m.x,m.y+m.size,z*3,z*2);
      const lit=flash&&m.lit>0,f=lit?2:1;
      pairImage(slimes,i,true,'b_'+pose+(lit?'Lit':''),m.x,m.y+m.size-K.sole*sy-rise,(m.x>p.x?-z:z)*f,sy*f);
      continue;
    }
    if(m===giant){
      const lift=m.state==='slam',step=time/.175,flip=(lift||m.state==='rest'?m.ax:p.x)<m.x;
      const pose=time<m.heavyUntil?'g_hurt':lift?'g_lift':m.state==='rest'?
        (m.timer>G.rest-.45?'g_slam':'g_idle'):giantSteps[Math.floor(step)%4];
      const sink=m.state==='walk'?Math.max(0,1-step%2)*2:0;
      pairImage(slimes,i,false,'shade',m.x,m.y+27,1.4);
      pairImage(slimes,i,true,poses[pose][flash&&m.lit>0?1:0],m.x+(flip?22:-22)*.52+(lift?Math.sin(time*63)*1.5:0),
        m.y+30-104*.52+sink,flip?-.52:.52,.52);
      continue;
    }
    pairImage(slimes,i,false,'shade',m.x,m.y+12,.5);
    if(soldier){
      const pose=m.lit>0?'s_hurt':m.stun?'s_ready':soldierSteps[Math.floor(time*7+m.phase)%4];
      pairImage(slimes,i,true,poses[pose][flash&&m.lit>0?3:m.slow?1:m.burn?2:0],m.x,m.y+14-80*.35,m.x>p.x?-.35:.35,.35);
      continue;
    }
    if(!wolf&&!slime){
      const aim=m.state==='aim',shot=time<m.shotUntil;
      const pose=m.lit>0?'a_hurt':aim?'a_aim':shot?'a_shot':m.stepping&&!m.stun?archSteps[Math.floor(time*8+m.phase)%4]:'a_idle';
      pairImage(slimes,i,true,poses[pose][flash&&m.lit>0?3:m.slow?1:m.burn?2:0],m.x,m.y+14-60*.42,
        (aim||shot?m.ax<0:m.x>p.x)?-.42:.42,.42);
      continue;
    }
    let pose;
    if(wolf){
      pose=m.lit>0?'w_hurt':m.state==='ready'?'w_ready':m.state==='dash'?'w_dash':
        m.state==='rest'?'w_rest':runs[Math.floor(time*12+m.phase)%4];
    }else{
      pose=m.lit>0?'s_hurt':t<.21?(t<.1&&Math.floor(cycle+m.phase)%5===0?'s_blink':'s_idle'):
        t<.34?'s_squash':t<.44?'s_stretch':t<.69?'s_air':t<.83?'s_fall':'s_land';
    }
    const key=poses[pose][flash&&m.lit>0?3:m.slow?1:m.burn?2:0];
    // 슬라임의 공중 자세에는 이미 발 밑에 빈 공간이 있다.
    const sole=pose==='s_air'?126:pose==='s_stretch'?138:pose==='s_fall'?139:146;
    const scale=wolf ? .34 : .38;
    const flip=wolf&&(m.state==='ready'||m.state==='dash')?m.ax<0:m.x>p.x;
    pairImage(slimes,i,true,key,m.x,m.y+14-lift-(wolf?82:sole-80)*scale,flip?-scale:scale,scale);
  }
  slimes=pile;hidePairs(slimes,used);drawGales(flash);drawMagic(flash);
  const progress=1-Math.max(0,swing)/C.swing;
  arc.visible=swing>0;
  const cut=cuts[swingFrame];
  floorLight.visible=warm.visible=!!(arc.visible&&cut.light&&!lowFx);
  if(arc.visible){
    paint(arc,cut.names[Math.min(5,Math.floor(progress*6))],p.x,p.y).setRotation(angle).setFlipY(cutFace<0)
      .setScale(cut.range/70).setAlpha((flash?1:.48)*Math.min(1,(1-progress)*3));
    if(floorLight.visible){
      const x=p.x+cut.range*.5*Math.cos(angle),y=p.y+cut.range*.5*Math.sin(angle);
      const a=(1-progress*progress)*(flash?1:.45),size=cut.range*1.45;
      paint(floorLight,cut.light,x,y).setDisplaySize(size,size).setAlpha(.55*a);
      paint(warm,cut.light,x,y).setDisplaySize(size,size).setAlpha(.11*a);
    }
  }
  for(let i=0;i<nb;i++){
    const b=bits[i],t=b.t;
    if(b.kind){
      const u=t/(finish?K.win:C.burst);
      paint(chips[i],b.kind,b.x+b.vx*t,b.y+b.vy*t+220*t*t).setScale((b.kind==='i_bigGem'?.25:finish?.6+i%4*.22:.6)*(1-u)).setRotation(t*9);
      continue;
    }
    paint(chips[i],b.rock?'i_rock':stage.jars?'dust':i%2?'lime':'mint',b.x+b.vx*t,b.y+b.vy*t+220*t*t).setScale((b.rock ? .22 :stage.jars ? .1 :.5)*(1-t/C.burst)).setRotation(b.rock?t*11:0);
  }
  for(let i=nb;i<chips.length&&chips[i].visible;i++)chips[i].visible=false;
  hideTail(stars,ns);hideTail(sparks,nburn);
  let nf=0;
  for(let i=0;i<nhop;i++){
    const h=hops[i],u=h.t/Y.fire.time;
    for(let k=0;k<(lowFx?1:3);k++){
      const v=Math.max(0,u-k*.16),f=u?v/u:0;
      paint(hopImages[nf++],'spark',h.x0+(h.x-h.x0)*f,h.y-8+(k?(h.y0-h.y)*(1-f):0)).setScale(1.15-.25*k).setAlpha(1-.25*k).setRotation(0);
    }
  }
  hideTail(hopImages,nf);
  for(let i=0;i<nfx;i++){
    const q=fxs[i],u=q.t/q.life,out=1-(1-u)**2;
    paint(fxImages[i],q.name,q.x+q.vx*q.life*out,q.y+q.vy*q.life*out).setScale(q.from+(q.to-q.from)*out)
      .setRotation(q.spin).setAlpha(Math.min(1,2.2*(1-u)));
  }
  hideTail(fxImages,nfx);
  danger();
  show(foot,p.x,p.y+15);
  drawKnight(progress);tilt();if(skillArt)drawSkills(flash,progress);else drawZaps(flash);drawItems(flash);
  for(let i=0;i<ne;i++){
    const n=embers[i],t=n.t/C.pop;
    paint(burnLabels[i],burnKeys[S.fire.effect.burn.indexOf(n.v)],n.x+12,n.y-18-30*t).setAlpha(Math.min(1,3*(1-t)));
  }
  hideTail(burnLabels,ne);
  for(let i=0;i<nn;i++){
    const n=nums[i],t=n.t/C.pop,y=n.y-17-32*t-12*Math.sin(t*Math.PI);
    const row=labels[i],offset=n.crit?10:0,alpha=Math.min(1,3*(1-t));
    const more=n.msg==='potionText'&&C.heal!==plain.heal,sheet=more?'glow':'art';
    if(row[0].texture.key!==sheet)row[0].setTexture(sheet,more?'heal'+C.heal:digits[0]);
    if(n.msg){
      paint(row[0],more?'heal'+C.heal:n.msg,n.x,y).setAlpha(alpha);
      for(let k=1;k<row.length;k++)row[k].visible=false;
      continue;
    }
    let width=0,v=n.v,j=0;
    do{width+=advance[offset+v%10];v=Math.floor(v/10)}while(v);
    let x=n.x+width/2;
    v=n.v;
    do{
      const k=offset+v%10,img=row[j++];
      if(img.frame.name!==digits[k])img.setFrame(digits[k]);
      show(img,x-advance[k]/2,y-10).setAlpha(alpha);
      x-=advance[k];v=Math.floor(v/10);
    }while(v&&j<row.length);
    for(;j<row.length;j++)row[j].visible=false;
  }
  for(let i=nn;i<labels.length&&labels[i][0].visible;i++)for(let j=0;j<labels[i].length;j++)labels[i][j].visible=false;
  ring.visible=knob.visible=finger!==null;
  if(finger!==null){
    const x=left+stickX,y=top+stickY,f=C.stick/Math.max(C.stick,Math.hypot(dx,dy));
    ring.setPosition(x,y);knob.setPosition(x+dx*f,y+dy*f);
  }
}
function put(id,s){const el=$(id);if(el.textContent!==s)el.textContent=s}
let oldFps,oldLevel,oldHp=-1,oldXp=-1,oldNeed=-1,oldSecond=-1,oldKills=-1;
let oldKingHp=-1,oldCharge=-1;
function hud(){
  const hideKing=!king||!!finish||over;
  if($('kingBar').hidden!==hideKing)$('kingBar').hidden=hideKing;
  if(!hideKing&&oldKingHp!==king.hp){
    oldKingHp=king.hp;$('kingHp').style.transform='scaleX('+king.hp/K.hp+')';
  }
  if($('bag').hidden===(bagShown&&!over))$('bag').hidden=!bagShown||over;
  $('bag').classList.toggle('wait',sip>0);$('hp').classList.toggle('gain',drink.t<.7||rising>0&&rising<=I.stone.rise-I.stone.crack||safeTime>I.stone.safe-.3);
  const button=$('ultimate'),ready=charge===U.cap;
  if(button.hidden!==(!owned||over))button.hidden=!owned||over;
  if($('hint').hidden===ready)$('hint').hidden=!ready;
  // 고리는 1초에 네 번, 남은 초는 1초에 한 번만 바꿔 그린다.
  const part=ready?1:Math.floor(charge*4)/4/U.cap;
  if(part!==oldCharge){
    oldCharge=part;button.style.setProperty('--charge',part*100+'%');
    put('ultLeft',String(Math.ceil(U.cap-charge-1e-6)));
    button.classList.toggle('ready',ready);
  }
  button.classList.toggle('pulse',ready&&$('flash').checked&&!blocked());
  const quiet=!noticeTime||!!busyTime,hideTitle=!busyTime||busyTime>C.evolution-C.gather;
  if($('notice').hidden!==quiet)$('notice').hidden=quiet;
  if($('burstTitle').hidden!==hideTitle)$('burstTitle').hidden=hideTitle;
  if(oldSecond!==Math.floor(time)){oldSecond=Math.floor(time);put('clock',clock())}
  if(oldKills!==kills){oldKills=kills;put('kills',String(kills))}
  const life=Math.ceil(hp-1e-9);
  if(oldHp!==life){
    $('hp').style.transform='scaleX('+life/C.hp+')';put('life',life+' / '+C.hp);oldHp=life;
  }
  if(oldXp!==xp||oldNeed!==need||oldLevel!==level){
    oldLevel=level;
    oldXp=xp;oldNeed=need;$('xp').style.transform='scaleX('+xp/need+')';put('value','Lv '+level+'  ·  '+xp+' / '+need);
  }
  $('xp').parentElement.style.boxShadow=shine>0&&$('flash').checked?'0 0 14px 5px #aaffff':'none';
  const flash=$('flash').checked;
  $('edge').classList.toggle('hit',flash&&hit>C.softBorder-C.border);
  $('edge').classList.toggle('soft',!flash&&hit>0);
  const hide=!$('tests').hidden||!$('feel').hidden||owned||busyTime>0||time>C.tip||moving||stress||paused||over||choosing;
  if($('tip').hidden!==hide)$('tip').hidden=hide;
  if(oldFps!==fps){oldFps=fps;put('stats',fps+' FPS')}
}
// 최근 1초의 실제 화면 수를 원형 버퍼에 기록한다.
const stamps=new Float64Array(512);
let start=0,frames=0,since=0;
function resetMeter(){last=since=performance.now();start=frames=slow=fast=0;fps=0}
function meter(now,dt){
  stamps[frames++%512]=now;
  while(start<frames&&stamps[start%512]<=now-1000)start++;
  if(now-since<1000)return;
  fps=frames-start;
  slow=fps<C.slow?slow+dt:0;fast=fps>C.fast?fast+dt:0;
  if(slow>C.slowTime){
    lowFx=true;nn=Math.min(nn,C.simpleNumbers);nb=Math.min(nb,C.simpleDebris);
  }
  if(fast>C.fastTime)lowFx=false;
}
function frame(){
  if(!artReady)return;
  music.update();
  if(over&&$('go').disabled&&performance.now()>=retryAt)$('go').disabled=$('more').disabled=$('toShop').disabled=false;
  const now=performance.now(),dt=(now-last)/1000;last=now;
  if(paused||over||choosing)stillUntil=0;
  else{
    meter(now,dt);
    if(now<stillUntil)moveFx(Math.min(dt,C.maxStep));else step(dt);
    hud();
  }
  draw();
}
function resize(){
  const w=main.clientWidth,h=main.clientHeight;
  W=clamp(Math.round(C.minHeight*w/Math.max(h,1)),C.width,C.maxWidth);
  H=clamp(Math.round(W*h/Math.max(w,1)),C.minHeight,C.maxHeight);
  const z=Math.min(w/W,h/H),d=Math.min(C.density,window.devicePixelRatio||1);
  field.style.width=W*z+'px';field.style.height=H*z+'px';
  if(finger!==null){
    const r=field.getBoundingClientRect();
    stickScale=W/r.width;stickX=(ox-r.left)*stickScale;stickY=(oy-r.top)*H/r.height;
  }
  if(camera){
    const width=Math.max(1,Math.round(W*z*d)),height=Math.max(1,Math.round(H*z*d));
    game.scale.resize(width,height);
    camera.setSize(width,height).setZoom(width/W,height/H);
  }
}
// 선택 화면과 보유 스킬 그림은 한 번 만들어 재사용한다.
function buttons(value){
  $('menu').disabled=$('pause').disabled=$('test').disabled=value;
  $('skip').disabled=value||!!king;
  $('up').disabled=value||stress;
}
function accent(id){return S[id].support?'#76f1d5':'#ffbf69'}
const badgesById={},icons={};
const empty=pool(C.slots+1,()=>{
  const el=document.createElement('span');el.className='empty';el.title='빈칸';
  el.append(sprite(44,44,()=>{}),document.createElement('b'));return el;
});
function drawBadge(){
  const g=$('ultArt').getContext('2d'),moon=(x,w)=>g.drawImage(art.slashMoon,x,0,w,64);
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,64,64);
  if(ultRank>2&&desert.sword){
    const {page,cut}=desert.sword;g.setTransform(1,0,0,1,32,32);
    for(let i=0;i<10;i++){g.rotate(TAU/10);g.fillStyle=i%2?'#ffd34d':'#ff9a2a';g.beginPath();g.moveTo(-5,-12);g.lineTo(5,-12);g.lineTo(0,-31);g.fill()}
    g.fillStyle='#ffe58a';g.beginPath();g.arc(0,0,15,0,TAU);g.fill();
    g.rotate(-Math.PI/4);g.imageSmoothingQuality='high';g.drawImage(page,...cut,-34,-13,68,26);
    g.setTransform(1,0,0,1,0,0);return;
  }
  if(ultRank>1){
    // 엇갈린 검기 두 줄: 가운데가 굵고 끝이 가는 빛
    for(const a of [Math.PI/4,-Math.PI/4])for(const [w,c] of [[9,'#ff8a2a'],[6,'#ffd34d'],[2.6,'#fffdf0']]){
      g.setTransform(1,0,0,1,32,32);g.rotate(a);g.fillStyle=c;
      g.beginPath();g.moveTo(-31,0);g.quadraticCurveTo(0,-w*1.5,31,0);g.quadraticCurveTo(0,w*1.5,-31,0);g.fill();
    }
    g.setTransform(1,0,0,1,0,0);return;
  }
  moon(20,44);g.drawImage(badgeSword??=swordArt(sky,2),0,1,40,62);
}
let badgeSword;
// 골드 강화 "크리스탈 끌기"의 그림
function handPic(){
  const gem=ART.frames.i_bigGem;
  return sprite(44,44,g=>{
    g.strokeStyle='#66ffdc';g.lineWidth=2;g.beginPath();g.arc(22,22,19,0,TAU);g.stroke();
    g.drawImage(images[0],gem.x,gem.y,128,128,6,6,32,32);
  });
}
function prepareIcons(){
  drawBadge();
  for(const id of ids){
    const el=document.createElement('span'),dots=document.createElement('b');
    el.style.setProperty('--accent',accent(id));
    const icon=icons[id]=sprite(44,44,g=>{
      if(id==='spin'){
        g.translate(22,22);g.rotate(.3);g.drawImage(starArt('sky',false),-23,-23,46,46);
      }else if(id==='gale'){
        oval(g,'#dff8e433',22,37,17,5);galePic(g,22,39,.36,.9);
      }else if(id==='boots'){
        g.drawImage(art.wind,0,20,42,22);
        poly(g,'#ffc867',10,6,30,6,27,24,39,30,39,37,8,37,8,29,14,24);
        poly(g,'#b96339',15,12,27,12,23,26,35,32,12,32,18,24);
        poly(g,'#c5fff4',1,10,19,18,17,25,5,22,12,20);
      }else if(id==='ring'){
        oval(g,'#5dffb03d',22,22,21,21);
        g.lineWidth=7;g.strokeStyle='#8a4a1c';g.beginPath();g.arc(22,28,12,0,TAU);g.stroke();
        g.lineWidth=4.5;g.strokeStyle='#ffc94f';g.stroke();
        g.lineWidth=1.5;g.strokeStyle='#fff3b8';g.beginPath();g.arc(22,28,13,2.5,4.2);g.stroke();
        for(const [col,z] of [['#7a1736',1.22],['#ff4f74',1]]){
          g.fillStyle=col;g.beginPath();g.moveTo(22,13+11*z);
          g.bezierCurveTo(22-17*z,13,22-9*z,13-15*z,22,13-5*z);
          g.bezierCurveTo(22+9*z,13-15*z,22+17*z,13,22,13+11*z);g.fill();
        }
        oval(g,'#ffd3dd',17,9,2.6,2);
        g.fillStyle='#b8ffd6';g.fillRect(36,8,2,8);g.fillRect(33,11,8,2);g.fillRect(6,16,2,6);g.fillRect(4,18,6,2);
      }else if(id==='fly'){
        g.strokeStyle=rose[1];g.lineWidth=3;g.lineCap='round';g.beginPath();g.arc(20,25,16,.7,4.2);g.stroke();
        poly(g,rose[2],5,8,19,8,11,20);
        g.translate(25,20);g.rotate(.75);g.drawImage(art.flySword,-13,-23,26,47);
      }else if(id==='bolt'){
        g.drawImage(art.bolt[2],0,4,44,36);
        poly(g,'#ffdc56',22,2,38,2,25,17,37,17,8,43,18,25,6,25);
        poly(g,'white',24,5,31,5,18,20,29,20,16,33,22,23,12,23);
      }else if(id==='fire'){
        g.drawImage(art.fireVortex,0,0,44,44);
        poly(g,'#ff582a',4,32,9,13,15,22,25,1,30,18,37,11,41,31,30,42,13,42);
        poly(g,'#ffdf55',12,33,17,26,20,31,25,16,34,33,28,41,18,41);
      }else if(id==='ice'){
        g.drawImage(art.iceVortex,0,0,44,44);g.translate(22,22);
        for(let i=0;i<6;i++){
          poly(g,'#64dbff',0,-21,5,-12,0,0,-5,-12);
          line(g,'white',2,0,0,0,-18);line(g,'white',2,-6,-15,0,-9,6,-15);g.rotate(TAU/6);
        }
      }else g.drawImage(art[id][2],0,0,44,44);
    });
    el.appendChild(icon);el.appendChild(dots);
    badgesById[id]={el,dots:pool(C.maxRank,()=>dots.appendChild(document.createElement('i')))};
  }
  for(const kind of C.pair)icons[kind+'Whirl']=sprite(88,88,g=>{
    g.drawImage(art[kind+'Vortex'],0,0,88,88);
    g.translate(44,44);
    for(let i=0;i<4;i++){
      g.drawImage(starArt(kind,false),-17,-44,34,34);g.rotate(Math.PI/2);
    }
    g.drawImage(icons[kind],-13,-13,26,26);
  });
}
function skillName(id){
  return id==='spin'&&evolved?V.name[evolved]+'(진화)':S[id].name+' '+skills[id]+'단계';
}
function badges(){
  const el=badgesById.spin.el;
  el.classList.toggle('gold',!!evolved);
  el.style.setProperty('--accent',evolved?'#ffe477':accent('spin'));
  const icon=evolved?icons[evolved+'Whirl']:icons.spin;
  if(el.firstChild!==icon)el.replaceChild(icon,el.firstChild);
  for(const id of ids){
    const b=badgesById[id];b.el.title=skillName(id);b.el.classList.toggle('shine',!!shiny[id]);
    b.dots.forEach((dot,i)=>dot.classList.toggle('on',i<skills[id]));
  }
  $('badges').replaceChildren(...empty.slice(0,C.slots).map((el,i)=>slots[i]?badgesById[slots[i]].el:el));
}
function describe(id,r,mode){
  const a=S[id];
  if(mode==='fast'){
    if(id==='fly')return '쉬는 시간 '+interval(id).toFixed(1)+'초 → '+interval(id,r,rushed[id]+1).toFixed(1)+'초 · 피해 커짐';
    const before=interval(id),after=interval(id,r,rushed[id]+1);
    const show=(v,d)=>(Math.round((v+Number.EPSILON)*10**d)/10**d).toFixed(d);
    const d=show(before,1)===show(after,1)?2:1;
    return show(before,d)+'초마다 → '+show(after,d)+'초마다';
  }
  if(mode==='power'){
    const k=power(id),list=a.count||a.range,unit=id==='wave'?'줄':id==='bolt'?'줄기':id==='fly'?'자루':'';
    return (id==='wave'?'검기 ':id==='bolt'?'번개 ':id==='fly'?'검 ':'범위 ')+list[k]+unit+' → '+list[k+1]+unit;
  }
  switch(id){
    case 'spin':
      if(!r)return '표창 '+a.count[0]+'개가 돌며 적을 밀어내요';
      return '표창 '+a.count[r-1]+'개 → '+a.count[r]+'개 · 더 넓고 세게';
    case 'fire':return '베기가 불타요 · 맞은 적에게 불이 붙음';
    case 'ice':return '베기가 얼어요 · 맞은 적이 느려짐';
    case 'wave':return '초승달 검기가 적을 꿰뚫어요';
    case 'bolt':return '검에서 나간 번개가 '+a.share.length+'마리까지 번져요 · 맞으면 잠깐 멈춤';
    case 'fly':return '화면 끝에서 튕기며 적을 꿰뚫어요';
    case 'gale':return !r?'바람 기둥이 적을 한곳에 모아요':r===1?'더 넓게 모으고 더 아파요':a.name+' '+a.count[1]+'개 → '+a.count[2]+'개 · 더 아파요';
    case 'ring':return '1초에 체력 '+(r?a.rate[r-1].toFixed(1)+'% → ':'')+a.rate[r].toFixed(1)+'% 회복';
    case 'boots':return '이동 속도 +'+a.speed[r]+'%'+(r===C.maxRank-1?' · 달릴 때 회피':'');
  }
}
const cards=pool(C.cards,(_,i)=>{
  const el=document.createElement('button');
  el.className='card';
  const icon=el.appendChild(document.createElement('canvas'));icon.width=icon.height=88;
  const text=el.appendChild(document.createElement('span'));
  const tag=text.appendChild(document.createElement('b'));tag.className='material';tag.textContent='진화 재료';
  const title=text.appendChild(document.createElement('strong')),rank=text.appendChild(document.createElement('em')),desc=text.appendChild(document.createElement('small'));
  const note=text.appendChild(document.createElement('small'));
  note.className='pair';
  const plus=text.appendChild(document.createElement('small'));plus.className='plus';plus.hidden=true;
  const rib=el.appendChild(document.createElement('i'));rib.className='rib';rib.textContent='✦ 반짝';rib.hidden=true;
  el.appendChild(document.createElement('kbd')).textContent=i+1;
  el.onpointerdown=e=>{
    e.preventDefault();
    if(e.isPrimary&&e.button===0&&choosing&&performance.now()>=unlock){
      e.stopPropagation();choose(i);
    }
  };
  $('choice').appendChild(el);
  return {el,icon,tag,title,rank,desc,note,plus,rib};
});
function partner(id){
  const [a,b]=C.pair;
  return C.oneOfPair?(id===a?b:id===b?a:null):null;
}
// 새 스킬은 빈칸이 있을 때만. 화염과 빙결은 서로 바꾸어 같은 칸을 쓴다.
function fits(id){return skills[id]||skills[partner(id)]||slots.length<C.slots}
function give(id,r,mode='power'){
  if(!ids.includes(id)||!Number.isInteger(r)||r<1||r>C.maxRank||!fits(id))return false;
  if(S[id].hurry){
    if(mode!=='fast'&&mode!=='power')return false;
    const prev=r>skills[id]?skills[id]:0;
    if(!prev)rushed[id]=0;
    if(mode==='fast')rushed[id]+=r-Math.max(1,prev);
  }
  if(id==='fire'&&r>skills.fire)for(let i=0;i<count;i++){
    const m=mobs[i];
    if(m.burn)m.burnHit=S.fire.effect.burn[r-1];
  }
  const other=partner(id);
  if(!skills[id]){
    const at=slots.indexOf(other);
    slots[at<0?slots.length:at]=id;
  }
  if(other)skills[other]=rushed[other]=0;
  if(C.pair.includes(id))bladeSkill=id;
  skills[id]=r;badges();return true;
}
function readyEvolution(){
  return !evolved&&skills.spin===C.maxRank&&skills[bladeSkill]===C.maxRank;
}
function evolve(kind){
  if(blocked()||!C.pair.includes(kind))return false;
  if(slots.length+!skills.spin+!C.pair.some(id=>skills[id])>C.slots)return false;
  evolved='';evolvedAt=null;
  if(skills.spin<C.maxRank)give('spin',C.maxRank);
  if(skills[kind]<C.maxRank)give(kind,C.maxRank);
  openEvolution();hud();return true;
}
function openEvolution(){
  offer.length=glow.length=0;offer.push('evolve');
  sound.quiet();release();choosing=true;buttons(true);$('choice').hidden=false;
  $('remaining').hidden=true;put('levelTitle','진화!');
  const c=cards[0],kind=bladeSkill;
  for(const card of cards)card.el.hidden=card!==c;
  c.el.classList.remove('branch');c.el.classList.add('ascend');
  c.rank.hidden=c.note.hidden=c.tag.hidden=c.plus.hidden=c.rib.hidden=true;c.el.classList.remove('shiny');
  c.title.textContent=V.name[kind];
  c.desc.textContent=kind==='fire'?'타오르는 표창들이 주위를 휩쓸어요':'얼음 표창들이 적을 휩쓸어 늦춰요';
  c.icon.width=520;c.icon.height=180;
  const g=c.icon.getContext('2d');
  g.drawImage(icons.spin,4,46);g.drawImage(icons[kind],132,46);
  line(g,'#ffdf78',7,98,90,126,90);line(g,'#ffdf78',7,112,76,112,104);
  line(g,'#ffdf78',9,242,90,310,90);line(g,'#ffdf78',9,284,64,310,90,284,116);
  g.drawImage(icons[kind+'Whirl'],334,0,180,180);
  c.el.animate([{opacity:.2},{opacity:1}],C.lock*1000);
  unlock=performance.now()+C.lock*1000;
}
function shuffle(groups){
  for(let i=groups.length-1;i>0;i--)remove(groups,i,Math.floor(Math.random()*(i+1)));
}
function deal(){
  offer.length=0;
  const both=C.oneOfPair&&C.pair.every(id=>!skills[id]);
  const deck=[];
  for(const id of ids){
    if(skills[id]>=C.maxRank||skills[partner(id)]||!fits(id))continue;
    if(both&&partner(id)){
      if(id===C.pair[0])deck.push(C.pair);
    }else if(skills[id]&&S[id].hurry)deck.push([id+':power',id+':fast']);
    else deck.push([id]);
  }
  if(!deck.length&&lucky){
    // 모두 다 자란 뒤에는 덤만 주는 반짝 한 장
    brighten();
    if(!offer.length){lucky=false;heal(C.fullHeal);if(pending)deal();return}
    openCards(both);return;
  }
  if(!deck.length){
    while(pending){pending--;heal(C.fullHeal)}
    return;
  }
  shuffle(deck);
  const chosen=[];
  let room=cards.length;
  if(!evolved&&(skills.spin||skills.fire||skills.ice)){
    const needed=deck.find(group=>{
      const id=group[0].split(':')[0];
      if(id==='spin')return !!(skills.fire||skills.ice);
      return skills.spin&&C.pair.includes(id)&&(!skills[bladeSkill]||id===bladeSkill);
    });
    if(needed){chosen.push(needed);room-=needed.length}
  }
  for(const group of deck)if(group!==chosen[0]&&group.length<=room){
    chosen.push(group);room-=group.length;
  }
  shuffle(chosen);
  for(const group of chosen)offer.push(...group);
  brighten();openCards(both);
}
function openCards(both){
  if(lucky)gift=true;
  $('remaining').hidden=lucky||pending<2;
  sound.quiet();release();choosing=true;buttons(true);$('choice').hidden=false;
  put('levelTitle',lucky?'보물상자 · 하나 골라요':'Lv '+level+' · 스킬 선택');put('remaining','남은 선택 '+pending);
  drawCards(both);
  unlock=performance.now()+C.lock*1000;
}
function drawCards(both){
  for(let i=0;i<cards.length;i++){
    const c=cards[i],key=offer[i];c.el.hidden=!key;if(!key)continue;
    const [id,mode]=key.split(':'),lit=!!glow[i],only=mode==='bonus';
    c.el.classList.remove('ascend');c.rank.hidden=false;
    c.el.classList.toggle('shiny',lit);c.el.classList.toggle('calm',!$('flash').checked);
    c.plus.hidden=c.rib.hidden=!lit;if(lit)c.plus.textContent='✦ 덤: '+Y.text[id];
    c.tag.hidden=!!evolved||!(id==='spin'||C.pair.includes(id));
    c.icon.width=c.icon.height=88;
    const r=skills[id],g=c.icon.getContext('2d');g.clearRect(0,0,88,88);g.drawImage(only&&id==='spin'&&evolved?icons[evolved+'Whirl']:icons[key]||icons[id],0,0,88,88);
    if(mode==='fast'){
      oval(g,'#081e37',65,65,23,23);oval(g,'#71faff',65,65,19,19);
      line(g,'#092740',5,65,51,65,65,75,71);
    }
    c.title.textContent=lit?only&&id==='spin'&&evolved?V.name[evolved]:S[id].name:mode==='power'?'더 강하게':mode==='fast'?'더 자주 공격':S[id].name;
    c.rank.textContent=only?'덤만':r?(r+1)+'단계':'새 스킬';c.desc.textContent=only?'지금 스킬은 그대로, 덤이 더해져요':describe(id,r,mode);
    c.note.hidden=lit||!mode&&!(both&&partner(id));
    c.note.textContent=mode?S[id].name+' · 둘 중 하나 선택':'화염과 빙결 중 하나만';
    c.el.classList.toggle('branch',!!mode&&!lit);
    c.el.style.setProperty('--accent',mode==='fast'?'#71faff':accent(id));
    c.el.animate([{opacity:.2},{opacity:1}],C.lock*1000);
  }
}
// 정한 레벨업에 반짝 한 장. 이미 나온 카드 가운데 고르고, 없을 때만 한 장을 바꾼다.
function brighten(){
  glow.length=0;
  if(picks!==Y.pick-1&&!lucky)return;
  const can=Y.skills.filter(id=>!shiny[id]&&!skills[partner(id)]&&fits(id)),of=key=>key.split(':')[0];
  if(!can.length)return;
  const spots=offer.map((key,i)=>i).filter(i=>can.includes(of(offer[i])));
  if(spots.length){glow[pickOne(spots)]=true;return}
  if(offer.length<cards.length){offer.push(shinyKey(pickOne(can)));glow[offer.length-1]=true;return}
  const alone=offer.map((key,i)=>i).filter(i=>offer.filter(key=>of(key)===of(offer[i])).length===1);
  const at=alone.find(i=>S[of(offer[i])].support)??alone.at(-1)??offer.length-1;
  offer[at]=shinyKey(pickOne(can));glow[at]=true;
}
function shinyKey(id){return id+(skills[id]>=C.maxRank?':bonus':skills[id]&&S[id].hurry?':power':'')}
// 시험: 아직 없는 반짝을 나란히 놓고 고른다. 레벨업 횟수에는 넣지 않는다.
function shinyTest(){
  if(blocked()||stress)return false;
  let list=Y.skills.filter(id=>!shiny[id]&&fits(id)&&!(evolved&&skills[partner(id)]));
  if(!list.length){announce(Y.skills.every(id=>shiny[id])?'반짝을 모두 가졌어요!':'빈칸이 없어요');return false}
  // 누를 때마다 다음 세 장을 보여 준다.
  if(list.length>cards.length){const at=testPage++*cards.length%list.length;list=[...list,...list].slice(at,at+cards.length)}
  offer.length=glow.length=0;
  for(const id of list){offer.push(shinyKey(id));glow.push(true)}
  gift=true;$('remaining').hidden=true;
  sound.quiet();release();choosing=true;buttons(true);$('choice').hidden=false;
  put('levelTitle','반짝 카드');drawCards(false);unlock=performance.now()+C.lock*1000;
  $('tests').hidden=true;$('menu').setAttribute('aria-expanded','false');
  return true;
}
function treasureTest(){
  if(blocked()||stress||king||raid)return false;
  placeTreasure(testBox++%T.at.length);
  $('tests').hidden=true;$('menu').setAttribute('aria-expanded','false');return true;
}
function choose(i){
  if(!choosing||!Number.isInteger(i)||!offer[i])return false;
  if(offer[i]==='evolve'){
    evolved=bladeSkill;evolvedAt={level,picks,time};busyTime=C.evolution;breath=0;
    $('burstTitle').style.color=evolved==='fire'?'#ffda67':'#acfaff';
    put('burstTitle',V.name[evolved]+'!');
    offer.length=0;choosing=false;$('choice').hidden=true;buttons(false);
    sound.play('evolve');badges();resetMeter();hud();return true;
  }
  const [id,mode]=offer[i].split(':');
  if(glow[i])shiny[id]=true;
  if(gift)gift=lucky=false;else{picks++;pending--}
  if(mode==='bonus')badges();else give(id,skills[id]+1,mode);
  offer.length=glow.length=0;
  if(readyEvolution()){openEvolution();hud();return true}
  if(pending)deal();
  finishChoice();
  hud();return true;
}
function finishChoice(){
  if(!pending){
    choosing=false;$('choice').hidden=true;buttons(false);immune=Math.max(immune,C.grace);resetMeter();sound.play('pick');
  }
}
function checkLevel(){
  while(xp>=need){xp-=need;need+=C.extra;shine=C.shine;level++;pending++}
  if(lucky)deal();
  else if(pending)deal();
}
function skip(n){
  if(king||blocked()||!Number.isFinite(n)||n<=0)return;
  advanceClock(n);if(owned)charge=Math.min(U.cap,charge+n);
  if(time>=R.at&&time<K.at)golem();
  encounters();hud();
}
function jumpTest(target){
  if(blocked()||stress||king||raid&&target===R)return false;
  if(ids.filter(id=>skills[id]).length<C.cards){
    for(const [id,rank] of Object.entries(target.loadout)){
      if(!skills[id]&&!(id==='fire'&&skills.ice))give(id,rank);
    }
    // 레벨도 그때쯤으로 맞춰 레벨업이 쏟아지지 않게 한다.
    level=Math.max(level,1+ids.reduce((sum,id)=>sum+skills[id],0));
    need=Math.max(need,C.need+C.extra*(level-1));
    if(target===K&&readyEvolution()){
      evolved=bladeSkill;evolvedAt={level,picks,time:target.at};badges();
    }
  }
  time=target.at;introduced=true;
  if(target===K)setRank(topRank());
  if(target===R)golem();
  encounters();hud();
  $('tests').hidden=true;$('menu').setAttribute('aria-expanded','false');
  return true;
}
$('raidTest').onclick=()=>jumpTest(R);
$('bossTest').onclick=()=>jumpTest(K);
// 타격감 비교: 효과를 하나씩, 또는 한꺼번에 끄고 켠다. 끄면 모두 예전 느낌이다.
let kept=null;
const feelRows=[...document.querySelectorAll('[data-feel]')];
function showFeel(){
  for(const b of feelRows){
    const id=b.dataset.feel,off=id==='spark'&&!$('flash').checked||(id==='shake'||id==='stop')&&!$('shake').checked;
    b.setAttribute('aria-pressed',String(feel[id]));
    b.classList.toggle('blocked',feel[id]&&off);
    b.lastElementChild.textContent=feel[id]?off?'설정에서 꺼짐':'켜짐':'꺼짐';
  }
  $('feelAll').textContent=kept?'다시 켜기':'모두 끄기';
}
function setFeel(id,value){feel[id]=value;if(id==='stop'&&!value)stillUntil=0;if(id==='spark'&&!value)nfx=0;showFeel()}
for(const b of feelRows)b.onclick=()=>{kept=null;setFeel(b.dataset.feel,!feel[b.dataset.feel]);b.blur()};
$('feelAll').onclick=()=>{
  const next=kept||{pitch:false,spark:false,shake:false,stop:false};
  kept=kept?null:{...feel};
  for(const id in next)setFeel(id,next[id]);
  $('feelAll').blur();
};
$('feelOpen').onclick=()=>{$('tests').hidden=true;$('menu').setAttribute('aria-expanded','false');$('feel').hidden=false;showFeel()};
$('feelClose').onclick=()=>{$('feel').hidden=true;$('feelClose').blur()};
$('flash').addEventListener('change',showFeel);$('shake').addEventListener('change',()=>{if(!$('shake').checked)stillUntil=0;showFeel()});showFeel();
$('menu').onclick=()=>{
  $('feel').hidden=true;
  $('tests').hidden=!$('tests').hidden;
  $('menu').setAttribute('aria-expanded',String(!$('tests').hidden));$('menu').blur();
};
$('fireTest').onclick=()=>evolve('fire');
$('iceTest').onclick=()=>evolve('ice');
$('rockTest').onclick=golem;
$('ultTest').onclick=giveUlt;
function bombTest(){
  if(blocked())return false;
  dropBomb({x:p.x+B.near,y:p.y});bomb.used=false;
  $('tests').hidden=true;$('menu').setAttribute('aria-expanded','false');return true;
}
$('bombTest').onclick=()=>{bombTest();$('bombTest').blur()};
$('boxTest').onclick=()=>{treasureTest();$('boxTest').blur()};
$('shinyTest').onclick=()=>{shinyTest();$('shinyTest').blur()};
$('castleTest').onclick=()=>{openCastle();travel('castle',$('castleTest'))};
$('desertTest').onclick=()=>{travel('desert',$('desertTest'))};
// 칸 두 개. 물약만 눌리고, 부활석과 빈칸 위에서는 그대로 끌어 움직인다.
const bagSlots=[];
let bagShown=false;
function drawBag(fresh=false){
  if(fresh)bagShown=bag.some(Boolean);
  bagSlots.length=0;
  $('bag').replaceChildren(...bag.map((k,i)=>{
    const el=document.createElement(k===1?'button':'div');el.className=k===1?'pot':k===2?'rock':'none';bagSlots.push(el);
    if(k)el.append(itemArt(k));
    if(k===2)el.append(Object.assign(document.createElement('small'),{textContent:'저절로'}));
    if(k===1){
      el.append(Object.assign(document.createElement('kbd'),{textContent:'QE'[i]}));el.setAttribute('aria-label','회복 물약 쓰기');el.tabIndex=-1;
      el.onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(e.button===0)usePotion(i)};
    }
    return el;
  }));
}
drawBag();
$('ultimate').onpointerdown=e=>{
  e.preventDefault();e.stopPropagation();if(e.button===0)ult();
};
put('skip','시간 +'+C.skip+'초');
put('test','적 '+C.stress+'마리');
$('up').onclick=()=>{
  if(blocked()||stress)return;
  xp+=need;checkLevel();hud();$('up').blur();
};
$('skip').onclick=()=>{skip(C.skip);$('skip').blur()};
window.__sv=Object.freeze({get painted(){return !!storm},get skillArt(){return !!skillArt},stormLook,
  start:begin,get save(){return readSave()},get paidOut(){return paid},get power(){return {hp:C.hp,speed:C.speed,heal:C.heal,magnet:C.magnet+pullPlus,slots:C.slots}},shop:openShop,closeShop,buy,buySlot,askSlot,testGold,makeCode,readCode,pickStars,get stars(){return starRank},get rule(){return [stage.tough,stage.sting]},get waiting(){return waiting},get stage(){return stageId},travel:id=>travel(id,$('castleTest')),home,
  get sound(){return sound.info()},get music(){return music.info()},
  get renderer(){return game?.renderer?.type===Phaser.WEBGL?'webgl':'canvas'},
  get time(){return time},get hp(){return hp},get kills(){return kills},get xp(){return xp},
  get enemies(){return count},get crystals(){return ng},get fps(){return fps},
  get paused(){return paused},get over(){return over},get lowFx(){return lowFx},
  player:Object.freeze({get x(){return p.x},get y(){return p.y}}),
  get level(){return level},get pending(){return pending},get choosing(){return choosing},get won(){return won},
  get fast(){return {...rushed}},get skills(){return {...skills}},get slots(){return slots.slice()},get damage(){return {...damage}},get offer(){return offer.slice()},
  get evolved(){return evolved},get evolvedAt(){return evolvedAt&&{...evolvedAt}},get busy(){return busyTime>0},
  get gauge(){return charge/U.cap},get ultOwned(){return owned},get ultRank(){return ultRank},ult,giveUlt,golem,evolve,
  get bag(){return bag.slice()},usePotion,buyItem:id=>{itemTab=true;return buyItem(id)},showTab,get rise(){return {rising,safe:safeTime,sip,revived,immune}},
  get stats(){return {...stats}},
  get shiny(){return Object.keys(shiny)},get glow(){return offer.map((key,i)=>!!glow[i])},shinyTest,treasureTest,bombTest,get bombAt(){return bomb.at},get extra(){return {surges:nsurge,strands:nstrand,zaps:nl,shots:zapShot,tip:[tipX,tipY],blades:nblade,blooms:nbloom,gusts:ngust,shield,treasures,chill:mobs.slice(0,count).filter(m=>m.chill&&m.slow>0).length,waves:nw,back:waves.slice(0,nw).filter(q=>q.back).length,hops:nhop,passed:mobs.slice(0,count).filter(m=>m.passed&&m.burn>0).length}},
  get feel(){return {...feel}},setFeel,get fx(){return {n:nfx,cap:fxCap(),list:fxs.slice(0,nfx).map(q=>q.name),tremor:{...tremor},still:Math.max(0,stillUntil-performance.now())}},
  effects(value){
    if(typeof value==='boolean'){
      effectsOn=value;
      if(!value)for(let i=0;i<count;i++)clearEffects(mobs[i]);
    }
    return effectsOn;
  },
  raid:()=>jumpTest(R),boss:()=>jumpTest(K),choose,skip,give(id,r,mode){
    if(!give(id,r,mode))return false;
    if(evolved&&(skills.spin<C.maxRank||skills[evolved]<C.maxRank)){evolved='';evolvedAt=null;badges()}
    if(!paused&&!over&&!busyTime&&readyEvolution())openEvolution();
    else if(choosing&&!gift){deal();finishChoice()}
    hud();return true;
  },
  peek(){
    const copy=(a,n)=>a.slice(0,n).map(q=>({...q}));
    return {raid,king:king&&{...king,remaining:finish||king.timer,landing:{x:king.ax,y:king.ay}},calls:calls.slice(0,ncalls).map(q=>({...q})),sinks:sinks.map(q=>({...q})),bound:time<boundUntil,drag:stage.sinks?drag():1,golem:giant&&{...giant},slam:giant?.state==='slam'?{x:giant.ax,y:giant.ay,r:G.radius,remaining:giant.timer}:null,
      bomb:bomb.active?{...bomb}:null,chest:chest.active?{...chest}:null,treasure:treasure.active?{...treasure}:null,jars:stage.jars?(()=>{const a=[];eachJar(W/2,H/2,(x,y)=>a.push({x,y}));return a})():[],gales:gales.filter(q=>q.t>=0).map(q=>({...q})),held:mobs.slice(0,count).filter(m=>m.gale).length,volley:{...volley},flyers:flyers.map(({x,y,stage,angle})=>({x,y,stage,angle})),ult:{wind:beam.wind,flight:beam.t,angle:beam.a,width:beam.width},
      enemies:copy(mobs,count),arrows:copy(arrows,na),crystals:copy(gems,ng),items:copy(items,ni)};
  },
  hurt(n){hurt(n);if(!hp&&!rising&&!over&&!fallen())stop(true);hud()},
  step(dt){
    if(!Number.isFinite(dt))return;
    // 검사용 긴 호출도 실제 걸음 크기로 나눠 빠른 검기가 적을 건너뛰지 않게 한다.
    for(let left=Math.min(dt,C.end);left>1e-9&&!paused&&!over&&!choosing;left-=C.maxStep)
      step(Math.min(left,C.maxStep));
    hud();
  }
});
const resultList=document.createElement('div'),resultRows={};
async function startGame(){
  // 첫 획득 때 버튼의 원형 배경을 처음 그리지 않도록 준비한다.
  resize();
  $('ultimate').inert=true;
  $('ultimate').classList.add('preparing','ready','pulse');
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  try{
    images[0].src=ART.sheet;images[1].src=ART.ground;
    await Promise.all(images.map(image=>image.decode()));
  }catch(error){
    field.hidden=over=true;
    console.error(error);window.loadFail?.();return;
  }
  prepareMagic();prepareWhirls();prepareShiny();prepareIcons();
  $('result').appendChild(resultList);
  for(const key of [...ids,...C.pair.map(kind=>kind+'Whirl')]){
    const row=resultRows[key]=resultList.appendChild(document.createElement('span'));
    row.append(sprite(22,22,g=>g.drawImage(icons[key],0,0,22,22)), '회전 표창 3단계');
  }
  $('veil').inert=true;$('options').hidden=true;
  for(const id of ['kingBar','veil'])$(id).classList.add('preparing');
  put('title','슬라임 킹을 물리쳤어요!');put('go','바로 다시');
  put('outcome','슬라임 킹 체력 23% 남음');
  // 안내 바탕과 단추 그림도 처음 뜰 때 멈칫하지 않게 미리 한 번 그린다.
  for(const id of ['notice','burstTitle']){$(id).textContent='필살기를 얻었어요!';$(id).classList.add('preparing')}
  // 반짝 카드와 별도 처음 뜰 때 멈칫하지 않게 미리 그린다. reset()이 치운다.
  offer.push('wave');glow.push(true);drawCards(false);
  badgesById.wave.el.classList.add('shine');$('badges').replaceChildren(badgesById.wave.el);
  $('choice').style.opacity=.01;$('choice').hidden=false;
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  $('choice').style.opacity='';prepareShop();resize();reset();drawStart();startButtons();
  waiting=paused=true;field.classList.add('waiting');buttons(true);
  game=new Phaser.Game({
    type:Phaser.AUTO,parent:'field',width:W,height:H,input:false,
    banner:false,autoFocus:false,audio:{noAudio:true},
    scene:{create,update:frame}
  });
}
startGame().catch(error=>{console.error(error);window.loadFail?.()});
})();
