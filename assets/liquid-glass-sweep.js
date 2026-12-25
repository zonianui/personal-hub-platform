var LiquidGlassSweep=(()=>{var zn=Object.defineProperty;var Zo=Object.getOwnPropertyDescriptor;var Jo=Object.getOwnPropertyNames;var Qo=Object.prototype.hasOwnProperty;var er=(t,e,a)=>e in t?zn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var tr=(t,e)=>{for(var a in e)zn(t,a,{get:e[a],enumerable:!0})},nr=(t,e,a,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of Jo(e))!Qo.call(t,o)&&o!==a&&zn(t,o,{get:()=>e[o],enumerable:!(s=Zo(e,o))||s.enumerable});return t};var ar=t=>nr(zn({},"__esModule",{value:!0}),t);var Ge=(t,e,a)=>er(t,typeof e!="symbol"?e+"":e,a);var li={};tr(li,{SWEEP:()=>gt,SWEEP_CSS:()=>wa,pullPage:()=>Oo,sweepFrom:()=>Kn,sweepPage:()=>Uo,warmSweep:()=>ya});var or=["TopLeft","TopRight","BottomRight","BottomLeft"];function Xa(t,e,a){let s=t.borderRadius;if(s&&!s.includes("%")&&!s.includes(" ")&&!s.includes("/"))return Math.min(parseFloat(s)||0,e/2,a/2);let o=t.borderTopLeftRadius;return!o.includes("%")&&!o.includes(" ")&&o===t.borderTopRightRadius&&o===t.borderBottomRightRadius&&o===t.borderBottomLeftRadius?Math.min(parseFloat(o)||0,e/2,a/2):or.map(l=>{let[h="0",d=h]=t[`border${l}Radius`].split(" ");return{x:Math.max(0,$t(h,e)),y:Math.max(0,$t(d,a))}})}var eo=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),rr=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(a=>({x:Math.max(0,a.x-e),y:Math.max(0,a.y-e)})),rn=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Dt(t,e){let a=[],s=0,o=0;for(let l=0;l<t.length;l++){let h=t[l];h==="("?s++:h===")"?s--:h===e&&s===0&&(a.push(t.slice(o,l)),o=l+1)}return a.push(t.slice(o)),a.map(l=>l.trim()).filter(Boolean)}var $t=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function nn(t,e){if(!t)return e/2;let a=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return a?e*Number(a[1])/100+(a[2]==="-"?-1:1)*Number(a[3]):/^-?[\d.]/.test(t)?$t(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function ua(t,e,a){let[s,o,l,h]=Dt(t," ");return h?[s==="right"?e-nn(o,e):nn(o,e),l==="bottom"?a-nn(h,a):nn(h,a)]:((s==="top"||s==="bottom"||o==="left"||o==="right")&&([s,o]=[o,s]),[nn(s,e),nn(o,a)])}var qa=new WeakMap;function on(t,e=""){let a=qa.get(t);if(a&&a.key===e)return a.ok;let s=!1;try{let o=document.createElement("canvas");o.width=o.height=1;let l=o.getContext("2d",{willReadFrequently:!0});l&&(l.drawImage(t,0,0,1,1),l.getImageData(0,0,1,1),s=!0)}catch{}return qa.set(t,{key:e,ok:s}),s}var ia=new WeakMap;function ca(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let a=ia.get(t);if(!a){let s=a=new Set;ia.set(t,s),t.addEventListener("load",()=>{ia.delete(t),s.forEach(o=>o())},{once:!0})}return a.add(e),!1}var ir=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Gn=new Map;function to(t){let e=Gn.get(t);return e||(Gn.size>200&&Gn.clear(),e=new Image,ir(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Gn.set(t,e)),e}function $a(t,e,a,s,o,l,h){let d=h.objectFit,i=o.w,u=o.h;if(d!=="fill"){let S=Math.min(o.w/a,o.h/s),A=d==="cover"?Math.max(o.w/a,o.h/s):d==="none"?1:d==="scale-down"?Math.min(1,S):S;i=a*A,u=s*A}let[p,f]=ua(h.objectPosition,o.w-i,o.h-u),v=eo(l)||i>o.w+.5||u>o.h+.5;v&&(t.save(),t.beginPath(),t.roundRect(o.x,o.y,o.w,o.h,l),t.clip()),t.drawImage(e,o.x+p,o.y+f,i,u),v&&t.restore()}var Va=new WeakMap,Ya=!1;function sr(t,e,a,s,o,l){if(Ya)return;let h=`${a}|${l}|${Math.round(s.w)}x${Math.round(s.h)}`,d=Va.get(e);if(!d||d.key!==h){let i=e.cloneNode(!0),u=[e,...e.querySelectorAll("*")],p=[i,...i.querySelectorAll("*")];u.forEach((v,S)=>{let A=getComputedStyle(v),B=p[S];B.removeAttribute("class"),B.style.fill=A.fill,B.style.stroke=A.stroke,B.style.animation="none"}),i.setAttribute("xmlns","http://www.w3.org/2000/svg"),i.setAttribute("width",String(s.w)),i.setAttribute("height",String(s.h)),i.style.color=a;let f=new Image;f.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(i))}`,d={key:h,image:f},Va.set(e,d)}ca(d.image,o)&&(on(d.image)?t.drawImage(d.image,s.x,s.y,s.w,s.h):Ya=!0)}function Ka(t,e){let a=[];for(let s of t){let o=Dt(s," "),l=[];for(;o.length&&/^-?[\d.]+(%|px)$/.test(o[o.length-1]);)l.unshift(o.pop());if(!o.length)continue;let h=o.join(" ").replace(/currentcolor/gi,e);l.length||a.push({color:h,at:null,px:!1});for(let d of l)a.push({color:h,at:parseFloat(d),px:d.endsWith("px")})}return a.length>1?a:null}function no(t,e){let a=/^url\((['"]?)(.*)\1\)$/.exec(t);if(a)return{kind:"url",src:a[2]};let s=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!s)return null;let o=!!s[1],l=Dt(s[3],","),h=l[0]??"",d=h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),i=d===""&&h!=="";if(s[2]==="linear"){let A=Math.PI,B="",L=i;if(/^to\s/.test(d)){let G=/top/.test(d)?"t":/bottom/.test(d)?"b":"",w=/left/.test(d)?"l":/right/.test(d)?"r":"";G&&w?B=G+w:A={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[G||w]??Math.PI,L=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(d)){let G=parseFloat(d);A=d.endsWith("turn")?G*Math.PI*2:d.endsWith("grad")?G*Math.PI/200:d.endsWith("rad")?G:G*Math.PI/180,L=!0}let P=Ka(L?l.slice(1):l,e);return P&&{kind:"linear",repeating:o,stops:P,angle:A,corner:B}}let u=i||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(d),[p="",f="center"]=u?d.split(/\s*\bat\s+/):[],v=p.match(/-?[\d.]+(px|%)/g)??[],S=Ka(u?l.slice(1):l,e);return S&&{kind:"radial",repeating:o,stops:S,circle:/circle/.test(p)||v.length===1,extent:/(closest|farthest)-(side|corner)/.exec(p)?.[0]??"farthest-corner",size:v,at:f}}var Un=new Map;function lr(t){let e=t.backgroundImage,a=/currentcolor/i.test(e)?`${e}|${t.color}`:e,s=Un.get(a);return s||(Un.size>300&&Un.clear(),s=Dt(e,",").map(o=>no(o,t.color)),Un.set(a,s)),s}function ja(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let a=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return a?`${a[1]} / 0)`:t}function Za(t,e,a,s=1){let o=t.map(p=>p.at===null?null:p.px?p.at/Math.max(e,1e-6):p.at/100);o[0]===null&&(o[0]=0),o[o.length-1]===null&&(o[o.length-1]=1);for(let p=1;p<o.length;p++){if(o[p]===null){let f=p;for(;o[f]===null;)f++;let v=o[p-1],S=Math.max(o[f],v);for(let A=p;A<f;A++)o[A]=v+(S-v)*(A-p+1)/(f-p+1)}o[p]=Math.max(o[p],o[p-1])}let l=[];t.forEach((p,f)=>{let v=o[f],S=t[f-1],A=t[f+1],B=!rn(p.color),L=B&&!!S&&rn(S.color),P=B&&!!A&&rn(A.color);L&&l.push([v,ja(S.color)]),P&&l.push([v,ja(A.color)]),!L&&!P&&l.push([v,p.color])});let h=l[0][0],d=l[l.length-1][0],i=d-h;if(a&&i>1e-4){let p=Math.floor(-h/i),f=Math.ceil((s-h)/i)-p;if(f>200)return null;let v=l;l=[];for(let S=p;S<p+f;S++)for(let[A,B]of v)l.push([A+S*i,B]);h+=p*i,d=h+f*i}let u=Math.max(d-h,.02/Math.max(e,1e-6));return{from:h,to:h+u,stops:l.map(([p,f])=>[Math.min(1,Math.max(0,(p-h)/u)),f])}}function ao(t,e,a,s){if(e.kind==="linear"){let A=e.angle;if(e.corner){let k=Math.atan2(s,a);A={tr:k,br:Math.PI-k,bl:Math.PI+k,tl:-k}[e.corner]??k}let B=Math.sin(A),L=Math.cos(A),P=Math.abs(a*B)+Math.abs(s*L),G=Za(e.stops,P,e.repeating);if(!G)return;let w=k=>a/2+B*P*(k-.5),m=k=>s/2-L*P*(k-.5),C=t.createLinearGradient(w(G.from),m(G.from),w(G.to),m(G.to));for(let[k,W]of G.stops)C.addColorStop(k,W);t.fillStyle=C,t.fillRect(0,0,a,s);return}let[o,l]=ua(e.at,a,s),h=[Math.abs(o),Math.abs(a-o)],d=[Math.abs(l),Math.abs(s-l)],i=e.extent.startsWith("closest")?Math.min:Math.max,u=i(...h),p=i(...d);if(e.size.length?(u=$t(e.size[0],a),p=e.size[1]?$t(e.size[1],s):u):e.circle?u=p=e.extent.endsWith("corner")?Math.hypot(u,p):i(u,p):e.extent.endsWith("corner")&&(u*=Math.SQRT2,p*=Math.SQRT2),u<.01||p<.01)return;let f=Za(e.stops,u,e.repeating,Math.hypot(Math.max(...h)/u,Math.max(...d)/p));if(!f)return;let v=Math.max(0,u*f.from),S=t.createRadialGradient(0,0,v,0,0,Math.max(u*f.to,v+.001));for(let[A,B]of f.stops)S.addColorStop(A,B);t.save(),t.translate(o,l),t.scale(1,p/u),t.fillStyle=S,t.fillRect(-o,-l*u/p,a,s*u/p),t.restore()}function ur(t,e,a,s,o){let l=lr(e),h=Dt(e.backgroundSize,","),d=Dt(e.backgroundPosition,","),i=Dt(e.backgroundRepeat,",");for(let u=l.length-1;u>=0;u--){let p=l[u];if(!p)continue;let f=null,v=a.w,S=a.h;if(p.kind==="url"){if(f=to(p.src),!ca(f,o)||!on(f))continue;v=f.naturalWidth,S=f.naturalHeight}let A=h[u%h.length]??"auto";if(A==="cover"||A==="contain"){let ne=(A==="cover"?Math.max:Math.min)(a.w/v,a.h/S);v*=ne,S*=ne}else{let[ne="auto",se="auto"]=Dt(A," "),me=v/S;ne!=="auto"&&(v=$t(ne,a.w)),se!=="auto"&&(S=$t(se,a.h)),f&&ne!=="auto"&&se==="auto"&&(S=v/me),f&&ne==="auto"&&se!=="auto"&&(v=S*me)}if(!(v>=.5&&S>=.5))continue;let[B,L]=ua(d[u%d.length]??"0% 0%",a.w-v,a.h-S),P=i[u%i.length]??"repeat",[G,w=G]=P.split(" "),m=P!=="repeat-y"&&G!=="no-repeat",C=P!=="repeat-x"&&w!=="no-repeat",k=a.x+B,W=a.y+L,O=m?Math.floor((s.x-k)/v):0,$=m?Math.floor((s.x+s.w-k-.01)/v):0,Y=C?Math.floor((s.y-W)/S):0,ue=C?Math.floor((s.y+s.h-W-.01)/S):0;if(!(($-O+1)*(ue-Y+1)>400))try{for(let ne=Y;ne<=ue;ne++)for(let se=O;se<=$;se++)t.save(),t.translate(k+se*v,W+ne*S),f?t.drawImage(f,0,0,v,S):ao(t,p,v,S),t.restore()}catch{t.restore()}}}function cr(t,e,a,s,o,l,h,d){let i=e.textContent??"",u=i.replace(/\s+/g," ").trim();if(!u)return;d.selectNodeContents(e);let p=[...d.getClientRects()].filter(w=>w.width>.5);if(!p.some(h))return;let f=a.textTransform;f==="uppercase"?u=u.toLocaleUpperCase(l):f==="lowercase"?u=u.toLocaleLowerCase(l):f==="capitalize"&&(u=u.replace(/(^|\s)(\S)/g,(w,m,C)=>m+C.toUpperCase()));let v=a.direction==="rtl";t.font=`${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=a.letterSpacing==="normal"?"0px":a.letterSpacing),t.direction=v?"rtl":"ltr",t.textAlign="left",t.fillStyle=a.color,t.textBaseline="alphabetic";let S=t.measureText("Hg\u0130\u015F"),A=S.fontBoundingBoxAscent,B=S.fontBoundingBoxDescent,L=t.measureText(" ").width,P=u.split(" "),G=0;return p.forEach((w,m)=>{let C="";if(m===p.length-1)C=P.slice(G).join(" ");else for(;G<P.length;){let O=C?`${C} ${P[G]}`:P[G];if(C&&t.measureText(O).width>w.width+1)break;C=O,G++}if(!C||!h(w))return;let k=m===0&&!v&&/^\s/.test(i)&&w.width-t.measureText(C).width>L*.5?L:0,W=w.top-o+(w.height-(A+B))/2+A;t.fillText(C,w.left-s+k,W)}),p}var kt;function hr(t,e,a,s){let o=t.getTransform(),l=o.a,h=o.d,d=Math.max(0,Math.floor(e.x*l+o.e)),i=Math.max(0,Math.floor(e.y*h+o.f)),u=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*l+o.e))-d,p=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*h+o.f))-i;if(u<1||p<1)return;let f=Math.ceil(s*l*3);kt??(kt=document.createElement("canvas")),kt.width=u+2*f,kt.height=p+2*f;let v=kt.getContext("2d");v&&(v.imageSmoothingEnabled=!1,v.drawImage(t.canvas,d,i,u,p,f,f,u,p),v.drawImage(kt,f,f,1,p,0,f,f,p),v.drawImage(kt,f+u-1,f,1,p,f+u,f,f,p),v.drawImage(kt,0,f,u+2*f,1,0,0,u+2*f,f),v.drawImage(kt,0,f+p-1,u+2*f,1,0,f+p,u+2*f,f),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,a),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(d,i,u,p),t.filter=`blur(${s*l}px)`,t.drawImage(kt,d-f,i-f),t.restore())}function dr(t,e){let a=t.maskImage||t.webkitMaskImage;if(!a||a==="none"||!a.includes("gradient(")||Dt(a,",").length!==1)return null;let s=t.maskSize||"auto",o=t.maskPosition||"0% 0%";if(s!=="auto"&&s!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(o))return null;let h=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(a)?e.w:e.h,d=a.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(u,p,f,v)=>`${h*Number(p)/100+(f==="-"?-1:1)*Number(v)}px`);if(d.includes("calc("))return null;let i=no(d,t.color);return i&&i.kind!=="url"?i:null}var sa=[],vn=0;function fr(t,e,a,s){let o=t.getTransform(),l=Math.max(0,Math.floor(e.x*o.a+o.e)),h=Math.max(0,Math.floor(e.y*o.d+o.f)),d=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*o.a+o.e))-l,i=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*o.d+o.f))-h;if(d<1||i<1)return;let u=sa[vn]??(sa[vn]=[document.createElement("canvas"),document.createElement("canvas")]),p=u.map(S=>(S.width=d,S.height=i,S.getContext("2d"))),[f,v]=p;if(!f||!v)return void s();f.drawImage(t.canvas,l,h,d,i,0,0,d,i),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),vn++;try{s()}finally{vn--,t.restore()}v.drawImage(t.canvas,l,h,d,i,0,0,d,i);try{for(let[S,A]of[[f,"destination-out"],[v,"destination-in"]])S.globalCompositeOperation=A,S.setTransform(o.a,0,0,o.d,o.e-l+e.x*o.a,o.f-h+e.y*o.d),ao(S,a,e.w,e.h),S.setTransform(1,0,0,1,0,0),S.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(l,h,d,i),t.drawImage(u[0],l,h),t.globalCompositeOperation="lighter",t.drawImage(u[1],l,h),t.restore()}function mr(t,e){let a=t.position!=="static",s=(a||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return s?[s<0?0:3,s]:[a||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function pr(t,e){if(!t||t==="none")return null;let a=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(a){let B=new Path2D;return B.addPath(new Path2D(a[1]),new DOMMatrix().translate(e.x,e.y)),B}let s=/^inset\((.*)\)$/s.exec(t);if(!s)return null;let[o,l=""]=s[1].split(/\s+round\s+/),h=(B,L)=>B.endsWith("%")?parseFloat(B)/100*L:parseFloat(B)||0,d=o.trim().split(/\s+/),i=h(d[0],e.h),u=h(d[1]??d[0],e.w),p=h(d[2]??d[0],e.h),f=h(d[3]??d[1]??d[0],e.w),v=Math.max(0,e.w-f-u),S=Math.max(0,e.h-i-p),A=new Path2D;return A.roundRect(e.x+f,e.y+i,v,S,Math.min(l?h(l.trim().split(/\s+/)[0],Math.min(v,S)):0,v/2,S/2)),A}var gr=["Top","Right","Bottom","Left"],an=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Ja=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,la;function br(t){if(la?.of===t)return la.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return la={of:t,is:e},e}var Qa=4;function Nn(t,e,a){let{origin:s,region:o,pinnedIn:l,skip:h,onStale:d,cacheKey:i=document.documentElement.className,found:u}=a,p=s.left,f=s.top,v=[],S=w=>!o||w.right>o.left&&w.left<o.right&&w.bottom>o.top&&w.top<o.bottom,A=br(document.documentElement.lang),B=document.createRange(),L=(w,m,C=!1,k=getComputedStyle(w),W)=>{if(h?.(w))return;let O=k.display;if(O==="none"||k.visibility==="hidden")return;let $=m*Number(k.opacity);if($<.01)return;let Y=C||w===e?"":k.position;if(Y==="fixed"||Y==="sticky"){v.push({element:w,opacity:m}),u?.pinned.push(w);return}let ue=()=>{let V=/flex|grid/.test(O),X=[];if(k.contentVisibility==="hidden")return;let K=w instanceof HTMLDetailsElement&&!w.open?w.querySelector(":scope > summary"):void 0;for(let ae of w.childNodes){if(K!==void 0&&ae!==K)continue;if(!(ae instanceof Element)){X.push({node:ae,childStyle:null,layer:1,z:0});continue}let oe=getComputedStyle(ae),te,ve=oe.position;if(ve!=="fixed"&&ve!=="sticky"&&oe.display!=="contents"&&(te=ae.getBoundingClientRect(),Ja(te)||!S(te)))continue;let[ye,D]=mr(oe,V);X.push({node:ae,childStyle:oe,layer:ye,z:D,rect:te})}X.sort((ae,oe)=>ae.layer-oe.layer||ae.z-oe.z);for(let{node:ae,childStyle:oe,rect:te}of X)if(oe)L(ae,$,!1,oe,te);else if(ae.nodeType===Node.TEXT_NODE){t.globalAlpha=$;let ve=cr(t,ae,k,p,f,A,S,B),ye=u?.within;ye&&!u.text&&ve&&rn(k.color)&&(u.text=ve.some(D=>Math.min(D.right,ye.right)-Math.max(D.left,ye.left)>Qa&&Math.min(D.bottom,ye.bottom)-Math.max(D.top,ye.top)>Qa))}};if(O==="contents"){ue();return}let ne=W??w.getBoundingClientRect();if(Ja(ne)||!S(ne))return;if(u){if(C)u.touched=!0;else if(!u.loose){let V=w.style;u.loose=k.animationName!=="none"||k.backgroundImage!=="none"&&k.backgroundAttachment.includes("fixed")||!!V&&!!(V.transform||V.translate||V.rotate||V.scale)}}let se={x:ne.left-p,y:ne.top-f,w:ne.width,h:ne.height},me=pr(k.clipPath,se);me&&(t.save(),t.clip(me));try{let V=dr(k,se);V?fr(t,se,V,()=>G(w,k,ne,se,$,ue,O==="inline")):G(w,k,ne,se,$,ue,O==="inline")}finally{me&&t.restore()}},P=(w,m,C)=>{let k=w.backgroundClip!=="text",W=k?w.backgroundColor:"";if(k&&rn(W)&&(t.beginPath(),t.roundRect(m.x,m.y,m.w,m.h,C()),t.fillStyle=W,t.fill()),k&&w.backgroundImage!=="none"){let O={...m};o&&(O.x=Math.max(m.x,o.left-p),O.y=Math.max(m.y,o.top-f),O.w=Math.min(m.x+m.w,o.right-p)-O.x,O.h=Math.min(m.y+m.h,o.bottom-f)-O.y);let $=w.backgroundAttachment.includes("fixed")?{x:-p,y:-f,w:innerWidth,h:innerHeight}:m;t.save(),t.beginPath(),t.roundRect(m.x,m.y,m.w,m.h,C()),t.clip(),ur(t,w,$,O,d),t.restore()}if(w.borderWidth!=="0px"){let O=gr.map(X=>({width:parseFloat(w[`border${X}Width`])||0,line:w[`border${X}Style`],color:w[`border${X}Color`]})),[$,Y,ue,ne]=O.map(X=>X.width),se=O.every(X=>X.width===$&&X.line===O[0].line&&X.color===O[0].color),me=[[m.x,m.y],[m.x+m.w,m.y],[m.x+m.w,m.y+m.h],[m.x,m.y+m.h]],V=[[m.x+ne,m.y+$],[m.x+m.w-Y,m.y+$],[m.x+m.w-Y,m.y+m.h-ue],[m.x+ne,m.y+m.h-ue]];O.forEach(({width:X,line:K,color:ae},oe)=>{if(!(!(X>0)||K==="none"||!rn(ae)||se&&oe>0)){if(t.save(),t.beginPath(),se)t.roundRect(m.x+X/2,m.y+X/2,m.w-X,m.h-X,rr(C(),X/2));else{let[te,ve,ye,D]=[me[oe],me[(oe+1)%4],V[(oe+1)%4],V[oe]];eo(C())&&(t.roundRect(m.x,m.y,m.w,m.h,C()),t.clip(),t.beginPath());for(let[Re,we]of[an(te,D),an(ve,ye),an(ye,ve),an(D,te)])t.lineTo(Re,we);t.clip(),t.beginPath();let Ce=[(te[0]+D[0])/2,(te[1]+D[1])/2],De=[(ve[0]+ye[0])/2,(ve[1]+ye[1])/2];t.moveTo(...an(Ce,De)),t.lineTo(...an(De,Ce))}t.lineWidth=X,t.strokeStyle=ae,t.setLineDash(K==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},G=(w,m,C,k,W,O,$)=>{let Y,ue=()=>Y??(Y=Xa(m,C.width,C.height)),ne=/blur\(([\d.]+)px\)/.exec(m.backdropFilter);ne&&hr(t,k,ue(),Number(ne[1])),t.globalAlpha=W;let se=$?w.getClientRects():void 0;if(se&&se.length>1){let V=(m.boxDecorationBreak||m.getPropertyValue("-webkit-box-decoration-break"))==="clone",X=m.direction==="rtl",K=0;for(let oe of se)K+=oe.width;let ae=0;for(let oe of se){let te={x:oe.left-p,y:oe.top-f,w:oe.width,h:oe.height};t.save(),t.beginPath(),t.rect(te.x,te.y,te.w,te.h),t.clip(),V||(te.x-=X?K-ae-oe.width:ae,te.w=K),ae+=oe.width;let ve;P(m,te,()=>ve??(ve=Xa(m,te.w,te.h))),t.restore()}}else P(m,k,ue);if(w instanceof SVGSVGElement){sr(t,w,m.color,k,d,i);return}if(w instanceof HTMLCanvasElement){w.width&&w.height&&on(w)&&t.drawImage(w,k.x,k.y,k.w,k.h);return}if(w instanceof HTMLImageElement){let V=w.currentSrc||w.src;if(!V)return;let X=w.complete&&w.naturalWidth&&on(w,V)?w:to(V);ca(X,d)&&on(X,V)&&$a(t,X,X.naturalWidth,X.naturalHeight,k,ue(),m);return}if(w instanceof HTMLVideoElement){w.readyState>=2&&w.videoWidth&&on(w,w.currentSrc)&&$a(t,w,w.videoWidth,w.videoHeight,k,ue(),m);return}let me=w!==e&&m.overflow!=="visible"&&w!==document.body&&w!==document.documentElement;me&&(t.save(),t.beginPath(),t.roundRect(k.x,k.y,k.w,k.h,ue()),t.clip()),O(),me&&t.restore()};L(e,1);for(let w=0;w<v.length;w++){if(l){let m=v[w].element.getBoundingClientRect();if(!(m.right>l.left&&m.left<l.right&&m.bottom>l.top&&m.top<l.bottom))continue}L(v[w].element,v[w].opacity,!0)}t.globalAlpha=1}function yn(t,e,{omega:a,zeta:s},o){let l=t.x-e;if(s>.9995){let i=t.v+a*l,u=Math.exp(-a*o);t.x=e+(l+i*o)*u,t.v=(t.v-a*i*o)*u}else{let i=a*Math.sqrt(1-s*s),u=(t.v+s*a*l)/i,p=Math.exp(-s*a*o),f=Math.cos(i*o),v=Math.sin(i*o),S=(l*f+u*v)*p;t.x=e+S,t.v=p*i*(u*f-l*v)-s*a*S}let h=Math.max(1,Math.abs(e)),d=Math.abs(t.x-e)<5e-4*h&&Math.abs(t.v)<.005*h;return d&&(t.x=e,t.v=0),!d}var Mn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},fe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},da={...Mn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},wr={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},oo={...Mn,stack:3.5,hold:.5},hi={...da,stack:oo.stack,hold:oo.hold},tt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42};var Be={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Ct={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function xr(t){return Ct.on?Math.min(Math.max(Ct.reach*t,Ct.reachMin),Math.max(Ct.reachMin,Ct.reachMax)):0}var ha=new WeakSet;function ro(t,e,a=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*a/e+1)):0}var io=(t,e,a)=>t+(e-t)*a,z=(t,e=0,a=1)=>Math.max(e,Math.min(a,t)),On=(t,e,a)=>{let s=z((a-t)/(e-t));return s*s*(3-2*s)};var vr=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function sn(t){for(let e=t;e;e=e.parentElement){let a=getComputedStyle(e).backgroundColor;if(vr(a))return a}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var yr=120,so=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Mr=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Sr=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,lo=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
#ifdef FACE
uniform vec4 uTab;
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
// How much its light leans to the pointer's side; under 0, the light is the kit's own.
uniform float uFaceAim;
// How much of the glass is the face (under 1: laid over the lens's own), how far its frost gathers,
// and how far past the body it fades out over a blob.
uniform vec3 uFaceMore;
// Coloured glass: its colour and how much of it. How far the rim parts the colours; 1 = corners that ease into the edges.
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
// The frame of a Card on another glass (GlassLens.frame): its light, its dark line; how much of it the body takes; 1 = there is one.
uniform vec4 uFrame;
uniform vec2 uFrameOn;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
// The lifted lens of a tab bar (GlassTabBar): the optics of github.com/unzoid/liquid-glass (MIT,
// notice in glass-tab-bar-motion.ts), its numbers as they stand, in CSS px. Two rays per point:
// the bar and the page behind it pass round the lens, not magnified, pushed out past the rim
// they were near (so the bar's own edge bends in towards the middle), while the labels on the
// front layer are magnified and curl in at the rim.
// uTab: how far the lens is up, its size with it, the magnification, 1 = dark glass.
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
// A thin line that fades out from the edge towards positive d.
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
// A gaussian edge: 0 far below x, 1 far above it.
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// The light on a frosted face, from straight above: a faint shade inside the lit edge and along
// the flanks, a sheen just inside the top and the bottom, and a thin line of light on the rim.
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  // (Below 0: the kit's own light is laid on it instead, in main.)
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  // (follow: how much of it comes from the pointer's side, on the glass that asks for it.)
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  // The side the pointer is on is the lit one, the far side only answers it.
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
// The dark line just outside the rim, over what lies there: darkest on the flanks.
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
// A capsule: the way out at a point, and how far out it is.
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  // (On dark glass the ink takes some of the light behind it.)
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
// What the lens shows at a point. (Its light, rim and shadow are the kit's own, or tabFace's.)
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  // The colours part along the rim: seven images, each in its share of the spectrum.
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
// The lens over a bar with a frosted face: its light goes with the bar's. Outside it, a soft ring
// of shadow just past its lower edge, and a hairline round it.
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
// Corners that ease into the edges: a squircle at smoothing 0.8125, that of
// github.com/unzoid/liquid-glass (corners.glsl, MIT, notice in glass-surface.tsx), its fit as it
// stands. A corner of radius r keeps a circular arc in its middle and leaves it over a stretch that
// reaches (1 + s) r along each edge; a side too short for that eases in less (s). psi: the angle
// round the arc's centre from the edge's own axis. Returns rho / r and its slope.
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  // The corner lies between the rays (1, -s.y) and (-s.x, 1).
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

#ifdef FACE
// The frost of a frosted face: as frosted, averaged as colour^gamma (uFaceBend.w).
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
// A frosted face at a point (design units) d from the rim, n the way out there. frost: what lies behind,
// already bent and blurred. The tone, the colour around it caught by the rim, and the light.
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  // (No lift: clear glass, which has no tone of its own.)
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  // The outermost point sees both sides of the edge.
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  // Colour brighter than what is under the rim, up to 60px off, spills onto it.
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    // (Read from the picture of the surroundings: the glass's own ends well before that.)
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      // Sharp glass: a narrow fan of points, so that one stroke counts for little.
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  // Laid over the lens's own glass: that one is drawn too, and has the frost's own pass to itself.
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  // Where the frame of a Card goes: all of the shape, or what came out of the body.
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      // The light of a press is the kit's own (GLOW, LIGHT).
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
    }
  }
#endif

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    // Under the kit's own light: everything below is what liquid glass gets.
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    // Colour brighter than what is under the rim spills onto it, as on the Card. (It is read from
    // the glass's own picture of the page, so from no further off than that has room for.)
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function Er(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let a=(n,r)=>{let g=e.createShader(n);return g?(e.shaderSource(g,r),e.compileShader(g),g):null},s=a(e.VERTEX_SHADER,Mr),o=a(e.FRAGMENT_SHADER,lo),l=e.createProgram();if(!s||!o||!l)return null;if(e.attachShader(l,s),e.attachShader(l,o),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){for(let n of[s,o])e.getShaderParameter(n,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(n));return null}e.useProgram(l),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let h=e.getAttribLocation(l,"a");e.enableVertexAttribArray(h),e.vertexAttribPointer(h,2,e.FLOAT,!1,0,0);let d=()=>{let n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},i=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},u=n=>{let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),i(n),n&&e.generateMipmap(e.TEXTURE_2D),r},p=d(),f=(n,r,g,b)=>n.tex&&n.w===r&&n.h===g?(e.bindTexture(e.TEXTURE_2D,n.tex),!1):(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),i(b),e.texStorage2D(e.TEXTURE_2D,b?Math.floor(Math.log2(Math.max(r,g)))+1:1,e.RGBA8,r,g),n.w=r,n.h=g,!0),v=(n,r,g,b)=>{let M=r.width,x=r.height;if(f(n,M,x,g)&&(b=null),b&&p.ctx){let c=Math.min(M,Math.max(p.canvas.width,b.w)),R=Math.min(x,Math.max(p.canvas.height,b.h));(p.canvas.width!==c||p.canvas.height!==R)&&(p.canvas.width=c,p.canvas.height=R),b={x:Math.min(b.x,M-c),y:Math.min(b.y,x-R),w:c,h:R};let F=p.ctx;F.globalCompositeOperation="copy",F.imageSmoothingEnabled=!1,F.drawImage(r,b.x,b.y,b.w,b.h,0,0,b.w,b.h),e.texSubImage2D(e.TEXTURE_2D,0,b.x,x-b.y-b.h,e.RGBA,e.UNSIGNED_BYTE,p.canvas)}else b=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,r);return g&&e.generateMipmap(e.TEXTURE_2D),b??null},S=d(),A=d();if(!S.ctx||!A.ctx)return null;let B=12,L=new Map,P=0,G=(n,r)=>{let g=d();return g.canvas.width=n,g.canvas.height=r,g},w=(n,r,g,b)=>{let M=`${n}x${r}|${g}x${b}`,x=L.get(M);if(!x){if(L.size>=B){let c="",R=1/0;for(let[_,Z]of L)Z.used<R&&([c,R]=[_,Z.used]);let F=L.get(c);for(let _ of F?[F.back,F.front]:[])_&&(_.canvas.width=_.canvas.height=0);L.delete(c)}L.set(M,x={back:G(n,r),front:null,used:0})}return g&&!x.front&&(x.front=G(g,b)),x.used=++P,x},m={most:2},C=(n,r)=>{let g=n.refraction;if(!g||n.blob?.material||z(g.blurMix??1)<1)return 0;let b=Math.max(0,g.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*r;return b>0?z(Math.floor(Math.log2(b*.8)-.5),0,m.most):0},k=new Map,W=d();if(!W.ctx)return null;let O=[],$=new Map,Y=.5,ue=new Set,ne=.25,se=2,me=document.createElement("canvas"),V=me.getContext("2d",{willReadFrequently:!0}),X=n=>{if(!V)return null;let r=Math.max(1,Math.round(n.width*ne)),g=Math.max(1,Math.round(n.height*ne));return(me.width<r||me.height<g)&&(me.width=Math.max(me.width,r),me.height=Math.max(me.height,g)),V.globalCompositeOperation="copy",V.imageSmoothingQuality="high",V.drawImage(n,0,0,n.width,n.height,0,0,r,g),V.getImageData(0,0,r,g).data},K=(n,r)=>{if(n.length!==r.length)return!0;for(let g=0;g<n.length;g++)if(Math.abs(n[g]-r[g])>se)return!0;return!1},ae,oe=()=>{if(ae!==void 0)return ae;ae=null;let n=a(e.FRAGMENT_SHADER,Sr),r=e.createProgram(),g=e.createFramebuffer();return!n||!r||!g||(e.attachShader(r,s),e.attachShader(r,n),e.bindAttribLocation(r,h,"a"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))?null:(e.useProgram(r),e.uniform1i(e.getUniformLocation(r,"uWas"),4),e.uniform1i(e.getUniformLocation(r,"uNext"),5),e.useProgram(ie.program),ae={program:r,at:e.getUniformLocation(r,"uMix"),fbo:g,sure:!1})},te=n=>{[n.pic,n.next]=[n.next,n.pic],n.since=0},ve=(n,r,g,b)=>{let M=oe();if(!M)return te(n);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,n.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n.next.tex),e.activeTexture(e.TEXTURE2),f(n.pic,n.w,n.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,M.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.pic.tex,0),!M.sure&&(M.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),ae=null,te(n);e.viewport(0,0,n.w,n.h),e.useProgram(M.program),e.uniform4f(M.at,n.dx,n.dy,r,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(ie.program),e.viewport(0,0,g,b),e.generateMipmap(e.TEXTURE_2D)},ye=400,D=2e3,Ce=!1,De=!1,Re={back:u(!0),front:u(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Re.front),e.activeTexture(e.TEXTURE0);let we=120,_e={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let ge={area:15e4,sigma:5,texel:2.5,most:3},xe={tex:null,fbo:null,w:0,h:0,broken:!1},Et=(n,r)=>{if(xe.broken)return!1;if(xe.tex&&xe.w>=n&&xe.h>=r)return!0;let g=Math.max(xe.w,n),b=Math.max(xe.h,r);return xe.tex&&e.deleteTexture(xe.tex),xe.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,xe.tex),i(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,g,b),xe.fbo??(xe.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,xe.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,xe.tex,0),xe.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),xe.w=g,xe.h=b,!xe.broken},at=n=>(e.useProgram(n),e.uniform1i(e.getUniformLocation(n,"uBack"),0),e.uniform1i(e.getUniformLocation(n,"uFront"),1),e.uniform1i(e.getUniformLocation(n,"uAround"),2),e.uniform1i(e.getUniformLocation(n,"uFrostPic"),3),{program:n,at:new Map,held:new Map,frostPassAt:e.getUniformLocation(n,"uFrostPass"),frostPassHeld:0}),H=at(l),ie=H,he,Le=()=>{if(he!==void 0)return;he=null;let n=a(e.FRAGMENT_SHADER,lo.replace(`
`,`
#define FACE
`)),r=e.createProgram();!n||!r||(e.attachShader(r,s),e.attachShader(r,n),e.bindAttribLocation(r,h,"a"),e.linkProgram(r),he={started:r})},Gt=()=>(Le(),he?he.ready?he.ready:e.getProgramParameter(he.started,e.LINK_STATUS)?he.ready=ie=at(he.started):(console.warn("[liquid-glass] the frosted surface failed to compile",e.getAttachedShaders(he.started)?.map(n=>e.getShaderInfoLog(n)).join(" ")),he=null,H):H),dt=n=>{let{at:r}=ie;return r.has(n)||r.set(n,e.getUniformLocation(ie.program,n)),r.get(n)??null},Ie=[],ot=[],We=[],T=(n,r,g,b,M)=>{ot.push(n),We.push(g===void 0?1:b===void 0?2:M===void 0?3:4),Ie.push(r,g??0,b??0,M??0)},st=()=>{let{held:n}=ie;for(let r=0;r<ot.length;r++){let g=r*4,b=Ie[g],M=Ie[g+1],x=Ie[g+2],c=Ie[g+3],R=n.get(ot[r]);if(R&&R[0]===b&&R[1]===M&&R[2]===x&&R[3]===c)continue;R?[R[0],R[1],R[2],R[3]]=[b,M,x,c]:n.set(ot[r],R=[b,M,x,c]);let F=dt(ot[r]);We[r]===1?e.uniform1f(F,b):We[r]===2?e.uniform2f(F,b,M):We[r]===3?e.uniform3f(F,b,M,x):e.uniform4f(F,b,M,x,c)}},Tt=new WeakMap,Ze=new Set,bt=window.matchMedia("(prefers-reduced-motion: reduce)"),ft=!1,lt=document.createElement("canvas");lt.width=lt.height=1;let Je=lt.getContext("2d",{willReadFrequently:!0}),ut=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ct=new Map,vt=n=>{if(!Je)return[1,1,1,1];let r=ut.test(n)&&!/currentcolor/i.test(n),g=r?ct.get(n):void 0;if(g)return[g[0],g[1],g[2],g[3]];let b=document.createElement("span");b.style.color=n,document.body.appendChild(b);let M=getComputedStyle(b).color;b.remove(),Je.clearRect(0,0,1,1),Je.fillStyle=M,Je.fillRect(0,0,1,1);let[x,c,R,F]=Je.getImageData(0,0,1,1).data;return r&&(ct.size>400&&ct.clear(),ct.set(n,[x/255,c/255,R/255,F/255])),[x/255,c/255,R/255,F/255]},be={x:0,y:0,active:!1,moved:!1,mix:0},Me={x:0,y:0,over:null,id:-1},Qe=new Map,Ut=!1,He=n=>n.canvas.parentElement,It=n=>!!n.blob&&Math.abs(Me.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(Me.y-(n.sy+n.blob.y))<=n.blob.hy,Ft=(n,r)=>{if((Math.abs(Me.x-r.sx)>r.hx||Math.abs(Me.y-r.sy)>r.hy)&&!It(r))return!1;if(r.free)return!0;let g=He(n);return!!g&&Me.over instanceof Node&&g.contains(Me.over)&&!g.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Q=n=>{let r=He(n);for(let[g,b]of Qe){let M=He(g);if(g!==n&&!b.free&&g.visible&&r&&M&&M!==r&&r.contains(M)&&Ft(g,b))return!1}return!0},I=(n,r,g)=>{let b=Qe.get(n);if(!b)return!1;let M=b.press||b.key,x=tt.on&&M?tt.press:0;if(g){let c=b.glow.x!==x;return b.glow.x=x,b.glow.v=0,c}return yn(b.glow,x,M?{omega:2*Math.PI/Math.max(tt.rise,.01),zeta:z(1-tt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(tt.fade,.01),zeta:1},r)},re=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",q=new Map,de=(n,r=!1)=>{if(r)return{...de(n),...wr};if(n<=0)return Mn;if(n>=1)return da;let g={...Mn};for(let b of Object.keys(g))g[b]=io(Mn[b],da[b],n);return g},Se=(n,r,g,b,M,x=!1,c=!1)=>{let R=He(n);if(!R)return null;let F=q.get(n);F||q.set(n,F={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let _=R.getBoundingClientRect();F.glow.x<.08&&(F.spread.x=F.spread.v=0),F.x=r===void 0?0:z(r-(_.left+_.width/2),-_.width/2,_.width/2),F.y=g===void 0?0:z(g-(_.top+_.height/2),-_.height/2,_.height/2),F.choice=!!b,F.halo=x,F.brief=c,F.height=(b??M??R).offsetHeight,F.small=b?0:1-On(2,2.4,(M??R).offsetWidth/Math.max(F.height,1));let Z=de(F.small,F.brief),J=n.button===!0?1:n.flash??1;return F.level=Math.min(Math.max(F.glow.x,0)+(b?Z.select:J),Z.stack*J),F.hold=Z.hold,Pe(),F},pe=(n,r,g)=>{let b=q.get(n);if(!b)return!1;if(g){let _=b.glow.x!==0;return b.glow.x=b.glow.v=b.spread.x=b.spread.v=b.hold=0,_}let M=b.by!==-1||b.key||b.hold>0,x=b.hold>0;b.hold=Math.max(0,b.hold-r);let c=de(b.small,b.brief),R=yn(b.glow,M?b.level:0,{omega:M?c.riseSpeed:c.fadeSpeed,zeta:1},r),F=yn(b.spread,M||b.glow.x>.004?1:0,{omega:c.spreadSpeed,zeta:1},r);return x||R||F&&b.glow.x>.004},ee=n=>{let r=q.get(n);if(!r||r.glow.x<=.004)return;let g=de(r.small,r.brief),b=Math.max(.5,n.grow??1),M=z(r.spread.x),x=r.choice?g.selectReach+g.selectSpread*M:g.reach+g.spread*M;return{x:r.x/b,y:r.y/b,r:r.height*x,amount:Math.max(0,r.glow.x)*g.amount,blob:1,halo:r.halo?{around:"body",amount:g.halo}:void 0}},j=new Map,Te=n=>{let r=j.get(n);return r||j.set(n,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},mt=(n,r)=>{let g=n.getBoundingClientRect();return{x:g.left+g.width/2-r.x.x,y:g.top+g.height/2-r.y.x}},Nt=(n,r)=>{r.by=null,n.held=!1},Wt=(n,r,g)=>{let b=j.get(n);if(!b&&n.grow===void 0)return!1;let M=He(n);if(!M)return!1;let x=b??Te(n);x.by&&(n.pull!==!0||!Be.on)&&Nt(n,x);let c=1,R=1,F=!1;if(g)x.x.x=x.x.v=x.y.x=x.y.v=x.driftX=x.driftY=0;else if(x.by||x.x.x!==0||x.y.x!==0||x.x.v!==0||x.y.v!==0||x.driftX!==0||x.driftY!==0){let qe=Math.max(M.offsetWidth,1),ke=Math.max(M.offsetHeight,1),ze=Math.max(qe,ke),$e=ze<=Be.smallUntil,Ve=0,et=0,ce=x.by;if(ce){let Xe=mt(M,x),en=$e?ce.nowX-ce.x-(Xe.x-ce.cx):ce.nowX-z(ce.nowX,Xe.x-qe/2,Xe.x+qe/2),Lt=$e?ce.nowY-ce.y-(Xe.y-ce.cy):ce.nowY-z(ce.nowY,Xe.y-ke/2,Xe.y+ke/2),wn=$e?Be.smallReach+Be.smallReachPerPx*ze:Math.min(Be.reachMax,Be.reach+Be.reachPerPx*ze);Ve=ro(en,wn,Be.resistance),et=ro(Lt,wn,Be.resistance),r>0&&(x.driftX+=((Xe.x-ce.lastX)/r-x.driftX)*Math.min(1,r*Be.driftIn),x.driftY+=((Xe.y-ce.lastY)/r-x.driftY)*Math.min(1,r*Be.driftIn)),ce.lastX=Xe.x,ce.lastY=Xe.y}else x.driftX=Math.abs(x.driftX)<1?0:x.driftX*Math.exp(-r*Be.driftOut),x.driftY=Math.abs(x.driftY)<1?0:x.driftY*Math.exp(-r*Be.driftOut);let Ue=ce?{omega:2*Math.PI/(Be.follow+Be.followPerPx*ce.size),zeta:1}:{omega:2*Math.PI/Be.release,zeta:1-Be.releaseBounce},Bn=yn(x.x,Ve,Ue,r),Xt=yn(x.y,et,Ue,r),gn=$e?Be.smallStretchMax:Be.stretchMax,bn=(Xe,en,Lt)=>Math.min(gn,Be.stretch*Math.abs(Xe.x)/en+Be.stretchPerSpeed*Math.abs(Xe.v)+Be.stretchPerDrift*Math.abs(Lt)),rt=bn(x.x,qe,x.driftX),Ee=bn(x.y,ke,x.driftY);c=(1+rt)/Math.sqrt(1+Ee),R=(1+Ee)/Math.sqrt(1+rt),F=!!ce||Bn||Xt||x.driftX!==0||x.driftY!==0}let _=Math.abs(x.x.x)>.01||Math.abs(x.y.x)>.01,Z=`${x.x.x.toFixed(3)}px`,J=`${x.y.x.toFixed(3)}px`,y=_?x.own?`calc(${x.own[0]} + ${Z}) calc(${x.own[1]??"0px"} + ${J})`:`${Z} ${J}`:"",N=n.grow??1,le=Math.abs(c-1)<1e-4&&Math.abs(R-1)<1e-4,U=le?N===1?"":N.toFixed(4):`${(N*c).toFixed(5)} ${(N*R).toFixed(5)}`;(y!==x.moved||U!==x.scaled)&&(F=!0),y!==x.moved&&(M.style.translate=x.moved=y),U!==x.scaled&&(M.style.scale=x.scaled=U);let Fe=n.pulled??(n.pulled={x:0,y:0,sx:1,sy:1});return Fe.x=_?x.x.x:0,Fe.y=_?x.y.x:0,Fe.sx=le?1:c,Fe.sy=le?1:R,F},At=n=>{let r=be.x-n.screenX,g=be.y-n.screenY,b=Math.hypot(r,g),M=n.cursorLight||n.face?.follow?be.mix:0;return{aim:M>0&&b>.5?Math.round(Math.atan2(g,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:M}},Rn=(n,r)=>{let g=tt.on&&r.pointerLight!==!1?z(n.glow.x):0;if(g<=0)return null;let b=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],M=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(r.hx,r.hy),x=z(tt.size*2*M,tt.sizeMin,Math.max(tt.sizeMin,tt.sizeMax));return[n.x,n.y,x,g*z(io(tt.strengthDark,tt.strength,On(.25,.6,b)))]},Ht=4,fn=Array.from({length:Ht},(n,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(g=>`${g}[${r}]`)),_o=Array.from({length:Ht},(n,r)=>`uNearPair[${r}]`),Qt=fn[0].length*4+2,jn=n=>n.refraction?n.strength*Math.max(0,n.tune?.mirror??1)*z((1-(n.face?.kitLight??n.refraction.frost))/.4):0,Io=n=>{let r=n.reflection?z(n.reflection.height*fe.reach,fe.reachMin,Math.max(fe.reachMin,fe.reachMax)):0;return{deep:Math.max(.01,fe.depth)*Math.max(1,Math.min(n.hx,n.hy,r||1/0)),reach:jn(n)>0&&n.reflection?r:0,soft:Math.max(0,fe.soft)*r}},yt=new Map,Zn=new Set,kn=!1,Wo=(n,r)=>{let g=He(n);if(!g||!r||r.width<2||r.height<2)return null;let b=r.scale&&r.scale>0?r.scale:1,M=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),x=r.refraction?(r.band??0)*r.unit:0;return{v:n,m:r,host:g,dialog:g.closest('dialog, [role="dialog"], [role="alertdialog"]'),g:b,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*b,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*b,hy:Math.max(r.hy,.5*r.unit)*b,r:M*b,fr:Math.min(Math.max(M,x),Math.max(0,Math.min(r.hx,r.hy)-.5))*b,rest:yr*r.unit*b,du:r.unit*b}},Ma=n=>Number.parseInt(getComputedStyle(n).zIndex)||0,Ho=(n,r,g,b,M)=>{let x=1/n.du,c=r.m,R=c.refraction,F=c.border?Math.max(0,c.borderWidth??1):0,_=c.border??c.color;M.push((r.x-n.sx)*x,(r.y-n.sy)*x,r.hx*x,r.hy*x),M.push(r.r*x,r.fr*x,Math.max(g*x,.001),Math.max(c.bevel,2)*r.du*x),M.push(c.color[0],c.color[1],c.color[2],R?z(R.frost):0),M.push(_[0],_[1],_[2],F>0?z(c.borderAlpha??1):0),M.push((R?.refract??0)*r.du*x,R?1:0,F*r.g*x,At(c).aim),M.push(c.shadow*c.strength,c.shadowSoftness*r.du*x,c.shadowOffset*r.du*x,r.du*x);let Z=Io(c),J=jn(n.m);M.push(Z.deep*r.g*x,Z.reach*r.g*x,Z.soft*r.g*x,J>0?jn(c)/J:0);let y=c.glow??ee(r.v);y?M.push((r.sx+y.x*r.g-n.sx)*x,(r.sy+y.y*r.g-n.sy)*x,y.r*r.g*x,Math.max(0,y.amount)):M.push(0,0,1,0);let N=Qe.get(r.v),le=N?Rn(N,c):null;le?M.push((r.sx+le[0]*r.g-n.sx)*x,(r.sy+le[1]*r.g-n.sy)*x,le[2]*r.g*x,le[3]):M.push(0,0,1,0);let[U,Fe]=[Ma(n.host),Ma(r.host)];M.push((U!==Fe?Fe>U:n.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,b)},Xo=n=>{let r=[],g=new Set;for(let c of Ze){if(c.button!==!0||!c.visible)continue;g.add(c);let R=n.get(c);R===void 0&&n.set(c,R=c.lens(!1));let F=Wo(c,R);F&&r.push(F)}Zn=g;let b=new Set,M=new Set,x=new Set;for(let c of r){let R=[];for(let y of r){if(y===c||c.dialog!==y.dialog||c.host.contains(y.host)||y.host.contains(c.host))continue;let N=xr(Math.min(c.rest,y.rest));if(N<=0)continue;let le=Math.max(Math.abs(y.x-c.x)-c.hx-y.hx,Math.abs(y.y-c.y)-c.hy-y.hy),U=N*(1-On(.5,1,le/N));U>.05&&R.push({b:y,gap:le,k:U,join:(1-On(N/4,N/2,le))*z(Ct.light)})}R.sort((y,N)=>y.gap-N.gap);let F=[],_=[];for(let{b:y,k:N,join:le}of R.slice(0,Ht))Ho(c,y,N,le,F),_.push(y.host);let Z=yt.get(c.v);((Z?.length??0)!==F.length||F.some((y,N)=>y!==Z[N]))&&b.add(c.v),F.length?(yt.set(c.v,F),x.add(c.v)):yt.delete(c.v);let J=c.v.near??[];(J.length!==_.length||_.some(y=>!J.includes(y)))&&(c.v.near=_.length?_:void 0,M.add(c.v))}for(let c of[...yt.keys()])x.has(c)||(yt.delete(c),b.add(c));return{changed:b,regrouped:M}},Jn={grain:32,most:.85},qo=(n,r,g,b,M,x)=>{let c=r.refraction;if(!c?.part||x||r.face||(c.blur??0)>0||(c.radial??0)>0||c.bezel&&c.bezel.depth>0||c.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||n.button===!0&&Ct.on&&yt.get(n)?.length)return null;let R=r.unit,F=c.magnify>=0?1:1/(1+c.magnify),_=Math.max(r.hx,R/2)+2,Z=Math.max(r.hy,R/2)+2,J=Math.abs(c.refract)*(1+.35*Math.abs(c.dispersion))*R,y=Math.max(c.blurCenter,c.blurEdge)+Math.log2(Math.max(R*g/2.27,.001)),N=2**(Math.ceil(Math.max(y,0))+2)+4,le=(ze,$e,Ve)=>{let et=Math.max(0,Math.floor(z(ze*g,0,Ve)-N)),ce=Math.min(Ve,Math.ceil(z($e*g,0,Ve)+N)),Ue=Math.min(Ve,Math.ceil((ce-et)/Jn.grain)*Jn.grain);return[Math.max(0,Math.min(et,Ve-Ue)),Ue]},[U,Fe]=le(r.cx+Math.min(0,F*(r.bodyX-_))-J,r.cx+Math.max(0,F*(r.bodyX+_))+J,b),[qe,ke]=le(r.cy-F*Z-J,r.cy+F*Z+J,M);return Fe*ke<Jn.most*b*M?{x:U,y:qe,w:Fe,h:ke}:null},$o=(n,r)=>!n||!!r&&n.x<=r.x&&n.y<=r.y&&n.x+n.w>=r.x+r.w&&n.y+n.h>=r.y+r.h,mn={pad:3,most:.85},Vo=(n,r,g,b,M,x)=>{if(M||x||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length)return null;let c=n.unit,R=Math.max(n.hx/c,.5),F=Math.max(n.hy/c,.5),_=R,Z=F,J=F;if(n.face){let ze=(2.6*n.face.shadow.sigma+n.face.shadow.y+3)/c;_=R+ze,Z=F+ze,J=F+ze}if((!n.face||(n.face.share??1)<1)&&n.shadow*n.strength>0){let ze=n.shadowSoftness,$e=n.shadowOffset;if(!(ze>0)||!Number.isFinite($e))return null;_=Math.max(_,R+1.5*ze),Z=Math.max(Z,F+Math.max(0,ze-$e,1.5*ze-1.6*$e)),J=Math.max(J,F+Math.max(0,ze+$e,1.5*ze+1.6*$e))}let y=c*r,N=(n.cx+n.bodyX)/c,le=n.cy/c,U=Math.max(0,Math.floor((N-_)*y)-mn.pad),Fe=Math.min(g,Math.ceil((N+_)*y)+mn.pad),qe=Math.max(0,Math.floor((le-Z)*y)-mn.pad),ke=Math.min(b,Math.ceil((le+J)*y)+mn.pad);return Fe>U&&ke>qe&&(Fe-U)*(ke-qe)<mn.most*g*b?{x:U,y:qe,w:Fe-U,h:ke-qe}:null},Qn=(n,r,g,b,M=!1,x=!1)=>{let c=b!==void 0?b:n.lens(r),R=Tt.get(n);if(R||Tt.set(n,R={sent:[],box:""}),!c||c.width<2||c.height<2){n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),R.sent.length=0;return}let F=`${c.left}|${c.top}|${c.width}|${c.height}`;if(F!==R.box){R.box=F;let E=n.canvas.style;E.left=`${c.left}px`,E.top=`${c.top}px`,E.width=`${c.width}px`,E.height=`${c.height}px`}let _=Math.min(window.devicePixelRatio||1,2),Z=Math.max(2,Math.round(c.width*_)),J=Math.max(2,Math.round(c.height*_));(n.canvas.width!==Z||n.canvas.height!==J)&&(n.canvas.width=Z,n.canvas.height=J,R.sent.length=0);let y=c.unit,N=c.refraction,le=!0,U,Fe,qe=!!N&&N.paint.length>1,ke=C(c,_),ze=N?.part?qo(n,c,_,Z,J,ke):null;if(N){U=k.get(n),U||k.set(n,U={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let E=performance.now(),Ne=U.w===Z&&U.h===J&&U.skip===ke,Ke=$o(U.held,ze);be.active&&Math.abs(be.x-c.screenX)<=c.width/2+_e.reach&&Math.abs(be.y-c.screenY)<=c.height/2+_e.reach&&(U.near=E);let ht=x&&E-U.near>_e.after;if(le=!g&&Ne&&Ke&&(M||ht||E-U.at<we),!le){let Mt=ke?Math.max(2,Math.ceil(Z/2**ke)):Z,St=ke?Math.max(2,Math.ceil(J/2**ke)):J,Oe=w(Mt,St,qe?Z:0,qe?J:0);Oe.back.ctx.setTransform(1,0,0,1,0,0),Oe.back.ctx.clearRect(0,0,Mt,St),ke?Oe.back.ctx.setTransform(Mt/c.width,0,0,St/c.height,0,0):Oe.back.ctx.setTransform(_,0,0,_,0,0),qe&&Oe.front&&(Oe.front.ctx.setTransform(1,0,0,1,0,0),Oe.front.ctx.clearRect(0,0,Z,J),Oe.front.ctx.setTransform(_,0,0,_,0,0)),le=N.paint(Oe.back.ctx,(Oe.front??A).ctx)===!1&&Ne&&Ke,le||(Fe=Oe,U.w=Z,U.h=J,U.skip=ke,U.at=E)}}Ie.length=ot.length=We.length=0;let $e=N?z((1-(c.face?.kitLight??N.frost))/.4):0,Ve=c.strength*Math.max(0,c.tune?.mirror??1)*$e,et=!!c.face&&c.face.kitLight===void 0,ce=et||Ve>.001?c.reflection:void 0;if(r&&c.reflection&&!ce){let E=$.get(n);E&&(E.due=!0)}let Ue,Bn=!1,Xt,gn=-1;if(ce){let E=$.get(n);E||(fe.fade>0&&oe(),$.set(n,E={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Xt=E;let Ne=E,Ke=z(ce.height*fe.reach,et?84:fe.reachMin,Math.max(fe.reachMin,fe.reachMax,et?84:0)),ht=Math.max(2,Math.ceil((c.width+2*Ke)*Y)),Mt=Math.max(2,Math.ceil((c.height+2*Ke)*Y)),St=performance.now();if((r||ce.live&&g||E.w!==ht||E.h!==Mt||E.reach!==Ke)&&(E.due=!0),!(E.due&&E.w&&n.around==="moving"&&!ce.live)){if(E.due&&E.w&&Ce&&!ce.live&&St-E.at<D)E.busy=!0;else if(E.due&&E.w&&St-E.at<ye)E.timer||(E.timer=window.setTimeout(()=>{Ne.timer=0,$.get(n)===Ne&&(n.repaint=!0,Pe())},ye-(St-E.at)));else if(E.due){E.due=!1,(W.canvas.width!==ht||W.canvas.height!==Mt)&&(W.canvas.width=ht,W.canvas.height=Mt);let Oe=W.ctx;Oe.setTransform(1,0,0,1,0,0),Oe.clearRect(0,0,ht,Mt),Oe.setTransform(Y,0,0,Y,Ke*Y,Ke*Y),ce.paint(Oe,Ke),Ue=E,E.since&&St-E.since>=E.over&&te(E);let Wa=Math.max(0,ce.live?Math.min(fe.fade,ye):fe.fade),Ha=E.pic.tex!==null&&E.w===ht&&E.h===Mt&&E.reach===Ke,ra=Wa>0?X(W.canvas):null;Ha&&ra&&E.glance&&K(ra,E.glance)&&oe()?(Bn=!0,E.since=St,E.over=Wa,E.even=!!ce.live,E.dx=(c.left-E.left)*Y/ht,E.dy=-(c.top-E.top)*Y/Mt):Ha||(E.since=0),E.glance=ra,E.w=ht,E.h=Mt,E.at=St,E.left=c.left,E.top=c.top,E.reach=Ke,O.push(E),le=!1}}if(E.since){le=!1;let Oe=(St-E.since)/E.over;gn=Oe>=1?1:E.even?Oe:.5-.5*Math.cos(Math.PI*Oe),Oe<1&&ue.add(n)}T("uAroundBox",(E.left-c.left-E.reach)/y,(E.top-c.top-E.reach)/y,E.w/Y/y,E.h/Y/y),T("uAroundScale",Y*y),T("uReach",Ke/y)}else T("uAroundBox",0,0,1,1),T("uAroundScale",1),T("uReach",0);T("uTextured",N?1:0),T("uRefract",N?.refract??0),T("uMag",N?.magnify??0),T("uDisp",N?.dispersion??0),T("uBlurCenter",N?.blurCenter??0),T("uBlurEdge",N?.blurEdge??0),T("uBlurShift",Math.log2(Math.max(y*_/2.27,.001))),T("uFrost",N?.frost??0),T("uBackSkip",ke),T("uFrostBlur",Math.max(0,N?.blur??0)/y),T("uFrostMix",z(N?.blurMix??1));let bn=Math.max(0,N?.radial??0);T("uRadial",bn*window.innerWidth/y,bn*window.innerHeight/y);let rt=N?.bezel&&N.bezel.depth>0?N.bezel:void 0;T("uBezel",rt?rt.depth/y:0,rt?rt.bend/y:0,rt?z(rt.zoom??1,.25,8):1,rt?Math.max(0,rt.split??0):0),T("uBezelShine",rt?z(rt.shine??0):0);let Ee=c.face;if(Ee||N?.tab||c.frame){let E=c.frame;T("uFrame",E?.shine??0,E?.sheen??0,E?.hairline??0,E?.hairlineCap??0),T("uFrameOn",z(E?.body??0),E?1:0),T("uTab",N?.tab?.lift??0,N?.tab?.size??0,N?.tab?.zoom??1,N?.tab?.dark?1:0),T("uFace",Ee?.lift??0,Ee?.gain??0,Ee?.curve??0,Ee?.saturation??0),T("uFaceBend",Ee?.bezel??0,Ee?.pull??0,z(Ee?.dim??0),Ee?.gamma??1),T("uFaceLight",Ee?.shine??0,Ee?.sheen??0,Ee?.hairline??0,Ee?.hairlineCap??0),T("uFaceMore",z(Ee?.share??1),Math.max(0,Ee?.frost??N?.blur??0)/y,Math.max(1,Ee?.spread??3)/y);let Ne=Ee?.tint;T("uFaceTint",Ne?.color[0]??0,Ne?.color[1]??0,Ne?.color[2]??0,z(Ne?.alpha??0)),T("uFaceMade",Ee?.split??0,Ee?.squircle?1:z(E?.body??0)),T("uFaceAim",Ee?.kitLight!==void 0?-1:(Ee?.follow??0)*At(c).mix),T("uFaceCast",Ee?.shadow.y??0,Ee?.shadow.sigma??1,Ee?.shadow.alpha??0,N?.tab?.px??1)}T("uCssPx",1/y),T("uSize",Z,J),T("uRoom",Math.max(0,c.room?.x??0)*_,Math.max(0,c.room?.top??0)*_),T("uUnit",y*_),T("uDevicePx",1/(y*_)),T("uCenter",c.cx/y,c.cy/y),T("uHalf",Math.max(c.hx/y,.5),Math.max(c.hy/y,.5));let Xe=Math.max(0,Math.min(c.radius,c.hx-.5,c.hy-.5)/y);T("uRadius",Xe);let en=N?rt?rt.depth/y:c.band??0:0;T("uBand",en);let Lt=E=>Math.min(Math.max(E,en),Math.max(0,(Math.min(c.hx,c.hy)-.5)/y));T("uFieldRadius",Lt(Xe));let[wn,Ba,Da,za]=c.corners?c.corners.map(E=>Math.max(0,Math.min(E,c.hx-.5,c.hy-.5)/y)):[Xe,Xe,Xe,Xe];T("uCorners",wn,Ba,Da,za),T("uFieldCorners",Lt(wn),Lt(Ba),Lt(Da),Lt(za)),T("uBodyX",c.bodyX/y),T("uDrop",(c.droplet?.x??0)/y,(c.droplet?.r??0)/y,(c.droplet?.k??0)/y);let tn=c.droplets,Ga=tn?Math.min(so.length,tn.length):0;T("uDropCount",Ga);for(let E=0;E<Ga;E++)T(so[E],tn[E].x/y,tn[E].y/y,tn[E].r/y,tn[E].k/y);let Ye=c.blob;T("uBlob",(Ye?.x??0)/y,(Ye?.y??0)/y,(Ye?.hx??0)/y,(Ye?.hy??0)/y),T("uBlobShape",(Ye?.r??0)/y,(Ye?.k??0)/y),T("uBlobNeck",(Ye?.neck?.x??0)/y,(Ye?.neck?.w??0)/y),T("uBlobFade",Ye?.fade?.amount??0,Ye?.fade?.reach??.5);let Rt=Ye?.material;T("uBlobMat",z(Rt?.frost??0),Math.max(0,Rt?.blur??0)/y,Math.max(.05,Rt?.bendCurve??1.6),.35*Math.max(.05,Rt?.bendDepth??1)),T("uBlobLine",Math.max(0,Rt?.borderWidth??0)/y,z(Rt?.borderAlpha??0),Rt?1:0,z(Rt?.borderShade??1));let ta=Rt?.color??c.color;T("uBlobLook",ta[0],ta[1],ta[2],Math.max(0,Rt?.saturation??c.tune?.saturation??1)),T("uBevel",Math.max(c.bevel,2));let wt=c.tune??{};T("uRim",.55*c.strength*(wt.rim??1)),T("uCaustic",.08*c.strength*(wt.caustic??1)),T("uInner",.1*c.strength*(wt.inner??1)),T("uTopRefl",.3*c.strength*(wt.reflection??1)),T("uTopBase",.02*c.strength*(wt.reflection??1)),T("uRimWidth",Math.max(.05,wt.rimWidth??1)),T("uFresnel",.02*(wt.fresnel??1));let Ua=c.reflection?z(c.reflection.height*fe.reach,fe.reachMin,Math.max(fe.reachMin,fe.reachMax)):0,Ko=Math.max(.01,fe.depth)*Math.max(1,Math.min(c.hx,c.hy,Ua||1/0))/y;T("uMirror",z(fe.line)*Ve,fe.band*Ve,Ko,z(fe.dim)),T("uSoft",Math.max(0,fe.soft)*Ua/y);let na=Math.max(fe.near+fe.mid+fe.far,.001);T("uSeen",fe.near/na,fe.mid/na,fe.far/na,Math.max(0,fe.gain)),T("uBounce",Math.max(0,fe.bounce),z(fe.tint)*$e),T("uFall",Math.max(.05,fe.fall)),T("uUnder",Math.max(0,fe.under),Math.max(fe.under+.001,fe.underFull)),T("uBendCurve",Math.max(.05,wt.bendCurve??1.6)),T("uEdgeBand",.35*Math.max(.05,wt.bendDepth??1)),T("uSaturation",Math.max(0,wt.saturation??1)),T("uFrostEdge",Math.max(.05,wt.frostEdge??1)),T("uShadow",c.shadow*c.strength),T("uShadowSoft",c.shadowSoftness),T("uShadowOffset",c.shadowOffset),T("uShadowFlush",c.shadowFlush?1:0),T("uSurface",...c.surface),T("uColor",...c.color),T("uEdgeClear",c.edgeClear),T("uBorder",...c.border??c.color);let aa=c.outline&&c.outline.alpha>0?Math.max(0,c.outline.width):0;T("uBorderWidth",c.border?(Math.max(0,c.borderWidth??1)+aa)/y:0),T("uOutline",...c.outline?.color??c.color,aa?z(c.outline.alpha):0),T("uOutlineWidth",aa/y),T("uBorderAlpha",z(c.borderAlpha??1));let{aim:Na,mix:jo}=At(c);T("uLightDir",Math.cos(Na),Math.sin(Na)),T("uLightMix",jo);let Pt=c.glow??ee(n);T("uGlow",(Pt?.x??0)/y,(Pt?.y??0)/y,(Pt?.r??0)/y,Math.max(0,Pt?.amount??0)),T("uGlowHalo",Pt?.halo?Pt.halo.around==="blob"&&Ye?2:1:0,z(Pt?.halo?.amount??0)),T("uGlowBlob",z(Pt?.blob??1));let Ae=Qe.get(n),qt=c.lightOf&&c.lightOf!==n?Qe.get(c.lightOf):void 0;if(qt)Ae={...qt,x:qt.x+qt.sx-qt.bodyX-c.screenX,y:qt.y+qt.sy-c.screenY};else if(tt.on&&c.pointerLight!==!1){if(!Ae){let Ne=He(n);Ae={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ne&&getComputedStyle(Ne).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Qe.set(n,Ae)}Ae.sx=c.screenX+c.bodyX,Ae.sy=c.screenY,Ae.hx=c.hx,Ae.hy=c.hy,Ae.bodyX=c.bodyX,Ae.blob=Ye?{x:Ye.x,y:Ye.y,hx:Ye.hx,hy:Ye.hy}:null;let E=Ae.press||Me.id!==-1&&Ft(n,Ae)&&Q(n);E!==Ae.press&&(Ut=!0,E&&(Ae.x=Me.x-c.screenX,Ae.y=Me.y-c.screenY,Ae.onBlob=It(Ae)&&(Math.abs(Me.x-Ae.sx)>Ae.hx||Math.abs(Me.y-Ae.sy)>Ae.hy))),Ae.press=E}let xn=Ae?Rn(Ae,c):null;xn?T("uLight",xn[0]/y,xn[1]/y,xn[2]/y,xn[3]):T("uLight",0,0,1,0);let Ot=n.button===!0&&Ct.on?yt.get(n):void 0,Dn=Ot?Math.min(Ht,Ot.length/Qt):0;T("uNearCount",Dn),Dn&&T("uNearFade",Math.max(.01,Ct.lightFade));for(let E=0;E<Dn;E++){let Ne=fn[E];for(let Ke=0;Ke<Ne.length;Ke++){let ht=E*Qt+Ke*4;T(Ne[Ke],Ot[ht],Ot[ht+1],Ot[ht+2],Ot[ht+3])}T(_o[E],Ot[E*Qt+Qt-2],Ot[E*Qt+Qt-1])}if(le&&R.sent.length===Ie.length&&Ie.every((E,Ne)=>E===R.sent[Ne]))return;R.sent=Ie.slice(),(t.width<Z||t.height<J)&&(t.width=Math.max(t.width,Z),t.height=Math.max(t.height,J)),e.viewport(0,0,Z,J),e.activeTexture(e.TEXTURE0),U&&Fe?U.held=v(U.back,Fe.back.canvas,!0,ze):e.bindTexture(e.TEXTURE_2D,U?.back.tex??Re.back),e.activeTexture(e.TEXTURE1),U&&Fe?.front&&qe?v(U.front,Fe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,qe&&U?.front.tex||Re.front),Ue&&Bn?([Ue.pic,Ue.was]=[Ue.was,Ue.pic],e.activeTexture(e.TEXTURE5),v(Ue.next,W.canvas,!0)):Ue&&(e.activeTexture(Ue.since?e.TEXTURE5:e.TEXTURE2),v(Ue.since?Ue.next:Ue.pic,W.canvas,!0)),Xt?.since&&(gn>=1?te(Xt):ve(Xt,gn,Z,J)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,Xt?.pic.tex||Re.back);let oa=Ee||N?.tab||c.frame?Gt():H;ie!==oa&&(ie=oa,e.useProgram(oa.program)),st();let Oa=N&&!Ye?.material?Math.max(0,N.blur??0)*Math.min(1,Math.max(.05,wt.frostEdge??1))*_:0,Bt=Oa>=ge.sigma&&4*c.hx*c.hy*_*_>=ge.area?Math.min(ge.most,Math.floor(Oa/ge.texel)):0,_a=Bt>=2?Math.ceil(Z/Bt)+1:0,Ia=Bt>=2?Math.ceil(J/Bt)+1:0;if(Bt>=2&&Et(_a,Ia)){let E=1/(Bt*xe.w),Ne=1/(Bt*xe.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Re.front),e.bindFramebuffer(e.FRAMEBUFFER,xe.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,_a,Ia),e.uniform4f(ie.frostPassAt,1,Bt,E,Ne),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,Z,J),e.bindTexture(e.TEXTURE_2D,xe.tex),e.uniform4f(ie.frostPassAt,2,Bt,E,Ne),ie.frostPassHeld=2}else ie.frostPassHeld&&(e.uniform4f(ie.frostPassAt,0,1,0,0),ie.frostPassHeld=0);let it=Vo(c,_,Z,J,Dn,!!Pt?.halo);it&&(e.enable(e.SCISSOR_TEST),e.scissor(it.x,J-it.y-it.h,it.w,it.h)),e.drawArrays(e.TRIANGLES,0,3),n.ctx.clearRect(0,0,Z,J),it?(e.disable(e.SCISSOR_TEST),n.ctx.drawImage(t,it.x,t.height-J+it.y,it.w,it.h,it.x,it.y,it.w,it.h)):n.ctx.drawImage(t,0,t.height-J,Z,J,0,0,Z,J),n.drawn?.()},pn=new Set,Sa=n=>{let r=!1;for(let g of[...pn])g(n)?r=!0:pn.delete(g);return r},Cn=!1,Fn=0,Ea=n=>{let r=Fn?Math.min((n-Fn)/1e3,.03333333333333333):.016666666666666666;Fn=n,Cn=Sa(r),Cn?requestAnimationFrame(Ea):Fn=0},Ta=()=>{Cn||!pn.size||(Cn=!0,requestAnimationFrame(Ea))},An=0,Ln=0,Yo=n=>{if(An=0,ft)return;let r=Ln?Math.min((n-Ln)/1e3,1/30):1/60;Ln=n;let g=bt.matches,b=be.active&&!g?1:0,M=be.mix;be.mix+=(b-be.mix)*Math.min(1,r*6),Math.abs(be.mix-b)<.002&&(be.mix=b);let x=be.moved||be.mix!==M;be.moved=!1;let c=be.mix!==b;Ce=De||c,Sa(r)&&(c=Ce=!0);let R=Ct.on;if(!R&&yt.size){for(let y of yt.keys())y.near=void 0,y.dirty=!0;yt.clear()}let F=[],_=!1,Z=!1,J=kn;kn=!1;for(let y of Ze){let N=y.step(r,g),le=Wt(y,r,g),U=N||le,Fe=I(y,r,g),qe=pe(y,r,g),ke=Fe||qe;(U||ke)&&(c=Ce=!0);let ze=R&&y.button===!0;ze&&y.visible!==Zn.has(y)&&(J=!0);let $e=ue.delete(y);if(!y.visible)continue;let Ve=y.repaint===!0;if(y.around==="changed"){let et=$.get(y);et&&_?Z=!0:(y.around=void 0,et&&(_=$e=et.due=!0))}if(U||ke||y.dirty||Ve||x||$e){let et=!(U||ke||y.dirty||Ve||x),ce=y.dirty;y.dirty=!1,y.repaint=!1;let Ue=!(U||ke||ce||Ve);ze?F.push({v:y,refresh:ce,repaint:U||ce||Ve,kept:et,lightOnly:Ue}):Qn(y,ce,U||ce||Ve,void 0,et,Ue)}}if(R&&(F.length||J)){let y=new Map;for(let U of F)y.set(U.v,U.v.lens(U.refresh));let{changed:N,regrouped:le}=Xo(y);for(let U of F)Qn(U.v,U.refresh,U.repaint||le.has(U.v),y.get(U.v),U.kept,U.lightOnly&&!N.has(U.v)&&!le.has(U.v));for(let U of N)U.visible&&!F.some(Fe=>Fe.v===U)&&Qn(U,!1,le.has(U),y.get(U))}if(Ut&&(c=!0),Ut=!1,c)for(let y of O)y.busy=!0;if(O.length=0,De=c,c)Pe();else{An||(Ln=0);let y=!1;for(let[N,le]of $)le.busy&&(le.busy=!1,le.due=!0,le.at=0,N.repaint=!0,y=!0);y&&Pe()}(ue.size||Z)&&Pe()},Pe=()=>{!An&&!ft&&(An=requestAnimationFrame(Yo))},Pn=()=>{for(let n of Ze)n.dirty=!0;Pe()},Ra=120,pt={at:0,timer:0,boxes:new Set,beside:new Set},ka=()=>{let n=Ra-(performance.now()-pt.at);if(n>1){pt.timer=window.setTimeout(ka,n);return}pt.timer=0,pt.boxes.clear();let r=!1;for(let g of pt.beside)Ze.has(g)&&(g.around="changed",r=!0);pt.beside.clear(),r&&Pe()};window.addEventListener("scroll",n=>{let r=n.target instanceof Element?n.target:null;if(!(!r||!$.size)){if(!pt.boxes.has(r)){pt.boxes.add(r);let g;for(let[b,M]of $){if(!b.visible||!M.w||pt.beside.has(b)||r.contains(b.canvas))continue;g??(g=r.getBoundingClientRect());let x=b.canvas.getBoundingClientRect();g.right>x.left-M.reach&&g.left<x.right+M.reach&&g.bottom>x.top-M.reach&&g.top<x.bottom+M.reach&&(pt.beside.add(b),b.around="moving")}}pt.at=n.timeStamp,pt.timer||(pt.timer=window.setTimeout(ka,Ra))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(be.x=n.clientX,be.y=n.clientY,be.active=!0,be.moved=!0,Pe())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{be.active=!1,be.moved=!0,Pe()}),window.addEventListener("pointerdown",n=>{if(!Be.on||n.button!==0||bt.matches||!(n.target instanceof Node)||ha.has(n))return;let r=null,g=null;for(let x of Ze){let c=He(x);if(!(x.pull!==!0||!c||!c.contains(n.target)||c.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(j.get(x)?.by)return;(!g||g.contains(c))&&(r=x,g=c)}}if(!r||!g)return;let b=Te(r);if(!b.moved){let x=getComputedStyle(g).translate;b.own=!x||x==="none"?null:x.split(" ")}let M=mt(g,b);b.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:M.x,cy:M.y,lastX:M.x,lastY:M.y,size:Math.max(g.offsetWidth,g.offsetHeight)},b.driftX=b.driftY=0,r.held=!0,Pe()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{for(let r of j.values())r.by?.id===n.pointerId&&(r.by.nowX=n.clientX,r.by.nowY=n.clientY,Pe())},{passive:!0,capture:!0});let Ca=n=>{for(let[r,g]of j)g.by?.id===n.pointerId&&(Nt(r,g),Pe())};window.addEventListener("pointerup",Ca,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ca,{passive:!0,capture:!0});let ea=()=>{be.moved=!0,Pe()};window.addEventListener("pointermove",n=>{!tt.on||n.pointerId!==Me.id||(Me.x=n.clientX,Me.y=n.clientY,Me.over=n.target,ea())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{!tt.on||n.button!==0||ha.has(n)||(Me.x=n.clientX,Me.y=n.clientY,Me.over=n.target,Me.id=n.pointerId,ea())},{passive:!0,capture:!0});let Fa=n=>{if(n.pointerId===Me.id){Me.id=-1;for(let r of Qe.values())r.press=!1;ea()}};window.addEventListener("pointerup",Fa,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Fa,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{if(n.button!==0||ha.has(n)||!(n.target instanceof Node))return;let r=n.target instanceof Element?n.target.closest(re):null,g=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,b=null,M=null;for(let c of Ze){let R=He(c);!R||R.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(c.button===!0||!!c.flash?!(c.pressArea??R).contains(n.target):!g||c.choices===!1||!c.visible||!R.contains(g))||(!M||M.contains(R))&&(b=c,M=R)}let x=b&&Se(b,n.clientX,n.clientY,b.button===!0||b.flash?void 0:g??void 0);x&&(x.by=n.pointerId)},{passive:!0,capture:!0});let Aa=n=>{for(let r of q.values())r.by===n.pointerId&&(r.by=-1,Pe())};window.addEventListener("pointerup",Aa,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Aa,{passive:!0,capture:!0});let La=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&n.repeat)return;if(!r){for(let R of q.values())R.key=!1;return Pe()}let g=document.activeElement;if(!g)return;let b=g.closest(re),M=b&&!b.matches('[data-disabled], [aria-disabled="true"]')?b:null,x=null,c=null;for(let R of Ze){let F=He(R);if(!(!F||F.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(R.button===!0){if(!g.contains(R.canvas))continue;let _=Se(R);_&&(_.key=!0)}else M&&R.choices!==!1&&R.visible&&F.contains(M)&&(!c||c.contains(F))&&(x=R,c=F)}if(x&&M){let R=M.getBoundingClientRect(),F=Se(x,R.left+R.width/2,R.top+R.height/2,M);F&&(F.key=!0)}Pe()};window.addEventListener("keydown",La,!0),window.addEventListener("keyup",La,!0),window.addEventListener("focusout",()=>{for(let n of q.values())n.key=!1;Pe()},!0);let Pa=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&(!tt.on||n.repeat))return;let g=document.activeElement;for(let[b,M]of Qe){let x=r&&!M.free&&!!g&&g.contains(b.canvas);x&&!M.key&&!M.press&&(M.x=M.bodyX,M.y=0),M.key=x}Pe()};return window.addEventListener("keydown",Pa,!0),window.addEventListener("keyup",Pa,!0),window.addEventListener("focusout",()=>{for(let n of Qe.values())n.key=!1;Pe()},!0),new MutationObserver(Pn).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Pn).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Pn),window.addEventListener("resize",Pn,{passive:!0}),t.addEventListener("webglcontextlost",()=>{ft=!0;for(let n of Ze)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,r]of j){let g=He(n);n.held=!1,g&&r.moved&&(g.style.translate=""),g&&r.scaled&&(g.style.scale="")}j.clear(),Ta(),_n=void 0}),{prepare:Le,add:n=>{Ze.add(n),kn=!0,Pe()},remove:n=>{Ze.delete(n),Qe.delete(n),q.delete(n),n.button===!0&&(kn=!0,Pe()),yt.delete(n),Zn.delete(n),n.near=void 0;let r=j.get(n);if(r){j.delete(n),n.held=!1;let M=He(n);M&&r.moved&&(M.style.translate=""),M&&r.scaled&&(M.style.scale="")}let g=$.get(n);g&&($.delete(n),ue.delete(n),clearTimeout(g.timer),e.deleteTexture(g.pic.tex),e.deleteTexture(g.was.tex),e.deleteTexture(g.next.tex));let b=k.get(n);b&&(k.delete(n),e.deleteTexture(b.back.tex),e.deleteTexture(b.front.tex))},wake:Pe,light:(n,r)=>{n.button===!0||r?.press?Se(n,void 0,void 0,void 0,r?.on,r?.press===!0&&n.button!==!0,r?.brief):Se(n,void 0,void 0,r?.on??He(n)??void 0,void 0,!1,r?.brief)},lit:n=>(q.get(n)?.glow.x??0)>.004||(Qe.get(n)?.glow.x??0)>.004,drive:n=>(pn.add(n),ft?Ta():Pe(),()=>{pn.delete(n)}),resolveColor:vt}}var _n;function Vt(){return typeof window>"u"?null:(_n===void 0&&(_n=Er()),_n)}var je={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Tr=120,Rr=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,kr=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,In=.19;function Cr(t,e,a,s){let o=d=>d*t*Math.exp(-d/a)+e*Math.exp(-2*d/a);if(t*a/Math.E+e*Math.exp(-96/a)<In)return 0;if(o(s)>=In)return s;let l=Math.min(a,s);if(o(l)<In)return l;let h=s;for(let d=0;d<24;d++){let i=(l+h)/2;o(i)>=In?l=i:h=i}return h}var ln;function co(){if(ln!==void 0)return ln;ln=null;let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),a=document.createElement("canvas"),s=a.getContext("2d");if(!e||!s)return null;let o=(p,f)=>{let v=e.createShader(p);return v?(e.shaderSource(v,f),e.compileShader(v),v):null},l=o(e.VERTEX_SHADER,Rr),h=o(e.FRAGMENT_SHADER,kr),d=e.createProgram();if(!l||!h||!d)return null;if(e.attachShader(d,l),e.attachShader(d,h),e.linkProgram(d),!e.getProgramParameter(d,e.LINK_STATUS)){for(let p of[l,h])e.getShaderParameter(p,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(p));return null}e.useProgram(d),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let i=e.getAttribLocation(d,"aPos");e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(d,"uPage"),0);let u={};for(let p of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])u[p]=e.getUniformLocation(d,p);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{Yt?.end(),ln=null}),ln={canvas:t,gl:e,at:u,tex:null,tw:0,th:0,picture:a,ctx:s},ln}var _t=null,Fr=["scroll","load","input","change","toggle","pointerover","pointerdown","focusin","focusout","keydown","animationstart","transitionrun","fullscreenchange"];function Ar(t,e,a){let s=u=>{let p=u instanceof Element?u:u instanceof Node?u.parentElement:null;for(;p;p=p.parentElement)if(p===e||a(p))return!1;return!0},o=u=>u.some(p=>p.type==="attributes"&&p.attributeName?.startsWith("data-glass")||p.type==="childList"&&[...p.addedNodes,...p.removedNodes].every(f=>f instanceof Element&&f.hasAttribute("data-glass-skip"))?!1:s(p.target)),l=new AbortController,h=()=>{d.disconnect(),l.abort(),_t===i&&(_t=null)},d=new MutationObserver(u=>{o(u)&&h()}),i={key:t,keep:e,fresh:()=>!o(d.takeRecords()),drop:h};d.observe(document.documentElement,{subtree:!0,childList:!0,characterData:!0,attributes:!0});for(let u of Fr)addEventListener(u,p=>{s(p.target)&&h()},{capture:!0,passive:!0,signal:l.signal});document.fonts?.addEventListener("loadingdone",h,{signal:l.signal}),_t=i}var Yt=null;function ho(t,e,a,s,o){if(!Lr())return null;let l=Vt(),h=co();if(!l||!h)return null;let{canvas:d,gl:i,at:u,picture:p,ctx:f}=h,v=Math.max(120,e.span??je.span),S=v*je.reach,A=Math.max(0,Math.floor(t.x-S)),B=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-S)),L=Math.min(innerWidth,Math.ceil(t.x+S)),P=Math.min(innerHeight,Math.ceil(t.y+S)),G=L-A,w=P-B;if(G<8||w<8)return null;let m=Math.min(2,devicePixelRatio||1),C=Yt?.gather??0;Yt?.end();let k=H=>H.hasAttribute("data-glass-skip")||!!e.skip?.(H),W=!1,O=()=>{W||o?.(),W=!0,_t?.drop()},$=()=>{W=!1,f.setTransform(m,0,0,m,0,0),f.fillStyle=sn(document.body),f.fillRect(0,0,G,w),Nn(f,document.body,{origin:{left:A,top:B},region:{left:A,top:B,right:L,bottom:P},skip:k,onStale:O}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,p),i.generateMipmap(i.TEXTURE_2D)},Y=()=>document.getAnimations().some(H=>{if(H.playState!=="running")return!1;let ie=H.effect?.target;if(!ie)return!1;for(let Le=ie;Le;Le=Le.parentElement)if(k(Le))return!1;let he=ie.getBoundingClientRect();return he.width>0&&he.height>0&&he.right>A&&he.left<L&&he.bottom>B&&he.top<P}),ue=Math.round(G*m),ne=Math.round(w*m);for(let H of[p,d])H.width!==ue&&(H.width=ue),H.height!==ne&&(H.height=ne);d.style.left=`${A}px`,d.style.top=`${B}px`,d.style.width=`${G}px`,d.style.height=`${w}px`,i.viewport(0,0,d.width,d.height),i.activeTexture(i.TEXTURE0);let se=[A,B,G,w,m,scrollX,scrollY,sn(document.body)].join(),me=!o&&!!h.tex&&_t?.key===se&&_t.keep===e.keep&&_t.fresh()&&!Y();_t?.drop(),!h.tex||h.tw!==p.width||h.th!==p.height?(h.tex&&i.deleteTexture(h.tex),h.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,h.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(p.width,p.height)))+1,i.RGBA8,p.width,p.height),h.tw=p.width,h.th=p.height):i.bindTexture(i.TEXTURE_2D,h.tex),me||$(),o&&!W&&!Y()&&![...document.querySelectorAll("video, canvas")].some(H=>H!==d&&!e.keep?.contains(H)&&!H.closest("[data-glass-skip]"))&&Ar(se,e.keep,k);let V=performance.now(),X=z(v/600,.25,1),K=.5*S/Math.sqrt(je.tight);i.uniform2f(u.uRes,G,w),i.uniform1f(u.uDpr,m),i.uniform2f(u.uO,t.x-A,t.y-B),i.uniform1f(u.uSpan,v),i.uniform1f(u.uReach,S),i.uniform1f(u.uScale,X),i.uniform1f(u.uWidth,K);let ae=je.pull,oe=je.falloff*v,te=(e.haze??je.haze)*X;i.uniform2f(u.uLean,ae,je.falloff),i.uniform4f(u.uWave,e.haze??je.haze,je.crest,je.trough,je.wake),i.uniform1f(u.uSplit,je.split);let ve=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,ye=Math.max(0,e.soft??0),D="",Ce=()=>{let H=e.keep?.getBoundingClientRect(),ie=H?`${H.left},${H.top},${H.width},${H.height}`:"";if(!H||ie===D)return;D=ie,i.uniform4f(u.uKeep,H.left+H.width/2-A,H.top+H.height/2-B,H.width/2,H.height/2),i.uniform1f(u.uKeepR,Math.min(H.width/2,H.height/2,ve));let he=e.keep instanceof HTMLElement&&e.keep.offsetWidth?H.width/e.keep.offsetWidth:1;i.uniform1f(u.uKeepSoft,ye*he)};i.uniform4f(u.uKeep,0,0,0,0),i.uniform1f(u.uKeepR,0),i.uniform1f(u.uKeepSoft,0),Ce();let De=performance.now(),Re=!1,we=()=>{},_e=()=>{Re||(Re=!0,we(),removeEventListener("scroll",ge,{capture:!0}),removeEventListener("resize",_e),d.remove(),Yt===xe&&(Yt=null))},ge=()=>{s?.()||_e()},xe={end:_e,gather:C};Yt=xe;let Et=!0,at=()=>{if(Re)return!1;let H=performance.now();s?.()||(W?$():H-V>=Tr&&(V=H,Y()&&$())),e.keep?.isConnected&&!s?.()&&Ce();let ie=a(H-De,C,S);if(!ie)return _e(),!1;xe.gather=ie.gather;let he=ie.ring>0?S:Cr(Math.abs(ie.gather)*ae,Math.abs(ie.haze)*te,oe,S);if(he<=0)return Et||(Et=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;Et=!1,i.uniform1f(u.uGather,ie.gather),i.uniform1f(u.uHaze,ie.haze),i.uniform1f(u.uFront,ie.front),i.uniform1f(u.uRing,ie.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let Le=Math.max(0,Math.floor((t.x-A-he-1)*m)),Gt=Math.min(d.width,Math.ceil((t.x-A+he+1)*m)),dt=Math.max(0,Math.floor((t.y-B-he-1)*m)),Ie=Math.min(d.height,Math.ceil((t.y-B+he+1)*m)),ot=Gt-Le<d.width||Ie-dt<d.height;return ot&&(i.enable(i.SCISSOR_TEST),i.scissor(Le,d.height-Ie,Math.max(0,Gt-Le),Math.max(0,Ie-dt))),i.drawArrays(i.TRIANGLES,0,3),ot&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",ge,{capture:!0,passive:!0}),addEventListener("resize",_e),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(d),we=l.drive(at),{end:_e,canvas:d}}function Lr(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!Vt()&&!!co()}function fo(t,e={},a=()=>{}){Yt||ho(t,e,()=>null,void 0,a)?.end()}var uo=2;function mo(t,e={}){let a=0,s=0,o=0,l=0,h=!1,d=ho(t,e,(i,u,p)=>({gather:a,haze:s,front:o*p,ring:l}),()=>h);return d&&{lean:(i,u=i)=>{a=z(i,0,uo),s=z(u)},ripple:(i,u)=>{o=z(i),l=z(u,0,uo)},still:()=>{h=!0},end:d.end,canvas:d.canvas}}var En={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};var bo={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function Pr(t){for(let e in En)if(En[e]===t)return bo[e];return t}var un={colour:.6,blur:.35,trail:.5};function wo(t){let e={...t};return e.strength*=un.colour,e.rimStrength*=un.colour,e.hairlineOpacity*=un.colour,e.gatherGlow*=un.colour,e.blur*=un.blur,e.blurBehind*=un.trail,(t.palette===En.mono||t.palette===bo.mono)&&(e.hairlineOpacity=0),e.palette=Pr(t.palette),e}function xo(t){let e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:En.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:En.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function ma(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function pa(t,e,a,s){let o=(l,h,d)=>{let i=1-l;return 3*i*i*l*h+3*i*l*l*d+l*l*l};return l=>{if(l<=0)return 0;if(l>=1)return 1;let h=0,d=1;for(let i=0;i<24;i++){let u=(h+d)/2;o(u,t,a)<l?h=u:d=u}return o((h+d)/2,e,s)}}var vo=pa(.22,1,.36,1),Sn=[.22,1,.36,1],po=vo;function Br(t){let e=t.easeX1??.22,a=t.easeY1??1,s=t.easeX2??.36,o=t.easeY2??1;return e===.22&&a===1&&s===.36&&o===1?vo:((e!==Sn[0]||a!==Sn[1]||s!==Sn[2]||o!==Sn[3])&&(Sn=[e,a,s,o],po=pa(Math.min(Math.max(e,0),1),a,Math.min(Math.max(s,0),1),o)),po)}var go=pa(.42,0,.58,1),nt=(t,e,a)=>{let s=Math.min(Math.max((a-t)/(e-t),0),1);return s*s*(3-2*s)};function ga(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var cn=60,Dr=1.4,zr=.22,Gr=.5,Ur=100,Nr=.45,Or=.2,_r=.55;function yo(t,e,a,s,o,l,h){let d=ma(o),i=Math.min(Math.max(t,0),1)*d,u=i-o.anticipation,p=nt(0,Math.max(o.anticipation,.001),i),f=Math.min(Math.max(u/o.travel,0),1),v=Br(o)(f),S=o.type==="center",A=o.type==="horizontal",B=S?1:Dr,L=e.x+e.w/2,P=e.y+e.h/2,G=Math.min(e.w,e.h)/2,w=A?e.h:e.w,m=S?0:Math.max(0,w/2-G),C=A?Math.PI/2:0,k=Math.cos(C),W=Math.sin(C),O=0;if(!S&&l){let De=A?l.y-P:l.x-L;O=Math.min(Math.max(De/Math.max(w/2,1),-1),1)}let $=O*w/2*o.orientation,Y=O*o.orientation*Nr,ue=C+Y,ne=nt(0,.45,v),se=Math.cos(ue),me=Math.sin(ue),V=0;for(let De=0;De<4;De++){let Re=(De&1?a:0)-L-$*k,we=(De&2?s:0)-P-$*W;V=Math.max(V,Math.hypot((se*Re+me*we)*B,-me*Re+se*we))}let X=V+(o.swell+cn)*B,K=1-nt(Or,_r,f),ae=G+Math.max(o.launchGap,0),oe=u<0?ae+o.inhale*(1-p):ae+(X+Ur-ae)*v,te=Math.min(Gr*Math.max(o.gatherGlow,0),1),ve=G-o.rimSoftness,ye=V+(o.rimSoftness+o.swell)*B,D=h??ga(),Ce=nt(0,.1,v);return D.ox=L+$*Ce*k,D.oy=P+$*Ce*W,D.tilt=C+Y*Ce,D.spine=m*(1-ne),D.radius=oe,D.moved=v,D.squash=1+(B-1)*nt(0,.5,v),D.time=i,D.energy=nt(0,.05,f)*K,D.swell=o.swell*nt(0,.3,v),D.width=a,D.height=s,D.gravity=o.pull*p*(1-nt(0,zr,u)),D.glow=u<0?te*p:(te+(1-te)*nt(0,.07,f))*K,D.clearRadius=ve+(ye-ve)*go((u-o.linger)/Math.max(o.rimFade,.01)),D.hairClearRadius=ve+(ye-ve)*go((u-o.linger-o.hairlineLinger)/Math.max(o.hairlineFade,.01)),D.rim=o.rimStrength*nt(0,.1,f)*(1-nt(.9,1,i/d)),D.sparkle=nt(0,Math.max(o.anticipation,.001)*.35,i),D.flying=Math.max(u,0),D.launched=u>0,D.hasCleared=oe>X,D.ring=S,D.sideways=A,D.hold=S?G:0,D}var Kt=7,Ir=new Float32Array(Kt*3),fa=(t,e,a)=>{let s=Math.sin(t*e+a)*43758.5453;return s-Math.floor(s)};function Mo(t,e,a,s,o){let l=Math.max(e/2-s,0),h=Math.max(a/2-s,0),d=4*(l+h+.5*Math.PI*s),i=Ir;for(let u=0;u<Kt;u++){let p=fa(u,12.9898,1.3),f=fa(u,78.233,4.1),v=fa(u,39.425,2.7),S=d*(u+.35*p)/Kt+t*(-22+44*f)*(1+2*o),A=d/Kt*(.2+.25*v),B=(.25+.3*o)*Math.sin(t*(1.1+1.2*p)*(1+o)+u*2.4);i[u*3]=S,i[u*3+1]=A,i[u*3+2]=(.2+2.6*f)*(1+B)}return i}var Wr=.22,Hr=.3,Wn=(t,e,a)=>{let s=Math.sin(t*12.9898+e*78.233+a*37.719)*43758.5453;return s-Math.floor(s)};function So(t){let e=[];for(let a=0;a<Math.round(t.particleCount);a++){let s=a+1,o=h=>s*h%1,l=o(.5497004779);e.push({index:s,column:(o(.7548776662)*2-1)*.92,heading:o(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(o(.8191725134)),drift:15+50*o(.6710436067),sway:3+11*o(.4142135624),swayRate:2.5+3.5*o(.7320508076),twinkleRate:8+12*o(.2360679775),phase:o(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*o(.6457513111)),size:t.particleSize*(.55+.45*l*l),brightness:.3+.7*o(.6055512755),hop:.16+.14*o(.1231056256),hopOffset:o(.472135955)})}return e}function Eo(t,e,a,s,o={x:0,y:0,a:0}){let l=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),h=t.brightness*(.7+.3*l),d=Math.min(Math.max(s.particleSpread,0),1),i=a.x+a.w/2,u=a.y+a.h/2;if(!e.launched){let w=e.time/t.hop+t.hopOffset,m=Math.floor(w),C=w-m,k=nt(0,.25,C)*(1-nt(.55,1,C)),W=1-nt(s.anticipation*.75,s.anticipation,e.time),O=e.sparkle*k*W*h*s.gatherDots;if(e.ring){let D=Wn(t.index,m,1)*2*Math.PI,Ce=Math.min(a.w,a.h)/2+s.particleGap+s.particleFlight,Re=Ce+Math.max(s.particleReach-Ce,0)*Wn(t.index,m,2)-s.particleFlight*C*C;return o.x=i+Math.cos(D)*Re,o.y=u+Math.sin(D)*Re,o.a=O,o}let $=(e.sideways?a.h:a.w)/2,Y=(e.sideways?a.w:a.h)/2,ue=(Wn(t.index,m,1)*2-1)*($+24),ne=s.particleGap+s.particleFlight,se=ne+Math.max(s.particleReach-ne,0)*Wn(t.index,m,2),me=Math.min(a.w,a.h)/2,V=Y+se,X=Math.min(Math.max(ue,-$+me),$-me),K=e.sideways?i+V:i+ue,ae=e.sideways?u+ue:u-V,oe=(e.sideways?i+Y:i+X)-K,te=(e.sideways?u+X:u-Y)-ae,ve=Math.max(Math.hypot(oe,te),1),ye=s.particleFlight*C*C;return o.x=K+oe/ve*ye,o.y=ae+te/ve*ye,o.a=O,o}let f=(1-nt(t.life*.55,t.life,e.flying))*h,v=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){let w=Math.min(a.w,a.h)/2,m=w+((e.radius-w)*t.pace+t.drift*e.flying)*d,C=Math.cos(t.heading),k=Math.sin(t.heading);return o.x=e.ox+C*m-k*v,o.y=e.oy+k*m+C*v,o.a=f,o}let S=Math.min(a.w,a.h)/2,A=1+Wr*e.moved*t.pace*d,B=t.column*(e.sideways?a.h:a.w)/2*A+v,L=(S+(e.radius-S)*t.pace*d)*(1-Hr*t.column*t.column)+t.drift*e.flying*d,P=Math.cos(e.tilt),G=Math.sin(e.tilt);return o.x=e.ox+P*B+G*L,o.y=e.oy+G*B-P*L,o.a=f,o}function Hn(t){let e=i=>{let u=i/255;return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)},[a,s,o]=[e(t[0]),e(t[1]),e(t[2])],l=Math.cbrt(.4122214708*a+.5363325363*s+.0514459929*o),h=Math.cbrt(.2119034982*a+.6806995451*s+.1073969566*o),d=Math.cbrt(.0883024619*a+.2817188376*s+.6299787005*o);return[.2104542553*l+.793617785*h-.0040720468*d,1.9779984951*l-2.428592205*h+.4505937099*d,.0259040371*l+.7827717662*h-.808675766*d]}var ba=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Xr=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,qr=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,$r=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[${Kt}];
out vec4 outColor;

const float coverZone = ${cn.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${Kt}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,Vr=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Yr=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function To(t,e,a){let s=t.createShader(e);if(t.shaderSource(s,a),t.compileShader(s),!t.getShaderParameter(s,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(s)}`);return s}function Xn(t,e,a){let s=t.createProgram();if(t.attachShader(s,To(t,t.VERTEX_SHADER,e)),t.attachShader(s,To(t,t.FRAGMENT_SHADER,a)),t.bindAttribLocation(s,0,"aPos"),t.bindAttribLocation(s,0,"aDot"),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(s)||"link");let o=new Map;return{p:s,loc:h=>(o.has(h)||o.set(h,t.getUniformLocation(s,h)),o.get(h))}}var Kr=["uC0","uC1","uC2","uR0","uR1","uR2"],jt=7;function Ro(t){let e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var qn=class{constructor(e,a={}){Ge(this,"canvas",e);Ge(this,"gl");Ge(this,"quad");Ge(this,"dots");Ge(this,"main");Ge(this,"blur");Ge(this,"copy");Ge(this,"dot");Ge(this,"screens",{content:null,revealed:null});Ge(this,"blank",null);Ge(this,"sizePt",{w:1,h:1});Ge(this,"farBlur",-1);Ge(this,"field",new Float32Array(19));Ge(this,"dotsSize",0);Ge(this,"pal",new Float32Array(27));Ge(this,"palKey",null);Ge(this,"ahead",new Float32Array(3));Ge(this,"behind",new Float32Array(3));Ge(this,"alpha");Ge(this,"ok");Ge(this,"scratches",new Map);this.alpha=!!a.alpha;let s=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!s,this.gl=s,!s){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Xn(s,ba,$r),this.blur=Xn(s,ba,Xr),this.copy=Xn(s,ba,qr),this.dot=Xn(s,Vr,Yr),this.quad=s.createBuffer(),s.bindBuffer(s.ARRAY_BUFFER,this.quad),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),s.STATIC_DRAW),this.dots=s.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,a,s,o=!1){let l=this.gl,h=l.createTexture();return l.bindTexture(l.TEXTURE_2D,h),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s?l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,s):l.texImage2D(l.TEXTURE_2D,0,l.RGBA,e,a,0,l.RGBA,l.UNSIGNED_BYTE,null),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,o?l.LINEAR_MIPMAP_LINEAR:l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),o&&l.generateMipmap(l.TEXTURE_2D),h}target(e,a){let s=this.gl,o=this.texture(e,a),l=s.createFramebuffer();return s.bindFramebuffer(s.FRAMEBUFFER,l),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,o,0),{tex:o,fb:l,w:e,h:a}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let a=this.gl;a.useProgram(e.p),a.bindBuffer(a.ARRAY_BUFFER,this.quad),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLE_STRIP,0,4)}blurred(e,a,s,o,l){let h=this.gl,d=a/this.sizePt.w,i=o*d,u=Math.max(1,Math.round(i/5)),p=Math.max(1,Math.round(a/u)),f=Math.max(1,Math.round(s/u)),v=l;(!v||v.w!==p||v.h!==f)&&(this.drop(v),v=this.target(p,f));let S=this.scratch(p,f);h.viewport(0,0,p,f),h.bindFramebuffer(h.FRAMEBUFFER,v.fb),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,e),h.useProgram(this.copy.p),h.uniform1i(this.copy.loc("uTex"),0),h.uniform1f(this.copy.loc("uLod"),Math.log2(u)),this.quadDraw(this.copy);let A=i/u;return h.useProgram(this.blur.p),h.uniform1i(this.blur.loc("uTex"),0),h.uniform1f(this.blur.loc("uSigma"),Math.max(A,.01)),h.bindFramebuffer(h.FRAMEBUFFER,S.fb),h.bindTexture(h.TEXTURE_2D,v.tex),h.uniform2f(this.blur.loc("uStep"),1/p,0),this.quadDraw(this.blur),h.bindFramebuffer(h.FRAMEBUFFER,v.fb),h.bindTexture(h.TEXTURE_2D,S.tex),h.uniform2f(this.blur.loc("uStep"),0,1/f),this.quadDraw(this.blur),h.bindFramebuffer(h.FRAMEBUFFER,null),v}scratch(e,a){let s=`${e}x${a}`,o=this.scratches.get(s);if(!o){for(let[l,h]of this.scratches){if(this.scratches.size<2)break;this.drop(h),this.scratches.delete(l)}o=this.target(e,a),this.scratches.set(s,o)}return o}setScreen(e,a,s,o,l="content"){if(!this.ok)return;let h=this.gl,{w:d,h:i}=Ro(e);this.sizePt.w=a,this.sizePt.h=s;let u=this.screens[l];u&&(u.w!==d||u.h!==i)&&(this.dropScreen(u),u=null),u?(h.bindTexture(h.TEXTURE_2D,u.sharp),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),h.texSubImage2D(h.TEXTURE_2D,0,0,0,h.RGBA,h.UNSIGNED_BYTE,e),h.generateMipmap(h.TEXTURE_2D)):u={sharp:this.texture(d,i,e,!0),near:null,far:null,w:d,h:i},u.near=this.blurred(u.sharp,u.w,u.h,jt,u.near),u.far=this.blurred(u.sharp,u.w,u.h,Math.max(o,jt),u.far),this.screens[l]=u,this.farBlur=o}setSize(e,a){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(a,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,a,s,o){if(!this.ok)return;let l=this.screens[e];if(!l)return;let{w:h,h:d}=Ro(a);if(s<0||o<0||s+h>l.w||o+d>l.h)return;let i=this.gl;i.bindTexture(i.TEXTURE_2D,l.sharp),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.texSubImage2D(i.TEXTURE_2D,0,s,o,i.RGBA,i.UNSIGNED_BYTE,a),i.generateMipmap(i.TEXTURE_2D)}reblur(e){if(!this.ok)return;let a=this.screens[e];a&&(a.near=this.blurred(a.sharp,a.w,a.h,jt,a.near),a.far=this.blurred(a.sharp,a.w,a.h,Math.max(this.farBlur,jt),a.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let a of[this.screens.content,this.screens.revealed])a&&(a.far=this.blurred(a.sharp,a.w,a.h,Math.max(e,jt),a.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,a,s,o,l={}){if(!this.ok)return;let h=this.screens.content;if(!h&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let d=l.same?h:this.screens.revealed??h,i=this.gl,u=this.canvas.width,p=this.canvas.height;i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,u,p),i.disable(i.BLEND);let f=this.main;i.useProgram(f.p);let v=h?null:this.blankTexture();for(let m=0;m<6;m++){let C=m<3?h:d,k=C?m%3===0?C.sharp:m%3===1?C.near.tex:C.far.tex:v;i.activeTexture(i.TEXTURE0+m),i.bindTexture(i.TEXTURE_2D,k),i.uniform1i(f.loc(Kr[m]),m)}i.uniform2f(f.loc("uSize"),this.sizePt.w,this.sizePt.h),i.uniform2f(f.loc("uPx"),u,p);let S=!!e;if(i.uniform1i(f.loc("uLive"),S?1:0),!e){i.uniform1i(f.loc("uRevealed"),0),this.quadDraw(f);return}let A=h?Math.min(Math.max(l.gain??1,0),1):0,B=e.energy*A,L=e.gravity*A,P=this.field;P[0]=e.ox,P[1]=e.oy,P[2]=e.spine,P[3]=e.radius,P[4]=e.squash,P[5]=e.time,P[6]=B,P[7]=e.swell,P[8]=e.width,P[9]=e.height,P[10]=L,P[11]=e.glow,P[12]=e.clearRadius,P[13]=e.rim,P[14]=e.tilt,P[15]=e.ring?1:0,P[16]=e.hold,P[17]=e.launched?1:0,P[18]=e.hairClearRadius,i.uniform1fv(f.loc("uF"),P);let G=B>0;i.uniform1i(f.loc("uContent"),e.hasCleared?0:1),i.uniform1i(f.loc("uRevealed"),e.launched?1:0),i.uniform1i(f.loc("uLens"),G||L>0?1:0),i.uniform1i(f.loc("uSame"),l.same||d===h?1:0),i.uniform1i(f.loc("uRound"),l.round?1:0),i.uniform1f(f.loc("uFloor"),Math.min(Math.max(l.floor??(this.alpha?0:1),0),1)),i.uniform1f(f.loc("uRelease"),Math.max(l.release??0,0)),i.uniform1f(f.loc("uAmplitude"),a.amplitude),i.uniform1f(f.loc("uLensWidth"),a.lensWidth),i.uniform1f(f.loc("uAberration"),a.aberration),i.uniform1f(f.loc("uBlur"),G?Math.max(a.blur,jt):0),i.uniform1f(f.loc("uBlurAhead"),a.blurAhead),i.uniform1f(f.loc("uBlurBehind"),a.blurBehind),i.uniform1f(f.loc("uNear"),jt);let w=Math.min(a.palette.colors.length,9);if(this.palKey!==a.palette){this.palKey=a.palette;for(let m=0;m<w;m++)this.pal.set(Hn(a.palette.colors[m]),m*3);this.ahead.set(Hn(a.palette.ahead)),this.behind.set(Hn(a.palette.behind))}if(i.uniform3fv(f.loc("uPal"),this.pal),i.uniform1i(f.loc("uPalCount"),Math.max(w,1)),i.uniform3fv(f.loc("uAhead"),this.ahead),i.uniform3fv(f.loc("uBehind"),this.behind),i.uniform1f(f.loc("uLead"),a.lead),i.uniform1f(f.loc("uTail"),a.tail),i.uniform1f(f.loc("uStrength"),a.strength),i.uniform1f(f.loc("uRimWidth"),a.rimWidth),i.uniform1f(f.loc("uRimSoftness"),a.rimSoftness),i.uniform1f(f.loc("uCorner"),a.cornerRadius),i.uniform1f(f.loc("uUneven"),a.rimUnevenness),i.uniform1f(f.loc("uPulse"),a.rimPulse),i.uniform1f(f.loc("uHairW"),a.hairlineWidth),i.uniform1f(f.loc("uHairO"),a.hairlineOpacity),i.uniform1f(f.loc("uHairWhite"),a.hairlineWhite),i.uniform1f(f.loc("uLight"),l.light?1:0),i.uniform3fv(f.loc("uLumps"),s),this.quadDraw(f),o&&o.count>0){let m=this.dot;i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.useProgram(m.p),i.uniform2f(m.loc("uSize"),this.sizePt.w,this.sizePt.h);let C=u/this.sizePt.w;i.uniform1f(m.loc("uScale"),C),i.uniform1f(m.loc("uLight"),l.light?1:0),i.uniform1f(m.loc("uPoint"),Math.ceil((a.particleSize+1)*C)+2),i.bindBuffer(i.ARRAY_BUFFER,this.dots),this.dotsSize<o.data.length&&(i.bufferData(i.ARRAY_BUFFER,o.data.byteLength,i.DYNAMIC_DRAW),this.dotsSize=o.data.length),i.bufferSubData(i.ARRAY_BUFFER,0,o.data,0,o.count*3),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,0,0),i.drawArrays(i.POINTS,0,o.count),i.disable(i.BLEND)}}prime(e,a,s,o,l={}){if(!this.ok)return;let h=this.gl;h.enable(h.SCISSOR_TEST),h.scissor(0,0,1,1),this.render(e,a,s,o,l),h.disable(h.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let a of this.scratches.values())this.drop(a);this.scratches.clear();for(let a of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(a.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};var jr=["top","bottom","left","right","center"],gt={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},wa=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,ko=200,Vn=["pointerdown","wheel","keydown"],Zr=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,Jr=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,hn;function Co(){if(hn!==void 0)return hn;hn=null;let t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!e)return null;let a=(i,u)=>{let p=e.createShader(i);return p?(e.shaderSource(p,u),e.compileShader(p),p):null},s=a(e.VERTEX_SHADER,Zr),o=a(e.FRAGMENT_SHADER,Jr),l=e.createProgram();if(!s||!o||!l)return null;if(e.attachShader(l,s),e.attachShader(l,o),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(o)),null;e.useProgram(l),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let h=e.getAttribLocation(l,"a");e.enableVertexAttribArray(h),e.vertexAttribPointer(h,2,e.FLOAT,!1,0,0);let d={};for(let i of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])d[i]=e.getUniformLocation(l,i);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),hn=void 0}),Fo(),hn={canvas:t,gl:e,at:d,hue:Math.random()*.4,born:performance.now()},hn}function Fo(){if(document.querySelector("style[data-sweep-css]"))return;let t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=wa,document.head.appendChild(t)}function Yn(t){let e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),a=e.nextNode();for(;a;){let s=!0;if(!t.has(a)&&!a.hasAttribute("data-glass-gather")&&!a.hasAttribute("data-sweep-band")){let o=getComputedStyle(a),l=o.getPropertyValue("view-transition-name");l&&l!=="none"&&(a.setAttribute("data-sweep-unnamed",""),t.add(a)),s=o.display!=="none"}a=s?e.nextNode():Qr(e)}}function Qr(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function Ao(t){for(let e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}var Tn,ei=393*852,ti=9e6,ni={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Lo(){if(Tn!==void 0)return Tn;Tn=null;let t=document.createElement("canvas"),e=new qn(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let a=()=>{let o=document.createElement("canvas");return o.setAttribute("aria-hidden","true"),o.setAttribute("data-glass-skip",""),o.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",o},s={canvas:t,renderer:e,pictures:[a(),a()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(let o of s.pictures)o.remove();Tn=void 0}),Fo();try{let o=document.createElement("style");o.setAttribute("data-sweep-cut",""),document.head.appendChild(o);let l=o.sheet;l&&(l.insertRule("html[data-sweep]::view-transition-old(root) {}",0),l.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),s.cut=[l.cssRules[0],l.cssRules[1]])}catch{}return Tn=s,s}var ai=t=>{let[e,a,s]=Bo(t);return[e*255,a*255,s*255]},$n=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a];function oi(t,e){if(t){let[s,o,l,h]=[0,1,2,3].map(d=>ai(t[d%t.length]));return{colors:[o,l,s,h,o,$n(l,h,.5),$n(o,s,.5)],ahead:h,behind:s}}let a=s=>[0,1,2].map(o=>z(e.a[o]+e.b[o]*Math.cos(2*Math.PI*(e.c[o]*s+e.d[o])))*255);return{colors:[0,1,2,3,4,5,6].map(s=>a(s/7)),ahead:$n(a(.2),[255,255,255],.45),behind:$n(a(.7),[0,0,0],.3)}}var Zt=null;function ri(t){if(!Zt){let l=document.createElement("canvas");l.width=l.height=1,Zt=l.getContext("2d",{willReadFrequently:!0})}if(!Zt)return!1;Zt.clearRect(0,0,1,1),Zt.fillStyle=t,Zt.fillRect(0,0,1,1);let[e,a,s]=Zt.getImageData(0,0,1,1).data,o=l=>(l/=255)<=.04045?l/12.92:Math.pow((l+.055)/1.055,2.4);return .2126*o(e)+.7152*o(a)+.0722*o(s)>.3}function ii({point:t,keep:e,under:a,span:s,above:o,work:l,change:h,S:d,from:i,colors:u,taken:p,engine:f,w:v}){zt=!0;let S=e instanceof HTMLElement?e:null,A=S?.contains(document.activeElement)?document.activeElement:null;S&&(S.inert=!0);let B=()=>{!S||!S.inert||(S.inert=!1,A?.isConnected&&document.activeElement===document.body&&A.focus({preventScroll:!0}))},{canvas:L,renderer:P,pictures:G}=v,w=document.documentElement,m=innerWidth,C=innerHeight,k=p?.lean.canvas.isConnected?p:null,W=!k,O=k?k.lean:W?null:va(t,s,e,o),$=k?.gather??0,Y=k?.haze??0,ue=Go(e,t,d.sink,$),ne=()=>d.beat>0?dn(d.beat):void 0,se=i==="center",me=se?"center":i==="left"||i==="right"?"horizontal":"vertical",V=i==="right",X=i==="top",K=z(Math.sqrt(m*C/ei),.6,2.2),ae=m/K,oe=C/K,te=xo(me),ve=te;for(let[I,re]of Object.entries({...se&&!W?ni:null,...d.wave}))typeof re=="number"&&Number.isFinite(re)&&(ve[I]=re);te.palette=oi(u,d.palette),te.cornerRadius=0,te.hairlineWidth/=Math.sqrt(K),te.particleSize/=Math.sqrt(K);let ye=ri(sn(document.body)),D=ye?wo(te):te,Ce=ma(D),De=So(D),Re={data:new Float32Array(De.length*3),count:0},we=ga(),_e={x:0,y:0,a:0},ge=se&&a?.isConnected?a.getBoundingClientRect():null,xe=V?m-t.x:t.x,Et=X?C-t.y:t.y,at;if(se)at=ge&&ge.width>0?{x:ge.left,y:ge.top,w:ge.width,h:ge.height}:{x:xe-29*K,y:Et-29*K,w:58*K,h:58*K};else if(me==="horizontal"){let I=C-48*K;at={x:-20*K,y:(C-I)/2,w:40*K,h:I}}else{let I=m-48*K;at={x:(m-I)/2,y:C-20*K,w:I,h:40*K}}let H={x:at.x/K,y:at.y/K,w:at.w/K,h:at.h/K},ie=Math.min(2,devicePixelRatio||1,Math.sqrt(ti/(m*C))),he=Math.max(1,Math.round(m*ie)),Le=Math.max(1,Math.round(C*ie)),Gt=I=>I.hasAttribute("data-glass-skip")||I===e,dt=(I,re)=>{let q=G[I];q.isConnected||document.body.appendChild(q),(q.width!==he||q.height!==Le)&&(q.width=he,q.height=Le);let de=q.getContext("2d");return de?(de.setTransform(V?-ie:ie,0,0,X?-ie:ie,V?he:0,X?Le:0),de.globalAlpha=1,de.fillStyle=sn(document.body),de.fillRect(0,0,m,C),Nn(de,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:m,bottom:C},skip:Gt}),P.setScreen(q,ae,oe,D.blur,re),!0):!1};L.width!==he&&(L.width=he),L.height!==Le&&(L.height=Le),L.style.width=`${m}px`,L.style.height=`${C}px`,L.style.transform=V||X?`scale(${V?-1:1}, ${X?-1:1})`:"",P.clear();let Ie=(I=0,re=0)=>{let q=we.radius-cn;if(q<=0)return"none";let de=[],Se=(j,Te)=>de.push(`${(j-I).toFixed(1)}px ${(Te-re).toFixed(1)}px`);for(let[j,Te]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Se(j*m,Te*C);let pe=Math.cos(we.tilt),ee=Math.sin(we.tilt);for(let j=0;j<=56;j++){let Te=j/56*Math.PI*2,mt=((Math.cos(Te)>=0?we.spine:-we.spine)+q*Math.cos(Te))/we.squash,Nt=q*Math.sin(Te),Wt=(we.ox+pe*mt-ee*Nt)*K,At=(we.oy+ee*mt+pe*Nt)*K;Se(V?m-Wt:Wt,X?C-At:At)}return`polygon(evenodd, ${de.join(", ")})`},ot=cn+D.swell+12,We="waiting",T=performance.now(),st=0,Tt=0,Ze=0,bt=1,ft={gather:$,haze:Y},lt=!1,Je=null,ut=null,ct=new Set,vt=()=>{for(let I of v.cut??[])I.style.clipPath=""},be=()=>{let I=!!Je&&!we.hasCleared;Je?.skipTransition(),O?.end(),O=null,B(),I&&lt&&(lt=!1,dt(1,"content"))},Me=I=>{be(),I instanceof PointerEvent&&I.isPrimary&&I.button===0&&Do(I)},Qe=()=>{Je=null,ut?.cancel(),ut=null,vt();for(let I of Vn)removeEventListener(I,Me,!0);w.removeAttribute("data-sweep"),Ao(ct),e?.removeAttribute("data-sweep-kept"),We==="run"&&be()},Ut=()=>{Ze=performance.now(),bt=ft.gather,We="run"},He=I=>I.catch(()=>{}).then(()=>{be(),lt=!1,dt(0,"content"),requestAnimationFrame(Ut)}),It=()=>{We="turn",O?.still(),dt(0,"content"),document.body.appendChild(L),Yn(ct),w.setAttribute("data-sweep",""),ge&&e?.setAttribute("data-sweep-kept","");let I=Promise.resolve(),re=!1,q=document.startViewTransition(async()=>{I=Promise.resolve().then(h),re=!await Promise.race([I.then(()=>!0,()=>!0),dn(ko).then(()=>!1)]),re||(lt=dt(1,"revealed"),Yn(ct))});Je=q,q.finished.catch(()=>{}).then(Qe),q.ready.then(()=>{if(re){q.skipTransition(),He(I);return}if(ge)try{ut=w.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),ut.pause()}catch{}for(let de of Vn)addEventListener(de,Me,{capture:!0,passive:!0});Ut()},()=>{He(I)})},Ft=()=>{O?.end(),O=null,ue.end(),Je?.skipTransition(),vt(),P.lost||P.clear(),L.remove(),zt=!1,B()};Promise.all([l,dn(W?0:d.gather)]).then(ne).then(()=>{st=performance.now(),Tt=ft.gather,We="snap"},Ft);let Q=ge?Math.max(...[ge.left,ge.right].flatMap(I=>[ge.top,ge.bottom].map(re=>Math.hypot(I-(ge.left+ge.width/2),re-(ge.top+ge.height/2))))):0;return f.drive(()=>{if(!zt)return!1;let I=performance.now(),{gather:re,haze:q}=ft;if(W&&We==="snap")return It(),!0;if(W&&We==="waiting")return!0;if(We==="waiting"||We==="snap"){let de=z((I-T)/(d.gather+d.beat));if(re=$+Math.max(0,d.hold-$)*xt(de)*de,q=Y,We==="snap"){let Se=Math.max(d.strike,Tt),pe=Se>0?d.snap*(1-Tt/Se):0,ee=pe>0?z((I-st)/pe):1;if(re=Tt+(Se-Tt)*Po(ee),q=Y+(1-Y)*xt(ee),ee>=1)return ft={gather:re,haze:q},O?.lean(re,q),ue.to(re),It(),!0}}else if(We==="run"){if(P.lost)return Ft(),!1;let de=I-Ze,Se=z(de/(Ce*1e3)),pe=Math.max(0,1-Math.max(0,de-D.anticipation*1e3)/Math.max(1,d.letGo))**2;if(re=bt*pe,q=Math.min(1,bt)*pe,Se>=1)return Ft(),!1;if(yo(Se,H,ae,oe,D,null,we),Je){if(we.hasCleared)be();else if(v.cut){v.cut[0].style.clipPath=Ie();let j=O?.canvas.getBoundingClientRect();v.cut[1].style.clipPath=j?Ie(j.left,j.top):""}ut&&(ut.currentTime=xt(z((we.radius*K-Q-24)/(.3*C)))*1e3)}let ee=0;for(let j of De)Eo(j,we,H,D,_e),!(_e.a<=.002)&&(Re.data[ee*3]=_e.x,Re.data[ee*3+1]=_e.y,Re.data[ee*3+2]=Math.floor(j.size*10)+Math.min(_e.a,.999),ee++);Re.count=ee,P.setSize(ae,oe),P.setBlur(D.blur),P.render(we,D,Mo(Se*Ce,ae,oe,0,D.rimPulse),Re,{floor:0,gain:1,round:!0,same:!lt,light:ye,release:lt?ot:0})}return ft={gather:re,haze:q},O?.lean(re,q),ue.to(re),!0}),!0}var xt=t=>t*t*(3-2*t),Po=t=>1-(1-t)**3,Bo=t=>{let e=t.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(a>>16)/255,(a>>8&255)/255,(a&255)/255]},dn=t=>new Promise(e=>setTimeout(e,t));function Do(t){let e=o=>{if(s(),o.target!==document.documentElement)return;let l=document.elementFromPoint(t.clientX,t.clientY);!(l instanceof HTMLElement)||l===document.documentElement||(o.stopImmediatePropagation(),l.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),l.click())},a=setTimeout(()=>s(),1500),s=()=>{clearTimeout(a),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function si({zone:t,along:e,lag:a,center:s,sideways:o,far:l}){let i=a+t,u=Math.ceil((i+t+1.5*e)/4),p=u*4,f=document.createElement("canvas");f.width=o?u:96,f.height=o?96:u;let v=f.getContext("2d");if(!v)return null;let S=v.createImageData(f.width,f.height);for(let L=0;L<96;L++){let P=z(((L+.5)/96-s)/.5,-1,1),G=i-a*P*P;for(let w=0;w<u;w++){let m=z(((w+.5)*4-G+t)/(2*t)),C=l?u-1-w:w;S.data[(o?L*f.width+C:C*f.width+L)*4+3]=Math.round(255*m*m*(3-2*m))}}v.putImageData(S,0,0);let A=f.toDataURL("image/png"),B=new Image;return B.src=A,B.decode?.().catch(()=>{}),{url:A,length:p,crest:i,read:B}}var zt=!1,xa=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,va=(t,e,a,s)=>mo(t,{span:e??Math.min(innerWidth,innerHeight),keep:a,soft:zo(a),above:s,skip:a&&(o=>o===a)}),zo=t=>{if(!t?.hasAttribute("data-sweep-keep"))return 0;let e=getComputedStyle(t);return Math.max(0,Math.min(parseFloat(e.paddingTop),parseFloat(e.paddingRight),parseFloat(e.paddingBottom),parseFloat(e.paddingLeft))||0)};function Go(t,e,a,s){let o=a>0&&t instanceof HTMLElement?t:null;if(!o)return{to:d=>{},end:()=>{}};let l=o.getBoundingClientRect(),h={origin:o.style.transformOrigin,transform:o.style.transform};return o.style.transformOrigin=`${e.x-l.left}px ${e.y-l.top}px`,{to:d=>{o.style.transform=`scale(${(1/(1+a*je.pull*Math.max(0,d-s))).toFixed(4)})`},end:()=>{o.style.transformOrigin=h.origin,o.style.transform=h.transform}}}var Jt=null;function Uo({at:t,keep:e,under:a=e,span:s,above:o,tune:l,work:h,change:d,...i}){let u={...gt,...l},p=i.from??u.from,f=i.colors!==void 0?i.colors:u.colors,v=Jt;Jt=null;let S=xa()&&!zt?Vt():null,A=S&&u.look==="wave"?Lo():null;if(S&&A)return ii({point:t,keep:e,under:a,span:s,above:o,work:h,change:d,S:u,from:p,colors:f?.length?f:null,taken:v,engine:S,w:A});let B=S&&Co();if(!S||!B)return v?.lean.end(),!1;zt=!0;let L=e instanceof HTMLElement?e:null,P=L?.contains(document.activeElement)?document.activeElement:null;L&&(L.inert=!0);let{canvas:G,gl:w,at:m}=B,C=document.documentElement,k=innerWidth,W=innerHeight,O=Math.min(2,devicePixelRatio||1),$=v?.lean.canvas.isConnected?v:null,Y=$?$.lean:va(t,s,e,o),ue=$?.gather??0,ne=$?.haze??0,se=Go(e,t,u.sink,ue),me=()=>u.beat>0?dn(u.beat):void 0,V=f?.length?f:null,X=p==="center",K=p==="left"||p==="right",ae=p==="bottom"||p==="right",oe=u.wake>0&&!!V,te=Math.max(.2,u.linger),ve=oe?te:Math.max(.2,Math.sqrt(4.6/u.tight)),ye=Math.hypot(Math.max(t.x,k-t.x),Math.max(t.y,W-t.y))/W,D=X?{start:0,end:ye+ve}:{start:-.2,end:1+ve+u.curve},Ce=z(K?t.y/W:t.x/k),De=(Q,I)=>{let re=ae?1-I:I;return K?[re*k,Q*W]:[Q*k,re*W]},Re=(Q,I=0,re=0)=>{let q=D.start+(D.end-D.start)*Q,de=[],Se=(pe,ee)=>de.push(`${(pe-I).toFixed(1)}px ${(ee-re).toFixed(1)}px`);if(X){let pe=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[ee,j]of pe)Se(ee*k,j*W);for(let ee=0;ee<=48;ee++){let j=ee/48*Math.PI*2;Se(t.x+Math.cos(j)*q*W,t.y+Math.sin(j)*q*W)}return`polygon(evenodd, ${de.join(", ")})`}for(let pe=0;pe<=32;pe++){let ee=-.02+1.04*pe/32,j=z((ee-Ce)/.5,-1,1);Se(...De(ee,q-u.curve*j*j))}return Se(...De(1.02,q+3)),Se(...De(-.02,q+3)),`polygon(${de.join(", ")})`},we=K?k:W,_e=X?0:Math.max(0,u.soft)*.5*we/Math.sqrt(u.tight),ge=_e>0?si({zone:_e,along:we,lag:u.curve*we,center:Ce,sideways:K,far:ae}):null,xe=((X?ye:1+u.curve+_e/we)-D.start)/(D.end-D.start),Et=Math.round(k*O),at=Math.round(W*O);G.width!==Et&&(G.width=Et),G.height!==at&&(G.height=at),G.style.width=`${k}px`,G.style.height=`${W}px`,w.viewport(0,0,G.width,G.height),w.uniform2f(m.uRes,G.width,G.height),w.uniform1f(m.uTight,u.tight),w.uniform2f(m.uTravel,D.start,D.end),w.uniform1f(m.uHue,B.hue),w.uniform1f(m.uBrightness,C.getAttribute("data-theme")==="dark"?u.dim:u.brightness),w.uniform1f(m.uSwell,u.swell),w.uniform1f(m.uCurve,u.curve),w.uniform1f(m.uCenter,Ce),w.uniform1f(m.uFrom,jr.indexOf(p)),w.uniform2f(m.uOrigin,t.x*O,t.y*O),w.uniform1f(m.uEdge,u.edge*O),w.uniform1f(m.uTones,u.tones),w.uniform1f(m.uWake,u.wake*O),w.uniform1f(m.uLine,Math.max(.5,u.line)*O),w.uniform1f(m.uDots,u.dots),w.uniform1f(m.uDpr,O),w.uniform1f(m.uLinger,te);let H=X&&a?a.getBoundingClientRect():null,ie=()=>{let Q=a?.isConnected?a.getBoundingClientRect():null;if(!a||!Q||Q.width<=0)return;let I=Math.min(Q.width/2,Q.height/2,parseFloat(getComputedStyle(a).borderTopLeftRadius)||0);w.uniform4f(m.uUnder,(Q.left+Q.width/2)*O,(Q.top+Q.height/2)*O,Q.width/2*O,Q.height/2*O),w.uniform1f(m.uUnderR,I*O)};w.uniform4f(m.uUnder,0,0,0,0),H&&ie();let he=H?Math.max(Math.hypot(H.left-t.x,H.top-t.y),Math.hypot(H.right-t.x,H.top-t.y),Math.hypot(H.left-t.x,H.bottom-t.y),Math.hypot(H.right-t.x,H.bottom-t.y)):0,Le=[(he+24)/(D.end*W),(he+24)/(D.end*W)+.3/D.end].map(Q=>z(Q,0,.98)),Gt=Q=>1-xt(z((Q-Le[0])/Math.max(.001,Le[1]-Le[0])));if(w.uniform1f(m.uStops,V?1:0),V)for(let Q=0;Q<4;Q++)w.uniform3f(m[`uC${Q}`],...Bo(V[Q%V.length]));let{a:dt,b:Ie,c:ot,d:We}=u.palette;w.uniform3f(m.uPalA,dt[0],dt[1],dt[2]),w.uniform3f(m.uPalB,Ie[0],Ie[1],Ie[2]),w.uniform3f(m.uPalC,ot[0],ot[1],ot[2]),w.uniform3f(m.uPalD,We[0],We[1],We[2]),w.clearColor(0,0,0,0),w.clear(w.COLOR_BUFFER_BIT),document.body.appendChild(G);let T=u.hold>=u.strike,st="waiting",Tt=performance.now(),Ze=0,bt=0,ft=0,lt=1,Je=1,ut={gather:ue,haze:ne,progress:0,strength:0},ct=null,vt=[],be=new Set,Me=()=>{ct?.skipTransition(),Y?.end(),Y=null},Qe=Q=>{Me(),Q instanceof PointerEvent&&Q.isPrimary&&Q.button===0&&Do(Q)},Ut=()=>{ct=null;for(let Q of vt)Q.cancel();vt=[];for(let Q of Vn)removeEventListener(Q,Qe,!0);C.removeAttribute("data-sweep"),Ao(be),e?.removeAttribute("data-sweep-kept"),st==="run"&&Me()},He=()=>{ft=performance.now(),lt=ut.strength,Je=ut.gather,st="run"},It=()=>{st="turn",Y?.still(),Yn(be),C.setAttribute("data-sweep",""),H&&e?.setAttribute("data-sweep-kept","");let Q=Promise.resolve(),I=!1,re=document.startViewTransition(async()=>{Q=Promise.resolve().then(d),I=!await Promise.race([Q.then(()=>!0,()=>!0),dn(ko).then(()=>!1)]),I||Yn(be)});ct=re,re.finished.catch(()=>{}).then(Ut),re.ready.then(()=>{if(I){re.skipTransition(),Q.catch(()=>{}).then(()=>{Me(),requestAnimationFrame(He)});return}let q=(ee,j=0,Te=0)=>{try{let mt=C.animate({clipPath:[Re(0,j,Te),Re(1,j,Te)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:ee});mt.pause(),vt.push(mt)}catch{}},de=(ee,j=0,Te=0)=>{if(!ge)return!1;try{let mt=Rn=>{let Ht=(D.start+(D.end-D.start)*Rn)*we-ge.crest,fn=ae?we-Ht-ge.length:Ht;return K?`${(fn-j).toFixed(1)}px ${-Te}px`:`${-j}px ${(fn-Te).toFixed(1)}px`},Nt=K?`${ge.length}px ${W}px`:`${k}px ${ge.length}px`,Wt=`url("${ge.url}")`,At=C.animate({maskImage:[Wt,Wt],maskSize:[Nt,Nt],maskRepeat:["no-repeat","no-repeat"],maskPosition:[mt(0),mt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:ee});return At.pause(),vt.push(At),!0}catch{return!1}},Se=(ee,j=0,Te=0)=>{de(ee,j,Te)||q(ee,j,Te)};Se("::view-transition-old(root)");let pe=Y?.canvas.getBoundingClientRect();if(pe&&Se("::view-transition-new(sweep-lean)",pe.left,pe.top),H)try{let ee=C.animate({opacity:[1,1,0,0],offset:[0,Le[0],Le[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});ee.pause(),vt.push(ee)}catch{}for(let ee of Vn)addEventListener(ee,Qe,{capture:!0,passive:!0});He()},()=>Q.catch(()=>{}).then(()=>{Me(),He()}))},Ft=()=>{Y?.end(),Y=null,se.end(),ct?.skipTransition(),G.remove(),zt=!1,L&&(L.inert=!1,P?.isConnected&&document.activeElement===document.body&&P.focus({preventScroll:!0}))};return Promise.all([h,dn(u.gather)]).then(me).then(()=>{Ze=performance.now(),bt=ut.gather,st="snap"},Ft),S.drive(()=>{if(!zt)return!1;let Q=performance.now(),{gather:I,haze:re,progress:q,strength:de}=ut,Se={along:0,ring:0};if(st==="waiting"||st==="snap"){let pe=z((Q-Tt)/(u.gather+u.beat));if(I=ue+Math.max(0,u.hold-ue)*xt(pe)*pe,re=T?Math.max(ne,Math.min(1,I)):ne,de=(T?1:.55)*xt(pe),q=u.peek*xt(pe),st==="snap"){let ee=Math.max(u.strike,bt),j=ee>0?u.snap*(1-bt/ee):0,Te=j>0?z((Q-Ze)/j):1;I=bt+(ee-bt)*Po(Te),re=ne+(1-ne)*xt(Te),de=Math.max(de,xt(Te)),Te>=1&&It()}}else if(st==="run"){let pe=Q-ft,ee=z(pe/u.run),j=Math.max(0,1-pe/u.release)**2;I=Je*j,re=Math.min(1,Je)*j;let Te=u.rippleRun>0?z(pe/u.rippleRun):1;Se={along:je.peek+(1-je.peek)*(1-(1-Te)**2.4),ring:u.ripple*(1-Te)**1.2*xt(z(pe/u.ramp))},q=u.peek+(1-u.peek)*(1-(1-ee)**2.4),de=(oe?1-xt(z((ee-.7)/.3)):(1-ee)**1.2)*(lt+(1-lt)*xt(z(pe/u.ramp)));for(let mt of vt)mt.currentTime=z(q)*1e3;if(ct&&q>=xe&&Me(),ee>=1)return Ft(),!1}return ut={gather:I,haze:re,progress:q,strength:de},Y?.lean(I,re),se.to(I),Y?.ripple(Se.along,Se.ring),w.uniform1f(m.uTime,(Q-B.born)/1e3),w.uniform1f(m.uProgress,q),w.uniform1f(m.uAlpha,z(de*u.alpha,0,1.5)),w.uniform1f(m.uUnderA,st==="run"?Gt(q):1),w.uniform1f(m.uDusk,z(u.dusk)*z(I)),H&&ie(),w.clear(w.COLOR_BUFFER_BIT),w.drawArrays(w.TRIANGLE_STRIP,0,4),!0}),!0}var No=t=>t.closest("[data-glass-value]")??t;function Kn(t,e=gt.from){let a=No(t),s=a.getBoundingClientRect(),o=e==="center"&&a.matches('[data-glass-value], [role="slider"]'),l={x:o?s.right-s.height/2:s.left+s.width/2,y:s.top+s.height/2},h=0;for(let f of document.querySelectorAll("[data-sweep-above]"))h=Math.max(h,f.getBoundingClientRect().bottom);let d=h<l.y?h:0,i=e==="top"?{x:l.x,y:d}:e==="bottom"?{x:l.x,y:innerHeight}:e==="left"?{x:0,y:l.y}:e==="right"?{x:innerWidth,y:l.y}:l,u=e==="center"&&h<l.y?(l.y-h)/je.reach:1/0,p=o&&a.querySelector('[data-glass-slide="disc"]')||a;return{at:i,keep:a.closest("[data-sweep-keep]")??a,under:p,span:Math.min(innerWidth,innerHeight,u),above:d,from:e}}function ya(t,e=gt.from){if(typeof window>"u")return()=>{};let a=0,s=0,o=!1,l=!0,h=()=>{if(!t?.isConnected)return;let{at:p,keep:f,span:v,above:S}=Kn(t,e);fo(p,{span:v??Math.min(innerWidth,innerHeight),keep:f,soft:zo(f),above:S,skip:f&&(A=>A===f)},()=>{!l||o||(l=!1,d.push(h),u())})},d=[h,()=>{gt.look==="wave"&&Lo()?null:Co()}],i=()=>{if(o)return;let p=!zt&&!Jt&&xa()&&Vt()?d.shift():void 0;if(p){try{p()}catch{}d.length&&u()}},u=()=>{typeof requestIdleCallback=="function"?s=requestIdleCallback(i,{timeout:2e3}):a=window.setTimeout(i,120)};return u(),()=>{o=!0,window.clearTimeout(a),s&&typeof cancelIdleCallback=="function"&&cancelIdleCallback(s)}}function Oo(t,e=gt.from){let a=No(t),s=!1,o=!1,l=null,h=()=>{},d=()=>{},i=typeof window<"u"&&gt.warm>0?window.setTimeout(()=>{d=ya(a,e)},gt.warm):0,u=()=>{window.clearTimeout(i),d()},p=()=>{l&&Jt===l&&(Jt=null,l.lean.end()),l=null},f=()=>{if(l&&Jt!==l)l=null;else{let L=z(Number(a.getAttribute("data-glass-value")??a.getAttribute("aria-valuenow"))/100||0);if(!l&&L>0&&gt.drag>0){let{at:P,keep:G,span:w,above:m}=Kn(a,e),C=va(P,w,G,m);C?l=Jt={lean:C,gather:0,haze:0}:s=!1}if(l&&(L<=0&&!s||!l.lean.canvas.isConnected)&&(p(),s=!1),l){let P=L**Math.max(.05,gt.dragCurve);return l.gather=gt.drag*P,l.haze=gt.dragHaze*P,l.lean.lean(l.gather,l.haze),!0}if(s)return!0}return o=!1},v=()=>{if(s=!0,u(),o||!xa()||zt)return;let L=Vt();L&&(o=!0,h=L.drive(f))},S=()=>{s=!1},A=["pointerdown","keydown"],B=["pointerup","pointercancel","keyup","focusout"];for(let L of A)a.addEventListener(L,v);for(let L of B)a.addEventListener(L,S);return()=>{for(let L of A)a.removeEventListener(L,v);for(let L of B)a.removeEventListener(L,S);u(),h(),p()}}return ar(li);})();
