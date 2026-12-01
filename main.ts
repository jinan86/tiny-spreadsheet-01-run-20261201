import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),e=v=>v&&v.e,D='#DIV/0!',V='#VALUE!',N='#N/A',U='#NUM!';
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]+|[-+*/^&%(),]))/g;
const P=-2209161600000;
const ps=s=>{let t=[...s.matchAll(T)].map(m=>m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[2,m[3].replace(/\$/g,'')]:m[4]?[3,m[4].toUpperCase()]:m[5]),i=0;
const k=v=>t[i]===v,b=(n,o)=>()=>{let a=n();while(o.includes(t[i]))a=[5,t[i++],a,n()];return a};
const p=()=>{const x=t[i++];if(x[0]<2)return[0,x[1]];if(x[0]==2){const[a,z]=x[1].split(':').map(w=>[w.charCodeAt(0)-64,+w.slice(1)]),y=z||a;return[6,Math.min(a[0],y[0]),Math.min(a[1],y[1]),Math.max(a[0],y[0]),Math.max(a[1],y[1])]}if(x[0]==3){if(k('(')){i++;const a=[];while(!k(')')){a.push(c());if(k(','))i++}i++;return[4,x[1],a]}return({TRUE:[0,true],FALSE:[0,false]})[x[1]]||[7,x[1]]}if(x=='('){const z=c();i++;return z}throw 0};
const u=()=>{let a=k('-')||k('+')?[8,t[i++],u()]:p();while(k('%')){i++;a=[9,a]}return a};
const c=b(b(b(b(b(u,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return c()};
const wb=s=>{const A={},o=[];
for(const l of s.trimEnd().split('\n')){const[f,v]=l.split('\t'),x={f,c:f.charCodeAt(0)-64,r:+f.slice(1)};
if(v[0]=='='){x.a=ps(v.slice(1));o.push(x)}else x.v=v[0]=="'"?v.slice(1):({TRUE:true,FALSE:false})[v]??(/^-?\d+(\.\d+)?$/.test(v)?+v:v);
A[x.r*32+x.c]=x}
const F=Object.values(A).filter(x=>x.a),ci=new Set();
const nm=(n,d)=>{if(n[0]==6){for(const g of F)if(g.c>=n[1]&g.c<=n[3]&g.r>=n[2]&g.r<=n[4])d.add(g)}else for(const x of n)if(Array.isArray(x))nm(x,d)};
const dp=f=>{const d=new Set();nm(f.a,d);return[...d]};
for(const f of F){const s=new Set([f]),q=dp(f);while(q.length){const w=q.pop();if(w===f){ci.add(f);break}if(!s.has(w)){s.add(w);q.push(...dp(w))}}}
const g=(c,r)=>{const x=A[r*32+c];if(!x)return null;if(!x.a||ci.has(x))return x.a?E('#CIRC!'):x.v;return x.v??=Y(x.a)??0};
const Q=v=>typeof v=='number',y=v=>typeof v=='string';
const J=v=>Q(v)?v:v===null?0:e(v)?v:typeof v=='boolean'?+v:((m)=>m?+m[1]/(m[2]?100:1):E(V))(R.exec(v));
const X=v=>y(v)?v:v===null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:Q(v)?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??E(V);
const W=x=>isFinite(x)?x:E(U);
const r=v=>Q(v)?0:y(v)?1:2;
const f=(a,b)=>a??(Q(b)?0:y(b)?'':false);
const d=(a,b)=>{a=f(a,b);b=f(b,a);const x=r(a),z=r(b);if(x!==z)return x<z?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const w=n=>n[0]==6?n:null;
const C=(q,e=q[3])=>{const o=[];for(let t=q[2],c;t<=q[4];t++)for(c=q[1];c<=e;c++)o.push(g(c,t));return o};
const S=a=>{const o=[];for(const n of a){const q=w(n);if(q){for(const v of C(q)){if(e(v))return v;if(Q(v))o.push(v)}}else{const v=J(Y(n));if(e(v))return v;o.push(v)}}return o};
const K=(v,l,t)=>{let h=-1,k=-1;for(const x of l){k++;if(x==null||e(x)||r(x)!==r(v))continue;const z=d(x,v);if(t==0){if(z==0)return k}else if(t>0?z<=0:z>=0)h=k;else break}return h};
const G=(h,l,m)=>a=>a.length<l||a.length>m?E(V):h(a);
const Z=a=>((v)=>e(v)?v:Math.trunc(v))(J(Y(a)));
const L=(a,l)=>{const t=X(Y(a[0]));if(e(t))return t;const n=a.length==2?Z(a[1]):1;if(e(n))return n;if(n<0)return E(V);return l?t.slice(0,n):t.slice(t.length-n)};
const M=(a,k)=>{let n=J(Y(a[0]));if(e(n))return n;if((n=Math.floor(n))<61||n>2958465)return E(U);const t=new Date(P+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const ag=(a,h)=>{const x=S(a);if(e(x))return x;return h(x.reduce((s,v)=>s+v,0),x.length)};
const ex=(a,h)=>{const x=S(a);if(e(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const j=a=>Y(a)??E(N);
const H={
SUM:a=>ag(a,W),
AVERAGE:a=>ag(a,(s,n)=>n?W(s/n):E(D)),
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=w(x);if(q)for(const v of C(q))n+=Q(v);else{const v=Y(x);n+=Q(v)||typeof v=='boolean'||y(v)&&R.test(v)}}return n},
IF:G(a=>{const c=B(Y(a[0]));return e(c)?c:c?Y(a[1]):a.length==3?Y(a[2]):false},2,3),
VLOOKUP:G(a=>{const v=j(a[0]);if(e(v))return v;const q=w(a[1]);if(!q)return E(V);const c=Z(a[2]);if(e(c))return c;const p=a.length==4?B(Y(a[3])):true;if(e(p))return p;if(c<1||c>q[3]-q[1]+1)return E(c<1?V:'#REF!');const k=K(v,C(q,q[1]),p);return k<0?E(N):g(q[1]+c-1,q[2]+k)},3,4),
INDEX:G(a=>{const q=w(a[0]);if(!q)return E(V);let r=Z(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=Z(a[2]);if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(r<1||c<1?V:'#REF!');return g(q[1]+c-1,q[2]+r-1)},2,3),
MATCH:G(a=>{const v=j(a[0]);if(e(v))return v;const q=w(a[1]);if(!q)return E(V);let t=a.length==3?Z(a[2]):1;if(e(t))return t;if(q[2]!=q[4]&&q[1]!=q[3])return E(N);const k=K(v,C(q),t);return k<0?E(N):k+1},2,3),
CONCAT:a=>{let s='';for(const x of a){const q=w(x);for(const v of q?C(q):[Y(x)]){const t=X(v);if(e(t))return t;s+=t}}return s},
LEFT:G(a=>L(a,1),1,2),RIGHT:G(a=>L(a,0),1,2),
LEN:G(a=>{const t=X(Y(a[0]));return e(t)?t:t.length},1,1),
DATE:G(a=>{const p=a.map(Z),v=p.find(e);if(v)return v;const[y,m,d]=p;if(y<1900||y>9999)return E(U);const u=y*12+m-1,s=(Date.UTC(100,u-1200,1)-P)/864e5+d-1;if(s<61||s>2958465)return E(U);return s},3,3),
YEAR:G(a=>M(a,0),1,1),MONTH:G(a=>M(a,1),1,1),DAY:G(a=>M(a,2),1,1)};
const Y=n=>{const k=n[0];
if(k==0)return n[1];
if(k==6)return n[1]==n[3]&n[2]==n[4]?g(n[1],n[2]):E(V);
if(k==7)return E('#NAME?');
if(k==8){const v=Y(n[2]),x=J(v);return n[1]=='+'?v:e(x)?x:-x||0}
if(k==9){const x=J(Y(n[1]));return e(x)?x:x/100}
if(k==4){const h=H[n[1]];return h?h(n[2]):E('#NAME?')}
return bn(n[1],Y(n[2]),Y(n[3]))};
const bn=(o,a,b)=>{
if(o=='&'){const s=X(a);if(e(s))return s;const t=X(b);return e(t)?t:s+t}
if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const c=d(a,b);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][['=','<>','<','>','<=','>='].indexOf(o)]}
const x=J(a);if(e(x))return x;const z=J(b);if(e(z))return z;
if(o=='/')return z==0?E(D):W(x/z);
if(o=='^'){if(x==0&&z==0)return E(U);if(x==0&&z<0)return E(D);const p=x**z;return p!==p?E(U):W(p)}
return W(o=='+'?x+z:o=='-'?x-z:x*z)};
const fm=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':y(v)?JSON.stringify(v):''+v;
return o.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('')};
for(const id of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
