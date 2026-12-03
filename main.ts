import fs from'node:fs';
const[eV,eD,eR,eN,eA,eU,eC]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e})),Y=v=>v&&v.e,G=x=>isFinite(x)?x:eU,R=v=>({number:0,string:1})[typeof v]??2;
const N=v=>typeof v=='number'?v:v==null?0:Y(v)?v:typeof v=='boolean'?+v:(()=>{let t=v.trim(),p=t.endsWith('%');p&&(t=t.slice(0,-1).trim());let n=+t;return t&&!/[^0-9.eE+-]/.test(t)&&n===n?p?n/100:n:eV})();
const T=v=>typeof v=='string'?v:v===null?'':Y(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:Y(v)?v:v==null?false:typeof v=='number'?!!v:({TRUE:true,FALSE:false})[v.toUpperCase()]??eV;
const O=(a,b)=>{a??=[0,'',false][R(b)];b??=[0,'',false][R(a)];let r=R(a),q=R(b);if(r!=q)return r-q;if(r==1){let x=a.toLowerCase(),y=b.toLowerCase();return(x>y)-(x<y)}return(a>b)-(a<b)};
let t=[],i=0,C=[];
const L=s=>{let o=[],r=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y,m;
while(m=r.exec(s)){
if(m[1]!==undefined)o.push(['l',+m[1]]);
else if(m[2]!==undefined)o.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[3]!==undefined){let q=m[3].replace(/\$/g,'').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),[A,D=A]=q;o.push(q[1]?['R',Math.min(A[0],D[0]),Math.min(A[1],D[1]),Math.max(A[0],D[0]),Math.max(A[1],D[1])]:['r',A[0],A[1]])}
else if(m[4]!==undefined)o.push(['w',m[4]]);
else o.push(m[5])}return o};
const LV='=<> < > <= >=|&|+-|*/|^'.split('|');
const pE=l=>{l>4?pR():pE(l+1);while(l<5&&typeof t[i]=='string'&&LV[l].includes(t[i])){let x=t[i++];pE(l+1);C.push(['b',x])}};
const pR=()=>{if('+-'.includes(t[i])){let o=t[i++];pR();C.push(['u',o])}else{let x=t[i++];
if('lrR'.includes(x[0]))C.push(x);
else if(x[0]=='w'){let u=x[1].toUpperCase();
if(t[i]=='('){i++;let a=0;while(t[i]&&t[i]!==')'){let s=C.length;pE(0);let q=C[s];if((RF.includes(u+' ')||RF.includes(u+a))&&C.length==s+1&&'rR'.includes(q[0])){q[0]='G';if(q.length==3)q.push(q[1],q[2])}t[i]==','&&i++;a++}i++;C.push(['c',u,a])}
else C.push(['l',({TRUE:true,FALSE:false})[u]??eN])}
else{pE(0);i++}}while(t[i]=='%'){i++;C.push(['u','%'])}};
let M={},Q=[];
const RF='SUM AVERAGE MIN MAX COUNT CONCAT VLOOKUP1MATCH1INDEX0 ';
const V=(c,r)=>{let x=M[r<<5|c];return!x?null:!x.f?x.v:x.w};
const A=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const H=w=>{let o=[];for(let x of w)for(let v of Array.isArray(x)?A(x):[N(x)]){if(Y(v))return v;if(typeof v=='number')o.push(v)}return o};
const W=v=>Y(v)?v:Math.trunc(v);
const Z=(o,a,b)=>{if(o=='&'){let s=T(a);return Y(s)?s:((u=>Y(u)?u:s+u)(T(b)))}if('<=>'.includes(o[0])){let e=Y(a)?a:Y(b)?b:0;if(e)return e;let c=O(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}let x=N(a),y=N(b);if(Y(x))return x;if(Y(y))return y;let p;return{'+':G(x+y),'-':G(x-y),'*':G(x*y),'/':y==0?eD:G(x/y)}[o]??(x==0?(y==0?eU:y<0?eD:0):((p=Math.pow(x,y))!==p?eU:G(p)))};
const S2=(w,l)=>{let t=T(w[0]);if(Y(t))return t;let n=w.length==2?W(N(w[1])):1;if(Y(n))return n;if(n<0)return eV;return l?t.slice(0,n):n?t.slice(-n):''};
const D2=(w,k)=>{let n=N(w[0]);if(Y(n))return n;n=Math.trunc(n);if(n<61||n>2958465)return eU;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F1=(w,f)=>{let x=H(w);if(Y(x))return x;return f(x.reduce((a,b)=>a+b,0),x)};
const AC={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const D={SUM:w=>F1(w,s=>G(s)),AVERAGE:w=>F1(w,(s,x)=>x.length?G(s/x.length):eD),MIN:w=>F1(w,(s,x)=>x.length?Math.min(...x):0),MAX:w=>F1(w,(s,x)=>x.length?Math.max(...x):0),COUNT:w=>{let n=0;for(let x of w){if(Array.isArray(x))for(let v of A(x))n+=typeof v=='number';else if(x!=null&&!Y(N(x)))n++}return n},IF:w=>{let c=B(w[0]);if(Y(c))return c;return c?w[1]:(w[2]??false)},VLOOKUP:w=>{let v=w[0],q=w[1];if(Y(v))return v;if(v==null||!Array.isArray(q))return v==null?eA:eV;let c=W(N(w[2]));if(Y(c))return c;let p=w.length<4||B(w[3]);if(Y(p))return p;if(c<1)return eV;if(c>q[2]-q[0]+1)return eR;return D.INDEX([q,D.MATCH([v,[q[0],q[1],q[0],q[3]],p?1:0]),c])},INDEX:w=>{let q=w[0];if(!Array.isArray(q))return eV;let r=W(N(w[1]));if(Y(r))return r;let c=1;if(w.length==3){c=W(N(w[2]));if(Y(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return eV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return eR;return V(q[0]+c-1,q[1]+r-1)},MATCH:w=>{let v=w[0],q=w[1];if(Y(v))return v;if(v==null||!Array.isArray(q))return v==null?eA:eV;let t=w.length==3?W(N(w[2])):1;if(Y(t))return t;t=Math.sign(t);if(q[3]-q[1]&&q[2]-q[0])return eA;let l=A(q),f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||Y(x)||R(x)-R(v))continue;let o=O(x,v);if(!t){if(!o)return k+1}else if(t*o<=0)f=k;else break}return f<0?eA:f+1},CONCAT:w=>{let s='';for(let x of w)for(let v of Array.isArray(x)?A(x):[x]){let t=T(v);if(Y(t))return t;s+=t}return s},LEFT:w=>S2(w,1),RIGHT:w=>S2(w,0),LEN:w=>(t=>Y(t)?t:t.length)(T(w[0])),DATE:w=>{let p=w.map(x=>W(N(x)));for(let n of p)if(Y(n))return n;if(p[0]<1900||p[0]>9999)return eU;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?eU:s},YEAR:w=>D2(w,0),MONTH:w=>D2(w,1),DAY:w=>D2(w,2)};
const EV={l:(q,s)=>s.push(q[1]),r:(q,s)=>s.push(V(q[1],q[2])),R:(q,s)=>s.push(eV),G:(q,s)=>s.push(q.slice(1)),u:(q,s)=>{let x=N(s.pop());s.push(Y(x)?x:q[1]=='-'?-x:q[1]=='%'?x/100:x)},b:(q,s)=>{let b=s.pop(),a=s.pop();s.push(Z(q[1],a,b))},c:(q,s)=>{let m=q[1],w=s.splice(s.length-q[2],q[2]),g=AC[m];s.push(!Object.hasOwn(D,m)?eN:g&&(w.length<(g/10|0)||w.length>g%10)?eV:D[m](w))}};
const ev=c=>{let s=[];for(let q of c)EV[q[0]](q,s);return s[0]??0};
const d2=f=>{let o=[];for(let n of f.a)if('rRG'.includes(n[0]))for(let y of Q)if(y.c>=n[1]&&y.c<=(n[3]??n[1])&&y.r>=n[2]&&y.r<=(n[4]??n[2]))o.push(y);return o};
const run=s=>{M={};Q=[];
for(let l of s.split('\n')){let[a,b='']=l.split('\t'),c=a.charCodeAt(0)-64,r=+a.slice(1),x={c,r,h:a,f:b[0]=='='};
if(x.f){x.a=(C=[],t=L(b.slice(1)),i=0,pE(0),C);Q.push(x)}else x.v=b[0]=="'"?b.slice(1):b=='TRUE'?true:b=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(b)?+b:b;
M[r<<5|c]=x}
for(let f of Q){let q=d2(f);while(q.length){let x=q.pop();if(x===f){f.w=eC;break}if(x.g!=f){x.g=f;q.push(...d2(x))}}}
let n=1;while(n){n=0;for(let f of Q)if(f.w===undefined&&d2(f).every(d=>d.w!==undefined)){f.w=ev(f.a);n=1}}
return Q.map(f=>{if(f.w===undefined)f.w=eC;return f.h+'\t'+(Y(f.w)?f.w.e:typeof f.w=='string'?JSON.stringify(f.w):typeof f.w=='boolean'?(f.w?'TRUE':'FALSE'):''+f.w)+'\n'}).join('')};
const{MAKEFUN_INPUT_DIR:I2,MAKEFUN_OUTPUT_DIR:O2}=process.env;
for(let d of fs.readdirSync(I2)){fs.mkdirSync(O2+'/'+d,{recursive:true});fs.writeFileSync(O2+'/'+d+'/values.txt',run(fs.readFileSync(I2+'/'+d+'/workbook.txt','utf8')))}
