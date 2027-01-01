'use strict';
// 배경음: 위는 스테이지마다 고르는 곡 자료, 아래는 어떤 곡이든 연주하는 코드.
// 이 파일을 못 받아도 게임은 소리 없이 그대로 된다.
(()=>{
// 스테이지마다 곡 하나. 새 스테이지는 여기에 한 줄, 아래 SONGS에 곡 하나를 더한다.
const STAGES={forest:'adventure',castle:'tension',desert:'sunset'};
/* melody  한 칸이 한 마디. 음/길이(8분음표 수), -는 쉼. 한 마디의 합은 8.
   chords  마디마다 화음 하나. C/E 는 낮은 음이 E.
   scenes  같은 가락을 장면마다 다르게 연주하는 방법
     bpm 빠르기 / level 크기 / lead 가락 악기들 [악기, 크기, 옥타브, 음 길이 비율]
     bass 낮은 음(1 뿌리음, 5 다섯째, 8 옥타브, - 이어짐, . 쉼) / arp 화음을 풀어 치기(0~5)
     pad 화음을 길게 / drums 큰북 k, 작은북 s, 딸깍 h, 둥둥 t (숫자는 세기 1~9) */
const SONGS={
  adventure:{
    name:'씩씩한 모험',swing:.5,
    chords:'F C/E Dm Bb F Am Bb C Dm Bb Gm C',
    melody:`A4/1 F4/1 C5/3 A4/1 G4/2 | E4/3 G4/1 C4/2 E4/2 | F4/1 E4/1 A4/3 F4/1 D4/2 | D4/2 F4/2 Bb4/3 A4/1
      | C5/3 A4/1 F4/1 A4/1 D5/2 | C5/2 E4/2 A4/4 | Bb4/1 C5/1 D5/3 Bb4/1 F4/2 | G4/5 -/1 E4/1 G4/1
      | A4/3 D5/3 C5/2 | Bb4/1 A4/1 F4/3 D4/1 F4/2 | G4/2 Bb4/3 A4/1 G4/2 | E4/2 G4/2 C5/3 Bb4/1`,
    scenes:{
      calm:{bpm:104,level:.009,lead:[['soft',.30,0,.9]],bass:['1--.5-1-'],bassVol:.30,arp:['0.1.2.1.'],arpVol:.10,pad:.05,
        drums:{k:['6...5...'],h:['..2...2.']}},
      raid:{bpm:140,level:.0105,lead:[['pulse',.25,0,.75],['soft',.12,-1,.75]],bass:['1.1.5.1.','1.1.8.5.'],bassVol:.32,arp:['0121012101210121'],arpVol:.085,pad:0,
        drums:{k:['7..47...'],s:['..5...5.','..5...53'],h:['23232323']}},
      king:{bpm:100,level:.011,lead:[['brass',.25,0,.97],['brass',.17,-1,.97]],bass:['1---1-5-'],bassVol:.36,arp:['0.2.3.2.'],arpVol:.05,pad:.11,
        drums:{k:['8.....5.'],s:['....6...'],t:['......45','....4.56']}}
    }
  },
  tension:{
    name:'두근두근 긴장',swing:.5,
    chords:'Am F Dm E Am Bb F E Dm Am Bb E',
    melody:`A4/3 -/1 C5/1 B4/1 E4/2 | F4/3 A4/2 G4/1 F4/2 | D4/2 F4/1 A4/3 F4/2 | E4/3 G#4/1 B4/4
      | C5/3 -/1 B4/1 A4/1 E4/2 | Bb4/3 F4/1 D4/2 F4/2 | A4/2 C5/3 A4/1 F4/2 | E4/2 F4/1 E4/2 D4/1 B3/2
      | F4/1 A4/1 D5/4 C5/2 | E4/3 A4/1 C5/2 A4/2 | Bb4/2 D5/3 Bb4/1 F4/2 | G#4/3 E4/1 B4/2 G#4/2`,
    scenes:{
      calm:{bpm:98,level:.009,lead:[['hollow',.28,0,.85]],bass:['1..1..1.'],bassVol:.34,arp:['0...2...'],arpVol:.08,pad:.055,
        drums:{k:['6.4.....'],h:['....2..2']}},
      raid:{bpm:144,level:.0105,lead:[['pulse',.24,0,.7],['hollow',.13,-1,.7]],bass:['11118151'],bassVol:.31,arp:['0210321002103210'],arpVol:.08,pad:0,
        drums:{k:['7.4.7.4.'],s:['..5...5.','..5..35.'],h:['.3.3.3.3']}},
      king:{bpm:96,level:.011,lead:[['brass',.24,0,.97],['brass',.20,-1,.97]],bass:['1--11---'],bassVol:.38,arp:['0...3...'],arpVol:.05,pad:.12,
        drums:{k:['8..5....'],s:['....5...'],t:['.....345','6....456']}}
    }
  },
  sunset:{
    name:'노을 낙타길',swing:.5,
    chords:'D Eb D Cm Gm Eb D D Gm Cm Eb D',
    melody:`A4/3 Bb4/1 A4/1 F#4/3 | G4/2 Bb4/2 A4/1 G4/3 | F#4/1 G4/1 A4/4 D4/2 | Eb4/3 G4/1 C5/4
      | D5/3 C5/1 Bb4/2 A4/2 | Bb4/2 G4/2 Eb5/3 D5/1 | C5/1 Bb4/1 A4/2 F#4/4 | A4/1 G4/1 F#4/1 Eb4/1 D4/4
      | G4/2 Bb4/2 D5/4 | Eb5/1 D5/1 C5/3 G4/3 | Bb4/2 A4/1 G4/1 Bb4/2 G4/2 | F#4/1 G4/1 F#4/1 Eb4/1 D4/4`,
    scenes:{
      calm:{bpm:96,level:.009,lead:[['hollow',.28,0,.92]],bass:['1--5--1-'],bassVol:.33,arp:['0..2..1.'],arpVol:.10,pad:.055,
        drums:{k:['6..4....'],h:['..3..3.2']}},
      raid:{bpm:140,level:.0105,lead:[['pulse',.24,0,.75],['hollow',.13,-1,.75]],bass:['1..1..5.','1..1..8.'],bassVol:.32,arp:['0121012101210121'],arpVol:.08,pad:0,
        drums:{k:['7..6..5.'],s:['...4..5.','...4..55'],h:['32232232']}},
      king:{bpm:98,level:.011,lead:[['brass',.24,0,.97],['brass',.18,-1,.97]],bass:['1--1--5-'],bassVol:.37,arp:['0..3..2.'],arpVol:.05,pad:.11,
        drums:{k:['8..5....'],s:['....5...'],t:['......56','....4.56']}}
    }
  }
};

const TAU=Math.PI*2,RATE=24000,PIECE=2048,SCENES=['calm','raid','king'];
// h 배음 크기, a 시작, d 줄어듦, s 남는 크기, r 끝(초), v 떨림
const odd=p=>Array.from({length:15},(_,i)=>i%2?0:1/(i+1)**p);
const VOICE={
  soft:{h:odd(1.6),a:.012,d:.35,s:.55,r:.07,v:.003},
  hollow:{h:odd(1.25),a:.02,d:.5,s:.5,r:.12,v:.004},
  pulse:{h:Array.from({length:16},(_,i)=>Math.sin(Math.PI*(i+1)/4)/(i+1)*1.3),a:.008,d:.2,s:.55,r:.05,v:.003},
  brass:{h:Array.from({length:10},(_,i)=>1/(i+1)**1.25),a:.03,d:.6,s:.75,r:.1,v:.004},
  bass:{h:odd(1.5).map((x,i)=>i===1?.35:x),a:.008,d:.3,s:.6,r:.05,v:0},
  pluck:{h:odd(1.8),a:.006,d:.13,s:.12,r:.06,v:0},
  pad:{h:odd(2),a:.12,d:1,s:.8,r:.2,v:.002}
};
// 북: [길이, 시작 높이, 끝 높이, 바람 비율, 바람 부드러움, 크기]
const HIT={k:[.2,135,48,.02,.2,.62],s:[.15,205,150,.72,.33,.34],h:[.045,0,0,1,.5,.12],t:[.3,150,82,.06,.2,.5]};
const LETTER={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const pitch=s=>LETTER[s[0]]+(s[1]==='#'?1:s[1]==='b'?-1:0);
function chord(s){
  const [body,low]=s.split('/'),minor=body.endsWith('m'),r=48+(pitch(body)+12)%12;
  return {bass:40+(pitch(low||body)+20)%12,notes:[0,minor?3:4,7,12,minor?15:16,19].map(x=>r+x)};
}
const parse=text=>text.split('|').map(bar=>bar.trim().split(/\s+/).map(t=>{
  const [n,len]=t.split('/');
  return {midi:n==='-'?null:pitch(n)+12*(Number(n.slice(-1))+1),len:+len};
}));
// 한 장면을 끝과 처음이 이어지는 소리 한 줄로 만든다. 끝에서 남은 울림은 처음으로 넘긴다.
// 조금씩 나누어 만들 수 있게 yield 에서 쉰다.
function* render(song,scene){
  const S=song.scenes[scene],bars=parse(song.melody),chords=song.chords.split(' ').map(chord),beat=60/S.bpm;
  const n=Math.round(bars.length*4*beat*RATE),out=new Float32Array(n),drums=new Float32Array(n),tables={};
  const at=e=>{const b=Math.floor(e/2),f=e/2-b,w=song.swing;return (b+(f<.5?f*2*w:w+(f-.5)*2*(1-w)))*beat};
  let seed=20261229,made=0;
  function table(name,midi){
    if(tables[name+midi])return tables[name+midi];
    const f=440*2**((midi-69)/12),t=tables[name+midi]=new Float32Array(1025);
    VOICE[name].h.forEach((a,i)=>{
      const k=i+1;if(!a||k*f>5000)return;
      const g=a/(1+(k*f/3000)**2);
      for(let j=0;j<1025;j++)t[j]+=g*Math.sin(TAU*k*j/1024);
    });
    return t;
  }
  function* note(name,midi,from,to,vol){
    const V=VOICE[name],t=table(name,midi),step=440*2**((midi-69)/12)*1024/RATE;
    const hold=(at(to)-at(from))*RATE,end=Math.round(hold+V.r*RATE),fall=Math.exp(-1/V.d/RATE);
    let p=0,q=Math.round(at(from)*RATE)%n,decay=1-V.s,move=step;
    for(let i=0;i<end;i++){
      if(V.v&&!(i&31)&&i>.2*RATE)move=step*(1+V.v*Math.min(1,(i/RATE-.2)*3)*Math.sin(TAU*5.2*i/RATE));
      let env=V.s+decay;decay*=fall;
      if(i<V.a*RATE)env*=i/RATE/V.a;
      if(i>hold)env*=(1-(i-hold)/(end-hold))**2;
      const j=p|0;out[q]+=vol*env*(t[j]+(t[j+1]-t[j])*(p-j));
      p+=move;if(p>=1024)p-=1024;
      if(++q===n)q=0;
      if(!(++made%PIECE))yield;
    }
  }
  function drum(kind,e,force){
    const [len,hi,lo,air,soft,vol]=HIT[kind],m=Math.round(len*RATE),s=Math.round(at(e)*RATE);
    let p=0,z=0;
    for(let i=0;i<m;i++){
      const u=i/m;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      p+=TAU*(lo+(hi-lo)*(1-u)**4)/RATE;z+=soft*(seed/2147483648-1-z);
      drums[(s+i)%n]+=force*vol*Math.min(1,i/RATE/.003)*(1-u)**3*((1-air)*Math.sin(p)+air*z*1.6);
    }
  }
  for(let b=0;b<bars.length;b++){
    const c=chords[b],e0=b*8;let e=e0;
    for(const x of bars[b]){
      if(x.midi!==null)for(const [voice,vol,octave,ratio] of S.lead)yield* note(voice,x.midi+octave*12,e,e+x.len*ratio,vol);
      e+=x.len;
    }
    const bass=S.bass[b%S.bass.length];
    for(let i=0;i<bass.length;i++)if('158'.includes(bass[i])){
      let to=i+1;while(bass[to]==='-')to++;
      yield* note('bass',c.bass+{1:0,5:7,8:12}[bass[i]],e0+i,e0+to-.15,S.bassVol);
    }
    const arp=S.arp[b%S.arp.length],w=8/arp.length;
    for(let i=0;i<arp.length;i++)if(arp[i]!=='.')yield* note('pluck',c.notes[+arp[i]]+12,e0+i*w,e0+(i+.9)*w,S.arpVol);
    if(S.pad)for(const m of c.notes.slice(0,3))yield* note('pad',m,e0,e0+7.8,S.pad);
    for(const [kind,list] of Object.entries(S.drums)){
      const p=list[b%list.length],q=8/p.length;
      for(let i=0;i<p.length;i++)if(p[i]!=='.'){drum(kind,e0+i*q,p[i]/9);yield}
    }
  }
  // 메아리와 높은 소리 줄이기는 두 바퀴 돌려서 끝과 처음의 상태를 맞춘다.
  const delay=Math.round(beat*.75*RATE),wet=new Float32Array(n),k=1-Math.exp(-TAU*4200/RATE),kh=1-Math.exp(-TAU*500/RATE);
  for(let i=0,j=n-delay;i<n*2;i++){
    const q=i<n?i:i-n;wet[q]=out[q]+.26*wet[j];if(++j===n)j=0;
    if(!(i%(PIECE*4)))yield;
  }
  let z=0,low=0,sum=0;
  for(let i=0;i<n*2;i++){
    const q=i<n?i:i-n;z+=k*(wet[q]+drums[q]-z);low+=kh*(z-low);out[q]=z;if(i>=n)sum+=(z-low)**2;
    if(!(i%(PIECE*4)))yield;
  }
  // 귀에 잘 들리는 높이(500Hz 위)를 기준으로 크기를 맞춘다.
  const g=S.level/Math.sqrt(sum/n);
  for(let i=0;i<n;i++){out[i]*=g;if(!(i%(PIECE*4)))yield}
  return out;
}

// 스테이지 하나의 배경음. 게임은 화면을 그릴 때마다 update 만 부른다.
function player(stage){
  const song=SONGS[STAGES[stage]||STAGES.forest],bars=song.chords.split(' ').length,waves={},buffers={};
  let job=null,making='',ctx,gain,now=null,place=0,last='',level=-1;
  // ms 동안만 만들고 돌려준다. 지금 필요한 장면부터 만든다.
  function prepare(ms,want='calm'){
    const until=performance.now()+ms;
    do{
      if(!job){
        making=[want,...SCENES].find(s=>!waves[s]&&!buffers[s]);
        if(!making)return true;
        job=render(song,making);
      }
      const r=job.next();
      if(r.done){waves[making]=r.value;job=null}
    }while(performance.now()<until);
    return false;
  }
  function drop(fade){
    if(!now)return;
    const t=ctx.currentTime,v=now;now=null;
    place=((t-v.from)%v.len)/v.len;
    v.gain.gain.cancelScheduledValues(t);v.gain.gain.setValueAtTime(v.gain.gain.value,t);
    v.gain.gain.linearRampToValueAtTime(0,t+fade);v.src.stop(t+fade+.02);
  }
  function play(scene,fadeIn){
    if(waves[scene]){
      const d=waves[scene],b=buffers[scene]=ctx.createBuffer(1,d.length,RATE);
      b.getChannelData(0).set(d);delete waves[scene];
    }
    const b=buffers[scene],moved=scene!==last;
    drop(.8);
    // 장면이 바뀌면 같은 마디의 처음부터, 쉬었다 돌아오면 멈춘 자리부터.
    const from=(moved?Math.floor(place*bars+1e-6)/bars:place)*b.duration;
    const src=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime;
    src.buffer=b;src.loop=true;src.connect(g);g.connect(gain);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+fadeIn);
    src.onended=()=>{src.disconnect();g.disconnect()};
    src.start(t,from);now={scene,src,gain:g,from:t-from,len:b.duration};last=scene;
  }
  return {
    prepare,
    // 자리를 기억하고 멈춘다. 다음 update 에서 이어진다.
    hold(fade=.05){drop(fade)},
    // 처음으로 되돌린다.
    stop(fade=1.2){drop(fade);place=0;last=''},
    update(audio,scene,volume){
      if(audio!==ctx){
        now=null;ctx=audio;gain=ctx.createGain();gain.gain.value=volume;gain.connect(ctx.destination);level=volume;
      }
      if(volume!==level){
        const t=ctx.currentTime;gain.gain.cancelScheduledValues(t);gain.gain.setValueAtTime(gain.gain.value,t);
        gain.gain.setTargetAtTime(volume,t,volume<level?.08:.25);level=volume;
      }
      if(now?.scene!==scene&&(waves[scene]||buffers[scene]))play(scene,now?.2:.25);
    },
    info:()=>({scene:now?.scene||'',place:now?((ctx.currentTime-now.from)%now.len)/now.len:place,level,ready:SCENES.filter(s=>waves[s]||buffers[s])})
  };
}
window.StageMusic={player,render,SONGS,STAGES};
})();
