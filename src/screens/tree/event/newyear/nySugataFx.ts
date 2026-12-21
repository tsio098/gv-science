// @ts-nocheck
/**
 * シリーズ 5 つそろえの姿のエフェクト（12-10 先生決定「案 v1 のまま」・M07 で出すのは 12-13 21:19 の決定）
 * 下の FX〜は ANCHOR_TREE_logo/png_nb/newyear/sugata/fx.js をそのまま写した（直すときは元の fx.js を直して写し直す）
 * distField・outline・色（SER）・drawSugata は同じ所の page.html の drawCard から（カードの背景と影は描かない）
 */
/* 姿 12 のエフェクト（1 ドット = 魚の 1 マス・色はシリーズの 4 段＋紺の縁）
   ctx = {M(x,y) 体の型, dist 体からの距離, f コマ, cx cy 体の中心, gy 地面, top[x] その列の体の上端, bot[x] 下端, x0 x1 体の左右}
   層 = A 後ろの光（縁なし）・BN 後ろ（縁なし）・BP 後ろの粒（縁あり）・FN 前（縁なし）・FP 前の粒（縁あり）
   色の番号 1 白 2 明 3 本 4 暗 5 紺の縁 */
const LOOP=48;
const TAU=Math.PI*2;
function hash(a,b,c){let h=(a*374761393+b*668265263+c*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296}
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* くり返す値ノイズ（c = マスの大きさ・Lx Ly = 何マスでくり返すか） */
function vn(x,y,c,Lx,Ly,s){
  const X=x/c,Y=y/c,ix=Math.floor(X),iy=Math.floor(Y);let fx=X-ix,fy=Y-iy;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
  const g=(i,j)=>hash(((i%Lx)+Lx)%Lx,((j%Ly)+Ly)%Ly,s);
  const a=g(ix,iy),b=g(ix+1,iy),cc=g(ix,iy+1),d=g(ix+1,iy+1);
  return a*(1-fx)*(1-fy)+b*fx*(1-fy)+cc*(1-fx)*fy+d*fx*fy;
}
const ease=t=>1-(1-t)*(1-t);
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v;

/* ---- 小さな絵（w l b d = 1〜4・o = 紺） ---- */
const SP={
  dot:["w"],
  plus:[".l.","lwl",".l."],
  plusb:[".b.","blb",".b."],
  star:["..l..","..l..","llwll","..l..","..l.."],
  star7:["...l...","...l...","..lwl..","llwwwll","..lwl..","...l...","...l..."],
  flare:["l.....l",".l.l.l.","..lwl..",".lwwwl.","..lwl..",".l.l.l.","l.....l"],
  bub3:[".b.","b.b",".b."],
  bub4:[".bb.","b.wb","b..b",".bb."],
  bub5:[".bbb.","b..wb","b...b","b...b",".bbb."],
  pop:["..b..",".....","b...b",".....","..b.."],
  pop2:["..d..","d...d","..d.."],
  drop:["b","l"],
  drop2:[".b.","blb",".b."],
  note1:["...ww","...bl","...b.","...b.",".bbb.","bbbb.",".bb.."],
  note2:[".wwwww",".b...l",".b...b",".b...b","bb..bb","bb.bbb",".b..b."],
  leaf0:["..llb..",".lbbbbd","lbbbdd.",".dd...."],
  leaf1:["....lb",".llbbd","lbbbd.","lbbd..","dd...."],
  leaf2:["..l..",".lbb.","lbbbd",".bbd.",".bd..","..d.."],
  leaf3:["dd....","lbbd..","lbbbd.",".llbbd","....lb"],
  flake:["..b..","b.l.b",".lwl.","b.l.b","..b.."],
  flake2:["b...b",".blb.",".lwl.",".blb.","b...b"],
  rock:[".lb.","lbbd","bbdd",".dd."],
  rock2:[".bl.","dbbl","ddbb",".dd."],
  rocks:["lb","bd"],
  puff:[".d.","d.d",".d."],
  puff2:["d...d","..d..","d...d"],
  crest:["...wwww.","..wllllw",".wlbbbbl","wlbbd.dl","lbbd...b","bbd....."],
  crest2:["..w.ww..","..wwwwl.",".wllbblw","wlbbd.bl","lbbd...b","bbd....."],
  dia:[".l.","lwl",".l."],
  dia2:[".b.","bld",".d."],
};
function put(B,W,H,x,y,v){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H||!v)return;const i=y*W+x;if(!B[i]||v<B[i])B[i]=v}
function putF(B,W,H,x,y,v){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H||!v)return;B[y*W+x]=v}
function spr(B,W,H,name,x,y,fade=0,flip=false){
  let S=SP[name];if(flip)S=S.map(r=>[...r].reverse().join(""));const h=S.length,w=S[0].length,x0=Math.round(x-(w-1)/2),y0=Math.round(y-(h-1)/2);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ch=S[j][i];if(ch===".")continue;let v="wlbd".indexOf(ch)+1+fade;if(ch==="o")v=5;if(v>4&&ch!=="o")continue;putF(B,W,H,x0+i,y0+j,v)}
}
function line(B,W,H,x0,y0,x1,y1,v,skip){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);
  const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy,n=0;
  for(;;){if(!skip||skip(n))put(B,W,H,x0,y0,v);n++;if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}

/* 体から外へ: 中心から角度 a の向きに進み、最後に体だった所の 1 つ外 */
function edgeAt(c,a){let lx=c.cx,ly=c.cy,gap=0;for(let r=0;r<70;r++){const x=Math.round(c.cx+Math.cos(a)*r),y=Math.round(c.cy+Math.sin(a)*r);if(c.M(x,y)){lx=x;ly=y;gap=0}else if(++gap>6)break}
  return [Math.round(lx+Math.cos(a)*1.5),Math.round(ly+Math.sin(a)*1.5)]}

/* 光の帯: h(x,y,d) を 4 段に。ring1（d≈1）は最低 m1 */
function aura(c,B,R,h,cut,m1){
  const {W,H,dist}=c;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=dist[y*W+x];if(d===0||d>R)continue;
    const v=h(x,y,d);let k=v>=cut[0]?1:v>=cut[1]?2:v>=cut[2]?3:v>=cut[3]?4:0;
    if(d<1.2&&m1&&(!k||k>m1))k=m1;if(k)B[y*W+x]=k}
}
/* 炎の舌: 上に体があるまでの距離 */
function upGap(c,x,y,L){for(let k=1;k<=L;k++){if(c.M(x,y+k))return k}return 0}

const FX={};
/* ===== 紅 A 電気「雷雲の主」: 縁のぱちぱち・弧を描く稲妻・空へ走る放電・火花 ===== */
FX.denki=(c,L)=>{
  const {W,H,f}=c,sd=Math.floor(f/2);
  aura(c,L.A,3,(x,y,d)=>(d<1.5?0.78:d<2.5?0.42:0.18)+0.62*hash(x,y,sd)*(hash(x>>1,y>>1,sd+7)>0.45?1:0.3),[1.25,0.98,0.7,0.52],3);
  const bolt=(pts,age,r)=>{
    for(let lv=0;lv<4;lv++){const n=[pts[0]];for(let i=1;i<pts.length;i++){const A=pts[i-1],Bp=pts[i],mx=(A[0]+Bp[0])/2,my=(A[1]+Bp[1])/2,len=Math.hypot(Bp[0]-A[0],Bp[1]-A[1]);
      const nx=-(Bp[1]-A[1])/(len||1),ny=(Bp[0]-A[0])/(len||1),j=(r()-0.5)*0.55*len;n.push([mx+nx*j,my+ny*j],Bp)}pts=n}
    const core=age<=1?1:age===2?2:3,halo=age===0?2:age===1?3:age===2?4:0,T=new Uint8Array(W*H);
    for(let i=1;i<pts.length;i++)line(T,W,H,pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],core,age===3?(n=>n%2===0):null);
    if(halo)for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(T[i])continue;if(T[i-1]===core||T[i+1]===core||T[i-W]===core||T[i+W]===core)T[i]=halo}
    for(let i=0;i<T.length;i++)if(T[i]&&!c.M(i%W,(i/W)|0))L.BP[i]=L.BP[i]?Math.min(L.BP[i],T[i]):T[i];
    return pts;
  };
  for(let b=0;b<4;b++){const st=b*12+(b%2?5:1),age=((f-st)%LOOP+LOOP)%LOOP;if(age>3)continue;const r=rng(900+b);
    if(b%2===0){ // 背の上で弧を描く
      const a0=-Math.PI*(0.2+0.25*r()),a1=a0-(0.9+0.4*r()),p0=edgeAt(c,a0),p1=edgeAt(c,a1);
      const mx=(p0[0]+p1[0])/2,my=(p0[1]+p1[1])/2,ox=mx-c.cx,oy=my-c.cy,ol=Math.hypot(ox,oy)||1,len=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),out=6+0.35*len;
      bolt([p0,[mx+ox/ol*out,my+oy/ol*out],p1],age,r);
      if(age<=1){spr(L.FP,W,H,"plus",p0[0],p0[1],age);spr(L.FP,W,H,"plus",p1[0],p1[1],age)}
    }else{ // 体から空へ走る放電（枝つき）
      const a=-Math.PI*(0.3+0.4*r()),p0=edgeAt(c,a),l=11+r()*5,p1=[p0[0]+Math.cos(a)*l,p0[1]+Math.sin(a)*l];
      const pts=bolt([p0,p1],age,r);const m=pts[Math.floor(pts.length*0.45)],fa=a+(r()<0.5?0.8:-0.8);
      bolt([m,[m[0]+Math.cos(fa)*6,m[1]+Math.sin(fa)*6]],Math.min(3,age+1),r);
      if(age<=1){spr(L.FP,W,H,"plus",p0[0],p0[1],age);spr(L.FP,W,H,age?"plus":"star",p1[0],p1[1])}
    }
  }
  for(let s=0;s<7;s++){const P=16,ph=Math.floor(s*P/7+s*3)%P,age=(f+ph)%P;if(age>6)continue;const cyc=Math.floor((f+ph)/P);
    const r=rng(70+s*13+cyc*101),a=-Math.PI*(0.05+0.9*r())+(r()<0.25?Math.PI*0.9:0),e=edgeAt(c,a),dd=2+ease(age/6)*(4+4*r());
    const x=e[0]+Math.cos(a)*dd,y=e[1]+Math.sin(a)*dd,k=[1,1,2,2,3,3,4][age];put(L.FP,W,H,x,y,k);if(age<2)put(L.FP,W,H,x-Math.cos(a),y-Math.sin(a),k+1)}
};
/* ===== 紅 B 毒「黒旗の副長」: 立ちのぼる瘴気・泡・したたり ===== */
FX.doku=(c,L)=>{
  const {W,H,f}=c;
  aura(c,L.A,6,(x,y,d)=>{const up=y<c.cy-4?0.62:1.15;return (1.12-0.21*d*up)*(0.52+0.75*vn(x,y+f*0.5,3,40,8,11))},[1.25,0.98,0.7,0.48],3);
  for(let i=0;i<6;i++){const P=24,ph=(i*9)%P,u=((f+ph)%P)/P,cyc=Math.floor((f+ph)/P),r=rng(300+i*17+cyc*31);
    const x0=c.cx-26+r()*48|0,ty=c.top[Math.max(0,Math.min(W-1,x0))]??c.cy-14;
    const x=x0+Math.sin(u*TAU*1.4+i)*1.6,y=ty-2-ease(u)*(14+6*r());
    const B=i%3===1?L.FP:L.BP;
    if(u<0.18)spr(B,W,H,"bub3",x,y,1);else if(u<0.8)spr(B,W,H,u<0.45?"bub4":"bub5",x,y);else if(u<0.9)spr(B,W,H,"pop",x,y);else spr(B,W,H,"pop2",x,y)}
  for(let i=0;i<2;i++){const P=24,age=(f+i*12)%P,cyc=Math.floor((f+i*12)/P),r=rng(500+i*7+cyc*13),x=Math.round(c.cx-14+r()*26),by=(c.bot[x]??c.cy+14)+1;
    if(age<8){put(L.FP,W,H,x,by,age<4?4:3);if(age>=4)put(L.FP,W,H,x,by+1,2)}
    else if(age<14){const t=(age-8)/6,y=by+1+t*t*(c.gy-by);spr(L.FP,W,H,"drop",x,y)}
    else if(age<19){const k=age-14;put(L.FP,W,H,x-1-k,c.gy-1-(k<2?1:0),k<3?3:4);put(L.FP,W,H,x+1+k,c.gy-1-(k<2?1:0),k<3?3:4);if(k<2)put(L.FP,W,H,x,c.gy,2)}}
};
/* ===== 紅 C 宇宙「鐘守り」: めぐる星・またたき ===== */
FX.uchu=(c,L)=>{
  const {W,H,f}=c;
  aura(c,L.A,4,(x,y,d)=>(1.08-0.25*d)*(0.82+0.28*Math.sin(TAU*f/24+x*0.21-y*0.13))+(d>1.5&&hash(x,y,Math.floor(f/3))<0.035?0.6:0),[1.12,0.86,0.62,0.4],3);
  const rx=48,ry=12,tl=-0.14,ox=c.cx,oy=c.cy;
  const P=(a)=>{const x=rx*Math.cos(a),y=ry*Math.sin(a);return [ox+x*Math.cos(tl)-y*Math.sin(tl),oy+x*Math.sin(tl)+y*Math.cos(tl)]};
  for(let s=0;s<3;s++){const a=TAU*f/LOOP+s*TAU/3,z=Math.sin(a),[x,y]=P(a),front=z>0;
    const BN=front?L.FN:L.BN,BP=front?L.FP:L.BP;
    for(let k=1;k<=9;k++){const [tx,ty]=P(a-k*0.05);if(front&&c.M(Math.round(tx),Math.round(ty))&&k>3)continue;put(BN,W,H,tx,ty,Math.min(4,(k<3?2:k<6?3:4)+(front?0:1)))}
    spr(BP,W,H,z>0.4?"star7":z>-0.4?"star":"plus",x,y,z<-0.4?1:0)}
  for(let i=0;i<6;i++){const T=16,ph=(i*11)%T,age=(f+ph)%T,cyc=Math.floor((f+ph)/T),r=rng(40+i*29+cyc*7);
    const ang=-Math.PI*(0.05+0.9*r()),rr=30+r()*18,x=c.cx+Math.cos(ang)*rr*1.3,y=c.cy-8+Math.sin(ang)*rr*0.75;
    const seq=[["dot",3],["plusb",0],["plus",0],["star",0],["star",0],["plus",0],["plusb",0],["dot",3]];if(age<seq.length)spr(L.BP,W,H,seq[age][0],x,y,seq[age][1])}
};
/* ===== 紅 D 地震「火口の主」: 下から熱・光る地割れ・跳ねる石・噴き上がる火の粉 ===== */
FX.jishin=(c,L)=>{
  const {W,H,f}=c,pulse=0.5+0.5*Math.sin(TAU*f/24);
  aura(c,L.A,5,(x,y,d)=>{const b=cl((y-(c.cy-16))/30);return (1.15-0.23*d*(1.3-0.6*b))*(0.58+0.55*vn(x,y+f*0.5,3,40,8,5))*(0.5+0.65*b)},[1.12,0.86,0.62,0.4],3);
  // 地面の熱（体の下が赤く）
  for(let x=c.cx-38;x<=c.cx+38;x++){const t=Math.abs(x-c.cx)/38,hgt=(1-t*t)*(0.6+0.4*pulse);
    for(let k=0;k<3;k++){const v=hgt-k*0.32;if(v<=0)continue;const y=c.gy+2+k;if((x+y+(f>>2))%2&&v<0.4)continue;put(L.BN,W,H,x,y,v>0.55?2:v>0.3?3:4)}}
  const r=rng(77);let x=c.cx-40,y=c.gy+1;const pts=[[x,y]];while(x<c.cx+40){x+=3+Math.floor(r()*4);y=c.gy+1+(r()<0.5?0:(r()<0.5?-1:1));pts.push([x,y])}
  const core=pulse>0.75?1:2;
  for(let i=1;i<pts.length;i++){const far=Math.abs(pts[i][0]-c.cx)>30;line(L.BN,W,H,pts[i-1][0],pts[i-1][1]+1,pts[i][0],pts[i][1]+1,4);line(L.BN,W,H,pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],far?3:core)}
  [[-22,1],[6,-1],[28,1],[-34,-1]].forEach(([dx,dir],i)=>{const bx=c.cx+dx;line(L.BN,W,H,bx,c.gy+1,bx+3*dir,c.gy+4,i%2?3:2)});
  for(let i=0;i<5;i++){const P=24,ph=(i*5)%P,age=(f+ph)%P,cyc=Math.floor((f+ph)/P),rr=rng(200+i*31+cyc*17);if(age>15)continue;
    const x0=c.cx-36+rr()*72,vx=(x0<c.cx?-1:1)*(0.3+rr()*0.7),h=14+rr()*10,t=age/15,x=x0+vx*age,y=c.gy-1-h*4*t*(1-t);
    spr(i%2?L.FP:L.BP,W,H,i%3?(age%6<3?"rock":"rock2"):"rocks",x,y);if(age<3)spr(L.FP,W,H,age<2?"puff":"puff2",x0,c.gy-1,age<2?0:0)}
  for(let i=0;i<8;i++){const P=24,ph=(i*5)%P,age=(f+ph)%P,cyc=Math.floor((f+ph)/P),rr=rng(600+i*9+cyc*5);if(age>12)continue;
    const x=c.cx-30+rr()*60+Math.sin(age*0.7+i)*1.4,y=c.gy-age*1.6;put(L.FP,W,H,x,y,[1,1,1,2,2,2,3,3,3,3,4,4,4][age]);if(age<4)put(L.FP,W,H,x,y+1,2)}
};
/* ===== 白 A 力「灯台守」: 頭上の灯から回る光の束・後ろへ流れる力の線 ===== */
FX.chikara=(c,L)=>{
  const {W,H,f}=c;
  aura(c,L.A,2,(x,y,d)=>d<1.5?1:((x+y+(f>>1))%4<2?0.5:0),[1.5,0.9,0.6,0.4],2);
  const sx=c.cx+4,sy=(c.top[sx]??c.cy-16)-6,a=TAU*f/LOOP;
  for(const sgn of [1,-1]){const cs=Math.cos(a)*sgn,z=Math.sin(a)*sgn,len=46*Math.abs(cs),dir=Math.sign(cs);if(len<3)continue;
    const far=z<0;
    for(let rr=2;rr<len;rr++){const t=rr/len,w=0.5+rr*0.13;
      for(let dy=-Math.ceil(w);dy<=Math.ceil(w);dy++){const e=Math.abs(dy)/w;if(e>1)continue;const x=sx+dir*rr,y=sy+dy;
        let k=e<0.34&&t<0.55?2:e<0.7?3:4;if(t>0.7)k=Math.min(4,k+1);if(far)k=Math.min(4,k+1);
        const chk=(x+y)%2===0;if(k===4&&!chk)continue;if(t>0.85&&(x+2*y)%3)continue;put(L.BN,W,H,x,y,k)}}}
  const front=Math.abs(Math.cos(a))<0.25;
  spr(L.BP,W,H,"plus",sx,sy);put(L.BP,W,H,sx,sy,1);
  if(front)spr(L.FP,W,H,"flare",sx,sy);
  for(const [dy,ln,sp] of [[-7,12,1.5],[1,16,2],[8,10,1.25]]){const y=c.cy+dy,xe=(c.x0??c.cx-34)-2;
    for(let k=0;k<ln;k++){const x=xe-k,t=k/ln;if((k+Math.floor(f*sp))%7>4)continue;put(L.BN,W,H,x,y,t<0.3?2:t<0.7?3:4)}}
  for(let i=0;i<3;i++){const P=16,ph=(i*6)%P,age=(f+ph)%P,cyc=Math.floor((f+ph)/P),r=rng(80+i*5+cyc*3);if(age>4)continue;
    const e=edgeAt(c,-Math.PI*(0.1+0.8*r()));spr(L.FP,W,H,["dot","plus","star","plus","dot"][age],e[0],e[1],age===0||age===4?1:0)}
};
/* ===== 白 B 波動「浜の歌い手」: 足もとの波紋・浮かぶ音符・脈打つ光 ===== */
FX.hado=(c,L)=>{
  const {W,H,f}=c;
  aura(c,L.A,4,(x,y,d)=>(1.05-0.27*d)*(0.68+0.5*Math.max(0,Math.cos(TAU*(f/16-d/4)))),[1.08,0.84,0.6,0.38],3);
  for(let i=0;i<2;i++){const u=((f+i*24)%LOOP)/LOOP,rx=10+40*ease(u),ry=rx*0.24,k=u<0.3?2:u<0.65?3:4,n=Math.ceil(TAU*rx);
    for(let j=0;j<n;j++){const a=j/n*TAU,x=c.cx+Math.cos(a)*rx,y=c.gy+Math.sin(a)*ry;if(u>0.78&&hash(j,i,Math.floor(f/2))<(u-0.78)*3.5)continue;put(Math.sin(a)>0?L.FN:L.BN,W,H,x,y,k)}}
  for(let i=0;i<3;i++){const P=24,ph=(i*8)%P,u=((f+ph)%P)/P,cyc=Math.floor((f+ph)/P),r=rng(400+i*3+cyc*11);
    const x0=c.cx+22+r()*8,y0=c.cy-10,x=x0+(r()-0.3)*14*u+Math.sin(u*TAU*1.2+i)*2,y=y0-ease(u)*24;
    spr(L.FP,W,H,(i+cyc)%2?"note1":"note2",x,y,u<0.6?0:u<0.82?1:2)}
};
/* ===== 白 C 結合「氷縁の見張り」: 背の氷の棘・降る雪の結晶・きらめき ===== */
FX.ketsugo=(c,L)=>{
  const {W,H,f}=c;
  aura(c,L.A,3,(x,y,d)=>d<1.5?0.9:d<2.5?(hash(x,y,3)<0.55?0.65:0):(hash(x,y,4)<0.22?0.45:0),[1.2,0.85,0.6,0.4],2);
  const r=rng(31);let x=c.x0+4;let n=0;
  while(x<c.x1-2){const ty=c.top[x];if(ty!=null){const hgt=3+Math.floor(r()*3)+((Math.floor(f/12)+n)%2);
      for(let k=1;k<=hgt;k++)put(L.BP,W,H,x,ty-k,k===hgt?1:k===hgt-1?2:3);put(L.BP,W,H,x-1,ty-1,3);put(L.BP,W,H,x+1,ty-1,3);if(hgt>4)put(L.BP,W,H,x+1,ty-2,4);
      const P=LOOP,ph=(n*13)%P,age=(f+ph)%P;if(age<4)spr(L.FP,W,H,["dot","plus","star","plus"][age],x,ty-hgt,age===0?1:0);n++}
    x+=5+Math.floor(r()*4)}
  for(let i=0;i<7;i++){const u=((f/LOOP)+i/7)%1,rr=rng(90+i*7),x0=c.cx-50+rr()*100,x=x0+Math.sin(u*TAU*1.5+i)*3,y=c.cy-38+u*(c.gy-c.cy+38);
    spr(i%3===0?L.FP:L.BP,W,H,(Math.floor(f/6)+i)%2?"flake":"flake2",x,y,u>0.85?1:0)}
};
/* ===== 白 D 津波「浜の船頭」: 体の両側で巻き上がる波・足もとの波・しぶき ===== */
FX.tsunami=(c,L)=>{
  const {W,H,f}=c;
  aura(c,L.A,3,(x,y,d)=>(1.05-0.3*d)*(0.72+0.42*vn(x-f*1,y,3,16,40,9)),[1.12,0.85,0.6,0.38],3);
  const half=56,crestX=[];
  // 後ろの波: 尾の外と頭の外で巻く波（体に隠れない所）
  for(let x=c.cx-half;x<=c.cx+half;x++){const u=(x-c.cx)/half,au=Math.abs(u),tp=Math.pow(Math.cos(Math.PI/2*au),0.5);
    const swell=0.5+0.5*Math.sin(TAU*f/48+(u<0?0:Math.PI)),peak=Math.exp(-Math.pow((au-0.8)/0.15,2)),sb=Math.sin(0.3*x-TAU*f/24);
    const hgt=tp*(2.5+1.5*sb)+peak*(4+5*swell),yb=Math.round(c.gy-2-hgt);
    for(let y=yb;y<=c.gy-1;y++){const dd=y-yb;let k=dd===0?2:dd<4?3:4;if(k===4&&(x+y)%2)continue;put(L.BN,W,H,x,y,k)}}
  for(const sg of [-1,1]){const xp=Math.round(c.cx+sg*half*0.8),u=sg*0.8,swell=0.5+0.5*Math.sin(TAU*f/48+(u<0?0:Math.PI)),sb=Math.sin(0.3*xp-TAU*f/24);
    const tp=Math.pow(Math.cos(Math.PI/2*0.8),0.5),yb=Math.round(c.gy-2-(tp*(2.5+1.5*sb)+4+5*swell));
    spr(L.BN,W,H,(f>>2)%2?"crest":"crest2",xp+sg*(-1),yb-2,0,sg>0)}
  // 前の波
  for(let x=c.cx-half;x<=c.cx+half;x++){const tp=Math.pow(Math.cos(Math.PI/2*Math.abs(x-c.cx)/half),0.7);if(tp<0.05)continue;
    const sf=Math.sin(0.23*x+TAU*f/16+1),yf=Math.round(c.gy-tp*(2+2.4*sf)),bot=c.gy+3;
    for(let y=yf;y<=bot;y++){let k=y===yf?2:y<yf+2?3:4;if(y===bot&&(x+y)%2)continue;if(y===yf&&sf>0.8&&(x+f)%3)k=1;putF(L.FN,W,H,x,y,k)}}
  for(let i=0;i<8;i++){const P=16,ph=(i*5)%P,age=(f+ph)%P,cyc=Math.floor((f+ph)/P),r=rng(800+i*13+cyc*7);if(age>11)continue;
    const sd=i%2?1:-1,x0=c.cx+sd*(40+r()*10),vy=1.7+r()*1,vx=sd*(0.3+r()*0.6),x=x0+vx*age,y=c.gy-6-(vy*age-0.17*age*age);
    put(L.FP,W,H,x,y,age<4?1:age<8?2:3);if(age<6)put(L.FP,W,H,x-vx,y+1,3)}
};
/* ===== 金 A 磁力「竜宮の使い」: 頭（N）から尾（S）へ流れる力線・極の光 ===== */
FX.jiryoku=(c,L)=>{
  const {W,H,f}=c;
  aura(c,L.A,3,(x,y,d)=>(1.05-0.3*d)*(0.75+0.3*Math.sin(0.35*x-TAU*f/12)),[1.12,0.85,0.6,0.38],3);
  const xN=c.x1+2,xS=c.x0-2,mx=(xN+xS)/2,rx=(xN-xS)/2,py=c.cy;
  const arcs=[];
  for(let k=1;k<=3;k++)arcs.push({ry:13+8*k,up:true,ph:k*9});
  for(let k=1;k<=2;k++)arcs.push({ry:(c.gy-c.cy)+1+3*k,up:false,ph:k*13+4});
  for(const A of arcs){const n=Math.ceil(Math.PI*(rx+A.ry)*1.2),pts=[];
    for(let j=0;j<=n;j++){const t=j/n*Math.PI,x=Math.round(mx+rx*Math.cos(t)),y=Math.round(py+(A.up?-1:1)*A.ry*Math.pow(Math.sin(t),1.3));const l=pts[pts.length-1];if(!l||l[0]!==x||l[1]!==y)pts.push([x,y])}
    const len=pts.length,heads=[(f*1.6+A.ph)%len,(f*1.6+A.ph+len/2)%len];
    pts.forEach(([x,y],j)=>{let k=j%3===0?4:0;for(const h of heads){const d=(h-j+len)%len;if(d<1)k=1;else if(d<2.5)k=Math.min(k||9,2);else if(d<5)k=Math.min(k||9,3)}if(k)put(L.BN,W,H,x,y,k)})}
  const pu=0.5+0.5*Math.sin(TAU*f/16);
  spr(L.BP,W,H,pu>0.5?"star":"plus",xN,py);put(L.BP,W,H,xN,py,1);spr(L.BP,W,H,pu>0.5?"plus":"plusb",xS,py);
};
/* ===== 金 B 進化「名を返す者」: 体に巻きつく二重の螺旋・昇る光の粒 ===== */
FX.shinka=(c,L)=>{
  const {W,H,f}=c;
  aura(c,L.A,3,(x,y,d)=>(1.05-0.3*d)*(0.72+0.38*Math.sin(0.5*(x+y)-TAU*f/12)),[1.12,0.85,0.6,0.38],3);
  const x0=c.x0-6,x1=c.x1+6,A=22,oy=c.cy;
  for(let x=x0;x<=x1;x++){const tp=Math.pow(Math.sin(Math.PI*(x-x0)/(x1-x0)),0.55),ph=0.15*x-TAU*f/LOOP*2;
    const ya=oy+A*tp*Math.sin(ph),yb=oy-A*tp*Math.sin(ph);
    if(x%6===0&&Math.abs(ya-yb)>4)for(let y=Math.round(Math.min(ya,yb))+2;y<Math.max(ya,yb)-1;y+=2)if(!c.M(x,y))put(L.BN,W,H,x,y,4);
    for(const s of [1,-1]){const y=oy+s*A*tp*Math.sin(ph),z=s*Math.cos(ph),yi=Math.round(y),bead=((x-x0)%5===0);
      if(z>0.2){const on=c.M(x,yi);if(on){if(bead){put(L.FN,W,H,x,yi,1);put(L.FN,W,H,x,yi+1,3)}}else{put(L.FN,W,H,x,yi,bead?1:2);put(L.FN,W,H,x,yi+1,3)}}
      else if(z>-0.2)put(L.BN,W,H,x,yi,3);else{put(L.BN,W,H,x,yi,4);if(bead)put(L.BN,W,H,x,yi,3)}}}
  for(let i=0;i<5;i++){const P=24,ph=(i*5)%P,u=((f+ph)%P)/P,cyc=Math.floor((f+ph)/P),r=rng(700+i*11+cyc*3);
    const x=c.cx-30+r()*60+Math.sin(u*TAU+i),y=c.cy-14-u*22;spr(L.BP,W,H,u<0.55?"dia":"dia2",x,y,u<0.8?0:1)}
};
/* ===== 金 C 炎「浜の大商人」: 背から燃えあがる炎・火の粉 ===== */
FX.honoo=(c,L)=>{
  const {W,H,f}=c;
  aura(c,L.A,14,(x,y,d)=>{const n=vn(x,y+f*1,3,40,16,21),n2=vn(x,y+f*1,6,20,8,22);let hs=d<=4?(1.05-0.26*d)*(0.62+0.55*n):0;
    const g=upGap(c,x,y,14);let ht=0;if(g){const Lc=7+8*n2;ht=g>Lc?0:Math.pow(1-g/Lc,0.9)*(0.55+0.8*n)}return Math.max(hs,ht)},[1.02,0.78,0.55,0.34],3);
  for(let i=0;i<9;i++){const P=24,ph=(i*8)%P,age=(f+ph)%P,cyc=Math.floor((f+ph)/P),r=rng(950+i*7+cyc*19);if(age>13)continue;
    const x0=Math.round(c.cx-26+r()*50),ty=c.top[x0]??c.cy-14,x=x0+Math.sin(age*0.6+i)*1.5+(r()-0.5)*age*0.5,y=ty-6-age*1.6;
    const k=[1,1,1,2,2,2,2,3,3,3,4,4,4,4][age];put(i%3?L.BP:L.FP,W,H,x,y,k);if(age<6&&i%2)put(i%3?L.BP:L.FP,W,H,x,y+1,k+1)}
};
/* ===== 金 D 植物「二代目の船長」: めぐる葉・足もとの芽と花・花粉 ===== */
FX.shokubutsu=(c,L)=>{
  const {W,H,f}=c;
  aura(c,L.A,3,(x,y,d)=>(1.05-0.33*d)*(0.78+0.32*vn(x,y-f*0.5,4,30,12,3)),[1.15,0.85,0.6,0.38],3);
  for(let i=0;i<4;i++){const a=TAU*f/LOOP+i*TAU/4+0.4,z=Math.sin(a),x=c.cx+47*Math.cos(a),y=c.cy-4+10*z+3*Math.sin(2*a+i);
    const fr=["leaf0","leaf1","leaf2","leaf3"][Math.floor((f/4+i*2))%4];spr(z>0?L.FP:L.BP,W,H,fr,x,y,z<-0.4?1:0)}
  [[-44,5,0],[-35,7,1],[34,7,1],[44,6,0]].forEach(([dx,h,back],i)=>{const bx=c.cx+dx,B=back?L.BP:L.FP,ph=TAU*f/24+i*1.7;
    let px=bx;for(let k=0;k<h;k++){const sx=Math.round(bx+Math.sin(ph)*0.9*(k/h)*(k/h)*2);put(B,W,H,sx,c.gy-k,k<2?4:3);px=sx;
      if(k===2||k===4){const dd=(k===2)?-1:1;put(B,W,H,sx+dd,c.gy-k,3);put(B,W,H,sx+2*dd,c.gy-k-1,2)}}
    const tx=px,ty=c.gy-h;
    if(i===1||i===2){const u=((f+i*24)%LOOP)/LOOP;if(u<0.4)spr(B,W,H,"dot",tx,ty,1);else if(u<0.5)spr(B,W,H,"plusb",tx,ty-1);else spr(B,W,H,"plus",tx,ty-1,u>0.92?1:0)}
    else put(B,W,H,tx,ty,2)});
  for(let i=0;i<5;i++){const P=24,ph=(i*5)%P,age=(f+ph)%P,cyc=Math.floor((f+ph)/P),r=rng(55+i*3+cyc*9);if(age>16)continue;
    put(L.FP,W,H,c.cx-36+r()*72+Math.sin(age*0.5+i)*1.5,c.gy-7-age*1.3,age<5?1:age<10?2:age<14?3:4)}
};

function distField(M,W,H){
  const d=new Float32Array(W*H).fill(99);
  for(let i=0;i<W*H;i++)if(M[i])d[i]=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;let v=d[i];if(!v)continue;
    if(x>0)v=Math.min(v,d[i-1]+1);if(y>0){v=Math.min(v,d[i-W]+1);if(x>0)v=Math.min(v,d[i-W-1]+1.4);if(x<W-1)v=Math.min(v,d[i-W+1]+1.4)}d[i]=v}
  for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const i=y*W+x;let v=d[i];if(!v)continue;
    if(x<W-1)v=Math.min(v,d[i+1]+1);if(y<H-1){v=Math.min(v,d[i+W]+1);if(x<W-1)v=Math.min(v,d[i+W+1]+1.4);if(x>0)v=Math.min(v,d[i+W-1]+1.4)}d[i]=v}
  return d;
}
function outline(B,W,H){
  const o=new Uint8Array(B);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(B[i])continue;
    if((x>0&&B[i-1]&&B[i-1]<5)||(x<W-1&&B[i+1]&&B[i+1]<5)||(y>0&&B[i-W]&&B[i-W]<5)||(y<H-1&&B[i+W]&&B[i+W]<5))o[i]=5}
  return o;
}
/** シリーズ（nyPartText の series）→ エフェクトの型と 4 段の色（page.html の SER） */
const SER_FX={
 "テンペスト":["denki",["#FFFFFF","#FFF3C4","#FFD86B","#E8A33A"]],
 "黒旗":["doku",["#F3E2FF","#D9A6F0","#B05CD0","#6A2C8E"]],
 "カリヨン":["uchu",["#FFFFFF","#AEB8FF","#5D6BE0","#2E3590"]],
 "奈落":["jishin",["#FFE3A6","#F39A4A","#B8743E","#6A3A22"]],
 "ライトキーパー":["chikara",["#FFFFFF","#E9EEF7","#B5C3D8","#6C7F9E"]],
 "セイレーン":["hado",["#FFFFFF","#FFD3E6","#F49AC1","#B5567F"]],
 "フロストガード":["ketsugo",["#FFFFFF","#D2F6FC","#8FE0F2","#3F94BE"]],
 "大潮":["tsunami",["#FFFFFF","#A9D3F5","#3E7CC0","#1F4680"]],
 "竜宮":["jiryoku",["#FFF0D6","#FFC27A","#F0913A","#A8521A"]],
 "ネームレス":["shinka",["#E6FFF8","#9EEBD8","#3FBFA5","#1C6E62"]],
 "バザール":["honoo",["#FFF6D0","#FFD86B","#E8483C","#8E1E2C"]],
 "二代目":["shokubutsu",["#F0FFD8","#AEE38A","#5CBF5A","#2C7A3A"]]
};
const NAVY=[6,24,62],hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
export const SUGATA_W=124,SUGATA_H=92,SUGATA_FISH=[24,26],SUGATA_LOOP=LOOP;
export const hasSugata=series=>!!SER_FX[series];
/** シリーズの色（ボード M07 のシリーズの枠: on = 点・ink = 名前）。エフェクトの 4 段の本色・明色 */
export const seriesInk=series=>SER_FX[series]?{on:SER_FX[series][1][2],ink:SER_FX[series][1][1]}:null;
/**
 * 1 コマを描く: back = 体の後ろ（光・後ろの粒）・front = 体の前（前の粒）。体とパーツは画面の img が描く（ここでは型を取るだけ）
 * sheet = bas_sheet（684×56）・lays = 着けたパーツの層（同じコマ割り）・f9 = いま画面に出ている魚のコマ・fk = エフェクトのコマ（0〜47）。背景は透明
 * 魚の位置 = キャンバスの (24,26)（SUGATA_FISH）
 */
export function drawSugata(back,front,work,sheet,lays,series,f9,fk){
  const W=SUGATA_W,H=SUGATA_H,CX=W/2,CY=62,gy=CY+17,[k,pal]=SER_FX[series],rgb=[null,...pal.map(hx),NAVY];
  const g=work;g.clearRect(0,0,W,H);g.imageSmoothingEnabled=false;
  g.drawImage(sheet,76*f9,0,76,56,CX-38,CY-36,76,56);for(const L of lays)g.drawImage(L,76*f9,0,76,56,CX-38,CY-36,76,56);
  const fd=g.getImageData(0,0,W,H).data,M=new Uint8Array(W*H);for(let i=0;i<W*H;i++)M[i]=fd[i*4+3]>=128?1:0;
  const top=new Array(W).fill(null),bot=new Array(W).fill(null);let x0=W,x1=-1;
  for(let x=0;x<W;x++)for(let y=0;y<H;y++)if(M[y*W+x]){if(top[x]==null)top[x]=y;bot[x]=y;if(x<x0)x0=x;if(x>x1)x1=x}
  const Lr={A:new Uint8Array(W*H),BN:new Uint8Array(W*H),BP:new Uint8Array(W*H),FN:new Uint8Array(W*H),FP:new Uint8Array(W*H)};
  FX[k]({W,H,M:(x,y)=>x>=0&&y>=0&&x<W&&y<H&&M[y*W+x]===1,dist:distField(M,W,H),f:fk%LOOP,cx:CX,cy:CY,gy,top,bot,x0,x1},Lr);
  const paint=(c,Ls)=>{const img=c.createImageData(W,H),o=img.data;for(const B of Ls)for(let i=0;i<W*H;i++){const v=B[i];if(!v)continue;const p=rgb[v];o[i*4]=p[0];o[i*4+1]=p[1];o[i*4+2]=p[2];o[i*4+3]=255}c.putImageData(img,0,0)};
  paint(back,[Lr.A,Lr.BN,outline(Lr.BP,W,H)]);   // 後ろの層は体の img が上に重なる（page.html と同じ見え方）
  paint(front,[Lr.FN,outline(Lr.FP,W,H)]);
}
