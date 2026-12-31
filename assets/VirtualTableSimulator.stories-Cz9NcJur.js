import{a4 as Oe,r as M,c as q,_ as N,K as Ge,O as xa,bC as Le,bD as oe,bE as He,a9 as Ye,ab as Pe,bF as fa,ah as la,am as sa,an as Ve,at as se,ap as F,b6 as Ta,b as T,au as Q,av as Z,ar as ha,F as ka,aB as Ra,s as Sa}from"./iframe-QyqT_2C4.js";import{u as ra,v as Da}from"./visibility-WGkM7GFD.js";import{a as ce,c as Me}from"./selection-B4yXLYS3.js";import{c as ca}from"./sort-CeEdGYWz.js";import{C as je}from"./composableFactory-C8FDmN3y.js";import{D as Ne,c as Ca}from"./deviceOrganisationDetails-D8wIMXJc.js";import{M as Ea}from"./modelDetails-DjLhYWYo.js";import{M as Aa}from"./modelInfos-C734A82I.js";import{u as Va}from"./useAnimationFrame-Cr0yJZ2-.js";import{u as Ga,a as Ha}from"./useClientTable-DMSVJq90.js";import{S as Qe,c as Ze,_ as qa}from"./FSVirtualTableUI-PYRMUQmT.js";import{u as ze}from"./FSFadeOut-DspUgE_n.js";import{_ as $}from"./FSButton-YORmWKyJ.js";import{F as Ie}from"./FSCol-DMOCFiX8.js";import{_ as le}from"./FSRow-xJ-qW8-Z.js";import{_ as z}from"./FSText-D3E8ajF9.js";import"./preload-helper-Dp1pzeXC.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";import"./searchTools-BJkFNaqN.js";import"./FSVirtualGrid-DBM9Qrgr.js";import"./cssVars-BvJ64LeX.js";import"./useColors-ZRmFGePm.js";import"./index-D7-y6oJp.js";import"./css-1aRicoCy.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSFilterButton-NmXuypdu.js";import"./FSSearchField-BqdP2IoP.js";import"./FSTextField-BjafCj9E.js";import"./FSBaseField-CAiNz-mM.js";import"./FSSpan-xQAFXdYG.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./useRules-DQKIhHe6.js";import"./VInput-CcJGcy18.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./index-BJpyORQ1.js";import"./transition-CjAUwc8X.js";import"./density-Dcin4X7K.js";import"./attrs-MHE5gvkP.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./intersectionObserver-1kdTzm0k.js";import"./anchor-Dyu46PMu.js";import"./rounded-DV--YyXZ.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-7uazTp-I.js";import"./props-CkbQL5BV.js";import"./FSDivider-7h8uJh5O.js";import"./FSCard-DScNKM0y.js";import"./FSRouterLink-5sxPwtsQ.js";import"./VProgressCircular-BqwXfPEn.js";import"./FSChip-Hguy_e8O.js";import"./FSIcon-DWFB6_mQ.js";import"./FSMenu-C42rPyRc.js";import"./VMenu-BMC8dCZK.js";import"./VOverlay-DccJRVLm.js";import"./lazy-C1D2Du4o.js";import"./router-4a0_ZTME.js";import"./scopeId-y_gqY-u-.js";import"./dialog-transition-D20JI_Hb.js";import"./FSCheckbox-C4Hglay9.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";function Ma(e){return new Promise(t=>setTimeout(t,e))}const Fa=({blockSize:e,maxBlocks:t},o=()=>null)=>{const n=Oe(new Map),s=M(null),d=M(0),f=Oe([]),m=q(()=>s.value??d.value),I=l=>f.value.filter(u=>Math.floor(u/e)===l).length,k=q(()=>{const l=N.sortBy([...n.value],([R])=>R),u=new Set(l.flatMap(([,{ids:R}])=>R)),v=new Map(l.map(([R,{source:B}])=>[B,R])),b=new Set(f.value),p=new Set,h=new Map;for(const[R,{ids:B,source:S,responseIds:K}]of l){const J=new Map(S.value.map(O=>[O.id,O])),ee=N.compact(B.map((O,ne)=>{const ae=R*e+ne;return ae<m.value&&!b.has(ae)?J.get(O):null}));if(v.get(S)===R)for(const O of S.value)!K.has(O.id)&&!u.has(O.id)&&!p.has(O.id)&&(p.add(O.id),ee.push(O));h.set(R,ee)}return h}),D=l=>{var u;return((u=k.value.get(l))==null?void 0:u.length)??Math.max(0,Math.min(e,m.value-l*e)-I(l))},U=q(()=>{const l=[];for(let p=0;p*e<m.value;p++){const h=k.value.get(p);l.push(...h??new Array(D(p)).fill(null))}const u=o();if(u==null)return l;const v=N.compact(l).sort(u);let b=0;return l.map(p=>p==null?null:v[b++])}),W=l=>{let u=0,v=0;for(;v*e<m.value;v++){const b=D(v);if(l<u+b)return v;u+=b}return v+Math.floor((l-u)/e)},j=l=>n.value.has(l),V=l=>l>=0&&(s.value==null||l*e<s.value),G=({skip:l,take:u},v)=>{const b=l+v.length;d.value=Math.max(d.value,b),v.length<u&&(s.value=Math.min(s.value??b,b))},L=({skip:l,take:u},v)=>{const b=new Set(N.compact(U.value).map(h=>h.id)),p=f.value.filter(h=>h<l||h>=l+u);v.forEach((h,R)=>{b.has(h)&&p.push(l+R),b.add(h)}),f.value=N.sortBy(p)},A=(l,u)=>{const v=p=>Math.max(u.first-p,p-u.last,0),b=N.sortBy([...l.keys()],v).slice(0,Math.max(t,u.last-u.first+1));return new Map(b.map(p=>[p,l.get(p)]))};return{total:s,items:U,blockOf:W,has:j,exists:V,store:(l,u,v)=>{const b=u.value.map(R=>R.id);G(l,b),L(l,b);const p=new Map(n.value),h=new Set(b);N.chunk(b,e).forEach((R,B)=>p.set(l.skip/e+B,{ids:R,source:u,responseIds:h})),n.value=A(p,v)},isUsed:l=>[...n.value.values()].some(u=>u.source===l),release:l=>{n.value=new Map([...n.value].filter(([,u])=>u.source!==l))},setTotal:l=>{s.value??(s.value=l)},clear:()=>{n.value=new Map,s.value=null,d.value=0,f.value=[]}}},$a=(e,t,o)=>{let n={first:0,last:0},s=null,d=!1;const f=i=>i>=n.first&&i<=n.last,m=()=>({first:n.first-1,last:n.last+1}),I=i=>i>=n.first-1&&i<=n.last+1,k=i=>(f(i)||!d)&&I(i)&&t.exists(i)&&!t.has(i),D=()=>N.range(n.first,n.last+1).every(t.has),U=()=>{const i=[...N.range(n.first,n.last+1),n.last+1,n.first-1].find(k);if(i==null)return null;const r={first:i,last:i};for(;k(r.first-1);)r.first--;for(;k(r.last+1);)r.last++;return r},W=i=>new Promise(r=>{const w=Ge(i,c=>{c||(w(),r())})}),j=async i=>{const r={skip:i.first*o,take:(i.last-i.first+1)*o},w=()=>(s==null?void 0:s.blocks)===i;try{const{entities:c,fetching:C}=await e(r);if(!w())return;if(C.value){await W(C);return}d=!1,t.store(r,c,m())}catch(c){throw w()&&(d=!0),c}finally{w()&&(s=null)}},V=({first:i,last:r})=>{const w=N.range(i,r+1);return w.some(f)||D()&&w.some(I)};return{show:(i,r)=>(n={first:i,last:r},D()),loadNext:async()=>{if(s!=null&&V(s.blocks))return await s.done.catch(N.noop),!0;const i=U();return i==null?!1:(s={blocks:i,done:j(i)},await s.done,!0)},reset:()=>{n={first:0,last:0},s=null,d=!1}}},La={blockSize:100,maxBlocks:20,scrollDebounce:150,searchDebounce:1e3,toFilters:()=>({})},Na=(e,t,o,n={})=>{const{blockSize:s,maxBlocks:d,scrollDebounce:f,searchDebounce:m,toFilters:I}={...La,...n},k=M(null),D=M(null),{filters:U,shown:W,setFilters:j}=Ga(o),V=()=>({...I(W.value),search:k.value||null}),G=()=>{var y;return{sortBy:((y=D.value)==null?void 0:y.key)??null,sortDesc:D.value?D.value.order==="desc":null}};let L=V(),A=G();const i=N.times(d+1,()=>e());let r=i[0];const c=Fa({blockSize:s,maxBlocks:d},()=>{const{sortBy:y,sortDesc:E}=A;if(y==null)return null;const X=E?-1:1;return(Xe,de)=>X*ca(Ze(Xe,y),Ze(de,y))}),C=()=>{const y=[r,...i].find(X=>!c.isUsed(X.entities));if(y!=null)return y;const E=i.find(X=>X!==r)??r;return c.release(E.entities),E},l=async y=>{const E=C();return r=E,{entities:await E.getMany({...L,...A,...y}),fetching:E.fetching}},{show:u,loadNext:v,reset:b}=$a(l,c,s),p=ze(),h=ze();let R=0,B=0,S=null;const K=Oe(null),J=q(()=>K.value??c.items.value),ee=q(()=>c.total.value==null&&c.items.value.length===0),O=q(()=>K.value!=null||ee.value),ne=q(()=>c.has(0)||c.total.value===0),ae=async()=>{const y=++B,E=await t(L);y===B&&E.value!=null&&c.setTotal(E.value)},ie=()=>{p.cancel(),R++},Fe=()=>{ie(),c.clear(),b()},x=async y=>{S!=null&&await S.catch(N.noop);const E=c.total.value;K.value=J.value.length>0?J.value:null,Fe(),L=V(),A=G(),!y&&E!=null&&c.setTotal(E);try{await Promise.all([v(),y||E==null?ae():null])}catch(X){throw K.value=null,X}},H=async()=>{await x(!0)},Y=async()=>{const y=!N.isEqual(V(),L);(y||!N.isEqual(G(),A))&&await x(y)},$e=async y=>{k.value=y,await new Promise(E=>h.debounce(E,m)),await Y()},va=async y=>{j(y),await Y()},pa=async y=>{D.value=y,await Y()},ya=async({first:y,end:E})=>{if(ie(),ee.value||y>=E)return;const X=R;u(c.blockOf(y),c.blockOf(E-1))||await new Promise(ga=>p.debounce(ga,f));let de=!0;for(;de&&X===R;)de=await v()},ba=async()=>{let y=!0;for(;y&&J.value.includes(null);)u(0,c.blockOf(J.value.length-1)),y=await v();return N.compact(J.value).map(E=>E.id)},Ba=async()=>{if(J.value.length>Qe)throw new Error(`Select all is limited to ${Qe} rows`);const y=ba();S=y;try{return await y}finally{S===y&&(S=null)}};return Ge(ne,y=>{y&&(K.value=null)}),xa(()=>{ie(),h.cancel()}),{items:J,loading:O,search:k,filters:U,sortBy:D,load:H,onUpdateSearch:$e,onUpdateFilters:va,onUpdateSortBy:pa,onUpdateRange:ya,selectAll:Ba}},Ke="/api/simulator/device-organisations",ua=`${Ke}/count`,da="/api/simulator/models",Ia={normal:()=>500,slow:()=>3e3,irregular:e=>e%2===0?1500:100,down:()=>500},wa=503,Ua=e=>{var t;return((t=e.response)==null?void 0:t.status)===wa},_e=(e,t)=>{const o=e-t,n=o<0,s=n?`new-${-o}`:`${o+1}`,d=oe[Math.max(o,0)%oe.length];return{id:s,index:Math.max(o,0),label:n?`New device ${-o}`:`Device ${o+1}`,code:`D-${s}`,modelId:d.id,modelLabel:d.label,manufacturerLabel:He[Math.max(o,0)%He.length].label}},We="device-organisation-",Ue=({id:e,index:t,label:o,code:n})=>{const s=oe[t%oe.length],d=He[t%He.length];return{...Ye[t%Ye.length],id:`${We}${e}`,deviceId:`device-${e}`,label:o,code:n,modelId:s.id,modelLabel:s.label,manufacturerId:d.id,manufacturerLabel:d.label}},Oa=["label","code","modelLabel","manufacturerLabel"],et=e=>{var o;const t=[];return e.forEach((n,s)=>{/^modelsIds\[\d+\]$/.test(s)&&t.push(n)}),{search:((o=e.get("search"))==null?void 0:o.toLowerCase())||null,modelsIds:t,sortBy:Oa.find(n=>n===e.get("sortBy"))??null,sortDesc:e.get("sortDesc")==="true"}},Pa=(e,{search:t,modelsIds:o})=>(t==null||e.label.toLowerCase().includes(t)||e.code.toLowerCase().includes(t))&&(o.length===0||o.includes(e.modelId)),Wa=()=>{const e=M("normal"),t=M(0),o=M(0),n=new Map,s=new Set;let d=0;const f=M([]);let m=0;const I=i=>{t.value=i,o.value=0,f.value=[],n.clear(),s.clear(),d++},k=i=>{o.value+=i},D=(i,r)=>{const w=_e(i,r),c=n.get(w.id);return c==null?w:{...w,label:c}},U=i=>i.startsWith("new-")?o.value-Number(i.slice(4)):Number(i)-1+o.value,W=i=>{const r=i.slice(We.length),w=U(r);return n.set(r,`${_e(w,o.value).label} (renamed)`),d++,Ue(D(w,o.value))},j=()=>(k(1),Ue(D(0,o.value))),V=i=>{s.add(i.slice(We.length)),d++};let G=null;const L=(i,r)=>{const w=o.value,c=JSON.stringify({count:i,added:w,changes:d,query:r});if((G==null?void 0:G.key)!==c){const C=Array.from({length:i+w},(v,b)=>({position:b,fields:D(b,w)})).filter(({fields:v})=>!s.has(v.id)&&Pa(v,r)),{sortBy:l,sortDesc:u}=r;if(l!=null){const v=u?-1:1;C.sort((b,p)=>v*ca(b.fields[l],p.fields[l])||b.position-p.position)}G={key:c,positions:C.map(({position:v})=>v)}}return G.positions},A=async(i,r,w,c)=>{const C=++m,l=Ia[e.value](C)*r,u=e.value==="down",v=performance.now();f.value=[{id:C,label:i,status:"waiting",answer:null,duration:null},...f.value];const b=new Promise(S=>w==null?void 0:w.addEventListener("abort",()=>S()));await Promise.race([Ma(l),b]);const p=w!=null&&w.aborted?"cancelled":u?"failed":"answered",{data:h,answer:R}=p==="answered"?c():{data:null,answer:null},B=Math.round(performance.now()-v);return f.value=f.value.map(S=>S.id===C?{...S,status:p,answer:R,duration:B}:S),{status:p==="failed"?wa:200,data:h,headers:{}}};return Le(Ke,(i,r)=>{const w=i.split("?")[1],c=new URLSearchParams(w),C=t.value;return A(w?`?${w}`:"everything",1,r,()=>{const l=L(C,et(c)),u=Number(c.get("skip")??0),v=Number(c.get("take")??l.length),b=o.value,p=l.slice(u,u+v).map(h=>Ue(D(h,b)));return{data:p,answer:`${p.length} rows`}})}),Le(ua,(i,r)=>{const w=i.split("?")[1],c=new URLSearchParams(w),C=t.value;return A(w?`/count?${w}`:"/count",2,r,()=>{const l=L(C,et(c)).length;return{data:l,answer:l.toString()}})}),Le(da,(i,r)=>A("/models",1,r,()=>({data:oe,answer:`${oe.length} models`}))),{network:e,requests:f,restart:I,addDevices:k,renameDevice:W,createDevice:j,removeDevice:V}},ue=new Pe("simulatedDevice",Ne).create(e=>e.build(e.addNotify(t=>({notifyAdd:o=>t.notify("add",new Ne(o)),notifyUpdate:o=>t.notify("update",new Ne(o)),notifyRemove:o=>t.notify("delete",o)})),e.addGetMany(Ke,Ca),Pe.addCustom("countMany",(t,o)=>t.get(fa(ua,o)),t=>t))),ja=new Pe("simulatedModel",Ea).create(e=>e.build(e.addNotify(),e.addGetMany(da,Aa))),Ka=ue.notifyAdd,Ja=ue.notifyUpdate,Xa=ue.notifyRemove,tt=je.getMany(ue),Ya=je.custom(ue.countMany),Qa=je.getMany(ja),Za=e=>{let t={from:0,to:0,duration:0,startedAt:0};const{start:o,stop:n}=Va(()=>{const{from:d,to:f,duration:m,startedAt:I}=t,k=Math.min(1,(performance.now()-I)/m);e(Math.round(d+(f-d)*k)),k===1&&n()});return{scroll:(d,f,m)=>{n(),t={from:d,to:f,duration:m,startedAt:performance.now()},o()},stop:n}},za=la({name:"SimulatedDevicesList",props:{loadMode:{type:String,required:!1,default:"client"},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:range","update:rowsCount","update:loading","update:modelValue","click:row"],setup(e,{emit:t}){const o=e.loadMode==="server",{fetch:n}=Ya(),{entities:s,getMany:d}=Qa(),f=q(()=>[{text:"Label",value:"label",index:0,hidden:!1,sortable:!0},{text:"Code",value:"code",index:1,hidden:!1,width:160,sortable:!0},o?{text:"Model",value:"modelLabel",index:2,hidden:!1,sortable:!0,filterable:!0,fixedFilters:s.value.map(B=>({value:B.id,text:B.label}))}:{text:"Model",value:"modelLabel",index:2,hidden:!1,sortable:!0,filterable:!0},{text:"Manufacturer",value:"manufacturerLabel",index:3,hidden:!1,sortable:!0,filterable:!o}]),m=()=>{const{entities:B,fetching:S,getMany:K}=tt();return{...Ha(B,S,()=>f.value),load:async()=>{await K()}}},I=()=>Na(tt,n,()=>f.value,{toFilters:({modelLabel:B})=>({modelsIds:B??null})}),k=M(null),{items:D,loading:U,search:W,filters:j,sortBy:V,load:G,onUpdateSearch:L,onUpdateFilters:A,onUpdateSortBy:i,onUpdateRange:r,selectAll:w}=o?I():m(),c=B=>{if(!Ua(B))throw B},C=B=>async S=>{await B(S).catch(c)},l=C(L),u=C(A),v=C(i),b=async B=>{t("update:range",B),await r(B).catch(c)},p=C(async()=>{t("update:modelValue",await w())}),h=B=>D.value[B]??null,R=async B=>{var S;await((S=k.value)==null?void 0:S.scrollToIndex(B))};return G().catch(c),o&&d().catch(c),Ge(()=>D.value.length,B=>{t("update:rowsCount",B)},{immediate:!0}),Ge(U,B=>{t("update:loading",B)},{immediate:!0}),{props:e,table:k,headers:f,items:D,loading:U,search:W,filters:j,sortBy:V,onSearch:l,onFilters:u,onSortBy:v,onRange:b,onSelectAll:p,deviceAt:h,scrollToIndex:R}}});function _a(e,t,o,n,s,d){return se(),Ve(qa,{ref:"table",headers:e.headers,items:e.items,loading:e.loading,search:e.search,filters:e.filters,sortBy:e.sortBy,modelValue:e.props.modelValue,height:600,"onUpdate:search":e.onSearch,"onUpdate:filters":e.onFilters,"onUpdate:sortBy":e.onSortBy,"onUpdate:range":e.onRange,"onUpdate:modelValue":t[0]||(t[0]=f=>e.$emit("update:modelValue",f)),"onSelect:all":e.onSelectAll,"onClick:row":t[1]||(t[1]=f=>e.$emit("click:row",f))},null,8,["headers","items","loading","search","filters","sortBy","modelValue","onUpdate:search","onUpdate:filters","onUpdate:sortBy","onUpdate:range","onSelect:all"])}const eo=sa(za,[["render",_a]]),to=25,at={rows:300,duration:5e3},ao=1e3,oo=({status:e,answer:t,duration:o})=>{switch(e){case"waiting":return"waiting";case"answered":return`${t} in ${o} ms`;case"failed":return`failed in ${o} ms`;case"cancelled":return`cancelled after ${o} ms`}},no=la({name:"VirtualTableSimulator",components:{SimulatedDevicesList:eo},setup(){const{network:e,requests:t,restart:o,addDevices:n,renameDevice:s,createDevice:d,removeDevice:f}=Wa(),{scroll:m,stop:I}=Za(x=>{var H;return(H=k.value)==null?void 0:H.scrollToIndex(x)}),k=M(null),D=M("client"),U=M(0),W=M(!1),j=M(0),V=M(null),G=M([]),L=M("-"),A=M("-"),i=q(()=>{var x;return((x=V.value)==null?void 0:x.first)??0}),r=q(()=>U.value-1),w=q(()=>Math.floor(U.value/2)),c=q(()=>w.value+1),C=q(()=>G.value.length.toString()),l=q(()=>W.value?"loading":"ready"),u=q(()=>V.value?`${V.value.first+1} to ${V.value.end}`:"-"),v=q(()=>t.value.length.toString()),b=q(()=>t.value.filter(x=>x.status==="cancelled").length.toString()),p=q(()=>t.value.slice(0,to).map(x=>({id:x.id,text:`GET ${x.label}: ${oo(x)}`}))),h=(x,H)=>{I(),o(H),D.value=x,V.value=null,G.value=[],L.value="-",A.value="-",j.value++},R=x=>{var Y;const H=(Y=k.value)==null?void 0:Y.deviceAt(x);if(H){const $e=s(H.id);Ja($e),A.value=`${H.label} renamed`}},B=x=>{var Y;const H=(Y=k.value)==null?void 0:Y.deviceAt(x);H&&(f(H.id),Xa(H.id),A.value=`${H.label} removed`)},S=()=>{const x=d();Ka(x),A.value=`${x.label} created`},K=x=>{L.value=x.label},J=x=>{e.value=x},ee=async x=>{var H;I(),await((H=k.value)==null?void 0:H.scrollToIndex(x))},O=()=>{m(i.value,i.value+at.rows,at.duration)},ne=()=>{m(i.value,r.value,ao)},ae=x=>{V.value=x},ie=x=>{U.value=x},Fe=x=>{W.value=x};return h("client",2e3),{network:e,list:k,loadMode:D,run:j,lastIndex:r,middleIndex:w,nextToMiddleIndex:c,selected:G,selectedCount:C,clickedRow:L,notification:A,tableState:l,renderedRows:u,requestsCount:v,cancelledCount:b,log:p,start:h,setNetwork:J,addDevices:n,goTo:ee,scrollDown:O,dragToEnd:ne,onRange:ae,onRowsCount:ie,onLoading:Fe,onClickRow:K,renameAt:R,create:S,removeAt:B}}});function io(e,t,o,n,s,d){const f=Ta("SimulatedDevicesList");return se(),Ve(Ie,{gap:"16px"},{default:F(()=>[T(le,null,{default:F(()=>[T($,{label:e.$tr("ui.simulator.front-mode","Front mode: 2,000 devices at once"),onClick:t[0]||(t[0]=m=>e.start("client",2e3))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.server-mode","Server mode: 50,000 devices by blocks"),onClick:t[1]||(t[1]=m=>e.start("server",5e4))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.server-mode-small","Server mode: 300 devices by blocks"),onClick:t[2]||(t[2]=m=>e.start("server",300))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.empty-list","Server mode: empty list"),onClick:t[3]||(t[3]=m=>e.start("server",0))},null,8,["label"])]),_:1}),T(le,null,{default:F(()=>[T($,{label:e.$tr("ui.simulator.normal-network","Normal server (0.5 s)"),onClick:t[4]||(t[4]=m=>e.setNetwork("normal"))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.slow-network","Slow server (3 s)"),onClick:t[5]||(t[5]=m=>e.setNetwork("slow"))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.irregular-network","Irregular server (0.1 s or 1.5 s)"),onClick:t[6]||(t[6]=m=>e.setNetwork("irregular"))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.network-down","Server down"),onClick:t[7]||(t[7]=m=>e.setNetwork("down"))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.add-devices","Add 5 devices at the top"),onClick:t[8]||(t[8]=m=>e.addDevices(5))},null,8,["label"])]),_:1}),T(le,null,{default:F(()=>[T($,{label:e.$tr("ui.simulator.first-row","Go to the first row"),onClick:t[9]||(t[9]=m=>e.goTo(0))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.middle-row","Go to the middle"),onClick:t[10]||(t[10]=m=>e.goTo(e.middleIndex))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.last-row","Go to the last row"),onClick:t[11]||(t[11]=m=>e.goTo(e.lastIndex))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.scroll-down","Scroll down 300 rows"),onClick:e.scrollDown},null,8,["label","onClick"]),T($,{label:e.$tr("ui.simulator.drag-to-end","Drag the scrollbar to the end"),onClick:e.dragToEnd},null,8,["label","onClick"])]),_:1}),T(le,null,{default:F(()=>[T($,{label:e.$tr("ui.simulator.rename-middle-row","Rename the middle row"),onClick:t[12]||(t[12]=m=>e.renameAt(e.middleIndex))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.remove-next-row","Remove the row after the middle"),onClick:t[13]||(t[13]=m=>e.removeAt(e.nextToMiddleIndex))},null,8,["label"]),T($,{label:e.$tr("ui.simulator.create-device","Create a device"),onClick:e.create},null,8,["label","onClick"])]),_:1}),T(le,{gap:"24px",wrap:!1},{default:F(()=>[(se(),Ve(f,{ref:"list",key:e.run,modelValue:e.selected,"onUpdate:modelValue":t[14]||(t[14]=m=>e.selected=m),loadMode:e.loadMode,"onUpdate:range":e.onRange,"onUpdate:rowsCount":e.onRowsCount,"onUpdate:loading":e.onLoading,"onClick:row":e.onClickRow},null,8,["modelValue","loadMode","onUpdate:range","onUpdate:rowsCount","onUpdate:loading","onClick:row"])),T(Ie,{width:"220px"},{default:F(()=>[T(z,null,{default:F(()=>[Q(Z(e.$tr("ui.simulator.network","Server: {0}",e.network)),1)]),_:1}),T(z,null,{default:F(()=>[Q(Z(e.$tr("ui.simulator.table-state","Table: {0}",e.tableState)),1)]),_:1}),T(z,null,{default:F(()=>[Q(Z(e.$tr("ui.simulator.rendered-rows","Rendered rows: {0}",e.renderedRows)),1)]),_:1}),T(z,null,{default:F(()=>[Q(Z(e.$tr("ui.simulator.requests","Requests: {0}",e.requestsCount)),1)]),_:1}),T(z,null,{default:F(()=>[Q(Z(e.$tr("ui.simulator.cancelled-requests","Cancelled: {0}",e.cancelledCount)),1)]),_:1}),T(z,null,{default:F(()=>[Q(Z(e.$tr("ui.simulator.selected","Selected: {0}",e.selectedCount)),1)]),_:1}),T(z,null,{default:F(()=>[Q(Z(e.$tr("ui.simulator.clicked-row","Clicked row: {0}",e.clickedRow)),1)]),_:1}),T(z,null,{default:F(()=>[Q(Z(e.$tr("ui.simulator.notification","Notification: {0}",e.notification)),1)]),_:1}),T(Ie,{role:"log"},{default:F(()=>[(se(!0),ha(ka,null,Ra(e.log,m=>(se(),Ve(z,{key:m.id,lineClamp:3},{default:F(()=>[Q(Z(m.text),1)]),_:2},1024))),128))]),_:1})]),_:1})]),_:1})]),_:1})}const lo=sa(no,[["render",io]]);Sa();const{expect:a,screen:re,waitFor:g}=__STORYBOOK_MODULE_TEST__,Hn={title:"Tests/VirtualTable/Simulator",component:lo,tags:["!autodocs","!manifest"]},Je=e=>Math.floor(Da(e).scrollHeight/40),ma=()=>new Promise(e=>requestAnimationFrame(e)),P=(e,t,o)=>t.click(e.getByRole("button",{name:o})),_=async(e,t)=>{const o=e.getByRole("log");await P(e,t,"Server mode: 50,000 devices by blocks"),await g(()=>a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),{timeout:5e3}),await g(()=>a(o).toHaveTextContent("GET /count: 50000"),{timeout:5e3})},qe=e=>e.getAllByText(/^Device \d+$/).map(t=>{var o,n;return{row:Number((o=t.closest("[role=row]"))==null?void 0:o.getAttribute("aria-rowindex"))-1,label:((n=t.textContent)==null?void 0:n.trim())??""}}),we={},me={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("table");await a(o).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull();const n=await e.findByText("Device 1");await a(o).toHaveAttribute("aria-busy","false"),await a(o).toHaveAttribute("aria-rowcount","2001"),await a(e.getAllByRole("row").length).toBeLessThan(60),await a(Je(n)).toBe(2001),await t.click(e.getByRole("button",{name:"Go to the last row"})),await a(await e.findByText("Device 2000")).toBeVisible(),await a(e.queryByText("Device 1")).toBeNull(),await a(e.getByText("Requests: 1")).toBeVisible(),await a(e.getByRole("log")).toHaveTextContent("GET everything: 2000 rows"),await a(e.getByRole("log")).not.toHaveTextContent("GET /models")}},ve={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"}));const n=await e.findByText("Device 1");await a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),await a(o).toHaveTextContent("GET /count: waiting"),await g(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","50001")),await a(Je(n)).toBe(50001),await t.click(e.getByRole("button",{name:"Go to the last row"})),await g(()=>a(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0)),await g(()=>a(o).toHaveTextContent("GET ?skip=49800&take=200: waiting")),await a(await e.findByText("Device 50000")).toBeVisible(),await a(e.queryAllByRole("row",{busy:!0})).toEqual([]),await a(e.getByText("Requests: 4")).toBeVisible(),await t.click(e.getByRole("button",{name:"Go to the first row"})),await a(await e.findByText("Device 1")).toBeVisible(),await a(e.getByText("Requests: 4")).toBeVisible()}},pe={play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"})),await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Scroll down 300 rows"}));let o=0;for(;!e.queryByText("Device 301");)o+=e.queryAllByRole("row",{busy:!0}).length,await ma();await a(o).toBe(0),await g(()=>a(e.getByText("Requests: 6")).toBeVisible()),await a(e.getByRole("log")).toHaveTextContent("GET ?skip=400&take=100")}},ye={play:async({canvas:e,userEvent:t})=>{var n;await _(e,t),await t.click(e.getByRole("button",{name:"Drag the scrollbar to the end"})),await a(await e.findByText("Device 50000",{},{timeout:5e3})).toBeVisible();const o=(n=e.getByText(/^Requests: /).textContent)==null?void 0:n.replace(/\D/g,"");await a(Number(o)).toBeLessThan(12)}},be={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await _(e,t),await P(e,t,"Slow server (3 s)"),await P(e,t,"Go to the middle"),await g(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: waiting")),await P(e,t,"Go to the last row"),await g(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: cancelled")),await a(await e.findByText("Device 50000",{},{timeout:8e3})).toBeVisible(),await a(e.getByText("Cancelled: 1")).toBeVisible(),await a(e.getByText("Requests: 5")).toBeVisible()}},Be={play:async({canvas:e,userEvent:t})=>{await _(e,t),await P(e,t,"Irregular server (0.1 s or 1.5 s)"),await P(e,t,"Go to the middle"),await e.findByText("Device 25001",{},{timeout:5e3}),await g(()=>a(e.queryAllByRole("row",{busy:!0})).toEqual([]),{timeout:5e3});const o=qe(e);await a(o.length).toBeGreaterThan(10),await a(o.map(({label:n})=>n)).toEqual(o.map(({row:n})=>`Device ${n}`))}},ge={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await _(e,t),await P(e,t,"Server down"),await P(e,t,"Go to the middle"),await g(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: failed"),{timeout:5e3}),await a(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0),await a(e.getByText("Requests: 4")).toBeVisible(),await P(e,t,"Go to the first row"),await a(await e.findByText("Device 1")).toBeVisible(),await P(e,t,"Normal server (0.5 s)"),await P(e,t,"Go to the middle"),await a(await e.findByText("Device 25001",{},{timeout:5e3})).toBeVisible()}},xe={play:async({canvas:e,userEvent:t})=>{await _(e,t),await P(e,t,"Add 5 devices at the top"),await P(e,t,"Scroll down 300 rows");const o=()=>qe(e).filter(({row:s,label:d})=>d!==`Device ${s}`),n=[];for(;!e.queryByText("Device 301");)n.push(...o()),await ma();await a([...n,...o()]).toEqual([]),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","49996")}},fe={play:async({canvas:e,userEvent:t})=>{await P(e,t,"Server mode: empty list"),await a(e.getByRole("table")).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull(),await a(await e.findByText("No data")).toBeVisible(),await a(e.getByText("Requests: 3")).toBeVisible()}},Te={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("table");await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Go to the last row"})),await e.findByText("Device 2000"),await t.type(e.getByRole("textbox"),"Device 12"),await g(()=>a(o).toHaveAttribute("aria-rowcount","112")),await a(await e.findByText("Device 12")).toBeVisible();const n=e.getByRole("button",{name:"Label"});await t.click(n),await t.click(n),await g(()=>a(qe(e).slice(0,3).map(({label:s})=>s)).toEqual(["Device 1299","Device 1298","Device 1297"])),await t.click(e.getByRole("button",{name:"Manufacturer: All visible"})),await t.click(await ra(await re.findByRole("button",{name:"DCorp"}))),await t.keyboard("{Escape}"),await g(()=>a(o).toHaveAttribute("aria-rowcount","40")),await a(qe(e).slice(0,3).map(({label:s})=>s)).toEqual(["Device 1299","Device 1296","Device 1293"]),await t.click(e.getByRole("button",{name:"Model: All visible"})),await a(await re.findByRole("button",{name:"Model 1"})).toBeVisible(),await a(re.getByRole("button",{name:"Model 2"})).toBeVisible(),await t.keyboard("{Escape}"),await a(e.getByText("Requests: 1")).toBeVisible()}},he={play:async({canvas:e,userEvent:t})=>{var d;const o=e.getByRole("log");await _(e,t);const n=e.getByRole("table");await t.click(e.getByRole("button",{name:"Go to the middle"})),await e.findByText("Device 25001",{},{timeout:5e3}),await t.type(e.getByRole("textbox"),"Device 12"),await a(await e.findByText("Device 1")).toBeVisible(),await a(n).toHaveAttribute("aria-busy","false"),await a(o).not.toHaveTextContent("search="),await g(()=>a(o).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: waiting"),{timeout:5e3}),await a(n).toHaveAttribute("aria-busy","true"),await a(e.getByText("Device 1")).toBeVisible(),await g(()=>a(o).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: 200 rows"),{timeout:5e3}),await g(()=>a(o).toHaveTextContent("GET /count?search=Device+12: 1111"),{timeout:5e3}),await g(()=>a(n).toHaveAttribute("aria-rowcount","1112")),await a(n).toHaveAttribute("aria-busy","false");const s=await e.findByText("Device 12");await a(s).toBeVisible(),await a(Je(s)).toBe(1112),await a((d=o.textContent)==null?void 0:d.match(/search=/g)).toHaveLength(2)}},ke={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await _(e,t),await t.type(e.getByRole("textbox"),"Pump"),await a(e.queryByText("No data")).toBeNull(),await g(()=>a(o).toHaveTextContent("GET ?search=Pump&skip=0&take=200: 0 rows"),{timeout:5e3}),await a(await e.findByText("No data")).toBeVisible()}},Re={play:async({canvas:e,userEvent:t})=>{var d;const o=e.getByRole("log");await _(e,t);const n=e.getByRole("table");await t.click(e.getByRole("button",{name:"Go to the middle"})),await e.findByText("Device 25001",{},{timeout:5e3});const s=e.getByRole("button",{name:"Label"});await t.click(s),await t.click(s),await g(()=>a(o).toHaveTextContent("GET ?sortBy=label&sortDesc=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await a(await e.findByText("Device 50000")).toBeVisible(),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","descending"),await a((d=o.textContent)==null?void 0:d.match(/GET \/count/g)).toHaveLength(1),await t.click(e.getByRole("button",{name:"Model: All visible"})),await t.click(await ra(await re.findByRole("button",{name:"Model 1"}))),await t.keyboard("{Escape}"),await g(()=>a(o).toHaveTextContent("GET ?modelsIds[0]=1&sortBy=label&sortDesc=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await g(()=>a(o).toHaveTextContent("GET /count?modelsIds[0]=1: 25000"),{timeout:5e3}),await g(()=>a(n).toHaveAttribute("aria-rowcount","25001")),await a(await e.findByText("Device 49999")).toBeVisible()}},Se={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Slow server (3 s)"})),await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"})),await e.findByText("Device 1",{},{timeout:5e3});const n=e.getByRole("table");await t.type(e.getByRole("textbox"),"Device 12"),await g(()=>a(o).toHaveTextContent("GET /count: 50000"),{timeout:8e3}),await a(n).not.toHaveAttribute("aria-rowcount","50001"),await g(()=>a(o).toHaveTextContent("GET /count?search=Device+12: 1111"),{timeout:12e3}),await g(()=>a(n).toHaveAttribute("aria-rowcount","1112"))}},te=e=>ce(e.getAllByRole("columnheader")[0]),De={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await t.click(te(e)),await a(e.getByText("Selected: 0")).toBeVisible(),await t.hover(te(e)),await g(()=>a(re.getByText("Select all is limited to 500 elements")).toBeVisible()),await t.type(e.getByRole("textbox"),"Device 12"),await g(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","112")),await t.click(te(e)),await a(await e.findByText("Selected: 111")).toBeVisible(),await a(e.getByText("All elements selected")).toBeVisible(),await a(Me(te(e))).toBe("checked")}},Ce={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 300 devices by blocks"})),await g(()=>a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),{timeout:5e3}),await g(()=>a(o).toHaveTextContent("GET /count: 300"),{timeout:5e3}),await t.click(te(e)),await g(()=>a(o).toHaveTextContent("GET ?skip=200&take=100: 100 rows"),{timeout:5e3}),await a(await e.findByText("Selected: 300")).toBeVisible(),await a(e.getByText("All elements selected")).toBeVisible(),await a(Me(te(e))).toBe("checked"),await _(e,t),await t.click(te(e)),await a(e.getByText("Selected: 0")).toBeVisible(),await a(e.getByText("Requests: 3")).toBeVisible()}},Ee={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Go to the middle"}));const o=(await e.findByText("Device 1003")).closest("[role=row]");await t.click(ce(o)),await a(e.getByText("Selected: 1")).toBeVisible(),await t.click(e.getByRole("button",{name:"Rename the middle row"})),await a(await e.findByText("Device 1001 (renamed)")).toBeVisible(),await a(e.getByText("Notification: Device 1001 renamed")).toBeVisible(),await t.click(e.getByRole("button",{name:"Remove the row after the middle"})),await g(()=>a(e.queryByText("Device 1002")).toBeNull()),await a(e.getByText("Notification: Device 1002 removed")).toBeVisible(),await a(e.queryByText("Device 1")).toBeNull(),await a(e.getByText("Device 1001 (renamed)")).toBeVisible(),await a(Me(ce(e.getByText("Device 1003").closest("[role=row]")))).toBe("checked"),await a(e.getByText("Selected: 1")).toBeVisible(),await a(e.getByText("Requests: 1")).toBeVisible()}},Ae={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 300 devices by blocks"})),await g(()=>a(o).toHaveTextContent("GET /count: 300"),{timeout:5e3}),await t.click(e.getByRole("button",{name:"Go to the middle"}));const n=(await e.findByText("Device 153",{},{timeout:5e3})).closest("[role=row]");await g(()=>a(o).toHaveTextContent("GET ?skip=200&take=100: 100 rows"),{timeout:5e3}),await t.click(ce(n)),await a(e.getByText("Selected: 1")).toBeVisible();const s=e.getByText(/^Requests: /).textContent;await t.click(e.getByRole("button",{name:"Rename the middle row"})),await a(await e.findByText("Device 151 (renamed)")).toBeVisible(),await t.click(e.getByRole("button",{name:"Remove the row after the middle"})),await g(()=>a(e.queryByText("Device 152")).toBeNull()),await a(e.getByText("Notification: Device 152 removed")).toBeVisible(),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","300"),await t.click(e.getByRole("button",{name:"Create a device"})),await a(e.getByText("Notification: New device 1 created")).toBeVisible(),await g(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","301")),await a(e.queryByText("Device 1")).toBeNull(),await a(Me(ce(e.getByText("Device 153").closest("[role=row]")))).toBe("checked"),await a(e.getByText("Selected: 1")).toBeVisible(),await a(e.getByText(/^Requests: /)).toHaveTextContent(s)}},qn=["Simulator","FrontMode","ServerMode","ServerReading","ServerDrag","ServerSlow","ServerIrregular","ServerDown","ServerListChanges","ServerEmpty","FrontSearchSortAndFilters","ServerSearch","ServerSearchWithoutResult","ServerSortAndFilters","ServerIgnoresFormerResponses","FrontSelectAll","ServerSelectAll","FrontNotifications","ServerNotifications"];var ot,nt,it;we.parameters={...we.parameters,docs:{...(ot=we.parameters)==null?void 0:ot.docs,source:{originalSource:"{}",...(it=(nt=we.parameters)==null?void 0:nt.docs)==null?void 0:it.source}}};var lt,st,rt;me.parameters={...me.parameters,docs:{...(lt=me.parameters)==null?void 0:lt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const table = canvas.getByRole("table");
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
}`,...(rt=(st=me.parameters)==null?void 0:st.docs)==null?void 0:rt.source}}};var ct,ut,dt;ve.parameters={...ve.parameters,docs:{...(ct=ve.parameters)==null?void 0:ct.docs,source:{originalSource:`{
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
}`,...(dt=(ut=ve.parameters)==null?void 0:ut.docs)==null?void 0:dt.source}}};var wt,mt,vt;pe.parameters={...pe.parameters,docs:{...(wt=pe.parameters)==null?void 0:wt.docs,source:{originalSource:`{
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
}`,...(vt=(mt=pe.parameters)==null?void 0:mt.docs)==null?void 0:vt.source}}};var pt,yt,bt;ye.parameters={...ye.parameters,docs:{...(pt=ye.parameters)==null?void 0:pt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Drag the scrollbar to the end" }));
    await expect(await canvas.findByText("Device 50000", {}, { timeout: 5000 })).toBeVisible();
    const requests = canvas.getByText(/^Requests: /).textContent?.replace(/\\D/g, "");
    await expect(Number(requests)).toBeLessThan(12);
  }
}`,...(bt=(yt=ye.parameters)==null?void 0:yt.docs)==null?void 0:bt.source}}};var Bt,gt,xt;be.parameters={...be.parameters,docs:{...(Bt=be.parameters)==null?void 0:Bt.docs,source:{originalSource:`{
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
}`,...(xt=(gt=be.parameters)==null?void 0:gt.docs)==null?void 0:xt.source}}};var ft,Tt,ht;Be.parameters={...Be.parameters,docs:{...(ft=Be.parameters)==null?void 0:ft.docs,source:{originalSource:`{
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
}`,...(ht=(Tt=Be.parameters)==null?void 0:Tt.docs)==null?void 0:ht.source}}};var kt,Rt,St;ge.parameters={...ge.parameters,docs:{...(kt=ge.parameters)==null?void 0:kt.docs,source:{originalSource:`{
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
}`,...(St=(Rt=ge.parameters)==null?void 0:Rt.docs)==null?void 0:St.source}}};var Dt,Ct,Et;xe.parameters={...xe.parameters,docs:{...(Dt=xe.parameters)==null?void 0:Dt.docs,source:{originalSource:`{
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
}`,...(Et=(Ct=xe.parameters)==null?void 0:Ct.docs)==null?void 0:Et.source}}};var At,Vt,Gt;fe.parameters={...fe.parameters,docs:{...(At=fe.parameters)==null?void 0:At.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await clickOn(canvas, userEvent, "Server mode: empty list");
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
    await expect(await canvas.findByText("No data")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
  }
}`,...(Gt=(Vt=fe.parameters)==null?void 0:Vt.docs)==null?void 0:Gt.source}}};var Ht,qt,Mt;Te.parameters={...Te.parameters,docs:{...(Ht=Te.parameters)==null?void 0:Ht.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const table = canvas.getByRole("table");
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
}`,...(Mt=(qt=Te.parameters)==null?void 0:qt.docs)==null?void 0:Mt.source}}};var Ft,$t,Lt;he.parameters={...he.parameters,docs:{...(Ft=he.parameters)==null?void 0:Ft.docs,source:{originalSource:`{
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
}`,...(Lt=($t=he.parameters)==null?void 0:$t.docs)==null?void 0:Lt.source}}};var Nt,It,Ut;ke.parameters={...ke.parameters,docs:{...(Nt=ke.parameters)==null?void 0:Nt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);

    await userEvent.type(canvas.getByRole("textbox"), "Pump");
    await expect(canvas.queryByText("No data")).toBeNull();
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Pump&skip=0&take=200: 0 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("No data")).toBeVisible();
  }
}`,...(Ut=(It=ke.parameters)==null?void 0:It.docs)==null?void 0:Ut.source}}};var Ot,Pt,Wt;Re.parameters={...Re.parameters,docs:{...(Ot=Re.parameters)==null?void 0:Ot.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    const table = canvas.getByRole("table");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    await canvas.findByText("Device 25001", {}, { timeout: 5000 });

    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy=label&sortDesc=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("Device 50000")).toBeVisible();
    await expect(canvas.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort", "descending");
    await expect(log.textContent?.match(/GET \\/count/g)).toHaveLength(1);

    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Model 1" })));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(log).toHaveTextContent("GET ?modelsIds[0]=1&sortBy=label&sortDesc=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count?modelsIds[0]=1: 25000"), { timeout: 5000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "25001"));
    await expect(await canvas.findByText("Device 49999")).toBeVisible();
  }
}`,...(Wt=(Pt=Re.parameters)==null?void 0:Pt.docs)==null?void 0:Wt.source}}};var jt,Kt,Jt;Se.parameters={...Se.parameters,docs:{...(jt=Se.parameters)==null?void 0:jt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Slow server (3 s)" }));
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    await canvas.findByText("Device 1", {}, { timeout: 5000 });
    const table = canvas.getByRole("table");

    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 50000"), { timeout: 8000 });
    await expect(table).not.toHaveAttribute("aria-rowcount", "50001");

    await waitFor(() => expect(log).toHaveTextContent("GET /count?search=Device+12: 1111"), { timeout: 12000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "1112"));
  }
}`,...(Jt=(Kt=Se.parameters)==null?void 0:Kt.docs)==null?void 0:Jt.source}}};var Xt,Yt,Qt;De.parameters={...De.parameters,docs:{...(Xt=De.parameters)==null?void 0:Xt.docs,source:{originalSource:`{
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
}`,...(Qt=(Yt=De.parameters)==null?void 0:Yt.docs)==null?void 0:Qt.source}}};var Zt,zt,_t;Ce.parameters={...Ce.parameters,docs:{...(Zt=Ce.parameters)==null?void 0:Zt.docs,source:{originalSource:`{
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
}`,...(_t=(zt=Ce.parameters)==null?void 0:zt.docs)==null?void 0:_t.source}}};var ea,ta,aa;Ee.parameters={...Ee.parameters,docs:{...(ea=Ee.parameters)==null?void 0:ea.docs,source:{originalSource:`{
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
}`,...(aa=(ta=Ee.parameters)==null?void 0:ta.docs)==null?void 0:aa.source}}};var oa,na,ia;Ae.parameters={...Ae.parameters,docs:{...(oa=Ae.parameters)==null?void 0:oa.docs,source:{originalSource:`{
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
}`,...(ia=(na=Ae.parameters)==null?void 0:na.docs)==null?void 0:ia.source}}};export{me as FrontMode,Ee as FrontNotifications,Te as FrontSearchSortAndFilters,De as FrontSelectAll,ge as ServerDown,ye as ServerDrag,fe as ServerEmpty,Se as ServerIgnoresFormerResponses,Be as ServerIrregular,xe as ServerListChanges,ve as ServerMode,Ae as ServerNotifications,pe as ServerReading,he as ServerSearch,ke as ServerSearchWithoutResult,Ce as ServerSelectAll,be as ServerSlow,Re as ServerSortAndFilters,we as Simulator,qn as __namedExportsOrder,Hn as default};
