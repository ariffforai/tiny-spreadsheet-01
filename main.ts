import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output';
const _V='#VALUE!',_U='#NUM!',_D='#DIV/0!',_A='#N/A',_R='#REF!',_N='#NAME?',_C='#CIRC!';
function N(v){if(typeof v!='string')return v==null?0:+v;let q=v.endsWith('%'),n=+v.slice(0,q?-1:9e9);if(v.trim()===''||!isFinite(n))throw _V;return q?n/100:n}
function X(v){return typeof v=='string'?v:v==null?'':v===!0?'TRUE':v===!1?'FALSE':''+(+v.toPrecision(15))}
function B(v){if(typeof v!='string')return v==null?!1:!!v;let s=v.toLowerCase();if(s!='true'&&s!='false')throw _V;return s=='true'}
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function C(a,b){if(typeof a=='number')return Math.sign(a-b);if(typeof a=='string')return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a-b}
function P(o,l,r){if(l==null)l=K(r)?K(r)==1?'':!1:0;if(r==null)r=K(l)?K(l)==1?'':!1:0;let a=K(l),b=K(r),c=a!=b?a<b?-1:1:C(l,r);o=o=='='?'==':o=='<>'?'!=':o;return eval(c+o+0)}
function A(o,l,r){l=N(l);r=N(r);if(o=='/'&&!r)throw _D;if(o=='^'&&!l&&(!r||r<0))throw!r?_U:_D;let x=o=='+'?l+r:o=='-'?l-r:o=='*'?l*r:o=='/'?l/r:Math.pow(l,r);if(!isFinite(x))throw _U;return x}
let s='',i=0;
function wd(){let m=/^[\w$]+/.exec(s.slice(i));return m?(i+=m[0].length,m[0].toUpperCase()):''}
const R=/^\$?([A-Z])\$?([1-9][0-9]{0,2})$/;
const RF=w=>{let q=R.exec(w);return q?[q[1].charCodeAt(0)-64,+q[2]]:0};
const PR={'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function pr(m){let l=un();for(;;){let o=s.slice(i,i+2),n,d=1;if(o=='<='||o=='>='||o=='<>'){n=1;d=2}else{o=s[i];n=PR[o];if(!n)break}if(n<m)break;i+=d;let r=pr(n+1);l=n<=2?['c',o,l,r]:['a',o,l,r]}return l}
function un(){if(s[i]=='-'){i++;return['u',un()]}if(s[i]=='+'){i++;return un()}let v=pm();while(s[i]=='%'){i++;v=['%',v]}return v}
function pm(){let m=/^"([^"]*)"|^[\d.]+/.exec(s.slice(i));if(m){i+=m[0].length;return m[0][0]=='"'?['s',m[1]]:['n',+m[0]]}if(s[i]=='('){i++;let v=pr(1);i++;return v}let w=wd();if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE'];if(s[i]=='('){i++;let a=[];while(s[i]!=')'){a.push(pr(1));if(s[i]==',')i++}i++;return['f',w,a]}let a=RF(w);if(a){let[c2,r]=a;if(s[i]==':'){i++;let b=RF(wd()),c3=b[0],r2=b[1];return['g',c2,r,c3,r2]}return['r',c2,r]}return['f','',[]]}
let V={},F=new Map,H={};
const $=(c,r)=>String.fromCharCode(c+64)+r;
function G(c,r){let f=$(c,r),v=V[f];if(v!==void 0){if(v[0]=='#')throw v;return v}let a=F.get(f);if(!a)return void 0;if(H[f])throw _C;try{v=Z(a)}catch(x){V[f]=x;throw x}V[f]=v;return v}
const GS=(c,r)=>{try{return G(c,r)}catch(x){return x}};
function RC(n){if(n[0]=='r')return[[n[1],n[2]]];if(n[0]!='g')return null;let a=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)a.push([c,r]);return a}
function FC(){H={};for(let n of F.keys()){let sn={},st=[n];o:while(st.length){let x=st.pop();if(sn[x])continue;sn[x]=1;let a=[F.get(x)];while(a.length){let q=a.pop(),k=q[0];if(k=='r'||k=='g')for(let[c,r]of RC(q)){let f=$(c,r);if(f==n){H[n]=1;break o}if(F.has(f))st.push(f)}else if(k=='f'){for(let z of q[2])a.push(z)}else if(k=='c'||k=='a'){a.push(q[2],q[3])}else if(k=='%'||k=='u')a.push(q[1])}}}}
function Z(n){if(!n)throw _V;switch(n[0]){case'n':case's':case'b':return n[1];case'r':return G(n[1],n[2]);case'g':throw _V;case'%':case'u':return n[0]=='%'?N(Z(n[1]))/100:-N(Z(n[1]));case'c':return n[1]=='&'?X(Z(n[2]))+X(Z(n[3])):P(n[1],Z(n[2]),Z(n[3]));case'a':return A(n[1],Z(n[2]),Z(n[3]));case'f':return _(n[1],n[2])}}
function LK(v,a,b,c,d,t){let l=-1,p=0;o:for(let r=b;r<=d;r++)for(let x=a;x<=c;x++,p++){let y=GS(x,r);if(y==null||y[0]=='#'||typeof y!=typeof v)continue;let k=C(y,v);if(!t){if(!k)return p}else if(k*t>0)break o;else l=p}return l}
function AG(k,a){if(!a.length)throw _V;let s=[];for(let n of a){let r=RC(n);if(r)for(let[c,x]of r){let v=G(c,x);if(typeof v=='number')s.push(v)}else s.push(N(Z(n)))}if(k=='SUM'||k=='AVERAGE'){let t=0;for(let n of s)t+=n;if(!isFinite(t))throw _U;if(k=='SUM')return t;if(!s.length)throw _D;return t/s.length}return s.length?Math[k=='MIN'?'min':'max'](...s):0}
const TB=t=>{if(!t||t[0]!='r'&&t[0]!='g')throw _V;return[t[1],t[2],t[0]=='r'?t[1]:t[3],t[0]=='r'?t[2]:t[4]]};
const VI=(a,i)=>Math.trunc(N(Z(a[i])));
function _(m,a){
if(m=='SUM'||m=='AVERAGE'||m=='MIN'||m=='MAX')return AG(m,a);
if(m=='COUNT'){if(!a.length)throw _V;let n=0;for(let x of a){let r=RC(x);if(r){for(let[c,d]of r)if(typeof GS(c,d)=='number')n++}else{let v;try{v=Z(x)}catch{continue}if(typeof v=='string'){try{N(v);n++}catch{}}else v!=null&&n++}}return n}
if(m=='IF'){let b=B(Z(a[0]));return b?Z(a[1]):a[2]?Z(a[2]):!1}
if(m=='VLOOKUP'){let v=Z(a[0]);if(v==null)throw _A;let[c1,r1,c2,r2]=TB(a[1]),col=VI(a,2),ap=a[3]?B(Z(a[3])):!0;if(col<1)throw _V;if(col>c2-c1+1)throw _R;let row=LK(v,c1,r1,c1,r2,+ap);if(row<0)throw _A;return G(c1+col-1,r1+row)}
if(m=='INDEX'){let[c1,r1,c2,r2]=TB(a[0]),row=VI(a,1),col=a[2]?VI(a,2):1;if(!a[2]&&r2==r1&&c2>c1){col=row;row=1}if(row<1||col<1)throw _V;if(row>r2-r1+1||col>c2-c1+1)throw _R;return G(c1+col-1,r1+row-1)}
if(m=='MATCH'){let v=Z(a[0]);if(v==null)throw _A;let[c1,r1,c2,r2]=TB(a[1]),ty=a[2]?VI(a,2):1;ty=Math.sign(ty);if(r2>r1&&c2>c1)throw _A;let q=LK(v,c1,r1,c2,r2,ty);if(q<0)throw _A;return q+1}
if(m=='CONCAT'){if(!a.length)throw _V;let s='';for(let x of a){let r=RC(x);if(r)for(let[c,d]of r)s+=X(G(c,d));else s+=X(Z(x))}return s}
if(m=='LEFT'||m=='RIGHT'){let s=X(Z(a[0])),n=a[1]?VI(a,1):1;if(n<0)throw _V;return m=='LEFT'?s.slice(0,n):s.slice(-n||s.length)}
if(m=='LEN')return X(Z(a[0])).length;
if(m=='DATE'){let y=VI(a,0),q=VI(a,1),d=VI(a,2);if(y<1900||y>9999)throw _U;let t=y*12+q-1,u=t/12|0,s=(Date.UTC(u,t-u*12,1)+2209075200000)/864e5+d-1+(t>=22802);if(s<61||s>2958465)throw _U;return s}
if(m=='YEAR'||m=='MONTH'||m=='DAY'){let s=VI(a,0);if(s<61||s>2958465)throw _U;let g=new Date((s-1)*864e5-2209075200000);return m=='YEAR'?g.getUTCFullYear():m=='MONTH'?g.getUTCMonth()+1:g.getUTCDate()}
throw _N}
function RB(t){V={};F=new Map;let d=[];for(let l of t.split('\n')){if(!l)continue;let[f,ct]=l.split('\t');let[c,r]=RF(f);if(ct[0]=='='){s=ct.slice(1);i=0;F.set(f,pr(1));d.push([c,r,f])}else if(ct[0]=="'")V[f]=ct.slice(1);else V[f]=ct=='TRUE'?!0:ct=='FALSE'?!1:ct&&ct==+ct?+ct:ct}FC();let y='';for(let[c,r,f]of d){let v=GS(c,r);y+=f+'\t'+(v==null?'0':typeof v=='number'?''+v:v[0]=='#'?v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE')+'\n'}return y}
for(let k=1;k<11;k++){let id='i'+('00'+k).slice(-3),t,d=O+'/'+id;try{t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')}catch{continue}fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+'/values.txt',RB(t))}