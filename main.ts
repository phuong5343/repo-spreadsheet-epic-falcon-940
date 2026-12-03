import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const eV={e:'#VALUE!'},eD={e:'#DIV/0!'},eR={e:'#REF!'},eN={e:'#NAME?'},eA={e:'#N/A'},eU={e:'#NUM!'},eC={e:'#CIRC!'},Y=v=>v&&v.e,G=x=>Number.isFinite(x)?x:eU,R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const N=v=>typeof v=='number'?v:v===null?0:Y(v)?v:typeof v=='boolean'?(v?1:0):(()=>{let t=v.trim(),p=t.endsWith('%');if(p)t=t.slice(0,-1).trim();let n=+t;return/^[+-]?[\d.eE+-]+$/.test(t)&&n===n?n/(p?100:1):eV})();
const T=v=>typeof v=='string'?v:v===null?'':Y(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):(v===0?'0':''+ +v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:Y(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??eV;
const O=(a,b)=>{a=a===null?[0,'',false][R(b)]:a;b=b===null?[0,'',false][R(a)]:b;let r=R(a),q=R(b);if(r!=q)return r<q?-1:1;if(r==1){let x=a.toLowerCase(),y=b.toLowerCase();return(x>y)-(x<y)}return(a>b)-(a<b)};
const P=25569,E=864e5;
let t=[],i=0,C=[];
const L=s=>{let o=[],r=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y,a=0,m;
while(a<s.length){r.lastIndex=a;m=r.exec(s);if(!m)break;a=r.lastIndex;
if(m[1]!==undefined)o.push(['n',+m[1]]);
else if(m[2]!==undefined)o.push(['s',m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[3]!==undefined){let q=m[3].replaceAll('$','').split(':'),A=q[0],D=q[1]||q[0],c=A.charCodeAt(0)-64,d=+A.slice(1),e=D.charCodeAt(0)-64,f=+D.slice(1);o.push(q[1]?['R',Math.min(c,e),Math.min(d,f),Math.max(c,e),Math.max(d,f)]:['r',c,d])}
else if(m[4]!==undefined)o.push(['w',m[4]]);
else o.push(['o',m[5]])}return o};
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
const pE=l=>{l>4?pY():pE(l+1);while(i<t.length&&t[i][0]=='o'&&LV[l].includes(t[i][1])){let x=t[i++][1];pE(l+1);C.push(['b',x])}};
const pR=()=>{let x=t[i++];
if(x[0]=='n'||x[0]=='s')C.push(['l',x[1]]);
else if(x[0]=='r'||x[0]=='R')C.push(x);
else if(x[0]=='w'){let u=x[1].toUpperCase();
if(t[i]&&t[i][1]=='('){i++;let a=0;while(t[i]&&t[i][1]!==')'){let s=C.length;pE(0);let q=C[s];if((RF.includes(u+' ')||RF.includes(u+a))&&C.length==s+1&&(q[0]=='r'||q[0]=='R'))C[s]=['G'].concat(q.slice(1),q[0]=='r'?[q[1],q[2]]:[]);if(t[i][1]==',')i++;a++}i++;C.push(['c',u,a])}
else if(u=='TRUE')C.push(['l',true]);else if(u=='FALSE')C.push(['l',false]);else C.push(['n'])}
else{pE(0);i++}};
const pY=()=>{if(t[i]&&t[i][0]=='o'&&'+-'.includes(t[i][1])){let o=t[i++][1];pY();C.push(['u',o])}else{pR();while(t[i]&&t[i][0]=='o'&&t[i][1]=='%'){i++;C.push(['p'])}}};
const pZ=s=>{C=[];t=L(s);i=0;pE(0);return C};
let M={},Q=[];
const RF='SUM AVERAGE MIN MAX COUNT CONCAT VLOOKUP1MATCH1INDEX0 ';
const V=(c,r)=>{let x=M[r*32+c];return!x?null:!x.f?x.v:x.y?eC:x.w};
const A=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const H=w=>{let o=[],n;for(let x of w){if(Array.isArray(x))for(let v of A(x)){if(Y(v))return v;if(typeof v=='number')o.push(v)}else if(Y(n=N(x)))return n;else o.push(n)}return o};
const W=v=>Y(v)?v:Math.trunc(v);
const Z=(o,a,b)=>{if(o=='&'){let s=T(a);if(Y(s))return s;let u=T(b);return Y(u)?u:s+u}if(o[0]=='<'||o[0]=='='||o[0]=='>'){if(Y(a))return a;if(Y(b))return b;let c=O(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}let x=N(a);if(Y(x))return x;let y=N(b);if(Y(y))return y;let p;return o=='+'?G(x+y):o=='-'?G(x-y):o=='*'?G(x*y):o=='/'?(y==0?eD:G(x/y)):x==0?(y==0?eU:y<0?eD:0):((p=Math.pow(x,y))!==p?eU:G(p))};
const S2=(w,l)=>{if(w.length<1||w.length>2)return eV;let t=T(w[0]);if(Y(t))return t;let n=w.length==2?W(N(w[1])):1;if(Y(n))return n;if(n<0)return eV;return l?t.slice(0,n):n?t.slice(-n):''};
const D2=(w,k)=>{if(w.length!=1)return eV;let n=N(w[0]);if(Y(n))return n;n=Math.floor(n);if(n<61||n>2958465)return eU;let d=new Date((n-P)*E);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F1=(w,f)=>{let x=H(w);if(Y(x))return x;let s=0;for(let n of x)s+=n;return f(s,x)};
const D={SUM:w=>F1(w,s=>G(s)),AVERAGE:w=>F1(w,(s,x)=>x.length?G(s/x.length):eD),MIN:w=>F1(w,(s,x)=>x.length?Math.min(...x):0),MAX:w=>F1(w,(s,x)=>x.length?Math.max(...x):0),COUNT:w=>{let n=0;for(let x of w){if(Array.isArray(x))for(let v of A(x))n+=typeof v=='number';else n+=typeof x=='number'||typeof x=='boolean'||(typeof x=='string'&&!Y(N(x)))}return n},IF:w=>{if(w.length<2||w.length>3)return eV;let c=B(w[0]);if(Y(c))return c;return c?w[1]:w.length==3?w[2]:false},VLOOKUP:w=>{if(w.length<3||w.length>4)return eV;let v=w[0],q=w[1];if(Y(v))return v;if(v===null||!Array.isArray(q))return v===null?eA:eV;let c=W(N(w[2]));if(Y(c))return c;let p=w.length==4?B(w[3]):true;if(Y(p))return p;if(c<1)return eV;if(c>q[2]-q[0]+1)return eR;let k=D.MATCH([v,[q[0],q[1],q[0],q[3]],p?1:0]);if(Y(k))return k;return D.INDEX([q,k,c])},INDEX:w=>{if(w.length<2||w.length>3)return eV;let q=w[0];if(!Array.isArray(q))return eV;let r=W(N(w[1]));if(Y(r))return r;let c=1;if(w.length==3){c=W(N(w[2]));if(Y(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return eV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return eR;return V(q[0]+c-1,q[1]+r-1)},MATCH:w=>{if(w.length<2||w.length>3)return eV;let v=w[0],q=w[1];if(Y(v))return v;if(v===null||!Array.isArray(q))return v===null?eA:eV;let t=1;if(w.length==3){t=W(N(w[2]));if(Y(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return eA;let l=A(q),f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||Y(x)||R(x)-R(v))continue;let o=O(x,v);if(t==0){if(o==0)return k+1}else if(t*o<=0)f=k;else break}return f<0?eA:f+1},CONCAT:w=>{let s='';for(let x of w){let q=Array.isArray(x)?A(x):[x];for(let v of q){let t=T(v);if(Y(t))return t;s+=t}}return s},LEFT:w=>S2(w,1),RIGHT:w=>S2(w,0),LEN:w=>w.length!=1?eV:((t=>Y(t)?t:t.length)(T(w[0]))),DATE:w=>{if(w.length!=3)return eV;let p=[];for(let x of w){let n=W(N(x));if(Y(n))return n;p.push(n)}if(p[0]<1900||p[0]>9999)return eU;let s=Date.UTC(p[0],p[1]-1,p[2])/E+P;return s<61||s>2958465?eU:s},YEAR:w=>D2(w,0),MONTH:w=>D2(w,1),DAY:w=>D2(w,2)};
const ev=c=>{let s=[],p=0;while(p<c.length){let q=c[p++],k=q[0];
if(k=='l')s.push(q[1]);
else if(k=='r')s.push(V(q[1],q[2]));
else if(k=='R')s.push(eV);
else if(k=='G')s.push(q.slice(1));
else if(k=='n')s.push(eN);
else if(k=='u'){let x=N(s.pop());s.push(Y(x)?x:q[1]=='-'?-x||0:x)}
else if(k=='p'){let x=N(s.pop());s.push(Y(x)?x:x/100)}
else if(k=='b'){let b=s.pop(),a=s.pop();s.push(Z(q[1],a,b))}
else s.push((Object.hasOwn(D,q[1])?D[q[1]]:()=>eN)(s.splice(s.length-q[2],q[2])))}
return s[0]};
const run=s=>{M={};Q=[];
for(let m of s.matchAll(/([A-Z])(\d+)\t([^\n]*)/g)){let c=m[1].charCodeAt(0)-64,r=+m[2],o=m[3],x={c,r,h:m[1]+m[2],f:o[0]=='='};
if(x.f){x.a=pZ(o.slice(1));Q.push(x)}else if(o[0]=="'")x.v=o.slice(1);else if(o=='TRUE'||o=='FALSE')x.v=o=='TRUE';else if(/^-?\d+(\.\d+)?$/.test(o))x.v=+o;else x.v=o;
M[r*32+c]=x}
for(let f of Q){f.d=[];for(let n of f.a){if(n[0]=='r'){let y=M[n[2]*32+n[1]];if(y&&y.f)f.d.push(y)}else if(n[0]=='R'||n[0]=='G')for(let y of Q)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])f.d.push(y)}}
for(let f of Q){let q=[...f.d],z=new Set();while(q.length){let x=q.pop();if(x===f){f.y=1;break}if(z.has(x))continue;z.add(x);q.push(...x.d)}}
let n=1;while(n){n=0;for(let f of Q){if(f.w!==undefined||f.y)continue;if(f.d.every(d=>d.y||d.w!==undefined)){let x=ev(f.a);f.w=x===null?0:x;n=1}}}
for(let f of Q)if(f.w===undefined)f.w=eC;
return Q.map(f=>f.h+'\t'+(Y(f.w)?f.w.e:typeof f.w=='boolean'?(f.w?'TRUE':'FALSE'):typeof f.w=='string'?JSON.stringify(f.w):''+(f.w||0))+'\n').join('')};
const I2=process.env.MAKEFUN_INPUT_DIR??'/input',O2=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let d of readdirSync(I2).sort()){mkdirSync(O2+'/'+d,{recursive:true});writeFileSync(O2+'/'+d+'/values.txt',run(readFileSync(I2+'/'+d+'/workbook.txt','utf8')))}
