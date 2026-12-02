import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=s=>({e:s}),D=E('#DIV/0!'),V=E('#VALUE!'),R=E('#REF!'),N=E('#NAME?'),A=E('#N/A'),U=E('#NUM!'),C=E('#CIRC!');
const e=v=>v&&v.e;
const J=x=>x-x===0?x:U;
const Z=s=>({c:s.charCodeAt()-64,r:+s.slice(1)});
const Q=s=>s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:+s==s&&s.trim()!==''?+s:s;
const dt=(y,m,d)=>Date.UTC(y,m,d)/864e5+25569;
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tk(s){const o=[];let m;TR.lastIndex=0;while(m=TR.exec(s)){o.push(m[1]?{t:0,v:+m[1]}:m[2]?{t:0,v:m[2].slice(1,-1).replaceAll('""','"')}:m[3]?{t:1,v:m[3].replaceAll('$','')}:m[4]?{t:2,v:m[4].toUpperCase()}:{t:3,v:m[5]})}return o}
function pa(q){const ts=tk(q);let i=0,t;const j=v=>(t=ts[i])&&t.t===3&&t.v===v,B=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i].v))a={k:7,o:ts[i++].v,a,b:n()};return a},r=()=>{const t=ts[i++];if(t.t==0)return{k:0,v:t.v};if(t.t==1){const u=t.v.split(':');if(u.length===1)return{k:1,...Z(u[0])};const a=Z(u[0]),b=Z(u[1]),{c:x,r:y}=a,{c:p,r:q}=b;return{k:2,c1:x<p?x:p,r1:y<q?y:q,c2:x>p?x:p,r2:y>q?y:q}}if(t.t==2){if(j('(')){i++;const a=[];a.push(c());while(j(',')){i++;a.push(c())}i++;return{k:4,n:t.v,a}}return{k:t.v=='TRUE'||t.v=='FALSE'?0:3,v:t.v=='TRUE'?!0:t.v=='FALSE'?!1:t.v}}if(t.v==='('){const a=c();return i++,a}},u=()=>j('-')||j('+')?{k:5,o:ts[i++].v,a:u()}:r(),l=()=>{let a=u();for(;j('%');i++)a={k:6,a};return a},h=B(l,'^'),w=B(h,'*/'),s=B(w,'+-'),n=B(s,'&'),c=B(n,'=<><><=>=>=');return c()}
function sh(cs){const at=new Map(),st=[],circ=new Set();cs.forEach(cl=>{const f=cl.T[0]==='=';at.set(cl.W*32+cl.C,{f,a:f?pa(cl.T.slice(1)):null,v:f?null:Q(cl.T)})})
const vl=(c,r)=>{const x=at.get(r*32+c);if(x==null)return null;if(!x.f||x.v!=null)return x.v;let i=st.indexOf(x);if(i>=0){while(i<st.length)circ.add(st[i++]);return C}st.push(x);const v=ev(x.a);st.pop();return x.v=circ.has(x)?C:v??0};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>+v===v?v:v==null?0:e(v)?v:v===!0||v===!1?v?1:0:(m=>m?+m[1]/(m[2]?100:1):V)(NT.exec(v));
const tt=v=>''+v===v?v:v==null?'':e(v)?v:v===!0||v===!1?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tb=v=>v===!0||v===!1||e(v)?v:v==null?!1:+v===v?v!==0:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:V;
const g=v=>+v===v?0:''+v===v?1:2;
const d=v=>+v===v?0:''+v===v?'':!1;
const od=(a,b)=>{a=a??d(b);b=b??d(a);const x=g(a),y=g(b);return x!==y?x-y:x===1?a.toLowerCase().localeCompare(b.toLowerCase()):a-b};
const rc=n=>n.k==2?n:n.k==1?{c1:n.c,r1:n.r,c2:n.c,r2:n.r}:null;
const co=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;)o.push(vl(c++,r));return o};
const nb=as=>{const o=[];for(const a of as){const q=rc(a);if(q)for(const v of co(q)){if(e(v))return v;if(+v===v)o.push(v)}else{const v=tn(ev(a));if(e(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x==null||e(x)||g(x)!==g(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wn=g=>{const v=tn(ev(g));return e(v)?v:v|0};
const sd=(a,l)=>{const t=tt(ev(a[0]));if(e(t))return t;const n=a[1]?wn(a[1]):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{let n=tn(ev(a[0]));if(e(n))return n;n|=0;if(n<61||n>2958465)return U;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const ag=(a,f)=>{const x=nb(a);return e(x)?x:f(x)};
const W={
SUM:a=>ag(a,x=>J(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?J(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const g of a){const q=rc(g);if(q){for(const v of co(q))if(+v===v)n++;continue}const v=ev(g);if(+v===v||v===!0||v===!1||''+v===v&&!e(tn(v)))n++}return n},
IF:a=>{const c=tb(ev(a[0]));return e(c)?c:c?ev(a[1]):ev(a[2])},
VLOOKUP:a=>{const v=ev(a[0]);if(e(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;const cl=wn(a[2]);if(e(cl))return cl;const ap=a[3]?tb(ev(a[3])):!0;if(e(ap))return ap;if(cl<1)return V;if(cl>q.c2-q.c1+1)return R;const k=lk(v,co({...q,c2:q.c1}),ap?1:0);if(k<0)return A;return vl(q.c1+cl-1,q.r1+k)},
INDEX:a=>{const q=rc(a[0]);if(!q)return V;let ro=wn(a[1]);if(e(ro))return ro;let cl=1;if(a[2]){cl=wn(a[2]);if(e(cl))return cl}else if(q.r1===q.r2&&q.c2>q.c1){cl=ro;ro=1}if(ro<1||cl<1)return V;if(ro>q.r2-q.r1+1||cl>q.c2-q.c1+1)return R;return vl(q.c1+cl-1,q.r1+ro-1)},
MATCH:a=>{const v=ev(a[0]);if(e(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a[2]){t=wn(a[2]);if(e(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return A;const k=lk(v,co(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='',t;for(const g of a){const q=rc(g);for(const v of q?co(q):[ev(g)]){t=tt(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,!0),RIGHT:a=>sd(a,!1),
LEN:a=>{const t=tt(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{const p=a.map(wn);if(p.some(e))return p.find(e);const[y,m,d]=p;if(y<1900||y>9999)return U;const s=dt(y,m-1,d);return s!==s||s<61||s>2958465?U:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(o,a,b){if(o==='&'){const s=tt(a);return e(s)?s:(t=>e(t)?t:s+t)(tt(b))}if('<=>'.includes(o[0])){if(e(a)||e(b))return e(a)?a:b;const c=od(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const x=tn(a);if(e(x))return x;const y=tn(b);if(e(y))return y;if(o==='^'){if(x===0)return y===0?U:y<0?D:0;return J(x**y)}return{'+':J(x+y),'-':J(x-y),'*':J(x*y),'/':y===0?D:J(x/y)}[o]}
const ng=n=>{const v=ev(n.a);if(n.o==='+')return v;const x=tn(v);return e(x)?x:-x||0},
pc=n=>{const x=tn(ev(n.a));return e(x)?x:x/100},
fn=n=>{const f=W[n.n];return typeof f=='function'?f(n.a):N},
ev=n=>n.k==0?n.v:n.k==1?vl(n.c,n.r):n.k==2?V:n.k==3?N:n.k==4?fn(n):n.k==5?ng(n):n.k==6?pc(n):bn(n.o,ev(n.a),ev(n.b));
return vl}
const fm=v=>e(v)?v.e:v===!0||v===!1?v?'TRUE':'FALSE':''+v===v?JSON.stringify(v):''+v;
for(const id of f.readdirSync(I)){const txt=f.readFileSync(I+'/'+id+'/workbook.txt','utf8'),cs=[];for(const ln of txt.split('\n'))if(ln){const[R,T]=ln.split('\t');cs.push({R,C:R.charCodeAt()-64,W:+R.slice(1),T})}const s=sh(cs),d=O+'/'+id,out=cs.map(x=>x.T[0]==='='?x.R+'\t'+fm(s(x.C,x.W))+'\n':'').join('');f.mkdirSync(d,{recursive:!0});f.writeFileSync(d+'/values.txt',out)}
