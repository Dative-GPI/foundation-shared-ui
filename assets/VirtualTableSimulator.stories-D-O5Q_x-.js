import{a4 as ot,r as H,c as G,_ as M,K as ee,O as to,bD as ze,bE as we,bF as je,a9 as yt,bG as ao,ab as it,bH as oo,ah as ct,a0 as io,am as ut,an as oe,ao as no,aB as ja,ap as I,ay as lo,az as so,aA as ro,m as co,aG as uo,at as _,b6 as wo,b as T,au as Q,av as Z,ar as mo,F as vo,s as po}from"./iframe-DMYeYGUI.js";import{u as nt,v as yo}from"./visibility-DL-WQiqG.js";import{a as me,c as Ke}from"./selection-BfO6hQyJ.js";import{c as Wa}from"./sort-CeEdGYWz.js";import{C as dt}from"./composableFactory-B00h1xWb.js";import{D as _e,c as bo}from"./deviceOrganisationDetails-D8wIMXJc.js";import{M as Bo}from"./modelDetails-DjLhYWYo.js";import{M as go}from"./modelInfos-C734A82I.js";import{u as fo}from"./useAnimationFrame-D6K_hbaP.js";import{u as xo,a as To}from"./useClientTable-pYlJEtW-.js";import{S as bt,c as Bt,_ as Ka,v as ko,a as ho}from"./FSVirtualTableUI-88Ruk17j.js";import{u as lt}from"./FSFadeOut-jxmk5c1m.js";import{_ as Ja,u as Ro,b as Do,a as So,c as Co}from"./FSLoadDataTable-BFbjRk9k.js";import{r as Eo,p as Vo,o as Ao,a as Go}from"./props-CkbQL5BV.js";import{_ as L}from"./FSButton-ByS4w4re.js";import{F as et}from"./FSCol-BAoOJJGY.js";import{_ as de}from"./FSRow-C_o03QhH.js";import{_ as z}from"./FSText-DtkbyUf5.js";import"./preload-helper-Dp1pzeXC.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";import"./searchTools-BJkFNaqN.js";import"./FSDataIteratorItem-rNYDLgjS.js";import"./FSTile-dp1rWbbs.js";import"./FSCard-BT4pBvj7.js";import"./FSRouterLink-BAtKjC-j.js";import"./useColors-DPZe6YlA.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./VProgressCircular-tUgnyFMv.js";import"./color-pvObJoDH.js";import"./intersectionObserver-CPraYNp9.js";import"./size-CWiToH8d.js";import"./FSCheckbox-YALrUOol.js";import"./FSIcon-BOJAtHr8.js";import"./VIcon-BdErpwYE.js";import"./FSSpan-x0yq0j6-.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./useRules-C1gKk26w.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./density-bXHmPrqM.js";import"./index-BSYlTBKE.js";import"./VLabel-A79vZljK.js";import"./VInput-DZksS4DW.js";import"./index-CpWU_abl.js";import"./transition-DgG61vSp.js";import"./FSSearchField-l5YQYjLe.js";import"./FSTextField-BtIgteeK.js";import"./FSBaseField-B_yJFUU3.js";import"./VTextField-CDFGwWVn.js";import"./VField-JoPUEgRG.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./anchor-BY-X7c2p.js";import"./rounded-BH-_3Qwa.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./forwardRefs-C-GTDzx5.js";import"./index-ChzSqQ1s.js";import"./FSMenu-CkDQzseP.js";import"./VMenu-DfmMXha7.js";import"./VOverlay-BU23YekE.js";import"./lazy-BMi9WkTF.js";import"./router-DbTamx6a.js";import"./scopeId-DKvIwVra.js";import"./dialog-transition-BwFOtVkb.js";import"./FSDivider-BhDXGxi3.js";import"./FSVirtualGrid-KVPryrWK.js";import"./cssVars-JAs0VGXq.js";import"./index-xwzzkdal.js";import"./FSVirtualWrap-Cvl1AMiX.js";import"./FSLoader-CQtu96Rq.js";import"./elevation-yPmQR0yC.js";import"./base-BOZbPj4p.js";function Fo(e){return new Promise(t=>setTimeout(t,e))}const Ho=({blockSize:e,maxBlocks:t},o=()=>null)=>{const i=ot(new Map),r=H(null),s=H(0),g=ot([]),p=G(()=>r.value??s.value),$=n=>g.value.filter(c=>Math.floor(c/e)===n).length,C=G(()=>{const n=M.sortBy([...i.value],([V])=>V),c=new Set(n.flatMap(([,{ids:V}])=>V)),b=new Map(n.map(([V,{source:W}])=>[W,V])),x=new Set(g.value),f=new Set,h=new Map;for(const[V,{ids:W,source:U,responseIds:te}]of n){const X=new Map(U.value.map(D=>[D.id,D])),B=M.compact(W.map((D,ae)=>{const re=V*e+ae;return re<p.value&&!x.has(re)?X.get(D):null}));if(b.get(U)===V)for(const D of U.value)!te.has(D.id)&&!c.has(D.id)&&!f.has(D.id)&&(f.add(D.id),B.push(D));h.set(V,B)}return h}),E=n=>{var c;return((c=C.value.get(n))==null?void 0:c.length)??Math.max(0,Math.min(e,p.value-n*e)-$(n))},F=G(()=>{const n=[];for(let f=0;f*e<p.value;f++){const h=C.value.get(f);n.push(...h??new Array(E(f)).fill(null))}const c=o();if(c==null)return n;const b=M.compact(n).sort(c);let x=0;return n.map(f=>f==null?null:b[x++])}),j=n=>{let c=0,b=0;for(;b*e<p.value;b++){const x=E(b);if(n<c+x)return b;c+=x}return b+Math.floor((n-c)/e)},P=n=>i.value.has(n),K=n=>n>=0&&(r.value==null||n*e<r.value),q=({skip:n,take:c},b)=>{const x=n+b.length;s.value=Math.max(s.value,x),b.length<c&&(r.value=Math.min(r.value??x,x))},A=({skip:n,take:c},b)=>{const x=new Set(M.compact(F.value).map(h=>h.id)),f=g.value.filter(h=>h<n||h>=n+c);b.forEach((h,V)=>{x.has(h)&&f.push(n+V),x.add(h)}),g.value=M.sortBy(f)},N=(n,c)=>{const b=f=>Math.max(c.first-f,f-c.last,0),x=M.sortBy([...n.keys()],b).slice(0,Math.max(t,c.last-c.first+1));return new Map(x.map(f=>[f,n.get(f)]))};return{total:r,items:F,blockOf:j,has:P,exists:K,store:(n,c,b)=>{const x=c.value.map(V=>V.id);q(n,x),A(n,x);const f=new Map(i.value),h=new Set(x);M.chunk(x,e).forEach((V,W)=>f.set(n.skip/e+W,{ids:V,source:c,responseIds:h})),i.value=N(f,b)},isUsed:n=>[...i.value.values()].some(c=>c.source===n),release:n=>{i.value=new Map([...i.value].filter(([,c])=>c.source!==n))},setTotal:n=>{r.value??(r.value=n)},clear:()=>{i.value=new Map,r.value=null,s.value=0,g.value=[]}}},qo=(e,t,o)=>{let i={first:0,last:0},r=null,s=!1;const g=l=>l>=i.first&&l<=i.last,p=()=>({first:i.first-1,last:i.last+1}),$=l=>l>=i.first-1&&l<=i.last+1,C=l=>(g(l)||!s)&&$(l)&&t.exists(l)&&!t.has(l),E=()=>M.range(i.first,i.last+1).every(t.has),F=()=>{const l=[...M.range(i.first,i.last+1),i.last+1,i.first-1].find(C);if(l==null)return null;const w={first:l,last:l};for(;C(w.first-1);)w.first--;for(;C(w.last+1);)w.last++;return w},j=l=>new Promise(w=>{const d=ee(l,m=>{m||(d(),w())})}),P=async l=>{const w={skip:l.first*o,take:(l.last-l.first+1)*o},d=()=>(r==null?void 0:r.blocks)===l;try{const{entities:m,fetching:v}=await e(w);if(!d())return;if(v.value){await j(v);return}s=!1,t.store(w,m,p())}catch(m){throw d()&&(s=!0),m}finally{d()&&(r=null)}},K=({first:l,last:w})=>{const d=M.range(l,w+1);return d.some(g)||E()&&d.some($)};return{show:(l,w)=>(i={first:l,last:w},E()),loadNext:async()=>{if(r!=null&&K(r.blocks))return await r.done.catch(M.noop),!0;const l=F();return l==null?!1:(r={blocks:l,done:P(l)},await r.done,!0)},reset:()=>{i={first:0,last:0},r=null,s=!1}}},Lo={blockSize:100,maxBlocks:20,scrollDebounce:150,searchDebounce:1e3,toFilters:()=>({})},Mo=(e,t,o,i={})=>{const{blockSize:r,maxBlocks:s,scrollDebounce:g,searchDebounce:p,toFilters:$}={...Lo,...i},C=H(null),E=H(null),F=H(null),{filters:j,shown:P,setFilters:K}=xo(o),q=()=>({...$(P.value),search:C.value||null}),A=()=>{var S,J;const y=[];return((S=F.value)==null?void 0:S.key)!=null&&y.push({key:F.value.key,isDesc:F.value.order==="desc"}),((J=E.value)==null?void 0:J.key)!=null&&E.value.order!=null&&y.push({key:E.value.key,isDesc:E.value.order==="desc"}),y.length>0?{sortBy:y.map(ne=>ne.key),sortDesc:y.map(ne=>ne.isDesc)}:{sortBy:null,sortDesc:null}};let N=q(),l=A();const w=M.times(s+1,()=>e());let d=w[0];const v=Ho({blockSize:r,maxBlocks:s},()=>{const{sortBy:y,sortDesc:S}=l;if(y==null)return null;const J=y.map((ne,ue)=>S!=null&&S[ue]?-1:1);return(ne,ue)=>{for(let le=0;le<y.length;le++){const pt=Wa(Bt(ne,y[le]),Bt(ue,y[le]));if(pt!==0)return J[le]*pt}return 0}}),n=()=>{const y=[d,...w].find(J=>!v.isUsed(J.entities));if(y!=null)return y;const S=w.find(J=>J!==d)??d;return v.release(S.entities),S},c=async y=>{const S=n();return d=S,{entities:await S.getMany({...N,...l,...y}),fetching:S.fetching}},{show:b,loadNext:x,reset:f}=qo(c,v,r),h=lt(),V=lt();let W=!1,U=0,te=0,X=null;const B=ot(null),D=G(()=>B.value??v.items.value),ae=G(()=>v.total.value==null&&v.items.value.length===0),re=G(()=>B.value!=null||ae.value),Je=G(()=>v.has(0)||v.total.value===0),Xe=async()=>{const y=++te,S=await t(N);y===te&&S.value!=null&&v.setTotal(S.value)},ve=()=>{h.cancel(),U++},Ye=()=>{ve(),v.clear(),f()},be=async y=>{X!=null&&await X.catch(M.noop);const S=v.total.value;B.value=D.value.length>0?D.value:null,Ye(),N=q(),l=A(),!y&&S!=null&&v.setTotal(S);try{await Promise.all([x(),y||S==null?Xe():null])}catch(J){throw B.value=null,J}},Qe=async()=>{W=!0,await be(!0)},ce=async()=>{if(!W)return;const y=!M.isEqual(q(),N);(y||!M.isEqual(A(),l))&&await be(y)},k=async y=>{C.value=y,await new Promise(S=>V.debounce(S,p)),await ce()},O=async y=>{K(y),await ce()},ie=async y=>{E.value=y,await ce()},Ze=async y=>{F.value=y,await ce()},za=async({first:y,end:S})=>{if(ve(),ae.value||y>=S)return;const J=U;b(v.blockOf(y),v.blockOf(S-1))||await new Promise(le=>h.debounce(le,g));let ue=!0;for(;ue&&J===U;)ue=await x()},_a=async()=>{let y=!0;for(;y&&D.value.includes(null);)b(0,v.blockOf(D.value.length-1)),y=await x();return M.compact(D.value).map(S=>S.id)},eo=async()=>{if(D.value.length>bt)throw new Error(`Select all is limited to ${bt} rows`);const y=_a();X=y;try{return await y}finally{X===y&&(X=null)}};return ee(Je,y=>{y&&(B.value=null)}),to(()=>{ve(),V.cancel()}),{items:D,loading:re,search:C,filters:j,sortBy:E,groupBy:F,load:Qe,onUpdateSearch:k,onUpdateFilters:O,onUpdateSortBy:ie,onUpdateGroupBy:Ze,onUpdateRange:za,selectAll:eo}},wt="/api/simulator/device-organisations",Xa=`${wt}/count`,Ya="/api/simulator/models",$o={normal:()=>500,slow:()=>3e3,irregular:e=>e%2===0?1500:100,down:()=>500},Qa=503,No=e=>{var t;return((t=e.response)==null?void 0:t.status)===Qa},gt=(e,t)=>{const o=e-t,i=o<0,r=i?`new-${-o}`:`${o+1}`,s=we[Math.max(o,0)%we.length];return{id:r,index:Math.max(o,0),label:i?`New device ${-o}`:`Device ${o+1}`,code:`D-${r}`,modelId:s.id,modelLabel:s.label,manufacturerLabel:je[Math.max(o,0)%je.length].label}},st="device-organisation-",tt=({id:e,index:t,label:o,code:i})=>{const r=we[t%we.length],s=je[t%je.length];return{...yt[t%yt.length],id:`${st}${e}`,deviceId:`device-${e}`,label:o,code:i,modelId:r.id,modelLabel:r.label,manufacturerId:s.id,manufacturerLabel:s.label}},Io=["label","code","modelLabel","manufacturerLabel"],at=(e,t)=>{const o=[];return e.forEach((i,r)=>{const s=r.match(/^(\w+)\[(\d+)\]$/);s!=null&&s[1]===t&&(o[Number(s[2])]=i)}),o},ft=e=>{var o;const t=at(e,"sortDesc");return{search:((o=e.get("search"))==null?void 0:o.toLowerCase())||null,modelsIds:at(e,"modelsIds"),sorts:at(e,"sortBy").flatMap((i,r)=>{const s=Io.find(g=>g===i);return s!=null?[{field:s,isDesc:t[r]==="true"}]:[]})}},Oo=(e,{search:t,modelsIds:o})=>(t==null||e.label.toLowerCase().includes(t)||e.code.toLowerCase().includes(t))&&(o.length===0||o.includes(e.modelId)),Uo=()=>{const e=H("normal"),t=H(0),o=H(0),i=new Map,r=new Set;let s=0;const g=H([]);let p=0;const $=l=>{t.value=l,o.value=0,g.value=[],i.clear(),r.clear(),s++},C=l=>{o.value+=l},E=(l,w)=>{const d=gt(l,w),m=i.get(d.id);return m==null?d:{...d,label:m}},F=l=>l.startsWith("new-")?o.value-Number(l.slice(4)):Number(l)-1+o.value,j=l=>{const w=l.slice(st.length),d=F(w);return i.set(w,`${gt(d,o.value).label} (renamed)`),s++,tt(E(d,o.value))},P=()=>(C(1),tt(E(0,o.value))),K=l=>{r.add(l.slice(st.length)),s++};let q=null;const A=(l,w)=>{const d=o.value,m=JSON.stringify({count:l,added:d,changes:s,query:w});if((q==null?void 0:q.key)!==m){const v=Array.from({length:l+d},(c,b)=>({position:b,fields:E(b,d)})).filter(({fields:c})=>!r.has(c.id)&&Oo(c,w)),n=(c,b)=>{for(const{field:x,isDesc:f}of w.sorts){const h=Wa(c[x],b[x]);if(h!==0)return f?-h:h}return 0};v.sort((c,b)=>n(c.fields,b.fields)||c.position-b.position),q={key:m,positions:v.map(({position:c})=>c)}}return q.positions},N=async(l,w,d,m)=>{const v=++p,n=$o[e.value](v)*w,c=e.value==="down",b=performance.now();g.value=[{id:v,label:l,status:"waiting",answer:null,duration:null},...g.value];const x=new Promise(U=>d==null?void 0:d.addEventListener("abort",()=>U()));await Promise.race([Fo(n),x]);const f=d!=null&&d.aborted?"cancelled":c?"failed":"answered",{data:h,answer:V}=f==="answered"?m():{data:null,answer:null},W=Math.round(performance.now()-b);return g.value=g.value.map(U=>U.id===v?{...U,status:f,answer:V,duration:W}:U),{status:f==="failed"?Qa:200,data:h,headers:{}}};return ze(wt,(l,w)=>{const d=l.split("?")[1],m=new URLSearchParams(d),v=t.value;return N(d?`?${d}`:"everything",1,w,()=>{const n=A(v,ft(m)),c=Number(m.get("skip")??0),b=Number(m.get("take")??n.length),x=o.value,f=n.slice(c,c+b).map(h=>tt(E(h,x)));return{data:f,answer:`${f.length} rows`}})}),ze(Xa,(l,w)=>{const d=l.split("?")[1],m=new URLSearchParams(d),v=t.value;return N(d?`/count?${d}`:"/count",2,w,()=>{const n=A(v,ft(m)).length;return{data:n,answer:n.toString()}})}),ze(Ya,(l,w)=>N("/models",1,w,()=>({data:we,answer:`${we.length} models`}))),{network:e,requests:g,restart:$,addDevices:C,renameDevice:j,createDevice:P,removeDevice:K}},ye=new it("simulatedDevice",_e).create(e=>e.build(e.addNotify(t=>({notifyAdd:o=>t.notify("add",new _e(o)),notifyUpdate:o=>t.notify("update",new _e(o)),notifyRemove:o=>t.notify("delete",o)})),e.addGetMany(wt,bo),it.addCustom("countMany",(t,o)=>t.get(oo(Xa,o)),t=>t))),Po=new it("simulatedModel",Bo).create(e=>e.build(e.addNotify(),e.addGetMany(Ya,go))),jo=ye.notifyAdd,Wo=ye.notifyUpdate,Ko=ye.notifyRemove,xt=dt.getMany(ye),Jo=dt.custom(ye.countMany),Xo=dt.getMany(Po);let Yo=0;const Be=(e,t,o)=>({columnId:e,text:t,value:e,sortable:!0,filterable:o>=2,index:o,hidden:!1}),Qo=()=>{const e=`simulator-devices-${++Yo}`;return ao(e,{id:e,code:e,mode:null,rowsPerPage:10,sortByKey:null,sortByOrder:null,columns:[Be("label","Label",0),Be("code","Code",1),Be("modelLabel","Model",2),Be("manufacturerLabel","Manufacturer",3)]}),e},Zo=e=>{let t={from:0,to:0,duration:0,startedAt:0};const{start:o,stop:i}=fo(()=>{const{from:s,to:g,duration:p,startedAt:$}=t,C=Math.min(1,(performance.now()-$)/p);e(Math.round(s+(g-s)*C)),C===1&&i()});return{scroll:(s,g,p)=>{i(),t={from:s,to:g,duration:p,startedAt:performance.now()},o()},stop:i}},zo=ct({name:"SimulatedDevicesList",props:{tableCode:{type:String,required:!0},loadMode:{type:String,required:!1,default:"client"},groupBy:{type:Object,required:!1,default:null},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:range","update:rowsCount","update:loading","update:modelValue","click:row"],setup(e,{emit:t}){const o=e.loadMode==="server",{fetch:i}=Jo(),{entities:r,getMany:s}=Xo(),g=G(()=>({code:{width:160},...o?{modelLabel:{fixedFilters:r.value.map(B=>({value:B.id,text:B.label}))},manufacturerLabel:{filterable:!1}}:{}})),p=H([]),$=()=>{const{entities:B,fetching:D,getMany:ae}=xt();return{...To(B,D,()=>p.value),load:async()=>{await ae()}}},C=()=>Mo(xt,i,()=>p.value,{toFilters:({modelLabel:B})=>({modelsIds:B??null})}),E=H(null),{items:F,loading:j,search:P,filters:K,sortBy:q,load:A,onUpdateSearch:N,onUpdateFilters:l,onUpdateSortBy:w,onUpdateGroupBy:d,onUpdateRange:m,selectAll:v}=o?C():$(),n=B=>{if(!No(B))throw B},c=B=>async D=>{await B(D).catch(n)},b=B=>{p.value=B},x=c(N),f=c(l),h=c(w),V=async B=>{t("update:range",B),await m(B).catch(n)},W=async()=>{await v().then(B=>t("update:modelValue",B),n)},U=async()=>{o&&await A().catch(n)},te=B=>F.value[B]??null,X=async B=>{var D;await((D=E.value)==null?void 0:D.scrollToIndex(B))};return o?s().catch(n):A().catch(n),ee(()=>e.groupBy,B=>{d(B).catch(n)},{immediate:!0}),ee(()=>F.value.length,B=>{t("update:rowsCount",B)},{immediate:!0}),ee(j,B=>{t("update:loading",B)},{immediate:!0}),{props:e,table:E,selectableGroups:!o,headersOptions:g,items:F,loading:j,search:P,filters:K,sortBy:q,onHeaders:b,onSearch:x,onFilters:f,onSortBy:h,onRange:V,onSelectAll:W,onConfigured:U,deviceAt:te,scrollToIndex:X}}}),Tt=Go(ho,["headers","mode"]),kt=Ao(ko,["update:mode"]),ht=e=>(e==null?void 0:e.key)!=null&&e.order!=null?e:null,_o=ct({name:"FSVirtualTable",components:{FSLoadDataTable:Ja,FSVirtualTableUI:Ka},props:{...Tt,tableCode:{type:String,required:!1,default:null},defaultMode:{type:String,required:!1,default:"table"},debounceTime:{type:Number,required:!1,default:1e3},extraHeaders:{type:Array,required:!1,default:()=>[]},headersOptions:{type:Object,required:!1,default:()=>({})}},emits:{...kt,"update:headers":e=>Array.isArray(e),"load:configuration":()=>!0},setup(e,{emit:t}){const{get:o}=Ro(),{update:i}=Do(),{initialized:r,table:s,updateTable:g,onTableCodeChange:p}=So(),{getTable:$,setTable:C}=Co(),{debounce:E,cancel:F}=lt(),j=Eo(t,kt),P=H(null),K=G(()=>Vo(e,Tt)),q=G(()=>!r.value||s.value==null),A=G(()=>{var n;const m=((n=s.value)==null?void 0:n.headers)??[],v=e.extraHeaders.filter(c=>!m.some(b=>b.value===c.value));return M.sortBy([...m,...v],"index").map(c=>({...c,...c.value!=null?e.headersOptions[c.value]:null}))}),N=G(()=>{var m;return((m=s.value)==null?void 0:m.mode)??e.defaultMode}),l=()=>{e.tableCode&&g(i,C,e.tableCode,e.defaultMode)},w=m=>{s.value&&(s.value.mode=m)},d=async(m,v={})=>{var n;await((n=P.value)==null?void 0:n.scrollToIndex(m,v))};return io(()=>{F(),l()}),ee(()=>e.tableCode,async()=>{var v;await p(o,$,e.tableCode,e.defaultMode),t("update:headers",A.value);const m=ht(((v=s.value)==null?void 0:v.sortBy)??null);M.isEqual(m,e.sortBy)||t("update:sortBy",m),t("load:configuration")},{immediate:!0}),ee(A,(m,v)=>{r.value&&!M.isEqual(m,v)&&t("update:headers",m)}),ee(()=>e.sortBy,m=>{s.value&&r.value&&!M.isEqual(ht(s.value.sortBy),m)&&(s.value.sortBy=m)}),ee(()=>s.value?{...s.value}:null,(m,v)=>{s.value&&v&&r.value&&E(l,e.debounceTime)},{deep:!0}),{props:e,tableUI:P,headers:A,actualMode:N,isConfiguring:q,virtualTableUIProps:K,virtualTableUIListeners:j,scrollToIndex:d,onUpdateMode:w}}});function ei(e,t,o,i,r,s){return e.isConfiguring?(_(),oe(Ja,{key:0})):(_(),oe(Ka,co({key:1,ref:"tableUI",headers:e.headers,items:e.props.items,mode:e.actualMode},e.virtualTableUIProps,uo(e.virtualTableUIListeners),{"onUpdate:mode":e.onUpdateMode}),no({_:2},[ja(e.$slots,(g,p)=>({name:p,fn:I($=>[lo(e.$slots,p,so(ro($)))])}))]),1040,["headers","items","mode","onUpdate:mode"]))}const ti=ut(_o,[["render",ei]]);function ai(e,t,o,i,r,s){return _(),oe(ti,{ref:"table",tableCode:e.props.tableCode,headersOptions:e.headersOptions,items:e.items,loading:e.loading,search:e.search,filters:e.filters,sortBy:e.sortBy,groupBy:e.props.groupBy,selectableGroups:e.selectableGroups,modelValue:e.props.modelValue,height:600,"onUpdate:headers":e.onHeaders,"onUpdate:search":e.onSearch,"onUpdate:filters":e.onFilters,"onUpdate:sortBy":e.onSortBy,"onUpdate:range":e.onRange,"onUpdate:modelValue":t[0]||(t[0]=g=>e.$emit("update:modelValue",g)),"onSelect:all":e.onSelectAll,"onClick:row":t[1]||(t[1]=g=>e.$emit("click:row",g)),"onLoad:configuration":e.onConfigured},null,8,["tableCode","headersOptions","items","loading","search","filters","sortBy","groupBy","selectableGroups","modelValue","onUpdate:headers","onUpdate:search","onUpdate:filters","onUpdate:sortBy","onUpdate:range","onSelect:all","onLoad:configuration"])}const oi=ut(zo,[["render",ai]]),ii=25,Rt={rows:300,duration:5e3},ni=1e3,li=({status:e,answer:t,duration:o})=>{switch(e){case"waiting":return"waiting";case"answered":return`${t} in ${o} ms`;case"failed":return`failed in ${o} ms`;case"cancelled":return`cancelled after ${o} ms`}},si=ct({name:"VirtualTableSimulator",components:{SimulatedDevicesList:oi},setup(){const{network:e,requests:t,restart:o,addDevices:i,renameDevice:r,createDevice:s,removeDevice:g}=Uo(),{scroll:p,stop:$}=Zo(k=>{var O;return(O=C.value)==null?void 0:O.scrollToIndex(k)}),C=H(null),E=H("client"),F=H(0),j=H(!1),P=H(0),K=Qo(),q=H(null),A=H(null),N=H([]),l=H("-"),w=H("-"),d=G(()=>{var k;return((k=A.value)==null?void 0:k.first)??0}),m=G(()=>F.value-1),v=G(()=>Math.floor(F.value/2)),n=G(()=>v.value+1),c=G(()=>N.value.length.toString()),b=G(()=>j.value?"loading":"ready"),x=G(()=>A.value?`${A.value.first+1} to ${A.value.end}`:"-"),f=G(()=>t.value.length.toString()),h=G(()=>t.value.filter(k=>k.status==="cancelled").length.toString()),V=G(()=>t.value.slice(0,ii).map(k=>({id:k.id,text:`GET ${k.label}: ${li(k)}`}))),W=(k,O)=>{$(),o(O),E.value=k,A.value=null,N.value=[],l.value="-",w.value="-",P.value++},U=k=>{var ie;const O=(ie=C.value)==null?void 0:ie.deviceAt(k);if(O){const Ze=r(O.id);Wo(Ze),w.value=`${O.label} renamed`}},te=k=>{var ie;const O=(ie=C.value)==null?void 0:ie.deviceAt(k);O&&(g(O.id),Ko(O.id),w.value=`${O.label} removed`)},X=G(()=>q.value!=null),B=()=>{q.value=q.value?null:{key:"modelLabel",order:"asc"}},D=()=>{P.value++},ae=()=>{const k=s();jo(k),w.value=`${k.label} created`},re=k=>{l.value=k.label},Je=k=>{e.value=k},Xe=async k=>{var O;$(),await((O=C.value)==null?void 0:O.scrollToIndex(k))},ve=()=>{p(d.value,d.value+Rt.rows,Rt.duration)},Ye=()=>{p(d.value,m.value,ni)},be=k=>{A.value=k},Qe=k=>{F.value=k},ce=k=>{j.value=k};return W("client",2e3),{network:e,list:C,loadMode:E,run:P,tableCode:K,groupBy:q,isGrouped:X,toggleGroup:B,comeBack:D,lastIndex:m,middleIndex:v,nextToMiddleIndex:n,selected:N,selectedCount:c,clickedRow:l,notification:w,tableState:b,renderedRows:x,requestsCount:f,cancelledCount:h,log:V,start:W,setNetwork:Je,addDevices:i,goTo:Xe,scrollDown:ve,dragToEnd:Ye,onRange:be,onRowsCount:Qe,onLoading:ce,onClickRow:re,renameAt:U,create:ae,removeAt:te}}});function ri(e,t,o,i,r,s){const g=wo("SimulatedDevicesList");return _(),oe(et,{gap:"16px"},{default:I(()=>[T(de,null,{default:I(()=>[T(L,{label:e.$tr("ui.simulator.front-mode","Front mode: 2,000 devices at once"),onClick:t[0]||(t[0]=p=>e.start("client",2e3))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.server-mode","Server mode: 50,000 devices by blocks"),onClick:t[1]||(t[1]=p=>e.start("server",5e4))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.server-mode-small","Server mode: 300 devices by blocks"),onClick:t[2]||(t[2]=p=>e.start("server",300))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.empty-list","Server mode: empty list"),onClick:t[3]||(t[3]=p=>e.start("server",0))},null,8,["label"])]),_:1}),T(de,null,{default:I(()=>[T(L,{label:e.$tr("ui.simulator.normal-network","Normal server (0.5 s)"),onClick:t[4]||(t[4]=p=>e.setNetwork("normal"))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.slow-network","Slow server (3 s)"),onClick:t[5]||(t[5]=p=>e.setNetwork("slow"))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.irregular-network","Irregular server (0.1 s or 1.5 s)"),onClick:t[6]||(t[6]=p=>e.setNetwork("irregular"))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.network-down","Server down"),onClick:t[7]||(t[7]=p=>e.setNetwork("down"))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.add-devices","Add 5 devices at the top"),onClick:t[8]||(t[8]=p=>e.addDevices(5))},null,8,["label"])]),_:1}),T(de,null,{default:I(()=>[T(L,{label:e.$tr("ui.simulator.first-row","Go to the first row"),onClick:t[9]||(t[9]=p=>e.goTo(0))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.middle-row","Go to the middle"),onClick:t[10]||(t[10]=p=>e.goTo(e.middleIndex))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.last-row","Go to the last row"),onClick:t[11]||(t[11]=p=>e.goTo(e.lastIndex))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.scroll-down","Scroll down 300 rows"),onClick:e.scrollDown},null,8,["label","onClick"]),T(L,{label:e.$tr("ui.simulator.drag-to-end","Drag the scrollbar to the end"),onClick:e.dragToEnd},null,8,["label","onClick"])]),_:1}),T(de,null,{default:I(()=>[T(L,{label:e.$tr("ui.simulator.rename-middle-row","Rename the middle row"),onClick:t[12]||(t[12]=p=>e.renameAt(e.middleIndex))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.remove-next-row","Remove the row after the middle"),onClick:t[13]||(t[13]=p=>e.removeAt(e.nextToMiddleIndex))},null,8,["label"]),T(L,{label:e.$tr("ui.simulator.create-device","Create a device"),onClick:e.create},null,8,["label","onClick"])]),_:1}),T(de,null,{default:I(()=>[e.isGrouped?(_(),oe(L,{key:0,label:e.$tr("ui.simulator.ungroup","Do not group"),onClick:e.toggleGroup},null,8,["label","onClick"])):(_(),oe(L,{key:1,label:e.$tr("ui.simulator.group-by-model","Group by model"),onClick:e.toggleGroup},null,8,["label","onClick"])),T(L,{label:e.$tr("ui.simulator.leave-and-come-back","Leave the list and come back"),onClick:e.comeBack},null,8,["label","onClick"])]),_:1}),T(de,{gap:"24px",wrap:!1},{default:I(()=>[(_(),oe(g,{ref:"list",key:e.run,modelValue:e.selected,"onUpdate:modelValue":t[14]||(t[14]=p=>e.selected=p),tableCode:e.tableCode,loadMode:e.loadMode,groupBy:e.groupBy,"onUpdate:range":e.onRange,"onUpdate:rowsCount":e.onRowsCount,"onUpdate:loading":e.onLoading,"onClick:row":e.onClickRow},null,8,["modelValue","tableCode","loadMode","groupBy","onUpdate:range","onUpdate:rowsCount","onUpdate:loading","onClick:row"])),T(et,{width:"220px"},{default:I(()=>[T(z,null,{default:I(()=>[Q(Z(e.$tr("ui.simulator.network","Server: {0}",e.network)),1)]),_:1}),T(z,null,{default:I(()=>[Q(Z(e.$tr("ui.simulator.table-state","Table: {0}",e.tableState)),1)]),_:1}),T(z,null,{default:I(()=>[Q(Z(e.$tr("ui.simulator.rendered-rows","Rendered rows: {0}",e.renderedRows)),1)]),_:1}),T(z,null,{default:I(()=>[Q(Z(e.$tr("ui.simulator.requests","Requests: {0}",e.requestsCount)),1)]),_:1}),T(z,null,{default:I(()=>[Q(Z(e.$tr("ui.simulator.cancelled-requests","Cancelled: {0}",e.cancelledCount)),1)]),_:1}),T(z,null,{default:I(()=>[Q(Z(e.$tr("ui.simulator.selected","Selected: {0}",e.selectedCount)),1)]),_:1}),T(z,null,{default:I(()=>[Q(Z(e.$tr("ui.simulator.clicked-row","Clicked row: {0}",e.clickedRow)),1)]),_:1}),T(z,null,{default:I(()=>[Q(Z(e.$tr("ui.simulator.notification","Notification: {0}",e.notification)),1)]),_:1}),T(et,{role:"log"},{default:I(()=>[(_(!0),mo(vo,null,ja(e.log,p=>(_(),oe(z,{key:p.id,lineClamp:3},{default:I(()=>[Q(Z(p.text),1)]),_:2},1024))),128))]),_:1})]),_:1})]),_:1})]),_:1})}const ci=ut(si,[["render",ri]]);po();const{expect:a,screen:pe,waitFor:u,within:rt}=__STORYBOOK_MODULE_TEST__,Nn={title:"Tests/VirtualTable/Simulator",component:ci,tags:["!autodocs","!manifest"]},mt=e=>Math.floor(yo(e).scrollHeight/40),Za=()=>new Promise(e=>requestAnimationFrame(e)),R=(e,t,o)=>t.click(e.getByRole("button",{name:o})),Y=async(e,t)=>{const o=e.getByRole("log");await R(e,t,"Server mode: 50,000 devices by blocks"),await u(()=>a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),{timeout:5e3}),await u(()=>a(o).toHaveTextContent("GET /count: 50000"),{timeout:5e3})},vt=async(e,t,o,i)=>{await R(e,t,`Filter ${o}`),await t.click(await nt(await pe.findByRole("menuitemcheckbox",{name:i}))),await t.keyboard("{Escape}")},We=e=>e.queryAllByText(/^Device \d+$/).map(t=>{var o,i;return{row:Number((o=t.closest("[role=row]"))==null?void 0:o.getAttribute("aria-rowindex"))-1,label:((i=t.textContent)==null?void 0:i.trim())??""}}),ge={},fe={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table");await a(o).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull();const i=await e.findByText("Device 1");await a(o).toHaveAttribute("aria-busy","false"),await a(o).toHaveAttribute("aria-rowcount","2001"),await a(e.getAllByRole("row").length).toBeLessThan(60),await a(mt(i)).toBe(2001),await t.click(e.getByRole("button",{name:"Go to the last row"})),await a(await e.findByText("Device 2000")).toBeVisible(),await a(e.queryByText("Device 1")).toBeNull(),await a(e.getByText("Requests: 1")).toBeVisible(),await a(e.getByRole("log")).toHaveTextContent("GET everything: 2000 rows"),await a(e.getByRole("log")).not.toHaveTextContent("GET /models")}},xe={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"}));const i=await e.findByText("Device 1");await a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),await a(o).toHaveTextContent("GET /count: waiting"),await u(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","50001")),await a(mt(i)).toBe(50001),await t.click(e.getByRole("button",{name:"Go to the last row"})),await u(()=>a(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0)),await u(()=>a(o).toHaveTextContent("GET ?skip=49800&take=200: waiting")),await a(await e.findByText("Device 50000")).toBeVisible(),await a(e.queryAllByRole("row",{busy:!0})).toEqual([]),await a(e.getByText("Requests: 4")).toBeVisible(),await t.click(e.getByRole("button",{name:"Go to the first row"})),await a(await e.findByText("Device 1")).toBeVisible(),await a(e.getByText("Requests: 4")).toBeVisible()}},Te={play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"})),await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Scroll down 300 rows"}));let o=0;for(;!e.queryByText("Device 301");)o+=e.queryAllByRole("row",{busy:!0}).length,await Za();await a(o).toBe(0),await u(()=>a(e.getByText("Requests: 6")).toBeVisible()),await a(e.getByRole("log")).toHaveTextContent("GET ?skip=400&take=100")}},ke={play:async({canvas:e,userEvent:t})=>{var i;await Y(e,t),await t.click(e.getByRole("button",{name:"Drag the scrollbar to the end"})),await a(await e.findByText("Device 50000",{},{timeout:5e3})).toBeVisible();const o=(i=e.getByText(/^Requests: /).textContent)==null?void 0:i.replace(/\D/g,"");await a(Number(o)).toBeLessThan(12)}},he={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await Y(e,t),await R(e,t,"Slow server (3 s)"),await R(e,t,"Go to the middle"),await u(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: waiting")),await R(e,t,"Go to the last row"),await u(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: cancelled")),await a(await e.findByText("Device 50000",{},{timeout:8e3})).toBeVisible(),await a(e.getByText("Cancelled: 1")).toBeVisible(),await a(e.getByText("Requests: 5")).toBeVisible()}},Re={play:async({canvas:e,userEvent:t})=>{await Y(e,t),await R(e,t,"Irregular server (0.1 s or 1.5 s)"),await R(e,t,"Go to the middle"),await e.findByText("Device 25001",{},{timeout:5e3}),await u(()=>a(e.queryAllByRole("row",{busy:!0})).toEqual([]),{timeout:5e3});const o=We(e);await a(o.length).toBeGreaterThan(10),await a(o.map(({label:i})=>i)).toEqual(o.map(({row:i})=>`Device ${i}`))}},De={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await Y(e,t),await R(e,t,"Server down"),await R(e,t,"Go to the middle"),await u(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: failed"),{timeout:5e3}),await a(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0),await a(e.getByText("Requests: 4")).toBeVisible(),await R(e,t,"Go to the first row"),await a(await e.findByText("Device 1")).toBeVisible(),await R(e,t,"Normal server (0.5 s)"),await R(e,t,"Go to the middle"),await a(await e.findByText("Device 25001",{},{timeout:5e3})).toBeVisible()}},Se={play:async({canvas:e,userEvent:t})=>{await Y(e,t),await R(e,t,"Add 5 devices at the top"),await R(e,t,"Scroll down 300 rows");const o=()=>We(e).filter(({row:r,label:s})=>s!==`Device ${r}`),i=[];for(;!e.queryByText("Device 301");)i.push(...o()),await Za();await a([...i,...o()]).toEqual([]),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","49996")}},Ce={play:async({canvas:e,userEvent:t})=>{await R(e,t,"Server mode: empty list"),await a(await e.findByRole("table")).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull(),await a(await e.findByText("No data")).toBeVisible(),await a(e.getByText("Requests: 3")).toBeVisible()}},Ee={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table");await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Go to the last row"})),await e.findByText("Device 2000"),await t.type(e.getByRole("textbox"),"Device 12"),await u(()=>a(o).toHaveAttribute("aria-rowcount","112")),await a(await e.findByText("Device 12")).toBeVisible();const i=e.getByRole("button",{name:"Label"});await t.click(i),await t.click(i),await u(()=>a(We(e).slice(0,3).map(({label:s})=>s)).toEqual(["Device 1299","Device 1298","Device 1297"])),await vt(e,t,"Manufacturer","DCorp"),await u(()=>a(o).toHaveAttribute("aria-rowcount","40")),await a(We(e).slice(0,3).map(({label:s})=>s)).toEqual(["Device 1299","Device 1296","Device 1293"]),await R(e,t,"Filter Model");const r=await pe.findByRole("dialog",{name:"Model"});await u(()=>a(rt(r).getByRole("menuitemcheckbox",{name:"Model 1"})).toBeVisible()),await a(rt(r).getByRole("menuitemcheckbox",{name:"Model 2"})).toBeVisible(),await t.keyboard("{Escape}"),await a(e.getByText("Requests: 1")).toBeVisible()}},Ve={play:async({canvas:e,userEvent:t})=>{var s;const o=e.getByRole("log");await Y(e,t);const i=e.getByRole("table");await t.click(e.getByRole("button",{name:"Go to the middle"})),await e.findByText("Device 25001",{},{timeout:5e3}),await t.type(e.getByRole("textbox"),"Device 12"),await a(await e.findByText("Device 1")).toBeVisible(),await a(i).toHaveAttribute("aria-busy","false"),await a(o).not.toHaveTextContent("search="),await u(()=>a(o).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: waiting"),{timeout:5e3}),await a(i).toHaveAttribute("aria-busy","true"),await a(e.getByText("Device 1")).toBeVisible(),await u(()=>a(o).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: 200 rows"),{timeout:5e3}),await u(()=>a(o).toHaveTextContent("GET /count?search=Device+12: 1111"),{timeout:5e3}),await u(()=>a(i).toHaveAttribute("aria-rowcount","1112")),await a(i).toHaveAttribute("aria-busy","false");const r=await e.findByText("Device 12");await a(r).toBeVisible(),await a(mt(r)).toBe(1112),await a((s=o.textContent)==null?void 0:s.match(/search=/g)).toHaveLength(2)}},Ae={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await Y(e,t),await t.type(e.getByRole("textbox"),"Pump"),await a(e.queryByText("No data")).toBeNull(),await u(()=>a(o).toHaveTextContent("GET ?search=Pump&skip=0&take=200: 0 rows"),{timeout:5e3}),await a(await e.findByText("No data")).toBeVisible()}},Ge={play:async({canvas:e,userEvent:t})=>{var s;const o=e.getByRole("log");await Y(e,t);const i=e.getByRole("table");await t.click(e.getByRole("button",{name:"Go to the middle"})),await e.findByText("Device 25001",{},{timeout:5e3});const r=e.getByRole("button",{name:"Label"});await t.click(r),await t.click(r),await u(()=>a(o).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await a(await e.findByText("Device 50000")).toBeVisible(),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","descending"),await a((s=o.textContent)==null?void 0:s.match(/GET \/count/g)).toHaveLength(1),await vt(e,t,"Model","Model 1"),await u(()=>a(o).toHaveTextContent("GET ?modelsIds[0]=1&sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await u(()=>a(o).toHaveTextContent("GET /count?modelsIds[0]=1: 25000"),{timeout:5e3}),await u(()=>a(i).toHaveAttribute("aria-rowcount","25001")),await a(await e.findByText("Device 49999")).toBeVisible()}},Fe={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Slow server (3 s)"})),await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"})),await u(()=>a(o).toHaveTextContent("GET ?skip=0&take=200: waiting"),{timeout:5e3});const i=e.getByRole("table");await t.type(e.getByRole("textbox"),"Device 12"),await u(()=>a(o).toHaveTextContent("GET /count: 50000"),{timeout:8e3}),await a(i).not.toHaveAttribute("aria-rowcount","50001"),await u(()=>a(o).toHaveTextContent("GET /count?search=Device+12: 1111"),{timeout:12e3}),await u(()=>a(i).toHaveAttribute("aria-rowcount","1112"))}},se=e=>me(e.getAllByRole("columnheader")[0]),He={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await t.click(se(e)),await a(e.getByText("Selected: 0")).toBeVisible(),await t.hover(se(e)),await u(()=>a(pe.getByText("Select all is limited to 500 elements")).toBeVisible()),await t.type(e.getByRole("textbox"),"Device 12"),await u(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","112")),await t.click(se(e)),await a(await e.findByText("Selected: 111")).toBeVisible(),await a(e.getByText(/all elements are selected/)).toBeVisible(),await a(Ke(se(e))).toBe("checked")}},qe={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 300 devices by blocks"})),await u(()=>a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),{timeout:5e3}),await u(()=>a(o).toHaveTextContent("GET /count: 300"),{timeout:5e3}),await t.click(se(e)),await u(()=>a(o).toHaveTextContent("GET ?skip=200&take=100: 100 rows"),{timeout:5e3}),await a(await e.findByText("Selected: 300")).toBeVisible(),await a(e.getByText(/all elements are selected/)).toBeVisible(),await a(Ke(se(e))).toBe("checked"),await Y(e,t),await t.click(se(e)),await a(e.getByText("Selected: 0")).toBeVisible(),await a(e.getByText("Requests: 3")).toBeVisible()}},Le={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Go to the middle"}));const o=(await e.findByText("Device 1003")).closest("[role=row]");await t.click(me(o)),await a(e.getByText("Selected: 1")).toBeVisible(),await t.click(e.getByRole("button",{name:"Rename the middle row"})),await a(await e.findByText("Device 1001 (renamed)")).toBeVisible(),await a(e.getByText("Notification: Device 1001 renamed")).toBeVisible(),await t.click(e.getByRole("button",{name:"Remove the row after the middle"})),await u(()=>a(e.queryByText("Device 1002")).toBeNull()),await a(e.getByText("Notification: Device 1002 removed")).toBeVisible(),await a(e.queryByText("Device 1")).toBeNull(),await a(e.getByText("Device 1001 (renamed)")).toBeVisible(),await a(Ke(me(e.getByText("Device 1003").closest("[role=row]")))).toBe("checked"),await a(e.getByText("Selected: 1")).toBeVisible(),await a(e.getByText("Requests: 1")).toBeVisible()}},Me={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 300 devices by blocks"})),await u(()=>a(o).toHaveTextContent("GET /count: 300"),{timeout:5e3}),await t.click(e.getByRole("button",{name:"Go to the middle"}));const i=(await e.findByText("Device 153",{},{timeout:5e3})).closest("[role=row]");await u(()=>a(o).toHaveTextContent("GET ?skip=200&take=100: 100 rows"),{timeout:5e3}),await t.click(me(i)),await a(e.getByText("Selected: 1")).toBeVisible();const r=e.getByText(/^Requests: /).textContent;await t.click(e.getByRole("button",{name:"Rename the middle row"})),await a(await e.findByText("Device 151 (renamed)")).toBeVisible(),await t.click(e.getByRole("button",{name:"Remove the row after the middle"})),await u(()=>a(e.queryByText("Device 152")).toBeNull()),await a(e.getByText("Notification: Device 152 removed")).toBeVisible(),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","300"),await t.click(e.getByRole("button",{name:"Create a device"})),await a(e.getByText("Notification: New device 1 created")).toBeVisible(),await u(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","301")),await a(e.queryByText("Device 1")).toBeNull(),await a(Ke(me(e.getByText("Device 153").closest("[role=row]")))).toBe("checked"),await a(e.getByText("Selected: 1")).toBeVisible(),await a(e.getByText(/^Requests: /)).toHaveTextContent(r)}},ui=(e,t)=>e.getAllByRole("columnheader").find(o=>{var i;return((i=o.textContent)==null?void 0:i.trim())===t}),$e={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1");const o=e.getByRole("button",{name:"Label"});await t.click(o),await t.click(o),await a(await e.findByText("Device 2000")).toBeVisible(),await R(e,t,"Leave the list and come back"),await a(await e.findByText("Device 2000")).toBeVisible(),await a(ui(e,"Label")).toHaveAttribute("aria-sort","descending");const i=e.getByRole("log");await R(e,t,"Server mode: 300 devices by blocks"),await u(()=>a(i).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await a(i).not.toHaveTextContent("GET ?skip=0&take=200"),await a(await e.findByText("Device 300")).toBeVisible()}},Ne={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table"),i=()=>Number(o.getAttribute("aria-rowcount"));await e.findByText("Device 1"),await vt(e,t,"Manufacturer","DCorp"),await u(()=>a(i()).toBeLessThan(2001));const r=i();await a(e.getByRole("button",{name:"Remove DCorp"})).toBeVisible(),await t.click(e.getByRole("button",{name:/^Filter( \d+)?$/})),await t.click(await nt(rt(await pe.findByRole("dialog",{name:"Filter the content"})).getByRole("button",{name:/^Model/}))),await t.click(await nt(await pe.findByRole("menuitemcheckbox",{name:"Model 1"}))),await t.keyboard("{Escape}"),await u(()=>a(i()).toBeLessThan(r)),await R(e,t,"Remove DCorp"),await u(()=>a(o).toHaveAttribute("aria-rowcount","1001")),await R(e,t,"Clear filters"),await u(()=>a(o).toHaveAttribute("aria-rowcount","2001")),await a(e.getByText("Requests: 1")).toBeVisible()}},Pe=e=>e.getAllByRole("row").slice(1).map(t=>{var o;return(o=(t.querySelectorAll("[role=cell]")[1]??t).textContent)==null?void 0:o.trim()}),Ie={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table");await e.findByText("Device 1"),await R(e,t,"Group by model"),await u(()=>a(Pe(e).slice(0,3)).toEqual(["Model 1","Device 1","Device 3"])),await a(o).toHaveAttribute("aria-rowcount","2003");const i=e.getByRole("button",{name:"Label"});await t.click(i),await t.click(i),await u(()=>a(Pe(e).slice(0,3)).toEqual(["Model 1","Device 1999","Device 1997"])),await t.click(me(e.getAllByRole("row")[1])),await a(await e.findByText("Selected: 1000")).toBeVisible(),await R(e,t,"Go to the last row"),await a(await e.findByText("Device 2")).toBeVisible(),await a(Pe(e)).toContain("Device 2"),await a(e.getByText("Requests: 1")).toBeVisible()}},Oe={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await R(e,t,"Server mode: 300 devices by blocks"),await u(()=>a(o).toHaveTextContent("GET /count: 300"),{timeout:5e3}),await R(e,t,"Group by model"),await u(()=>a(o).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortDesc[0]=false&skip=0&take=200: 200 rows"),{timeout:5e3}),await u(()=>a(Pe(e).slice(0,3)).toEqual(["Model 1","Device 1","Device 3"])),await a(e.getAllByRole("row")[1].querySelector(".fs-checkbox")).toBeNull();const i=e.getByRole("button",{name:"Label"});await t.click(i),await u(()=>a(o).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortBy[1]=label&sortDesc[0]=false&sortDesc[1]=false&skip=0&take=200: 200 rows"),{timeout:5e3}),await R(e,t,"Go to the last row"),await a(await e.findByText("Device 300",{},{timeout:5e3})).toBeVisible(),await u(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","303"))}},Ue={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await R(e,t,"Tiles"),await a(e.queryByRole("table")).toBeNull(),await a(await e.findByText("Device 1")).toBeVisible(),await R(e,t,"Go to the last row"),await a(await e.findByText("Device 2000")).toBeVisible(),await a(e.queryByText("Device 1")).toBeNull();const o=e.getByRole("log");await Y(e,t),await a(await e.findByText("Device 1",{},{timeout:5e3})).toBeVisible(),await a(e.queryByRole("table")).toBeNull(),await R(e,t,"Go to the middle"),await a(await e.findByText("Device 25001",{},{timeout:5e3})).toBeVisible(),await a(o).toHaveTextContent(/GET \?skip=24\d+&take=\d+: \d+ rows/)}},In=["Simulator","FrontMode","ServerMode","ServerReading","ServerDrag","ServerSlow","ServerIrregular","ServerDown","ServerListChanges","ServerEmpty","FrontSearchSortAndFilters","ServerSearch","ServerSearchWithoutResult","ServerSortAndFilters","ServerIgnoresFormerResponses","FrontSelectAll","ServerSelectAll","FrontNotifications","ServerNotifications","SavedConfiguration","FilterMenus","FrontGroups","ServerGroups","Tiles"];var Dt,St,Ct;ge.parameters={...ge.parameters,docs:{...(Dt=ge.parameters)==null?void 0:Dt.docs,source:{originalSource:"{}",...(Ct=(St=ge.parameters)==null?void 0:St.docs)==null?void 0:Ct.source}}};var Et,Vt,At;fe.parameters={...fe.parameters,docs:{...(Et=fe.parameters)==null?void 0:Et.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    // La table attend d'abord ses réglages.
    const table = await canvas.findByRole("table");
    // La réponse n'est pas arrivée : la table se charge, elle n'annonce pas une liste vide.
    await expect(table).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();

    // Toute la liste est là, mais seules les lignes visibles sont rendues.
    const firstRow = await canvas.findByText("Device 1");
    await expect(table).toHaveAttribute("aria-busy", "false");
    await expect(table).toHaveAttribute("aria-rowcount", "2001");
    await expect(canvas.getAllByRole("row").length).toBeLessThan(60);
    await expect(scrollableRows(firstRow)).toBe(2001);

    await userEvent.click(canvas.getByRole("button", { name: "Go to the last row" }));
    await expect(await canvas.findByText("Device 2000")).toBeVisible();
    await expect(canvas.queryByText("Device 1")).toBeNull();

    // Une seule requête, sans bloc, quel que soit le défilement. Les modèles du filtre sont lus dans les équipements reçus :
    // la liste ne les demande pas (D23).
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
    await expect(canvas.getByRole("log")).toHaveTextContent("GET everything: 2000 rows");
    await expect(canvas.getByRole("log")).not.toHaveTextContent("GET /models");
  }
}`,...(At=(Vt=fe.parameters)==null?void 0:Vt.docs)==null?void 0:At.source}}};var Gt,Ft,Ht;xe.parameters={...xe.parameters,docs:{...(Gt=xe.parameters)==null?void 0:Gt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");

    // À l'ouverture : les lignes visibles et les suivantes, en avance. Elles n'attendent pas le total, qui donne sa taille
    // à la barre de défilement.
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    const firstRow = await canvas.findByText("Device 1");
    await expect(log).toHaveTextContent("GET ?skip=0&take=200: 200 rows");
    await expect(log).toHaveTextContent("GET /count: waiting");
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "50001"));
    await expect(scrollableRows(firstRow)).toBe(50001);

    // À la fin : une seule requête, pour les dernières lignes et celles d'avant. Elles ont déjà leur place, et s'affichent
    // à la réponse.
    await userEvent.click(canvas.getByRole("button", { name: "Go to the last row" }));
    await waitFor(() => expect(canvas.getAllByRole("row", { busy: true }).length).toBeGreaterThan(0));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=49800&take=200: waiting"));
    await expect(await canvas.findByText("Device 50000")).toBeVisible();
    await expect(canvas.queryAllByRole("row", { busy: true })).toEqual([]);
    await expect(canvas.getByText("Requests: 4")).toBeVisible();

    // De retour en haut, les premières lignes sont toujours là : rien n'est redemandé.
    await userEvent.click(canvas.getByRole("button", { name: "Go to the first row" }));
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.getByText("Requests: 4")).toBeVisible();
  }
}`,...(Ht=(Ft=xe.parameters)==null?void 0:Ft.docs)==null?void 0:Ht.source}}};var qt,Lt,Mt;Te.parameters={...Te.parameters,docs:{...(qt=Te.parameters)==null?void 0:qt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    await canvas.findByText("Device 1");

    await userEvent.click(canvas.getByRole("button", { name: "Scroll down 300 rows" }));
    let emptyRows = 0;
    while (!canvas.queryByText("Device 301")) {
      emptyRows += canvas.queryAllByRole("row", { busy: true }).length;
      await nextFrame();
    }
    await expect(emptyRows).toBe(0);
    // Les deux de l'ouverture et celle des modèles, puis une tous les cent lignes, en avance.
    await waitFor(() => expect(canvas.getByText("Requests: 6")).toBeVisible());
    await expect(canvas.getByRole("log")).toHaveTextContent("GET ?skip=400&take=100");
  }
}`,...(Mt=(Lt=Te.parameters)==null?void 0:Lt.docs)==null?void 0:Mt.source}}};var $t,Nt,It;ke.parameters={...ke.parameters,docs:{...($t=ke.parameters)==null?void 0:$t.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Drag the scrollbar to the end" }));
    await expect(await canvas.findByText("Device 50000", {}, { timeout: 5000 })).toBeVisible();
    const requests = canvas.getByText(/^Requests: /).textContent?.replace(/\\D/g, "");
    await expect(Number(requests)).toBeLessThan(12);
  }
}`,...(It=(Nt=ke.parameters)==null?void 0:Nt.docs)==null?void 0:It.source}}};var Ot,Ut,Pt;he.parameters={...he.parameters,docs:{...(Ot=he.parameters)==null?void 0:Ot.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Slow server (3 s)");
    await clickOn(canvas, userEvent, "Go to the middle");
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=24800&take=400: waiting"));

    await clickOn(canvas, userEvent, "Go to the last row");
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=24800&take=400: cancelled"));
    await expect(await canvas.findByText("Device 50000", {}, { timeout: 8000 })).toBeVisible();
    await expect(canvas.getByText("Cancelled: 1")).toBeVisible();
    await expect(canvas.getByText("Requests: 5")).toBeVisible();
  }
}`,...(Pt=(Ut=he.parameters)==null?void 0:Ut.docs)==null?void 0:Pt.source}}};var jt,Wt,Kt;Re.parameters={...Re.parameters,docs:{...(jt=Re.parameters)==null?void 0:jt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Irregular server (0.1 s or 1.5 s)");
    await clickOn(canvas, userEvent, "Go to the middle");
    await canvas.findByText("Device 25001", {}, { timeout: 5000 });
    await waitFor(() => expect(canvas.queryAllByRole("row", { busy: true })).toEqual([]), { timeout: 5000 });

    const shown = shownDevices(canvas);
    await expect(shown.length).toBeGreaterThan(10);
    await expect(shown.map(({ label }) => label)).toEqual(shown.map(({ row }) => \`Device \${row}\`));
  }
}`,...(Kt=(Wt=Re.parameters)==null?void 0:Wt.docs)==null?void 0:Kt.source}}};var Jt,Xt,Yt;De.parameters={...De.parameters,docs:{...(Jt=De.parameters)==null?void 0:Jt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Server down");
    await clickOn(canvas, userEvent, "Go to the middle");
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=24800&take=400: failed"), { timeout: 5000 });
    await expect(canvas.getAllByRole("row", { busy: true }).length).toBeGreaterThan(0);
    await expect(canvas.getByText("Requests: 4")).toBeVisible();

    // Celles déjà reçues s'affichent toujours.
    await clickOn(canvas, userEvent, "Go to the first row");
    await expect(await canvas.findByText("Device 1")).toBeVisible();

    await clickOn(canvas, userEvent, "Normal server (0.5 s)");
    await clickOn(canvas, userEvent, "Go to the middle");
    await expect(await canvas.findByText("Device 25001", {}, { timeout: 5000 })).toBeVisible();
  }
}`,...(Yt=(Xt=De.parameters)==null?void 0:Xt.docs)==null?void 0:Yt.source}}};var Qt,Zt,zt;Se.parameters={...Se.parameters,docs:{...(Qt=Se.parameters)==null?void 0:Qt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Add 5 devices at the top");
    await clickOn(canvas, userEvent, "Scroll down 300 rows");

    // Image par image, chaque ligne affiche l'équipement de son rang : une ligne répétée ou sautée décalerait toutes les
    // suivantes.
    const misplacedRows = () => shownDevices(canvas).filter(({ row, label }) => label !== \`Device \${row}\`);
    const misplaced: ReturnType<typeof shownDevices> = [];
    while (!canvas.queryByText("Device 301")) {
      misplaced.push(...misplacedRows());
      await nextFrame();
    }
    await expect([...misplaced, ...misplacedRows()]).toEqual([]);
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "49996");
  }
}`,...(zt=(Zt=Se.parameters)==null?void 0:Zt.docs)==null?void 0:zt.source}}};var _t,ea,ta;Ce.parameters={...Ce.parameters,docs:{...(_t=Ce.parameters)==null?void 0:_t.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await clickOn(canvas, userEvent, "Server mode: empty list");
    await expect(await canvas.findByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
    await expect(await canvas.findByText("No data")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
  }
}`,...(ta=(ea=Ce.parameters)==null?void 0:ea.docs)==null?void 0:ta.source}}};var aa,oa,ia;Ee.parameters={...Ee.parameters,docs:{...(aa=Ee.parameters)==null?void 0:aa.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const table = await canvas.findByRole("table");
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the last row" }));
    await canvas.findByText("Device 2000");

    // « Device 12 », de 120 à 129 et de 1200 à 1299.
    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "112"));
    await expect(await canvas.findByText("Device 12")).toBeVisible();

    // Décroissant, dans l'ordre naturel : 1299 avant 129.
    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(shownDevices(canvas).slice(0, 3).map(({ label }) => label)).toEqual(["Device 1299", "Device 1298", "Device 1297"]));

    await checkInFilter(canvas, userEvent, "Manufacturer", "DCorp");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "40"));
    await expect(shownDevices(canvas).slice(0, 3).map(({ label }) => label)).toEqual(["Device 1299", "Device 1296", "Device 1293"]);

    // Le filtre des modèles propose ceux des équipements reçus, sans requête de plus (D23).
    await clickOn(canvas, userEvent, "Filter Model");
    const modelFilter = await screen.findByRole("dialog", { name: "Model" });
    await waitFor(() => expect(within(modelFilter).getByRole("menuitemcheckbox", { name: "Model 1" })).toBeVisible());
    await expect(within(modelFilter).getByRole("menuitemcheckbox", { name: "Model 2" })).toBeVisible();
    await userEvent.keyboard("{Escape}");

    // Les équipements, chargés à l'ouverture : rien d'autre.
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
}`,...(ia=(oa=Ee.parameters)==null?void 0:oa.docs)==null?void 0:ia.source}}};var na,la,sa;Ve.parameters={...Ve.parameters,docs:{...(na=Ve.parameters)==null?void 0:na.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    const table = canvas.getByRole("table");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    await canvas.findByText("Device 25001", {}, { timeout: 5000 });

    // Pendant la frappe, rien ne part : la table revient en haut de la liste d'avant, qui ne charge rien.
    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(table).toHaveAttribute("aria-busy", "false");
    await expect(log).not.toHaveTextContent("search=");

    // La recherche part : la liste d'avant reste affichée, et la table est en chargement jusqu'aux premières lignes trouvées.
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: waiting"), { timeout: 5000 });
    await expect(table).toHaveAttribute("aria-busy", "true");
    await expect(canvas.getByText("Device 1")).toBeVisible();
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count?search=Device+12: 1111"), { timeout: 5000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "1112"));
    await expect(table).toHaveAttribute("aria-busy", "false");
    const firstRow = await canvas.findByText("Device 12");
    await expect(firstRow).toBeVisible();
    await expect(scrollableRows(firstRow)).toBe(1112);
    // Une seule recherche pour toute la frappe : ses lignes et leur nombre.
    await expect(log.textContent?.match(/search=/g)).toHaveLength(2);
  }
}`,...(sa=(la=Ve.parameters)==null?void 0:la.docs)==null?void 0:sa.source}}};var ra,ca,ua;Ae.parameters={...Ae.parameters,docs:{...(ra=Ae.parameters)==null?void 0:ra.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);

    await userEvent.type(canvas.getByRole("textbox"), "Pump");
    await expect(canvas.queryByText("No data")).toBeNull();
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Pump&skip=0&take=200: 0 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("No data")).toBeVisible();
  }
}`,...(ua=(ca=Ae.parameters)==null?void 0:ca.docs)==null?void 0:ua.source}}};var da,wa,ma;Ge.parameters={...Ge.parameters,docs:{...(da=Ge.parameters)==null?void 0:da.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    const table = canvas.getByRole("table");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    await canvas.findByText("Device 25001", {}, { timeout: 5000 });

    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("Device 50000")).toBeVisible();
    await expect(canvas.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort", "descending");
    await expect(log.textContent?.match(/GET \\/count/g)).toHaveLength(1);

    await checkInFilter(canvas, userEvent, "Model", "Model 1");
    await waitFor(() => expect(log).toHaveTextContent("GET ?modelsIds[0]=1&sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count?modelsIds[0]=1: 25000"), { timeout: 5000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "25001"));
    await expect(await canvas.findByText("Device 49999")).toBeVisible();
  }
}`,...(ma=(wa=Ge.parameters)==null?void 0:wa.docs)==null?void 0:ma.source}}};var va,pa,ya;Fe.parameters={...Fe.parameters,docs:{...(va=Fe.parameters)==null?void 0:va.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Slow server (3 s)" }));
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    // La recherche part pendant que les premières lignes et le total de l'ouverture sont en route.
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=0&take=200: waiting"), { timeout: 5000 });
    const table = canvas.getByRole("table");

    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 50000"), { timeout: 8000 });
    await expect(table).not.toHaveAttribute("aria-rowcount", "50001");

    await waitFor(() => expect(log).toHaveTextContent("GET /count?search=Device+12: 1111"), { timeout: 12000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "1112"));
  }
}`,...(ya=(pa=Fe.parameters)==null?void 0:pa.docs)==null?void 0:ya.source}}};var ba,Ba,ga;He.parameters={...He.parameters,docs:{...(ba=He.parameters)==null?void 0:ba.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(selectAllCheckbox(canvas));
    await expect(canvas.getByText("Selected: 0")).toBeVisible();
    await userEvent.hover(selectAllCheckbox(canvas));
    await waitFor(() => expect(screen.getByText("Select all is limited to 500 elements")).toBeVisible());

    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "112"));
    await userEvent.click(selectAllCheckbox(canvas));
    await expect(await canvas.findByText("Selected: 111")).toBeVisible();
    await expect(canvas.getByText(/all elements are selected/)).toBeVisible();
    await expect(checkboxState(selectAllCheckbox(canvas))).toBe("checked");
  }
}`,...(ga=(Ba=He.parameters)==null?void 0:Ba.docs)==null?void 0:ga.source}}};var fa,xa,Ta;qe.parameters={...qe.parameters,docs:{...(fa=qe.parameters)==null?void 0:fa.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 300 devices by blocks" }));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 300"), { timeout: 5000 });

    await userEvent.click(selectAllCheckbox(canvas));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=200&take=100: 100 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("Selected: 300")).toBeVisible();
    await expect(canvas.getByText(/all elements are selected/)).toBeVisible();
    await expect(checkboxState(selectAllCheckbox(canvas))).toBe("checked");

    // Avec 50 000 lignes, la case ne fait rien.
    await openServerMode(canvas, userEvent);
    await userEvent.click(selectAllCheckbox(canvas));
    await expect(canvas.getByText("Selected: 0")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
  }
}`,...(Ta=(xa=qe.parameters)==null?void 0:xa.docs)==null?void 0:Ta.source}}};var ka,ha,Ra;Le.parameters={...Le.parameters,docs:{...(ka=Le.parameters)==null?void 0:ka.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    const selectedRow = (await canvas.findByText("Device 1003")).closest("[role=row]")!;
    await userEvent.click(checkboxOf(selectedRow));
    await expect(canvas.getByText("Selected: 1")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Rename the middle row" }));
    await expect(await canvas.findByText("Device 1001 (renamed)")).toBeVisible();
    await expect(canvas.getByText("Notification: Device 1001 renamed")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Remove the row after the middle" }));
    await waitFor(() => expect(canvas.queryByText("Device 1002")).toBeNull());
    await expect(canvas.getByText("Notification: Device 1002 removed")).toBeVisible();

    await expect(canvas.queryByText("Device 1")).toBeNull();
    await expect(canvas.getByText("Device 1001 (renamed)")).toBeVisible();
    await expect(checkboxState(checkboxOf(canvas.getByText("Device 1003").closest("[role=row]")!))).toBe("checked");
    await expect(canvas.getByText("Selected: 1")).toBeVisible();
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
}`,...(Ra=(ha=Le.parameters)==null?void 0:ha.docs)==null?void 0:Ra.source}}};var Da,Sa,Ca;Me.parameters={...Me.parameters,docs:{...(Da=Me.parameters)==null?void 0:Da.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 300 devices by blocks" }));
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 300"), { timeout: 5000 });
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    const selectedRow = (await canvas.findByText("Device 153", {}, { timeout: 5000 })).closest("[role=row]")!;
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=200&take=100: 100 rows"), { timeout: 5000 });
    await userEvent.click(checkboxOf(selectedRow));
    await expect(canvas.getByText("Selected: 1")).toBeVisible();
    const requests = canvas.getByText(/^Requests: /).textContent;

    await userEvent.click(canvas.getByRole("button", { name: "Rename the middle row" }));
    await expect(await canvas.findByText("Device 151 (renamed)")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Remove the row after the middle" }));
    await waitFor(() => expect(canvas.queryByText("Device 152")).toBeNull());
    await expect(canvas.getByText("Notification: Device 152 removed")).toBeVisible();
    // 299 équipements, et l'en-tête : la table du mode serveur est une autre que celle de l'ouverture.
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "300");

    // Un équipement créé apparaît une fois, rangé parmi les lignes reçues.
    await userEvent.click(canvas.getByRole("button", { name: "Create a device" }));
    await expect(canvas.getByText("Notification: New device 1 created")).toBeVisible();
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "301"));

    await expect(canvas.queryByText("Device 1")).toBeNull();
    await expect(checkboxState(checkboxOf(canvas.getByText("Device 153").closest("[role=row]")!))).toBe("checked");
    await expect(canvas.getByText("Selected: 1")).toBeVisible();
    await expect(canvas.getByText(/^Requests: /)).toHaveTextContent(requests!);
  }
}`,...(Ca=(Sa=Me.parameters)==null?void 0:Sa.docs)==null?void 0:Ca.source}}};var Ea,Va,Aa;$e.parameters={...$e.parameters,docs:{...(Ea=$e.parameters)==null?void 0:Ea.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await expect(await canvas.findByText("Device 2000")).toBeVisible();

    await clickOn(canvas, userEvent, "Leave the list and come back");
    await expect(await canvas.findByText("Device 2000")).toBeVisible();
    await expect(columnHeader(canvas, "Label")).toHaveAttribute("aria-sort", "descending");

    // Le mode serveur attend les réglages : sa première demande porte déjà le tri.
    const log = canvas.getByRole("log");
    await clickOn(canvas, userEvent, "Server mode: 300 devices by blocks");
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await expect(log).not.toHaveTextContent("GET ?skip=0&take=200");
    await expect(await canvas.findByText("Device 300")).toBeVisible();
  }
}`,...(Aa=(Va=$e.parameters)==null?void 0:Va.docs)==null?void 0:Aa.source}}};var Ga,Fa,Ha;Ne.parameters={...Ne.parameters,docs:{...(Ga=Ne.parameters)==null?void 0:Ga.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const table = await canvas.findByRole("table");
    const rowCount = () => Number(table.getAttribute("aria-rowcount"));
    await canvas.findByText("Device 1");
    await checkInFilter(canvas, userEvent, "Manufacturer", "DCorp");
    await waitFor(() => expect(rowCount()).toBeLessThan(2001));
    const dcorp = rowCount();
    await expect(canvas.getByRole("button", { name: "Remove DCorp" })).toBeVisible();

    // Le bouton « Filtrer » : les colonnes, puis les valeurs de l'une d'elles.
    await userEvent.click(canvas.getByRole("button", { name: /^Filter( \\d+)?$/ }));
    await userEvent.click(await untilClickable(within(await screen.findByRole("dialog", { name: "Filter the content" })).getByRole("button", { name: /^Model/ })));
    await userEvent.click(await untilClickable(await screen.findByRole("menuitemcheckbox", { name: "Model 1" })));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(rowCount()).toBeLessThan(dcorp));

    // Retirer DCorp garde Model 1, la moitié des équipements.
    await clickOn(canvas, userEvent, "Remove DCorp");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "1001"));
    await clickOn(canvas, userEvent, "Clear filters");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "2001"));
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
}`,...(Ha=(Fa=Ne.parameters)==null?void 0:Fa.docs)==null?void 0:Ha.source}}};var qa,La,Ma;Ie.parameters={...Ie.parameters,docs:{...(qa=Ie.parameters)==null?void 0:qa.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const table = await canvas.findByRole("table");
    await canvas.findByText("Device 1");
    await clickOn(canvas, userEvent, "Group by model");
    await waitFor(() => expect(firstCells(canvas).slice(0, 3)).toEqual(["Model 1", "Device 1", "Device 3"]));
    // Deux séparateurs de plus, et l'en-tête.
    await expect(table).toHaveAttribute("aria-rowcount", "2003");

    // Le tri de l'utilisateur s'applique dans chaque groupe.
    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(firstCells(canvas).slice(0, 3)).toEqual(["Model 1", "Device 1999", "Device 1997"]));

    await userEvent.click(checkboxOf(canvas.getAllByRole("row")[1]));
    await expect(await canvas.findByText("Selected: 1000")).toBeVisible();

    await clickOn(canvas, userEvent, "Go to the last row");
    await expect(await canvas.findByText("Device 2")).toBeVisible();
    await expect(firstCells(canvas)).toContain("Device 2");
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
}`,...(Ma=(La=Ie.parameters)==null?void 0:La.docs)==null?void 0:Ma.source}}};var $a,Na,Ia;Oe.parameters={...Oe.parameters,docs:{...($a=Oe.parameters)==null?void 0:$a.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await clickOn(canvas, userEvent, "Server mode: 300 devices by blocks");
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 300"), { timeout: 5000 });

    await clickOn(canvas, userEvent, "Group by model");
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortDesc[0]=false&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(firstCells(canvas).slice(0, 3)).toEqual(["Model 1", "Device 1", "Device 3"]));
    await expect(canvas.getAllByRole("row")[1].querySelector(".fs-checkbox")).toBeNull();

    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortBy[1]=label&sortDesc[0]=false&sortDesc[1]=false&skip=0&take=200: 200 rows"), { timeout: 5000 });

    await clickOn(canvas, userEvent, "Go to the last row");
    await expect(await canvas.findByText("Device 300", {}, { timeout: 5000 })).toBeVisible();
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "303"));
  }
}`,...(Ia=(Na=Oe.parameters)==null?void 0:Na.docs)==null?void 0:Ia.source}}};var Oa,Ua,Pa;Ue.parameters={...Ue.parameters,docs:{...(Oa=Ue.parameters)==null?void 0:Oa.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await clickOn(canvas, userEvent, "Tiles");
    await expect(canvas.queryByRole("table")).toBeNull();
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await clickOn(canvas, userEvent, "Go to the last row");
    await expect(await canvas.findByText("Device 2000")).toBeVisible();
    await expect(canvas.queryByText("Device 1")).toBeNull();

    // Le mode est enregistré : la liste du mode serveur s'ouvre en tuiles.
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    await expect(await canvas.findByText("Device 1", {}, { timeout: 5000 })).toBeVisible();
    await expect(canvas.queryByRole("table")).toBeNull();
    await clickOn(canvas, userEvent, "Go to the middle");
    await expect(await canvas.findByText("Device 25001", {}, { timeout: 5000 })).toBeVisible();
    await expect(log).toHaveTextContent(/GET \\?skip=24\\d+&take=\\d+: \\d+ rows/);
  }
}`,...(Pa=(Ua=Ue.parameters)==null?void 0:Ua.docs)==null?void 0:Pa.source}}};export{Ne as FilterMenus,Ie as FrontGroups,fe as FrontMode,Le as FrontNotifications,Ee as FrontSearchSortAndFilters,He as FrontSelectAll,$e as SavedConfiguration,De as ServerDown,ke as ServerDrag,Ce as ServerEmpty,Oe as ServerGroups,Fe as ServerIgnoresFormerResponses,Re as ServerIrregular,Se as ServerListChanges,xe as ServerMode,Me as ServerNotifications,Te as ServerReading,Ve as ServerSearch,Ae as ServerSearchWithoutResult,qe as ServerSelectAll,he as ServerSlow,Ge as ServerSortAndFilters,ge as Simulator,Ue as Tiles,In as __namedExportsOrder,Nn as default};
