import{a4 as lt,r as H,c as V,_ as L,K as ee,O as oo,bD as tt,bE as me,bF as Ke,a9 as bt,bG as io,ab as st,bH as no,ah as dt,a0 as lo,am as wt,an as oe,ao as so,aB as Wa,ap as U,ay as ro,az as co,aA as uo,m as wo,aG as mo,at as _,b6 as vo,b as x,au as Q,av as Z,ar as po,F as yo,s as bo}from"./iframe-Bla3ysyI.js";import{u as be,v as Bo}from"./visibility-C6mkFrcc.js";import{a as ve,c as Ye}from"./selection-IBKuuJVE.js";import{c as Ka}from"./sort-CeEdGYWz.js";import{C as mt}from"./composableFactory-B0JEktX8.js";import{D as at,c as go}from"./deviceOrganisationDetails-D8wIMXJc.js";import{M as fo}from"./modelDetails-DjLhYWYo.js";import{M as xo}from"./modelInfos-C734A82I.js";import{u as To}from"./useAnimationFrame-WuqM8EjB.js";import{u as ko,a as ho}from"./useClientTable-DWaca_7q.js";import{S as Bt,c as gt,_ as Ja,v as Ro,a as Do}from"./FSVirtualTableUI-CNvlsfWl.js";import{u as rt}from"./FSFadeOut-DWMDF0ln.js";import{_ as Xa,u as So,b as Co,a as Eo,c as Ao}from"./FSLoadDataTable-DseLRY98.js";import{r as Vo,p as Go,o as qo,a as Ho}from"./props-CkbQL5BV.js";import{_ as F}from"./FSButton-CcbGG3Av.js";import{F as ot}from"./FSCol-DWOHqMvw.js";import{_ as we}from"./FSRow-BpQ6HypM.js";import{_ as z}from"./FSText-BSwaf2eJ.js";import"./preload-helper-Dp1pzeXC.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";import"./searchTools-BJkFNaqN.js";import"./FSHeaderButton-BG9rtHNM.js";import"./FSTile-DAOtwa9K.js";import"./FSCard-DXDTY8wP.js";import"./FSRouterLink-BV1bG_Nk.js";import"./useColors-CvWdWTD-.js";import"./css-9ijL1Z7D.js";import"./useBreakpoints-C-_RovfE.js";import"./VProgressCircular-BO2luBtg.js";import"./color-C8tM1JjY.js";import"./intersectionObserver-jrYND8Ec.js";import"./size-SHR7cyV3.js";import"./FSCheckbox-DYwLJhHe.js";import"./FSIcon-BDu9pm0c.js";import"./VIcon-QyYTs4DH.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./useRules-B2xozqXz.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./VSelectionControl-CSYycDU3.js";import"./density-Bkl6-puU.js";import"./index-BXs9pQTN.js";import"./VLabel-BX9n1WbK.js";import"./VInput-ykbSfnxz.js";import"./index-C7u_LPZA.js";import"./transition-B_sWmcWN.js";import"./FSSearchField-DptnknMd.js";import"./FSTextField-CeUTI5zm.js";import"./FSBaseField-BSCN0f2M.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./anchor-HyqRjU46.js";import"./rounded-BXn8TchD.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DThSxL_X.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dm-oDpf6.js";import"./FSDivider-gLepnCiM.js";import"./FSChip-CpwnFh0S.js";import"./FSMenu-BF5xV87u.js";import"./VMenu-CORnpgvo.js";import"./VOverlay-BVLGwn0y.js";import"./lazy-DLaO-BZs.js";import"./router-BMmDtuRO.js";import"./scopeId-BmINJOpA.js";import"./dialog-transition-BZ_eh2pD.js";import"./FSVirtualGrid-Czo-x-ZM.js";import"./cssVars-Cc3PFByd.js";import"./index-Cau5ZHq9.js";import"./FSVirtualWrap-BLqqYC9n.js";import"./FSOptionGroup-DKYz0lF-.js";import"./FSSlideGroup-DW4hLikk.js";import"./FSButtonNextIcon-CTLQhOZ7.js";import"./VSlideGroup-BDtNOgzf.js";import"./group-hH3s0td-.js";import"./VSlideGroupItem-BguhmIME.js";import"./FSWrapGroup-yol8n6RG.js";import"./FSLoader-t2nLANo3.js";import"./elevation-DpnZQtOp.js";import"./base-_2KXNnk9.js";function Mo(e){return new Promise(t=>setTimeout(t,e))}const Fo=({blockSize:e,maxBlocks:t},o=()=>null)=>{const i=lt(new Map),r=H(null),l=H(0),f=lt([]),v=V(()=>r.value??l.value),N=c=>f.value.filter(n=>Math.floor(n/e)===c).length,S=V(()=>{const c=L.sortBy([...i.value],([A])=>A),n=new Set(c.flatMap(([,{ids:A}])=>A)),m=new Map(c.map(([A,{source:W}])=>[W,A])),b=new Set(f.value),y=new Set,k=new Map;for(const[A,{ids:W,source:I,responseIds:te}]of c){const X=new Map(I.value.map(R=>[R.id,R])),B=L.compact(W.map((R,ae)=>{const ce=A*e+ae;return ce<v.value&&!b.has(ce)?X.get(R):null}));if(m.get(I)===A)for(const R of I.value)!te.has(R.id)&&!n.has(R.id)&&!y.has(R.id)&&(y.add(R.id),B.push(R));k.set(A,B)}return k}),E=c=>{var n;return((n=S.value.get(c))==null?void 0:n.length)??Math.max(0,Math.min(e,v.value-c*e)-N(c))},q=V(()=>{const c=[];for(let y=0;y*e<v.value;y++){const k=S.value.get(y);c.push(...k??new Array(E(y)).fill(null))}const n=o();if(n==null)return c;const m=L.compact(c).sort(n);let b=0;return c.map(y=>y==null?null:m[b++])}),j=c=>{let n=0,m=0;for(;m*e<v.value;m++){const b=E(m);if(c<n+b)return m;n+=b}return m+Math.floor((c-n)/e)},P=c=>i.value.has(c),K=c=>c>=0&&(r.value==null||c*e<r.value),M=({skip:c,take:n},m)=>{const b=c+m.length;l.value=Math.max(l.value,b),m.length<n&&(r.value=Math.min(r.value??b,b))},G=({skip:c,take:n},m)=>{const b=new Set(L.compact(q.value).map(k=>k.id)),y=f.value.filter(k=>k<c||k>=c+n);m.forEach((k,A)=>{b.has(k)&&y.push(c+A),b.add(k)}),f.value=L.sortBy(y)},$=(c,n)=>{const m=y=>Math.max(n.first-y,y-n.last,0),b=L.sortBy([...c.keys()],m).slice(0,Math.max(t,n.last-n.first+1));return new Map(b.map(y=>[y,c.get(y)]))};return{total:r,items:q,blockOf:j,has:P,exists:K,store:(c,n,m)=>{const b=n.value.map(A=>A.id);M(c,b),G(c,b);const y=new Map(i.value),k=new Set(b);L.chunk(b,e).forEach((A,W)=>y.set(c.skip/e+W,{ids:A,source:n,responseIds:k})),i.value=$(y,m)},isUsed:c=>[...i.value.values()].some(n=>n.source===c),release:c=>{i.value=new Map([...i.value].filter(([,n])=>n.source!==c))},setTotal:c=>{r.value??(r.value=c)},clear:()=>{i.value=new Map,r.value=null,l.value=0,f.value=[]}}},Lo=(e,t,o)=>{let i={first:0,last:0},r=null,l=!1;const f=s=>s>=i.first&&s<=i.last,v=()=>({first:i.first-1,last:i.last+1}),N=s=>s>=i.first-1&&s<=i.last+1,S=s=>(f(s)||!l)&&N(s)&&t.exists(s)&&!t.has(s),E=()=>L.range(i.first,i.last+1).every(t.has),q=()=>{const s=[...L.range(i.first,i.last+1),i.last+1,i.first-1].find(S);if(s==null)return null;const d={first:s,last:s};for(;S(d.first-1);)d.first--;for(;S(d.last+1);)d.last++;return d},j=s=>new Promise(d=>{const w=ee(s,h=>{h||(w(),d())})}),P=async s=>{const d={skip:s.first*o,take:(s.last-s.first+1)*o},w=()=>(r==null?void 0:r.blocks)===s;try{const{entities:h,fetching:g}=await e(d);if(!w())return;if(g.value){await j(g);return}l=!1,t.store(d,h,v())}catch(h){throw w()&&(l=!0),h}finally{w()&&(r=null)}},K=({first:s,last:d})=>{const w=L.range(s,d+1);return w.some(f)||E()&&w.some(N)};return{show:(s,d)=>(i={first:s,last:d},E()),loadNext:async()=>{if(r!=null&&K(r.blocks))return await r.done.catch(L.noop),!0;const s=q();return s==null?!1:(r={blocks:s,done:P(s)},await r.done,!0)},reset:()=>{i={first:0,last:0},r=null,l=!1}}},No={blockSize:100,maxBlocks:20,scrollDebounce:150,searchDebounce:1e3,toFilters:()=>({})},$o=(e,t,o,i={})=>{const{blockSize:r,maxBlocks:l,scrollDebounce:f,searchDebounce:v,toFilters:N}={...No,...i},S=H(null),E=H(null),q=H(null),{filters:j,shown:P,setFilters:K}=ko(o),M=()=>({...N(P.value),search:S.value||null}),G=()=>{var D,J;const p=[];return((D=q.value)==null?void 0:D.key)!=null&&p.push({key:q.value.key,isDesc:q.value.order==="desc"}),((J=E.value)==null?void 0:J.key)!=null&&E.value.order!=null&&p.push({key:E.value.key,isDesc:E.value.order==="desc"}),p.length>0?{sortBy:p.map(le=>le.key),sortDesc:p.map(le=>le.isDesc)}:{sortBy:null,sortDesc:null}};let $=M(),s=G();const d=L.times(l+1,()=>e());let w=d[0];const g=Fo({blockSize:r,maxBlocks:l},()=>{const{sortBy:p,sortDesc:D}=s;if(p==null)return null;const J=p.map((le,de)=>D!=null&&D[de]?-1:1);return(le,de)=>{for(let se=0;se<p.length;se++){const yt=Ka(gt(le,p[se]),gt(de,p[se]));if(yt!==0)return J[se]*yt}return 0}}),c=()=>{const p=[w,...d].find(J=>!g.isUsed(J.entities));if(p!=null)return p;const D=d.find(J=>J!==w)??w;return g.release(D.entities),D},n=async p=>{const D=c();return w=D,{entities:await D.getMany({...$,...s,...p}),fetching:D.fetching}},{show:m,loadNext:b,reset:y}=Lo(n,g,r),k=rt(),A=rt();let W=!1,I=0,te=0,X=null;const B=lt(null),R=V(()=>B.value??g.items.value),ae=V(()=>g.total.value==null&&g.items.value.length===0),ce=V(()=>B.value!=null||ae.value),Qe=V(()=>g.has(0)||g.total.value===0),Ze=async()=>{const p=++te,D=await t($);p===te&&D.value!=null&&g.setTotal(D.value)},pe=()=>{k.cancel(),I++},ze=()=>{pe(),g.clear(),y()},ge=async p=>{X!=null&&await X.catch(L.noop);const D=g.total.value;B.value=R.value.length>0?R.value:null,ze(),$=M(),s=G(),!p&&D!=null&&g.setTotal(D);try{await Promise.all([b(),p||D==null?Ze():null])}catch(J){throw B.value=null,J}},_e=async()=>{W=!0,await ge(!0)},ue=async()=>{if(!W)return;const p=!L.isEqual(M(),$);(p||!L.isEqual(G(),s))&&await ge(p)},T=async p=>{S.value=p,await new Promise(D=>A.debounce(D,v)),await ue()},O=async p=>{K(p),await ue()},ne=async p=>{E.value=p,await ue()},et=async p=>{q.value=p,await ue()},eo=async({first:p,end:D})=>{if(pe(),ae.value||p>=D)return;const J=I;m(g.blockOf(p),g.blockOf(D-1))||await new Promise(se=>k.debounce(se,f));let de=!0;for(;de&&J===I;)de=await b()},to=async()=>{let p=!0;for(;p&&R.value.includes(null);)m(0,g.blockOf(R.value.length-1)),p=await b();return L.compact(R.value).map(D=>D.id)},ao=async()=>{if(R.value.length>Bt)throw new Error(`Select all is limited to ${Bt} rows`);const p=to();X=p;try{return await p}finally{X===p&&(X=null)}};return ee(Qe,p=>{p&&(B.value=null)}),oo(()=>{pe(),A.cancel()}),{items:R,loading:ce,search:S,filters:j,sortBy:E,groupBy:q,load:_e,onUpdateSearch:T,onUpdateFilters:O,onUpdateSortBy:ne,onUpdateGroupBy:et,onUpdateRange:eo,selectAll:ao}},vt="/api/simulator/device-organisations",Ya=`${vt}/count`,Qa="/api/simulator/models",Uo={normal:()=>500,slow:()=>3e3,irregular:e=>e%2===0?1500:100,down:()=>500},Za=503,Oo=e=>{var t;return((t=e.response)==null?void 0:t.status)===Za},ft=(e,t)=>{const o=e-t,i=o<0,r=i?`new-${-o}`:`${o+1}`,l=me[Math.max(o,0)%me.length];return{id:r,index:Math.max(o,0),label:i?`New device ${-o}`:`Device ${o+1}`,code:`D-${r}`,modelId:l.id,modelLabel:l.label,manufacturerLabel:Ke[Math.max(o,0)%Ke.length].label}},ct="device-organisation-",it=({id:e,index:t,label:o,code:i})=>{const r=me[t%me.length],l=Ke[t%Ke.length];return{...bt[t%bt.length],id:`${ct}${e}`,deviceId:`device-${e}`,label:o,code:i,modelId:r.id,modelLabel:r.label,manufacturerId:l.id,manufacturerLabel:l.label}},Io=["label","code","modelLabel","manufacturerLabel"],nt=(e,t)=>{const o=[];return e.forEach((i,r)=>{const l=r.match(/^(\w+)\[(\d+)\]$/);l!=null&&l[1]===t&&(o[Number(l[2])]=i)}),o},xt=e=>{var o;const t=nt(e,"sortDesc");return{search:((o=e.get("search"))==null?void 0:o.toLowerCase())||null,modelsIds:nt(e,"modelsIds"),sorts:nt(e,"sortBy").flatMap((i,r)=>{const l=Io.find(f=>f===i);return l!=null?[{field:l,isDesc:t[r]==="true"}]:[]})}},Po=(e,{search:t,modelsIds:o})=>(t==null||e.label.toLowerCase().includes(t)||e.code.toLowerCase().includes(t))&&(o.length===0||o.includes(e.modelId)),jo=()=>{const e=H("normal"),t=H(0),o=H(0),i=new Map,r=new Set;let l=0;const f=H([]);let v=0;const N=s=>{t.value=s,o.value=0,f.value=[],i.clear(),r.clear(),l++},S=s=>{o.value+=s},E=(s,d)=>{const w=ft(s,d),h=i.get(w.id);return h==null?w:{...w,label:h}},q=s=>s.startsWith("new-")?o.value-Number(s.slice(4)):Number(s)-1+o.value,j=s=>{const d=s.slice(ct.length),w=q(d);return i.set(d,`${ft(w,o.value).label} (renamed)`),l++,it(E(w,o.value))},P=()=>(S(1),it(E(0,o.value))),K=s=>{r.add(s.slice(ct.length)),l++};let M=null;const G=(s,d)=>{const w=o.value,h=JSON.stringify({count:s,added:w,changes:l,query:d});if((M==null?void 0:M.key)!==h){const g=Array.from({length:s+w},(n,m)=>({position:m,fields:E(m,w)})).filter(({fields:n})=>!r.has(n.id)&&Po(n,d)),c=(n,m)=>{for(const{field:b,isDesc:y}of d.sorts){const k=Ka(n[b],m[b]);if(k!==0)return y?-k:k}return 0};g.sort((n,m)=>c(n.fields,m.fields)||n.position-m.position),M={key:h,positions:g.map(({position:n})=>n)}}return M.positions},$=async(s,d,w,h)=>{const g=++v,c=Uo[e.value](g)*d,n=e.value==="down",m=performance.now();f.value=[{id:g,label:s,status:"waiting",answer:null,duration:null},...f.value];const b=new Promise(I=>w==null?void 0:w.addEventListener("abort",()=>I()));await Promise.race([Mo(c),b]);const y=w!=null&&w.aborted?"cancelled":n?"failed":"answered",{data:k,answer:A}=y==="answered"?h():{data:null,answer:null},W=Math.round(performance.now()-m);return f.value=f.value.map(I=>I.id===g?{...I,status:y,answer:A,duration:W}:I),{status:y==="failed"?Za:200,data:k,headers:{}}};return tt(vt,(s,d)=>{const w=s.split("?")[1],h=new URLSearchParams(w),g=t.value;return $(w?`?${w}`:"everything",1,d,()=>{const c=G(g,xt(h)),n=Number(h.get("skip")??0),m=Number(h.get("take")??c.length),b=o.value,y=c.slice(n,n+m).map(k=>it(E(k,b)));return{data:y,answer:`${y.length} rows`}})}),tt(Ya,(s,d)=>{const w=s.split("?")[1],h=new URLSearchParams(w),g=t.value;return $(w?`/count?${w}`:"/count",2,d,()=>{const c=G(g,xt(h)).length;return{data:c,answer:c.toString()}})}),tt(Qa,(s,d)=>$("/models",1,d,()=>({data:me,answer:`${me.length} models`}))),{network:e,requests:f,restart:N,addDevices:S,renameDevice:j,createDevice:P,removeDevice:K}},Be=new st("simulatedDevice",at).create(e=>e.build(e.addNotify(t=>({notifyAdd:o=>t.notify("add",new at(o)),notifyUpdate:o=>t.notify("update",new at(o)),notifyRemove:o=>t.notify("delete",o)})),e.addGetMany(vt,go),st.addCustom("countMany",(t,o)=>t.get(no(Ya,o)),t=>t))),Wo=new st("simulatedModel",fo).create(e=>e.build(e.addNotify(),e.addGetMany(Qa,xo))),Ko=Be.notifyAdd,Jo=Be.notifyUpdate,Xo=Be.notifyRemove,Tt=mt.getMany(Be),Yo=mt.custom(Be.countMany),Qo=mt.getMany(Wo);let Zo=0;const fe=(e,t,o)=>({columnId:e,text:t,value:e,sortable:!0,filterable:o>=2,index:o,hidden:!1}),zo=()=>{const e=`simulator-devices-${++Zo}`;return io(e,{id:e,code:e,mode:null,rowsPerPage:10,sortByKey:null,sortByOrder:null,columns:[fe("label","Label",0),fe("code","Code",1),fe("modelLabel","Model",2),fe("manufacturerLabel","Manufacturer",3)]}),e},_o=e=>{let t={from:0,to:0,duration:0,startedAt:0};const{start:o,stop:i}=To(()=>{const{from:l,to:f,duration:v,startedAt:N}=t,S=Math.min(1,(performance.now()-N)/v);e(Math.round(l+(f-l)*S)),S===1&&i()});return{scroll:(l,f,v)=>{i(),t={from:l,to:f,duration:v,startedAt:performance.now()},o()},stop:i}},ei=dt({name:"SimulatedDevicesList",props:{tableCode:{type:String,required:!0},loadMode:{type:String,required:!1,default:"client"},groupBy:{type:Object,required:!1,default:null},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:range","update:rowsCount","update:loading","update:modelValue","click:row"],setup(e,{emit:t}){const o=e.loadMode==="server",{fetch:i}=Yo(),{entities:r,getMany:l}=Qo(),f=V(()=>({code:{width:160},...o?{modelLabel:{fixedFilters:r.value.map(B=>({value:B.id,text:B.label}))},manufacturerLabel:{filterable:!1}}:{}})),v=H([]),N=()=>{const{entities:B,fetching:R,getMany:ae}=Tt();return{...ho(B,R,()=>v.value),load:async()=>{await ae()}}},S=()=>$o(Tt,i,()=>v.value,{toFilters:({modelLabel:B})=>({modelsIds:B??null})}),E=H(null),{items:q,loading:j,search:P,filters:K,sortBy:M,load:G,onUpdateSearch:$,onUpdateFilters:s,onUpdateSortBy:d,onUpdateGroupBy:w,onUpdateRange:h,selectAll:g}=o?S():N(),c=B=>{if(!Oo(B))throw B},n=B=>async R=>{await B(R).catch(c)},m=B=>{v.value=B},b=n($),y=n(s),k=n(d),A=async B=>{t("update:range",B),await h(B).catch(c)},W=async()=>{await g().then(B=>t("update:modelValue",B),c)},I=async()=>{o&&await G().catch(c)},te=B=>q.value[B]??null,X=async B=>{var R;await((R=E.value)==null?void 0:R.scrollToIndex(B))};return o?l().catch(c):G().catch(c),ee(()=>e.groupBy,B=>{w(B).catch(c)},{immediate:!0}),ee(()=>q.value.length,B=>{t("update:rowsCount",B)},{immediate:!0}),ee(j,B=>{t("update:loading",B)},{immediate:!0}),{props:e,table:E,selectableGroups:!o,headersOptions:f,items:q,loading:j,search:P,filters:K,sortBy:M,onHeaders:m,onSearch:b,onFilters:y,onSortBy:k,onRange:A,onSelectAll:W,onConfigured:I,deviceAt:te,scrollToIndex:X}}}),kt=Ho(Do,["headers","mode","showFilters"]),ht=qo(Ro,["update:headers","update:mode","update:showFilters"]),Rt=e=>(e==null?void 0:e.key)!=null&&e.order!=null?e:null,ti=dt({name:"FSVirtualTable",components:{FSLoadDataTable:Xa,FSVirtualTableUI:Ja},props:{...kt,tableCode:{type:String,required:!1,default:null},defaultMode:{type:String,required:!1,default:"table"},debounceTime:{type:Number,required:!1,default:1e3},extraHeaders:{type:Array,required:!1,default:()=>[]},headersOptions:{type:Object,required:!1,default:()=>({})}},emits:{...ht,"update:headers":e=>Array.isArray(e),"load:configuration":()=>!0},setup(e,{emit:t}){const{get:o}=So(),{update:i}=Co(),{initialized:r,table:l,updateTable:f,onTableCodeChange:v}=Eo(),{getTable:N,setTable:S}=Ao(),{debounce:E,cancel:q}=rt(),j=Vo(t,ht),P=H(null),K=V(()=>Go(e,kt)),M=V(()=>!r.value||l.value==null),G=V(()=>{var b;const n=((b=l.value)==null?void 0:b.headers)??[],m=e.extraHeaders.filter(y=>!n.some(k=>k.value===y.value));return L.sortBy([...n,...m],"index").map(y=>({...y,...y.value!=null?e.headersOptions[y.value]:null}))}),$=V(()=>{var n;return((n=l.value)==null?void 0:n.mode)??e.defaultMode}),s=V(()=>{var n;return((n=l.value)==null?void 0:n.showFilters)??!1}),d=()=>{e.tableCode&&f(i,S,e.tableCode,e.defaultMode)},w=n=>{l.value&&(l.value.headers=n)},h=n=>{l.value&&(l.value.mode=n)},g=n=>{l.value&&(l.value.showFilters=n)},c=async(n,m={})=>{var b;await((b=P.value)==null?void 0:b.scrollToIndex(n,m))};return lo(()=>{q(),d()}),ee(()=>e.tableCode,async()=>{var m;await v(o,N,e.tableCode,e.defaultMode),t("update:headers",G.value);const n=Rt(((m=l.value)==null?void 0:m.sortBy)??null);L.isEqual(n,e.sortBy)||t("update:sortBy",n),t("load:configuration")},{immediate:!0}),ee(G,(n,m)=>{r.value&&!L.isEqual(n,m)&&t("update:headers",n)}),ee(()=>e.sortBy,n=>{l.value&&r.value&&!L.isEqual(Rt(l.value.sortBy),n)&&(l.value.sortBy=n)}),ee(()=>l.value?{...l.value}:null,(n,m)=>{l.value&&m&&r.value&&E(d,e.debounceTime)},{deep:!0}),{props:e,tableUI:P,headers:G,actualMode:$,actualShowFilters:s,isConfiguring:M,virtualTableUIProps:K,virtualTableUIListeners:j,scrollToIndex:c,onUpdateHeaders:w,onUpdateMode:h,onUpdateShowFilters:g}}});function ai(e,t,o,i,r,l){return e.isConfiguring?(_(),oe(Xa,{key:0})):(_(),oe(Ja,wo({key:1,ref:"tableUI",headers:e.headers,items:e.props.items,mode:e.actualMode,showFilters:e.actualShowFilters},e.virtualTableUIProps,mo(e.virtualTableUIListeners),{"onUpdate:headers":e.onUpdateHeaders,"onUpdate:mode":e.onUpdateMode,"onUpdate:showFilters":e.onUpdateShowFilters}),so({_:2},[Wa(e.$slots,(f,v)=>({name:v,fn:U(N=>[ro(e.$slots,v,co(uo(N)))])}))]),1040,["headers","items","mode","showFilters","onUpdate:headers","onUpdate:mode","onUpdate:showFilters"]))}const oi=wt(ti,[["render",ai]]);function ii(e,t,o,i,r,l){return _(),oe(oi,{ref:"table",tableCode:e.props.tableCode,headersOptions:e.headersOptions,items:e.items,loading:e.loading,search:e.search,filters:e.filters,sortBy:e.sortBy,groupBy:e.props.groupBy,selectableGroups:e.selectableGroups,modelValue:e.props.modelValue,height:600,"onUpdate:headers":e.onHeaders,"onUpdate:search":e.onSearch,"onUpdate:filters":e.onFilters,"onUpdate:sortBy":e.onSortBy,"onUpdate:range":e.onRange,"onUpdate:modelValue":t[0]||(t[0]=f=>e.$emit("update:modelValue",f)),"onSelect:all":e.onSelectAll,"onClick:row":t[1]||(t[1]=f=>e.$emit("click:row",f)),"onLoad:configuration":e.onConfigured},null,8,["tableCode","headersOptions","items","loading","search","filters","sortBy","groupBy","selectableGroups","modelValue","onUpdate:headers","onUpdate:search","onUpdate:filters","onUpdate:sortBy","onUpdate:range","onSelect:all","onLoad:configuration"])}const ni=wt(ei,[["render",ii]]),li=25,Dt={rows:300,duration:5e3},si=1e3,ri=({status:e,answer:t,duration:o})=>{switch(e){case"waiting":return"waiting";case"answered":return`${t} in ${o} ms`;case"failed":return`failed in ${o} ms`;case"cancelled":return`cancelled after ${o} ms`}},ci=dt({name:"VirtualTableSimulator",components:{SimulatedDevicesList:ni},setup(){const{network:e,requests:t,restart:o,addDevices:i,renameDevice:r,createDevice:l,removeDevice:f}=jo(),{scroll:v,stop:N}=_o(T=>{var O;return(O=S.value)==null?void 0:O.scrollToIndex(T)}),S=H(null),E=H("client"),q=H(0),j=H(!1),P=H(0),K=zo(),M=H(null),G=H(null),$=H([]),s=H("-"),d=H("-"),w=V(()=>{var T;return((T=G.value)==null?void 0:T.first)??0}),h=V(()=>q.value-1),g=V(()=>Math.floor(q.value/2)),c=V(()=>g.value+1),n=V(()=>$.value.length.toString()),m=V(()=>j.value?"loading":"ready"),b=V(()=>G.value?`${G.value.first+1} to ${G.value.end}`:"-"),y=V(()=>t.value.length.toString()),k=V(()=>t.value.filter(T=>T.status==="cancelled").length.toString()),A=V(()=>t.value.slice(0,li).map(T=>({id:T.id,text:`GET ${T.label}: ${ri(T)}`}))),W=(T,O)=>{N(),o(O),E.value=T,G.value=null,$.value=[],s.value="-",d.value="-",P.value++},I=T=>{var ne;const O=(ne=S.value)==null?void 0:ne.deviceAt(T);if(O){const et=r(O.id);Jo(et),d.value=`${O.label} renamed`}},te=T=>{var ne;const O=(ne=S.value)==null?void 0:ne.deviceAt(T);O&&(f(O.id),Xo(O.id),d.value=`${O.label} removed`)},X=V(()=>M.value!=null),B=()=>{M.value=M.value?null:{key:"modelLabel",order:"asc"}},R=()=>{P.value++},ae=()=>{const T=l();Ko(T),d.value=`${T.label} created`},ce=T=>{s.value=T.label},Qe=T=>{e.value=T},Ze=async T=>{var O;N(),await((O=S.value)==null?void 0:O.scrollToIndex(T))},pe=()=>{v(w.value,w.value+Dt.rows,Dt.duration)},ze=()=>{v(w.value,h.value,si)},ge=T=>{G.value=T},_e=T=>{q.value=T},ue=T=>{j.value=T};return W("client",2e3),{network:e,list:S,loadMode:E,run:P,tableCode:K,groupBy:M,isGrouped:X,toggleGroup:B,comeBack:R,lastIndex:h,middleIndex:g,nextToMiddleIndex:c,selected:$,selectedCount:n,clickedRow:s,notification:d,tableState:m,renderedRows:b,requestsCount:y,cancelledCount:k,log:A,start:W,setNetwork:Qe,addDevices:i,goTo:Ze,scrollDown:pe,dragToEnd:ze,onRange:ge,onRowsCount:_e,onLoading:ue,onClickRow:ce,renameAt:I,create:ae,removeAt:te}}});function ui(e,t,o,i,r,l){const f=vo("SimulatedDevicesList");return _(),oe(ot,{gap:"16px"},{default:U(()=>[x(we,null,{default:U(()=>[x(F,{label:e.$tr("ui.simulator.front-mode","Front mode: 2,000 devices at once"),onClick:t[0]||(t[0]=v=>e.start("client",2e3))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.server-mode","Server mode: 50,000 devices by blocks"),onClick:t[1]||(t[1]=v=>e.start("server",5e4))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.server-mode-small","Server mode: 300 devices by blocks"),onClick:t[2]||(t[2]=v=>e.start("server",300))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.empty-list","Server mode: empty list"),onClick:t[3]||(t[3]=v=>e.start("server",0))},null,8,["label"])]),_:1}),x(we,null,{default:U(()=>[x(F,{label:e.$tr("ui.simulator.normal-network","Normal server (0.5 s)"),onClick:t[4]||(t[4]=v=>e.setNetwork("normal"))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.slow-network","Slow server (3 s)"),onClick:t[5]||(t[5]=v=>e.setNetwork("slow"))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.irregular-network","Irregular server (0.1 s or 1.5 s)"),onClick:t[6]||(t[6]=v=>e.setNetwork("irregular"))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.network-down","Server down"),onClick:t[7]||(t[7]=v=>e.setNetwork("down"))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.add-devices","Add 5 devices at the top"),onClick:t[8]||(t[8]=v=>e.addDevices(5))},null,8,["label"])]),_:1}),x(we,null,{default:U(()=>[x(F,{label:e.$tr("ui.simulator.first-row","Go to the first row"),onClick:t[9]||(t[9]=v=>e.goTo(0))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.middle-row","Go to the middle"),onClick:t[10]||(t[10]=v=>e.goTo(e.middleIndex))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.last-row","Go to the last row"),onClick:t[11]||(t[11]=v=>e.goTo(e.lastIndex))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.scroll-down","Scroll down 300 rows"),onClick:e.scrollDown},null,8,["label","onClick"]),x(F,{label:e.$tr("ui.simulator.drag-to-end","Drag the scrollbar to the end"),onClick:e.dragToEnd},null,8,["label","onClick"])]),_:1}),x(we,null,{default:U(()=>[x(F,{label:e.$tr("ui.simulator.rename-middle-row","Rename the middle row"),onClick:t[12]||(t[12]=v=>e.renameAt(e.middleIndex))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.remove-next-row","Remove the row after the middle"),onClick:t[13]||(t[13]=v=>e.removeAt(e.nextToMiddleIndex))},null,8,["label"]),x(F,{label:e.$tr("ui.simulator.create-device","Create a device"),onClick:e.create},null,8,["label","onClick"])]),_:1}),x(we,null,{default:U(()=>[e.isGrouped?(_(),oe(F,{key:0,label:e.$tr("ui.simulator.ungroup","Do not group"),onClick:e.toggleGroup},null,8,["label","onClick"])):(_(),oe(F,{key:1,label:e.$tr("ui.simulator.group-by-model","Group by model"),onClick:e.toggleGroup},null,8,["label","onClick"])),x(F,{label:e.$tr("ui.simulator.leave-and-come-back","Leave the list and come back"),onClick:e.comeBack},null,8,["label","onClick"])]),_:1}),x(we,{gap:"24px",wrap:!1},{default:U(()=>[(_(),oe(f,{ref:"list",key:e.run,modelValue:e.selected,"onUpdate:modelValue":t[14]||(t[14]=v=>e.selected=v),tableCode:e.tableCode,loadMode:e.loadMode,groupBy:e.groupBy,"onUpdate:range":e.onRange,"onUpdate:rowsCount":e.onRowsCount,"onUpdate:loading":e.onLoading,"onClick:row":e.onClickRow},null,8,["modelValue","tableCode","loadMode","groupBy","onUpdate:range","onUpdate:rowsCount","onUpdate:loading","onClick:row"])),x(ot,{width:"220px"},{default:U(()=>[x(z,null,{default:U(()=>[Q(Z(e.$tr("ui.simulator.network","Server: {0}",e.network)),1)]),_:1}),x(z,null,{default:U(()=>[Q(Z(e.$tr("ui.simulator.table-state","Table: {0}",e.tableState)),1)]),_:1}),x(z,null,{default:U(()=>[Q(Z(e.$tr("ui.simulator.rendered-rows","Rendered rows: {0}",e.renderedRows)),1)]),_:1}),x(z,null,{default:U(()=>[Q(Z(e.$tr("ui.simulator.requests","Requests: {0}",e.requestsCount)),1)]),_:1}),x(z,null,{default:U(()=>[Q(Z(e.$tr("ui.simulator.cancelled-requests","Cancelled: {0}",e.cancelledCount)),1)]),_:1}),x(z,null,{default:U(()=>[Q(Z(e.$tr("ui.simulator.selected","Selected: {0}",e.selectedCount)),1)]),_:1}),x(z,null,{default:U(()=>[Q(Z(e.$tr("ui.simulator.clicked-row","Clicked row: {0}",e.clickedRow)),1)]),_:1}),x(z,null,{default:U(()=>[Q(Z(e.$tr("ui.simulator.notification","Notification: {0}",e.notification)),1)]),_:1}),x(ot,{role:"log"},{default:U(()=>[(_(!0),po(yo,null,Wa(e.log,v=>(_(),oe(z,{key:v.id,lineClamp:3},{default:U(()=>[Q(Z(v.text),1)]),_:2},1024))),128))]),_:1})]),_:1})]),_:1})]),_:1})}const di=wt(ci,[["render",ui]]);bo();const{expect:a,screen:ie,waitFor:u,within:wi}=__STORYBOOK_MODULE_TEST__,Yn={title:"Tests/VirtualTable/Simulator",component:di,tags:["!autodocs","!manifest"]},pt=e=>Math.floor(Bo(e).scrollHeight/40),za=()=>new Promise(e=>requestAnimationFrame(e)),C=(e,t,o)=>t.click(e.getByRole("button",{name:o})),Y=async(e,t)=>{const o=e.getByRole("log");await C(e,t,"Server mode: 50,000 devices by blocks"),await u(()=>a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),{timeout:5e3}),await u(()=>a(o).toHaveTextContent("GET /count: 50000"),{timeout:5e3})},Je=(e,t)=>C(e,t,"Filters"),Xe=e=>e.getAllByText(/^Device \d+$/).map(t=>{var o,i;return{row:Number((o=t.closest("[role=row]"))==null?void 0:o.getAttribute("aria-rowindex"))-1,label:((i=t.textContent)==null?void 0:i.trim())??""}}),xe={},Te={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table");await a(o).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull();const i=await e.findByText("Device 1");await a(o).toHaveAttribute("aria-busy","false"),await a(o).toHaveAttribute("aria-rowcount","2001"),await a(e.getAllByRole("row").length).toBeLessThan(60),await a(pt(i)).toBe(2001),await t.click(e.getByRole("button",{name:"Go to the last row"})),await a(await e.findByText("Device 2000")).toBeVisible(),await a(e.queryByText("Device 1")).toBeNull(),await a(e.getByText("Requests: 1")).toBeVisible(),await a(e.getByRole("log")).toHaveTextContent("GET everything: 2000 rows"),await a(e.getByRole("log")).not.toHaveTextContent("GET /models")}},ke={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"}));const i=await e.findByText("Device 1");await a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),await a(o).toHaveTextContent("GET /count: waiting"),await u(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","50001")),await a(pt(i)).toBe(50001),await t.click(e.getByRole("button",{name:"Go to the last row"})),await u(()=>a(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0)),await u(()=>a(o).toHaveTextContent("GET ?skip=49800&take=200: waiting")),await a(await e.findByText("Device 50000")).toBeVisible(),await a(e.queryAllByRole("row",{busy:!0})).toEqual([]),await a(e.getByText("Requests: 4")).toBeVisible(),await t.click(e.getByRole("button",{name:"Go to the first row"})),await a(await e.findByText("Device 1")).toBeVisible(),await a(e.getByText("Requests: 4")).toBeVisible()}},he={play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"})),await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Scroll down 300 rows"}));let o=0;for(;!e.queryByText("Device 301");)o+=e.queryAllByRole("row",{busy:!0}).length,await za();await a(o).toBe(0),await u(()=>a(e.getByText("Requests: 6")).toBeVisible()),await a(e.getByRole("log")).toHaveTextContent("GET ?skip=400&take=100")}},Re={play:async({canvas:e,userEvent:t})=>{var i;await Y(e,t),await t.click(e.getByRole("button",{name:"Drag the scrollbar to the end"})),await a(await e.findByText("Device 50000",{},{timeout:5e3})).toBeVisible();const o=(i=e.getByText(/^Requests: /).textContent)==null?void 0:i.replace(/\D/g,"");await a(Number(o)).toBeLessThan(12)}},De={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await Y(e,t),await C(e,t,"Slow server (3 s)"),await C(e,t,"Go to the middle"),await u(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: waiting")),await C(e,t,"Go to the last row"),await u(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: cancelled")),await a(await e.findByText("Device 50000",{},{timeout:8e3})).toBeVisible(),await a(e.getByText("Cancelled: 1")).toBeVisible(),await a(e.getByText("Requests: 5")).toBeVisible()}},Se={play:async({canvas:e,userEvent:t})=>{await Y(e,t),await C(e,t,"Irregular server (0.1 s or 1.5 s)"),await C(e,t,"Go to the middle"),await e.findByText("Device 25001",{},{timeout:5e3}),await u(()=>a(e.queryAllByRole("row",{busy:!0})).toEqual([]),{timeout:5e3});const o=Xe(e);await a(o.length).toBeGreaterThan(10),await a(o.map(({label:i})=>i)).toEqual(o.map(({row:i})=>`Device ${i}`))}},Ce={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await Y(e,t),await C(e,t,"Server down"),await C(e,t,"Go to the middle"),await u(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: failed"),{timeout:5e3}),await a(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0),await a(e.getByText("Requests: 4")).toBeVisible(),await C(e,t,"Go to the first row"),await a(await e.findByText("Device 1")).toBeVisible(),await C(e,t,"Normal server (0.5 s)"),await C(e,t,"Go to the middle"),await a(await e.findByText("Device 25001",{},{timeout:5e3})).toBeVisible()}},Ee={play:async({canvas:e,userEvent:t})=>{await Y(e,t),await C(e,t,"Add 5 devices at the top"),await C(e,t,"Scroll down 300 rows");const o=()=>Xe(e).filter(({row:r,label:l})=>l!==`Device ${r}`),i=[];for(;!e.queryByText("Device 301");)i.push(...o()),await za();await a([...i,...o()]).toEqual([]),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","49996")}},Ae={play:async({canvas:e,userEvent:t})=>{await C(e,t,"Server mode: empty list"),await a(await e.findByRole("table")).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull(),await a(await e.findByText("No data")).toBeVisible(),await a(e.getByText("Requests: 3")).toBeVisible()}},Ve={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table");await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Go to the last row"})),await e.findByText("Device 2000"),await t.type(e.getByRole("textbox"),"Device 12"),await u(()=>a(o).toHaveAttribute("aria-rowcount","112")),await a(await e.findByText("Device 12")).toBeVisible();const i=e.getByRole("button",{name:"Label"});await t.click(i),await t.click(i),await u(()=>a(Xe(e).slice(0,3).map(({label:r})=>r)).toEqual(["Device 1299","Device 1298","Device 1297"])),await Je(e,t),await t.click(e.getByRole("button",{name:"Manufacturer: All visible"})),await t.click(await be(await ie.findByRole("button",{name:"DCorp"}))),await t.keyboard("{Escape}"),await u(()=>a(o).toHaveAttribute("aria-rowcount","40")),await a(Xe(e).slice(0,3).map(({label:r})=>r)).toEqual(["Device 1299","Device 1296","Device 1293"]),await t.click(e.getByRole("button",{name:"Model: All visible"})),await a(await ie.findByRole("button",{name:"Model 1"})).toBeVisible(),await a(ie.getByRole("button",{name:"Model 2"})).toBeVisible(),await t.keyboard("{Escape}"),await a(e.getByText("Requests: 1")).toBeVisible()}},Ge={play:async({canvas:e,userEvent:t})=>{var l;const o=e.getByRole("log");await Y(e,t);const i=e.getByRole("table");await t.click(e.getByRole("button",{name:"Go to the middle"})),await e.findByText("Device 25001",{},{timeout:5e3}),await t.type(e.getByRole("textbox"),"Device 12"),await a(await e.findByText("Device 1")).toBeVisible(),await a(i).toHaveAttribute("aria-busy","false"),await a(o).not.toHaveTextContent("search="),await u(()=>a(o).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: waiting"),{timeout:5e3}),await a(i).toHaveAttribute("aria-busy","true"),await a(e.getByText("Device 1")).toBeVisible(),await u(()=>a(o).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: 200 rows"),{timeout:5e3}),await u(()=>a(o).toHaveTextContent("GET /count?search=Device+12: 1111"),{timeout:5e3}),await u(()=>a(i).toHaveAttribute("aria-rowcount","1112")),await a(i).toHaveAttribute("aria-busy","false");const r=await e.findByText("Device 12");await a(r).toBeVisible(),await a(pt(r)).toBe(1112),await a((l=o.textContent)==null?void 0:l.match(/search=/g)).toHaveLength(2)}},qe={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await Y(e,t),await t.type(e.getByRole("textbox"),"Pump"),await a(e.queryByText("No data")).toBeNull(),await u(()=>a(o).toHaveTextContent("GET ?search=Pump&skip=0&take=200: 0 rows"),{timeout:5e3}),await a(await e.findByText("No data")).toBeVisible()}},He={play:async({canvas:e,userEvent:t})=>{var l;const o=e.getByRole("log");await Y(e,t);const i=e.getByRole("table");await t.click(e.getByRole("button",{name:"Go to the middle"})),await e.findByText("Device 25001",{},{timeout:5e3});const r=e.getByRole("button",{name:"Label"});await t.click(r),await t.click(r),await u(()=>a(o).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await a(await e.findByText("Device 50000")).toBeVisible(),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","descending"),await a((l=o.textContent)==null?void 0:l.match(/GET \/count/g)).toHaveLength(1),await Je(e,t),await t.click(e.getByRole("button",{name:"Model: All visible"})),await t.click(await be(await ie.findByRole("button",{name:"Model 1"}))),await t.keyboard("{Escape}"),await u(()=>a(o).toHaveTextContent("GET ?modelsIds[0]=1&sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await u(()=>a(o).toHaveTextContent("GET /count?modelsIds[0]=1: 25000"),{timeout:5e3}),await u(()=>a(i).toHaveAttribute("aria-rowcount","25001")),await a(await e.findByText("Device 49999")).toBeVisible()}},Me={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Slow server (3 s)"})),await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"})),await u(()=>a(o).toHaveTextContent("GET ?skip=0&take=200: waiting"),{timeout:5e3});const i=e.getByRole("table");await t.type(e.getByRole("textbox"),"Device 12"),await u(()=>a(o).toHaveTextContent("GET /count: 50000"),{timeout:8e3}),await a(i).not.toHaveAttribute("aria-rowcount","50001"),await u(()=>a(o).toHaveTextContent("GET /count?search=Device+12: 1111"),{timeout:12e3}),await u(()=>a(i).toHaveAttribute("aria-rowcount","1112"))}},re=e=>ve(e.getAllByRole("columnheader")[0]),Fe={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await t.click(re(e)),await a(e.getByText("Selected: 0")).toBeVisible(),await t.hover(re(e)),await u(()=>a(ie.getByText("Select all is limited to 500 elements")).toBeVisible()),await t.type(e.getByRole("textbox"),"Device 12"),await u(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","112")),await t.click(re(e)),await a(await e.findByText("Selected: 111")).toBeVisible(),await a(e.getByText("All elements selected")).toBeVisible(),await a(Ye(re(e))).toBe("checked")}},Le={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 300 devices by blocks"})),await u(()=>a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),{timeout:5e3}),await u(()=>a(o).toHaveTextContent("GET /count: 300"),{timeout:5e3}),await t.click(re(e)),await u(()=>a(o).toHaveTextContent("GET ?skip=200&take=100: 100 rows"),{timeout:5e3}),await a(await e.findByText("Selected: 300")).toBeVisible(),await a(e.getByText("All elements selected")).toBeVisible(),await a(Ye(re(e))).toBe("checked"),await Y(e,t),await t.click(re(e)),await a(e.getByText("Selected: 0")).toBeVisible(),await a(e.getByText("Requests: 3")).toBeVisible()}},Ne={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Go to the middle"}));const o=(await e.findByText("Device 1003")).closest("[role=row]");await t.click(ve(o)),await a(e.getByText("Selected: 1")).toBeVisible(),await t.click(e.getByRole("button",{name:"Rename the middle row"})),await a(await e.findByText("Device 1001 (renamed)")).toBeVisible(),await a(e.getByText("Notification: Device 1001 renamed")).toBeVisible(),await t.click(e.getByRole("button",{name:"Remove the row after the middle"})),await u(()=>a(e.queryByText("Device 1002")).toBeNull()),await a(e.getByText("Notification: Device 1002 removed")).toBeVisible(),await a(e.queryByText("Device 1")).toBeNull(),await a(e.getByText("Device 1001 (renamed)")).toBeVisible(),await a(Ye(ve(e.getByText("Device 1003").closest("[role=row]")))).toBe("checked"),await a(e.getByText("Selected: 1")).toBeVisible(),await a(e.getByText("Requests: 1")).toBeVisible()}},$e={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 300 devices by blocks"})),await u(()=>a(o).toHaveTextContent("GET /count: 300"),{timeout:5e3}),await t.click(e.getByRole("button",{name:"Go to the middle"}));const i=(await e.findByText("Device 153",{},{timeout:5e3})).closest("[role=row]");await u(()=>a(o).toHaveTextContent("GET ?skip=200&take=100: 100 rows"),{timeout:5e3}),await t.click(ve(i)),await a(e.getByText("Selected: 1")).toBeVisible();const r=e.getByText(/^Requests: /).textContent;await t.click(e.getByRole("button",{name:"Rename the middle row"})),await a(await e.findByText("Device 151 (renamed)")).toBeVisible(),await t.click(e.getByRole("button",{name:"Remove the row after the middle"})),await u(()=>a(e.queryByText("Device 152")).toBeNull()),await a(e.getByText("Notification: Device 152 removed")).toBeVisible(),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","300"),await t.click(e.getByRole("button",{name:"Create a device"})),await a(e.getByText("Notification: New device 1 created")).toBeVisible(),await u(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","301")),await a(e.queryByText("Device 1")).toBeNull(),await a(Ye(ve(e.getByText("Device 153").closest("[role=row]")))).toBe("checked"),await a(e.getByText("Selected: 1")).toBeVisible(),await a(e.getByText(/^Requests: /)).toHaveTextContent(r)}},ye=e=>e.getAllByRole("columnheader").slice(1).map(t=>{var o;return(o=t.textContent)==null?void 0:o.trim()}),_a=(e,t)=>e.getAllByRole("columnheader").find(o=>{var i;return((i=o.textContent)==null?void 0:i.trim())===t}),ut=async(e,t,o,i)=>{await t.click(wi(_a(e,o)).getByRole("button",{name:"Options for this column"})),await t.click(await be(await ie.findByRole("button",{name:i})))},Ue={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await a(ye(e)).toEqual(["Label","Code","Model","Manufacturer"]),await ut(e,t,"Code","Hide column"),await u(()=>a(ye(e)).toEqual(["Label","Model","Manufacturer"])),await ut(e,t,"Manufacturer","Move to the left"),await u(()=>a(ye(e)).toEqual(["Label","Manufacturer","Model"]));const o=e.getByRole("button",{name:"Label"});await t.click(o),await t.click(o),await a(await e.findByText("Device 2000")).toBeVisible(),await C(e,t,"Leave the list and come back"),await a(await e.findByText("Device 2000")).toBeVisible(),await a(ye(e)).toEqual(["Label","Manufacturer","Model"]),await a(_a(e,"Label")).toHaveAttribute("aria-sort","descending"),await C(e,t,"1 hidden column(s)"),await t.click(await be(await ie.findByRole("button",{name:"Code"}))),await u(()=>a(ye(e)).toContain("Code"));const i=e.getByRole("log");await C(e,t,"Server mode: 300 devices by blocks"),await u(()=>a(i).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await a(i).not.toHaveTextContent("GET ?skip=0&take=200"),await a(await e.findByText("Device 300")).toBeVisible()}},Oe={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table");await e.findByText("Device 1"),await Je(e,t),await t.click(e.getByRole("button",{name:"Manufacturer: All visible"})),await t.click(await be(await ie.findByRole("button",{name:"DCorp"}))),await t.keyboard("{Escape}"),await u(()=>a(o).not.toHaveAttribute("aria-rowcount","2001")),await ut(e,t,"Manufacturer","Hide column"),await u(()=>a(o).toHaveAttribute("aria-rowcount","2001")),await a(e.queryByRole("button",{name:/^Manufacturer:/})).toBeNull(),await a(e.getByRole("button",{name:/^Model:/})).toBeVisible(),await Je(e,t),await a(e.queryByRole("button",{name:/^Model:/})).toBeNull()}},We=e=>e.getAllByRole("row").slice(1).map(t=>{var o,i;return(i=(o=t.querySelectorAll("[role=cell]")[1])==null?void 0:o.textContent)==null?void 0:i.trim()}),Ie={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table");await e.findByText("Device 1"),await C(e,t,"Group by model"),await u(()=>a(We(e).slice(0,3)).toEqual(["Model 1","Device 1","Device 3"])),await a(o).toHaveAttribute("aria-rowcount","2003");const i=e.getByRole("button",{name:"Label"});await t.click(i),await t.click(i),await u(()=>a(We(e).slice(0,3)).toEqual(["Model 1","Device 1999","Device 1997"])),await t.click(ve(e.getAllByRole("row")[1])),await a(await e.findByText("Selected: 1000")).toBeVisible(),await C(e,t,"Go to the last row"),await a(await e.findByText("Device 2")).toBeVisible(),await a(We(e)).toContain("Device 2"),await a(e.getByText("Requests: 1")).toBeVisible()}},Pe={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await C(e,t,"Server mode: 300 devices by blocks"),await u(()=>a(o).toHaveTextContent("GET /count: 300"),{timeout:5e3}),await C(e,t,"Group by model"),await u(()=>a(o).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortDesc[0]=false&skip=0&take=200: 200 rows"),{timeout:5e3}),await u(()=>a(We(e).slice(0,3)).toEqual(["Model 1","Device 1","Device 3"])),await a(e.getAllByRole("row")[1].querySelector(".fs-checkbox")).toBeNull();const i=e.getByRole("button",{name:"Label"});await t.click(i),await u(()=>a(o).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortBy[1]=label&sortDesc[0]=false&sortDesc[1]=false&skip=0&take=200: 200 rows"),{timeout:5e3}),await C(e,t,"Go to the last row"),await a(await e.findByText("Device 300",{},{timeout:5e3})).toBeVisible(),await u(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","303"))}},je={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await C(e,t,"Tiles"),await a(e.queryByRole("table")).toBeNull(),await a(await e.findByText("Device 1")).toBeVisible(),await C(e,t,"Go to the last row"),await a(await e.findByText("Device 2000")).toBeVisible(),await a(e.queryByText("Device 1")).toBeNull();const o=e.getByRole("log");await Y(e,t),await a(await e.findByText("Device 1",{},{timeout:5e3})).toBeVisible(),await a(e.queryByRole("table")).toBeNull(),await C(e,t,"Go to the middle"),await a(await e.findByText("Device 25001",{},{timeout:5e3})).toBeVisible(),await a(o).toHaveTextContent(/GET \?skip=24\d+&take=\d+: \d+ rows/)}},Qn=["Simulator","FrontMode","ServerMode","ServerReading","ServerDrag","ServerSlow","ServerIrregular","ServerDown","ServerListChanges","ServerEmpty","FrontSearchSortAndFilters","ServerSearch","ServerSearchWithoutResult","ServerSortAndFilters","ServerIgnoresFormerResponses","FrontSelectAll","ServerSelectAll","FrontNotifications","ServerNotifications","SavedColumns","HiddenColumnFilter","FrontGroups","ServerGroups","Tiles"];var St,Ct,Et;xe.parameters={...xe.parameters,docs:{...(St=xe.parameters)==null?void 0:St.docs,source:{originalSource:"{}",...(Et=(Ct=xe.parameters)==null?void 0:Ct.docs)==null?void 0:Et.source}}};var At,Vt,Gt;Te.parameters={...Te.parameters,docs:{...(At=Te.parameters)==null?void 0:At.docs,source:{originalSource:`{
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
}`,...(Gt=(Vt=Te.parameters)==null?void 0:Vt.docs)==null?void 0:Gt.source}}};var qt,Ht,Mt;ke.parameters={...ke.parameters,docs:{...(qt=ke.parameters)==null?void 0:qt.docs,source:{originalSource:`{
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
}`,...(Mt=(Ht=ke.parameters)==null?void 0:Ht.docs)==null?void 0:Mt.source}}};var Ft,Lt,Nt;he.parameters={...he.parameters,docs:{...(Ft=he.parameters)==null?void 0:Ft.docs,source:{originalSource:`{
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
}`,...(Nt=(Lt=he.parameters)==null?void 0:Lt.docs)==null?void 0:Nt.source}}};var $t,Ut,Ot;Re.parameters={...Re.parameters,docs:{...($t=Re.parameters)==null?void 0:$t.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Drag the scrollbar to the end" }));
    await expect(await canvas.findByText("Device 50000", {}, { timeout: 5000 })).toBeVisible();
    const requests = canvas.getByText(/^Requests: /).textContent?.replace(/\\D/g, "");
    await expect(Number(requests)).toBeLessThan(12);
  }
}`,...(Ot=(Ut=Re.parameters)==null?void 0:Ut.docs)==null?void 0:Ot.source}}};var It,Pt,jt;De.parameters={...De.parameters,docs:{...(It=De.parameters)==null?void 0:It.docs,source:{originalSource:`{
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
}`,...(jt=(Pt=De.parameters)==null?void 0:Pt.docs)==null?void 0:jt.source}}};var Wt,Kt,Jt;Se.parameters={...Se.parameters,docs:{...(Wt=Se.parameters)==null?void 0:Wt.docs,source:{originalSource:`{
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
}`,...(Jt=(Kt=Se.parameters)==null?void 0:Kt.docs)==null?void 0:Jt.source}}};var Xt,Yt,Qt;Ce.parameters={...Ce.parameters,docs:{...(Xt=Ce.parameters)==null?void 0:Xt.docs,source:{originalSource:`{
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
}`,...(Qt=(Yt=Ce.parameters)==null?void 0:Yt.docs)==null?void 0:Qt.source}}};var Zt,zt,_t;Ee.parameters={...Ee.parameters,docs:{...(Zt=Ee.parameters)==null?void 0:Zt.docs,source:{originalSource:`{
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
}`,...(_t=(zt=Ee.parameters)==null?void 0:zt.docs)==null?void 0:_t.source}}};var ea,ta,aa;Ae.parameters={...Ae.parameters,docs:{...(ea=Ae.parameters)==null?void 0:ea.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await clickOn(canvas, userEvent, "Server mode: empty list");
    await expect(await canvas.findByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
    await expect(await canvas.findByText("No data")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
  }
}`,...(aa=(ta=Ae.parameters)==null?void 0:ta.docs)==null?void 0:aa.source}}};var oa,ia,na;Ve.parameters={...Ve.parameters,docs:{...(oa=Ve.parameters)==null?void 0:oa.docs,source:{originalSource:`{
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

    await showFilters(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Manufacturer: All visible" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "DCorp" })));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "40"));
    await expect(shownDevices(canvas).slice(0, 3).map(({ label }) => label)).toEqual(["Device 1299", "Device 1296", "Device 1293"]);

    // Le filtre des modèles propose ceux des équipements reçus, sans requête de plus (D23).
    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await expect(await screen.findByRole("button", { name: "Model 1" })).toBeVisible();
    await expect(screen.getByRole("button", { name: "Model 2" })).toBeVisible();
    await userEvent.keyboard("{Escape}");

    // Les équipements, chargés à l'ouverture : rien d'autre.
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
}`,...(na=(ia=Ve.parameters)==null?void 0:ia.docs)==null?void 0:na.source}}};var la,sa,ra;Ge.parameters={...Ge.parameters,docs:{...(la=Ge.parameters)==null?void 0:la.docs,source:{originalSource:`{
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
}`,...(ra=(sa=Ge.parameters)==null?void 0:sa.docs)==null?void 0:ra.source}}};var ca,ua,da;qe.parameters={...qe.parameters,docs:{...(ca=qe.parameters)==null?void 0:ca.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);

    await userEvent.type(canvas.getByRole("textbox"), "Pump");
    await expect(canvas.queryByText("No data")).toBeNull();
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Pump&skip=0&take=200: 0 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("No data")).toBeVisible();
  }
}`,...(da=(ua=qe.parameters)==null?void 0:ua.docs)==null?void 0:da.source}}};var wa,ma,va;He.parameters={...He.parameters,docs:{...(wa=He.parameters)==null?void 0:wa.docs,source:{originalSource:`{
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

    await showFilters(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Model 1" })));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(log).toHaveTextContent("GET ?modelsIds[0]=1&sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count?modelsIds[0]=1: 25000"), { timeout: 5000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "25001"));
    await expect(await canvas.findByText("Device 49999")).toBeVisible();
  }
}`,...(va=(ma=He.parameters)==null?void 0:ma.docs)==null?void 0:va.source}}};var pa,ya,ba;Me.parameters={...Me.parameters,docs:{...(pa=Me.parameters)==null?void 0:pa.docs,source:{originalSource:`{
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
}`,...(ba=(ya=Me.parameters)==null?void 0:ya.docs)==null?void 0:ba.source}}};var Ba,ga,fa;Fe.parameters={...Fe.parameters,docs:{...(Ba=Fe.parameters)==null?void 0:Ba.docs,source:{originalSource:`{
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
    await expect(canvas.getByText("All elements selected")).toBeVisible();
    await expect(checkboxState(selectAllCheckbox(canvas))).toBe("checked");
  }
}`,...(fa=(ga=Fe.parameters)==null?void 0:ga.docs)==null?void 0:fa.source}}};var xa,Ta,ka;Le.parameters={...Le.parameters,docs:{...(xa=Le.parameters)==null?void 0:xa.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 300 devices by blocks" }));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 300"), { timeout: 5000 });

    await userEvent.click(selectAllCheckbox(canvas));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=200&take=100: 100 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("Selected: 300")).toBeVisible();
    await expect(canvas.getByText("All elements selected")).toBeVisible();
    await expect(checkboxState(selectAllCheckbox(canvas))).toBe("checked");

    // Avec 50 000 lignes, la case ne fait rien.
    await openServerMode(canvas, userEvent);
    await userEvent.click(selectAllCheckbox(canvas));
    await expect(canvas.getByText("Selected: 0")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
  }
}`,...(ka=(Ta=Le.parameters)==null?void 0:Ta.docs)==null?void 0:ka.source}}};var ha,Ra,Da;Ne.parameters={...Ne.parameters,docs:{...(ha=Ne.parameters)==null?void 0:ha.docs,source:{originalSource:`{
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
}`,...(Da=(Ra=Ne.parameters)==null?void 0:Ra.docs)==null?void 0:Da.source}}};var Sa,Ca,Ea;$e.parameters={...$e.parameters,docs:{...(Sa=$e.parameters)==null?void 0:Sa.docs,source:{originalSource:`{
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
}`,...(Ea=(Ca=$e.parameters)==null?void 0:Ca.docs)==null?void 0:Ea.source}}};var Aa,Va,Ga;Ue.parameters={...Ue.parameters,docs:{...(Aa=Ue.parameters)==null?void 0:Aa.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(columnNames(canvas)).toEqual(["Label", "Code", "Model", "Manufacturer"]);

    await onColumn(canvas, userEvent, "Code", "Hide column");
    await waitFor(() => expect(columnNames(canvas)).toEqual(["Label", "Model", "Manufacturer"]));
    await onColumn(canvas, userEvent, "Manufacturer", "Move to the left");
    await waitFor(() => expect(columnNames(canvas)).toEqual(["Label", "Manufacturer", "Model"]));
    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await expect(await canvas.findByText("Device 2000")).toBeVisible();

    await clickOn(canvas, userEvent, "Leave the list and come back");
    await expect(await canvas.findByText("Device 2000")).toBeVisible();
    await expect(columnNames(canvas)).toEqual(["Label", "Manufacturer", "Model"]);
    await expect(columnHeader(canvas, "Label")).toHaveAttribute("aria-sort", "descending");

    // La colonne masquée se réaffiche depuis son bouton.
    await clickOn(canvas, userEvent, "1 hidden column(s)");
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Code" })));
    await waitFor(() => expect(columnNames(canvas)).toContain("Code"));

    // Le mode serveur attend les réglages : sa première demande porte déjà le tri.
    const log = canvas.getByRole("log");
    await clickOn(canvas, userEvent, "Server mode: 300 devices by blocks");
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await expect(log).not.toHaveTextContent("GET ?skip=0&take=200");
    await expect(await canvas.findByText("Device 300")).toBeVisible();
  }
}`,...(Ga=(Va=Ue.parameters)==null?void 0:Va.docs)==null?void 0:Ga.source}}};var qa,Ha,Ma;Oe.parameters={...Oe.parameters,docs:{...(qa=Oe.parameters)==null?void 0:qa.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const table = await canvas.findByRole("table");
    await canvas.findByText("Device 1");
    await showFilters(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Manufacturer: All visible" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "DCorp" })));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(table).not.toHaveAttribute("aria-rowcount", "2001"));

    await onColumn(canvas, userEvent, "Manufacturer", "Hide column");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "2001"));
    await expect(canvas.queryByRole("button", { name: /^Manufacturer:/ })).toBeNull();

    // Les filtres se masquent avec leur bouton.
    await expect(canvas.getByRole("button", { name: /^Model:/ })).toBeVisible();
    await showFilters(canvas, userEvent);
    await expect(canvas.queryByRole("button", { name: /^Model:/ })).toBeNull();
  }
}`,...(Ma=(Ha=Oe.parameters)==null?void 0:Ha.docs)==null?void 0:Ma.source}}};var Fa,La,Na;Ie.parameters={...Ie.parameters,docs:{...(Fa=Ie.parameters)==null?void 0:Fa.docs,source:{originalSource:`{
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
}`,...(Na=(La=Ie.parameters)==null?void 0:La.docs)==null?void 0:Na.source}}};var $a,Ua,Oa;Pe.parameters={...Pe.parameters,docs:{...($a=Pe.parameters)==null?void 0:$a.docs,source:{originalSource:`{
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
}`,...(Oa=(Ua=Pe.parameters)==null?void 0:Ua.docs)==null?void 0:Oa.source}}};var Ia,Pa,ja;je.parameters={...je.parameters,docs:{...(Ia=je.parameters)==null?void 0:Ia.docs,source:{originalSource:`{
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
}`,...(ja=(Pa=je.parameters)==null?void 0:Pa.docs)==null?void 0:ja.source}}};export{Ie as FrontGroups,Te as FrontMode,Ne as FrontNotifications,Ve as FrontSearchSortAndFilters,Fe as FrontSelectAll,Oe as HiddenColumnFilter,Ue as SavedColumns,Ce as ServerDown,Re as ServerDrag,Ae as ServerEmpty,Pe as ServerGroups,Me as ServerIgnoresFormerResponses,Se as ServerIrregular,Ee as ServerListChanges,ke as ServerMode,$e as ServerNotifications,he as ServerReading,Ge as ServerSearch,qe as ServerSearchWithoutResult,Le as ServerSelectAll,De as ServerSlow,He as ServerSortAndFilters,xe as Simulator,je as Tiles,Qn as __namedExportsOrder,Yn as default};
