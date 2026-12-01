import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),isE=v=>v?.e,D='#DIV/0!',V='#VALUE!',N='#N/A',U='#NUM!';
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const EP=Date.UTC(1899,11,30);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]{1,2}|[-+*/^&%(),]))/y;
function ps(s){s=s.trim();let t=[],m;TK.lastIndex=0;while(TK.lastIndex<s.length){m=TK.exec(s);t.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[2,m[3].replace(/\$/g,'')]:m[4]?[3,m[4].toUpperCase()]:m[5])}let i=0;const k=v=>t[i]===v;
const b=(n,o)=>()=>{let a=n();while(o.includes(t[i]))a=[5,t[i++],a,n()];return a};
const p=()=>{const x=t[i++];if(x[0]<2)return[0,x[1]];if(x[0]==2){const[a,z]=x[1].split(':').map(w=>[w.charCodeAt(0)-64,+w.slice(1)]),y=z||a;return[6,Math.min(a[0],y[0]),Math.min(a[1],y[1]),Math.max(a[0],y[0]),Math.max(a[1],y[1])]}if(x[0]==3){if(k('(')){i++;const a=[];if(!k(')')){a.push(c());while(k(',')){i++;a.push(c())}}i++;return[4,x[1],a]}return x[1]=='TRUE'?[0,true]:x[1]=='FALSE'?[0,false]:[7,x[1]]}if(x=='('){const e=c();i++;return e}throw 0};
const u=()=>{let a=k('-')||k('+')?[8,t[i++],u()]:p();while(k('%')){i++;a=[9,a]}return a};
const c=b(b(b(b(b(u,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return c()}
function wb(s){
const A=new Map(),o=[];
for(const l of s.trimEnd().split('\n')){const[f,v]=l.split('\t'),x={c:f.charCodeAt(0)-64,r:+f.slice(1)};
if(v[0]=='='){x.a=ps(v.slice(1));o.push([f,x.c,x.r])}else x.v=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v;
A.set(x.r*32+x.c,x)}
const F=[...A.values()].filter(x=>x.a),ci=new Set();
const nm=(n,d)=>{if(n[0]==6){for(const g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])d.add(g)}else if(n[0]==5){nm(n[2],d);nm(n[3],d)}else if(n[0]==8)nm(n[2],d);else if(n[0]==9)nm(n[1],d);else if(n[0]==4)for(const a of n[2])nm(a,d)};
const dp=f=>{const d=new Set();nm(f.a,d);return[...d]};
for(const f of F){const s=new Set([f]),q=dp(f);while(q.length){const w=q.pop();if(w===f){ci.add(f);break}if(s.has(w))continue;s.add(w);for(const x of dp(w))q.push(x)}}
const get=(c,r)=>{const x=A.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return E('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(isE(v))return v;if(typeof v=='boolean')return v?1:0;const m=R.exec(v);return m?m[2]?+m[1]/100:+m[1]:E(V)};
const tx=v=>{if(typeof v=='string')return v;if(v===null)return'';if(isE(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15)};
const tb=v=>{if(typeof v=='boolean')return v;if(isE(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E(V)};
const fi=x=>isFinite(x)?x:E(U);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{a=a??(typeof b=='number'?0:typeof b=='string'?'':b===null?0:false);b=b??(typeof a=='number'?0:typeof a=='string'?'':false);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=n=>n[0]==6?n:null;
const cs=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cs(q)){if(isE(v))return v;if(typeof v=='number')o.push(v)}}else{const v=tn(ev(n));if(isE(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const z=od(x,v);if(t==0){if(z==0)return k}else if(t==1?z<=0:z>=0)f=k;else break}return f};
const ar=(a,l,h)=>a.length<l||a.length>h;
const Z=a=>{const v=tn(ev(a));return isE(v)?v:Math.trunc(v)};
const sd=(a,l)=>{if(ar(a,1,2))return E(V);const t=tx(ev(a[0]));if(isE(t))return t;const n=a.length==2?Z(a[1]):1;if(isE(n))return n;if(n<0)return E(V);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pa=(a,k)=>{if(ar(a,1,1))return E(V);let n=tn(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(U);const t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const ag=(a,f)=>{const x=ns(a);if(isE(x))return x;let s=0;for(const v of x)s+=v;return f(s,x.length)};
const ex=(a,h)=>{const x=ns(a);if(isE(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const H={
SUM:a=>ag(a,fi),
AVERAGE:a=>ag(a,(s,n)=>n?fi(s/n):E(D)),
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&R.test(v)))n++}}return n},
IF:a=>{if(ar(a,2,3))return E(V);const c=tb(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(ar(a,3,4))return E(V);const v=ev(a[0]);if(isE(v))return v;if(v===null)return E(N);const q=rc(a[1]);if(!q)return E(V);const c=Z(a[2]);if(isE(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(isE(p))return p;if(c<1)return E(V);if(c>q[3]-q[1]+1)return E('#REF!');const k=lk(v,cs([6,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?E(N):get(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ar(a,2,3))return E(V);const q=rc(a[0]);if(!q)return E(V);let r=Z(a[1]);if(isE(r))return r;let c=1;if(a.length==3){c=Z(a[2]);if(isE(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E('#REF!');return get(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ar(a,2,3))return E(V);const v=ev(a[0]);if(isE(v))return v;if(v===null)return E(N);const q=rc(a[1]);if(!q)return E(V);let t=1;if(a.length==3){t=Z(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return E(N);const k=lk(v,cs(q),t);return k<0?E(N):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=tx(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ar(a,1,1))return E(V);const t=tx(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(ar(a,3,3))return E(V);const p=a.map(Z);for(const v of p)if(isE(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return E(U);const mo=y*12+m-1,yy=Math.floor(mo/12),s=(Date.UTC(yy,mo-yy*12,1)-EP)/864e5+d-1;if(s<61||s>2958465)return E(U);return s},
YEAR:a=>pa(a,0),MONTH:a=>pa(a,1),DAY:a=>pa(a,2)};
function ev(n){const k=n[0];
if(k==0)return n[1];
if(k==6)return n[1]==n[3]&&n[2]==n[4]?get(n[1],n[2]):E(V);
if(k==7)return E('#NAME?');
if(k==8){const v=ev(n[2]),x=tn(v);return n[1]=='+'?v:isE(x)?x:x==0?0:-x}
if(k==9){const x=tn(ev(n[1]));return isE(x)?x:x/100}
if(k==4){const f=H[n[1]];return f?f(n[2]):E('#NAME?')}
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){
if(o=='&'){const s=tx(a);if(isE(s))return s;const t=tx(b);return isE(t)?t:s+t}
if('<=>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const c=od(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;
if(o=='+')return fi(x+y);if(o=='-')return fi(x-y);if(o=='*')return fi(x*y);
if(o=='/')return y==0?E(D):fi(x/y);
if(x==0&&y==0)return E(U);if(x==0&&y<0)return E(D);
const p=x**y;return p!==p?E(U):fi(p)}
const fm=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
return o.map(([f,c,r])=>f+'\t'+fm(get(c,r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const j=O+'/'+id;fs.mkdirSync(j,{recursive:true});fs.writeFileSync(j+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
