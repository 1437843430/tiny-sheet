import*as fs from'node:fs';
const fl=Math.floor,mn=Math.min,mx=Math.max,CQ=['=','<>','<','>','<=','>='],e=c=>({e:c}),E=v=>v!=null&&typeof v=='object'&&'e'in v,N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean',F=x=>Number.isFinite(x)?x:e('#NUM!'),R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const n=v=>N(v)?v:v==null?0:E(v)?v:B(v)?+v:(v=R.exec(v))?+v[1]/(v[2]?100:1):e('#VALUE!');
const t=v=>S(v)?v:v==null?'':E(v)?v:B(v)?(v?'TRUE':'FALSE'):v?''+Number(v.toPrecision(15)):'0';
const b=v=>B(v)?v:E(v)?v:v==null?!1:N(v)?!!v:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:e('#VALUE!');
const i=v=>(v=n(v)).e?v:Math.trunc(v),k=v=>N(v)?0:S(v)?1:2;
const C=(a,b)=>{if(a==null)a=b==null?0:N(b)?0:S(b)?'':!1;else if(b==null)b=N(a)?0:S(a)?'':!1;let x=k(a)-k(b);if(x)return x;if(S(a))a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:+(a>b)};
const D=(y,m,d)=>{y-=m<3;let a=fl(y/400),u=y-a*400;return a*146097+u*365+(u>>2)-(u/100|0)+((153*((m+9)%12)+2)/5|0)+d-1-719468};
const Y=s=>{let d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const G=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
let q=[],m,j=0;T.lastIndex=0;while(m=T.exec(s))q.push(m);
let o=v=>q[j]?.[5]==v;
let a=()=>{
let x=q[j++];
if(x[1]!=null)return[0,+x[1]];
if(x[2]!=null)return[0,x[2].slice(1,-1).replace(/""/g,'"')];
if(x[3]!=null){let[p,r=p]=x[3].replace(/\$/g,'').split(':').map(G);return r==p?[1,p[0],p[1]]:[2,mn(p[0],r[0]),mn(p[1],r[1]),mx(p[0],r[0]),mx(p[1],r[1])]}
if(x[4]!=null){let w=x[4].toUpperCase();if(!o('('))return w=='TRUE'?[0,!0]:w=='FALSE'?[0,!1]:[3];j++;let A=[];if(!o(')')){A.push(c());while(o(',')){j++;A.push(c())}}j++;return[4,w,A]}
let y=c();j++;return y;
};
let u=()=>o('-')||o('+')?[5,q[j++][5],u()]:a();
let p=()=>{let y=u();for(;o('%');j++)y=[5,'%',y];return y};
let bn=(f,o)=>()=>{let y=f();for(;o.includes(q[j]?.[5]);)y=[6,q[j++][5],y,f()];return y};
let c=bn(bn(bn(bn(bn(p,['^']),['*','/']),['+','-']),['&']),CQ);
return c();
}
function W(txt){
let g=new Map(),f=[];
for(let ln of txt.split('\n')){
if(!ln)continue;
let[p,s]=ln.split('\t'),[c,r]=G(p),z=s[0]=='=',x={p,c,r,a:z?P(s.slice(1)):0,y:!1};
if(!z)x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
g.set(r*32+c,x);z&&f.push(x);
}
let wk=(y,o)=>{let k=y[0];if(k<3)o.push(k==1?[y[1],y[2],y[1],y[2]]:y.slice(1));else if(k==5)wk(y[2],o);else if(k==6){wk(y[2],o);wk(y[3],o)}else k==4&&y[2].forEach(a=>wk(a,o))};
for(let x of f){let o=[];wk(x.a,o);let s=new Set();for(let q of o)for(let u of f)u.c>=q[0]&&u.c<=q[2]&&u.r>=q[1]&&u.r<=q[3]&&s.add(u);x.d=[...s]}
for(let x of f){let s=new Set(x.d);for(let u of s){if(u==x){x.y=!0;break}for(let v of u.d)s.add(v)}}
let gv=(c,r)=>{let x=g.get(r*32+c);return!x?null:x.a==null?x.v:x.y?e('#CIRC!'):x.v===void 0?(x.v=ev(x.a)??0):x.v};
let q=y=>y[0]==2?y:y[0]==1?[2,y[1],y[2],y[1],y[2]]:0;
let L=y=>{let o=[];for(let r=y[2];r<=y[4];r++)for(let c=y[1];c<=y[3];c++)o.push(gv(c,r));return o};
let M=a=>{let o=[];for(let y of a){let z=q(y);if(z)for(let v of L(z)){if(E(v))return v;N(v)&&o.push(v)}else{let v=n(ev(y));if(E(v))return v;o.push(v)}}return o};
let J=(v,l,m)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(typeof x!=typeof v)continue;let o=C(x,v);if(!m){if(!o)return k}else if(m>0?o<=0:o>=0)f=k;else break}return f};
let K=(y,a)=>{
let bad=(l,h)=>a.length<l||a.length>h,G=f=>{let x=M(a);return E(x)?x:f(x)};
switch(y){
case'SUM':return G(x=>F(x.reduce((s,v)=>s+v,0)));case'AVERAGE':return G(x=>x.length?F(x.reduce((s,v)=>s+v,0)/x.length):e('#DIV/0!'));case'MIN':return G(x=>x.length?mn(...x):0);case'MAX':return G(x=>x.length?mx(...x):0);
case'COUNT':{let z=0;for(let y of a){let r=q(y);if(r)for(let v of L(r))N(v)&&z++;else{let v=ev(y);(N(v)||B(v)||S(v)&&!E(n(v)))&&z++}}return z}
case'IF':{if(bad(2,3))return e('#VALUE!');let c=b(ev(a[0]));return E(c)?c:c?ev(a[1]):a[2]?ev(a[2]):!1}
case'VLOOKUP':{if(bad(3,4))return e('#VALUE!');let v=ev(a[0]);if(E(v))return v;if(v==null)return e('#N/A');let z=q(a[1]);if(!z)return e('#VALUE!');let c=i(ev(a[2]));if(E(c))return c;let x=a[3]?b(ev(a[3])):!0;if(E(x))return x;if(c<1)return e('#VALUE!');if(c>z[3]-z[1]+1)return e('#REF!');let k=J(v,L([2,z[1],z[2],z[1],z[4]]),+x);return k<0?e('#N/A'):gv(z[1]+c-1,z[2]+k)}
case'INDEX':{if(bad(2,3))return e('#VALUE!');let z=q(a[0]);if(!z)return e('#VALUE!');let r=i(ev(a[1]));if(E(r))return r;let c=1;if(a[2]){let w=i(ev(a[2]));if(E(w))return w;c=w}else if(z[2]==z[4]&&z[3]>z[1]){c=r;r=1}return r<1||c<1?e('#VALUE!'):r>z[4]-z[2]+1||c>z[3]-z[1]+1?e('#REF!'):gv(z[1]+c-1,z[2]+r-1)}
case'MATCH':{if(bad(2,3))return e('#VALUE!');let v=ev(a[0]);if(E(v))return v;if(v==null)return e('#N/A');let z=q(a[1]);if(!z)return e('#VALUE!');let m=1;if(a[2]){let w=i(ev(a[2]));if(E(w))return w;m=Math.sign(w)}if(z[2]!=z[4]&&z[1]!=z[3])return e('#N/A');let k=J(v,L(z),m);return k<0?e('#N/A'):k+1}
case'CONCAT':{let s='';for(let y of a){let z=q(y);for(let v of z?L(z):[ev(y)]){let x=t(v);if(E(x))return x;s+=x}}return s}
case'LEFT':case'RIGHT':{if(bad(1,2))return e('#VALUE!');let s=t(ev(a[0]));if(E(s))return s;let z=a[1]?i(ev(a[1])):1;if(E(z))return z;return z<0?e('#VALUE!'):y=='LEFT'?s.slice(0,z):z?s.slice(-z):''}
case'LEN':{if(bad(1,1))return e('#VALUE!');let s=t(ev(a[0]));return E(s)?s:s.length}
case'DATE':{if(bad(3,3))return e('#VALUE!');let p=a.map(y=>i(ev(y)));for(let z of p)if(E(z))return z;let[y,m,d]=p;if(y<1900||y>9999)return e('#NUM!');let o=y*12+m-1,w=fl(o/12),s=D(w,o-w*12+1,1)+d-1+25569;return s<61||s>2958465?e('#NUM!'):s}
case'YEAR':case'MONTH':case'DAY':{if(bad(1,1))return e('#VALUE!');let z=n(ev(a[0]));if(E(z))return z;let s=fl(z);return s<61||s>2958465?e('#NUM!'):Y(s)[y=='YEAR'?0:y=='MONTH'?1:2]}
default:return e('#NAME?');
}};
function ev(y){
let k=y[0];
if(k<2)return k?gv(y[1],y[2]):y[1];if(k==2)return e('#VALUE!');if(k==3)return e('#NAME?');
if(k==4)return K(y[1],y[2]);
if(k==5){let v=ev(y[2]);if(y[1]=='+')return v;let x=n(v);return E(x)?x:y[1]=='%'?x/100:-x||0}
let o=y[1],a=ev(y[2]);
if(o=='&'){let s=t(a);if(E(s))return s;let u=t(ev(y[3]));return E(u)?u:s+u}
if(CQ.includes(o)){if(E(a))return a;let b=ev(y[3]);if(E(b))return b;let c=C(a,b);return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
let x=n(a);if(E(x))return x;let w=n(ev(y[3]));if(E(w))return w;
return o=='/'?w?F(x/w):e('#DIV/0!'):o=='^'&&!x&&!w?e('#NUM!'):o=='^'&&!x&&w<0?e('#DIV/0!'):F(o=='+'?x+w:o=='-'?x-w:o=='*'?x*w:x**w);
}
return f.map(x=>{let v=gv(x.c,x.r);return`${x.p}\t${E(v)?v.e:B(v)?v?'TRUE':'FALSE':JSON.stringify(v)}\n`}).join('');
}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let d of fs.readdirSync(I).sort()){fs.mkdirSync(`${O}/${d}`,{recursive:!0});fs.writeFileSync(`${O}/${d}/values.txt`,W(fs.readFileSync(`${I}/${d}/workbook.txt`,'utf8')))}
